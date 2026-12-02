// Runs Python off the main thread so the page never freezes.
const PYODIDE_VERSION = "0.26.4";
const BASE = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
let py = null, booting = null;

const say = (msg) => postMessage({ type: "status", msg });

async function boot() {
  if (py) return py;
  if (booting) return booting;
  booting = (async () => {
    say("Loading Python engine…");
    importScripts(BASE + "pyodide.js");
    const p = await loadPyodide({ indexURL: BASE });
    const bootSrc = await (await fetch("py/boot.py")).text();
    p.runPython(bootSrc);
    py = p;
    postMessage({ type: "ready" });
    return p;
  })();
  try { return await booting; } catch (e) { booting = null; throw e; }
}

self.onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.type === "init") { await boot(); return; }
    if (m.type === "run") {
      const p = await boot();
      say("Checking libraries…");
      if (/zoneinfo/.test(m.code)) { try { await p.loadPackage("tzdata"); } catch (e) {} }
      await p.loadPackagesFromImports(m.code, {
        messageCallback: (t) => say(t),
        errorCallback: () => {},
      });
      say("Running…");
      const res = p.globals.get("_run_cell")(m.code);
      postMessage({ type: "result", id: m.id, data: JSON.parse(res) });
      return;
    }
    if (m.type === "preload") {
      const p = await boot();
      let done = 0;
      for (const pkg of m.pkgs) {
        say("Saving for offline: " + pkg + " (" + (++done) + "/" + m.pkgs.length + ")");
        try {
          await p.loadPackage(pkg, { messageCallback: () => {}, errorCallback: () => {} });
        } catch (err) { postMessage({ type: "preload-miss", pkg }); }
      }
      postMessage({ type: "preload-done", id: m.id });
    }
  } catch (err) {
    if (m.type === "run") {
      postMessage({ type: "result", id: m.id, data: { items: [], error: "Engine error: " + err } });
    } else {
      postMessage({ type: "fatal", msg: String(err) });
    }
  }
};

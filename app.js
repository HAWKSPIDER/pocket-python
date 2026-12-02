/* Pocket Python — offline Python lab. No frameworks, no network needed after first load. */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------- storage (never crashes if blocked) ---------- */
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem("pp:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { try { localStorage.setItem("pp:" + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } },
    del(k) { try { localStorage.removeItem("pp:" + k); } catch (e) { delete mem[k]; } },
    all() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("pp:")) o[k] = localStorage.getItem(k); } } catch (e) {} return o; },
  };
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2200); }

  /* ---------- tiny markdown: paragraphs, - lists, `code`, **bold** ---------- */
  const inl = (t) => {
    const codes = [];
    let s = esc(t).replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
    return s.replace(/\u0000(\d+)\u0000/g, (m, i) => "<code>" + codes[i] + "</code>");
  };
  function md(s) {
    return String(s || "").trim().split(/\n\n+/).map((b) => {
      const lines = b.split("\n");
      if (lines.every((l) => /^\s*- /.test(l))) return "<ul>" + lines.map((l) => "<li>" + inl(l.replace(/^\s*- /, "")) + "</li>").join("") + "</ul>";
      return "<p>" + inl(b).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  /* ---------- syntax highlighting ---------- */
  const KW = new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case".split(" "));
  const BI = new Set("print len range int str float list dict set tuple bool open sum min max sorted enumerate zip map filter abs round type isinstance any all reversed super self input repr format".split(" "));
  const TOK = /(#[^\n]*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|[rRbBfFuU]{0,2}"(?:\\.|[^"\\\n])*"?|[rRbBfFuU]{0,2}'(?:\\.|[^'\\\n])*'?)|(\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g;
  function highlight(src) {
    let out = "", prev = "", m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(src))) {
      if (m[1]) out += '<span class="tc">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="ts">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tn">' + m[3] + "</span>";
      else if (m[4]) {
        const w = m[4];
        if (KW.has(w)) { out += '<span class="tk">' + w + "</span>"; prev = w; continue; }
        if (prev === "def" || prev === "class") out += '<span class="tf">' + w + "</span>";
        else if (BI.has(w)) out += '<span class="tb">' + w + "</span>";
        else out += w;
        prev = w; continue;
      } else out += esc(m[5]);
      if (m[5] && /\S/.test(m[5])) prev = "";
    }
    return out;
  }

  /* ---------- the code editor ---------- */
  let activeEd = null;
  const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
  const CLOSE = new Set([")", "]", "}", '"', "'"]);
  const IND = "    ";

  function makeEditor(initial, opts = {}) {
    const root = el("div", "ed"), pre = el("pre"), ta = el("textarea");
    ta.value = initial;
    ta.spellcheck = false; ta.rows = 1;
    ["autocapitalize", "autocorrect", "autocomplete"].forEach((a) => ta.setAttribute(a, "off"));
    ta.setAttribute("aria-label", "Python code editor");
    root.append(pre, ta);
    const paint = () => { pre.innerHTML = highlight(ta.value) + "\n"; };
    paint();

    function ins(text, back = 0) {
      ta.focus();
      let ok = false;
      try { ok = document.execCommand("insertText", false, text); } catch (e) {}
      if (!ok) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input", { bubbles: true })); }
      if (back) { const p = ta.selectionStart - back; ta.setSelectionRange(p, p); }
    }
    function lineStart(v, i) { return v.lastIndexOf("\n", i - 1) + 1; }
    function newline() {
      const v = ta.value, s = ta.selectionStart, ls = lineStart(v, s), before = v.slice(ls, s);
      let ind = before.match(/^[ \t]*/)[0];
      if (/:\s*(#.*)?$/.test(before.trimEnd()) && before.trim() !== "") ind += IND;
      ins("\n" + ind);
    }
    function reindent(dedent) {
      const v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, ls = lineStart(v, s);
      let le = v.indexOf("\n", e); if (le < 0) le = v.length;
      const out = v.slice(ls, le).split("\n").map((l) => (dedent ? l.replace(/^( {1,4}|\t)/, "") : IND + l)).join("\n");
      ta.setSelectionRange(ls, le); ins(out); ta.setSelectionRange(ls, ls + out.length);
    }
    function move(dir) {
      const v = ta.value, s = ta.selectionStart, ls = lineStart(v, s), col = s - ls;
      let pos = s;
      if (dir === "left") pos = Math.max(0, s - 1);
      else if (dir === "right") pos = Math.min(v.length, s + 1);
      else if (dir === "home") pos = ls;
      else if (dir === "end") { const le = v.indexOf("\n", s); pos = le < 0 ? v.length : le; }
      else if (dir === "up") {
        if (ls === 0) pos = 0; else { const pls = ls === 1 ? 0 : lineStart(v, ls - 1); pos = Math.min(pls + col, ls - 1); }
      } else if (dir === "down") {
        const le = v.indexOf("\n", s);
        if (le < 0) pos = v.length; else { const nle = v.indexOf("\n", le + 1); pos = Math.min(le + 1 + col, nle < 0 ? v.length : nle); }
      }
      ta.focus(); ta.setSelectionRange(pos, pos);
    }

    ta.addEventListener("input", () => { paint(); opts.onChange && opts.onChange(ta.value); });
    ta.addEventListener("beforeinput", (e) => {
      if (e.inputType === "insertLineBreak" || e.inputType === "insertParagraph") { e.preventDefault(); newline(); return; }
      if (e.inputType === "insertText" && e.data && e.data.length === 1) {
        const ch = e.data, v = ta.value, s = ta.selectionStart, t = ta.selectionEnd;
        if (CLOSE.has(ch) && s === t && v[s] === ch) { e.preventDefault(); ta.setSelectionRange(s + 1, s + 1); return; }
        if (PAIRS[ch]) {
          const isQ = ch === '"' || ch === "'";
          const prevC = v[s - 1] || "", nextC = v[s] || "";
          if (s !== t) { e.preventDefault(); ins(ch + v.slice(s, t) + PAIRS[ch]); return; }
          if (isQ && (/\w/.test(prevC) || /\w/.test(nextC))) return;
          if (!isQ && /\w/.test(nextC)) return;
          e.preventDefault(); ins(ch + PAIRS[ch], 1);
        }
      }
    });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Tab") { e.preventDefault(); const multi = ta.value.slice(ta.selectionStart, ta.selectionEnd).includes("\n"); if (e.shiftKey || multi) reindent(e.shiftKey); else ins(IND); }
      else if (e.key === "Enter" && (e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); opts.onRun && opts.onRun(); }
    });
    const api = {
      root, ta, ins, move, paint,
      get value() { return ta.value; },
      set value(v) { ta.value = v; paint(); },
      undo() { ta.focus(); try { document.execCommand("undo"); } catch (e) {} },
      run() { opts.onRun && opts.onRun(); },
    };
    ta.addEventListener("focus", () => { activeEd = api; showSym(true); });
    ta.addEventListener("blur", () => setTimeout(() => { if (!document.activeElement || !document.activeElement.classList.contains("ed-ta")) showSym(false); }, 200));
    ta.classList.add("ed-ta");
    return api;
  }

  /* ---------- the symbol bar above the keyboard ---------- */
  const SYMS = [
    ["Tab", IND, 0, "k"], ["( )", "()", 1], ["[ ]", "[]", 1], ["{ }", "{}", 1], ['" "', '""', 1], ["' '", "''", 1],
    [":", ":"], [".", "."], [",", ","], ["=", " = "], ["==", " == "], ["!=", " != "], ["+", " + "], ["-", " - "], ["*", "*"], ["/", " / "],
    ["//", " // "], ["%", " % "], ["**", "**"], ["<", " < "], [">", " > "], ["<=", " <= "], [">=", " >= "], ["->", " -> "],
    ["_", "_"], ["#", "# "], ["\\", "\\"], ["|", " | "], ["&", " & "], ["!", "!"], ["~", "~"], ["`", "`"], ["@", "@"], ["^", "^"], [";", ";"], ["$", "$"], ["?", "?"],
    ["←", "left", 0, "k"], ["→", "right", 0, "k"], ["↑", "up", 0, "k"], ["↓", "down", 0, "k"], ["⇤", "home", 0, "k"], ["⇥", "end", 0, "k"], ["↶", "undo", 0, "k"],
  ];
  const SNIPS = [
    ["print()", "print()", 1], ["def", "def name(args):\n    ", 0], ["for", "for item in items:\n    ", 0], ["if", "if condition:\n    ", 0], ["elif", "elif condition:\n    "], ["else", "else:\n    "],
    ["while", "while condition:\n    "], ["import", "import "], ["from", "from  import ", 8], ["return", "return "], ["try", "try:\n    \nexcept Exception as e:\n    print(e)", 0], ["with open", 'with open("file.txt") as f:\n    '],
    ["f\"\"", 'f""', 1], ["len()", "len()", 1], ["range()", "range()", 1], ["lambda", "lambda x: "], ["[x for]", "[x for x in items]", 9], ["self", "self"], ["None", "None"], ["True", "True"], ["False", "False"],
  ];
  function buildSymbar() {
    const bar = $("#symbar"), r1 = $("#symRow"), r2 = $("#snipRow");
    const mk = (row, arr) => arr.forEach(([label, text, back, cls]) => {
      const b = el("button", cls || "", esc(label)); b.type = "button";
      b.addEventListener("pointerdown", (e) => e.preventDefault());
      b.addEventListener("mousedown", (e) => e.preventDefault());
      b.addEventListener("click", () => {
        if (!activeEd) return;
        if (["left", "right", "up", "down", "home", "end"].includes(text)) activeEd.move(text);
        else if (text === "undo") activeEd.undo();
        else activeEd.ins(text, back || 0);
      });
      row.appendChild(b);
    });
    mk(r1, SYMS); mk(r2, SNIPS);
    const run = el("button", "k", "▶ Run"); run.type = "button";
    run.addEventListener("pointerdown", (e) => e.preventDefault());
    run.addEventListener("click", () => activeEd && activeEd.run());
    r1.insertBefore(run, r1.firstChild);
    bar.addEventListener("pointerdown", (e) => { if (e.target === bar) e.preventDefault(); });
  }
  function showSym(on) {
    const bar = $("#symbar"); bar.classList.toggle("show", on);
    document.documentElement.style.setProperty("--sym", on ? bar.offsetHeight + "px" : "0px");
    placeSym();
  }
  function placeSym() {
    const vv = window.visualViewport, bar = $("#symbar");
    if (!vv) return;
    bar.style.bottom = Math.max(0, window.innerHeight - vv.height - vv.offsetTop) + "px";
  }
  if (window.visualViewport) { visualViewport.addEventListener("resize", placeSym); visualViewport.addEventListener("scroll", placeSym); }

  /* ---------- Python engine (runs in a worker so the page never freezes) ---------- */
  const HOSTING_HELP = "This app must be opened from its web address (https://…github.io/…), not from a downloaded file. Chrome blocks Python and the Install button for files opened from your device (file://).\n\nFix: put the folder on GitHub Pages (see README.md), then open that https link.";
  const Py = {
    w: null, ready: false, q: [], cur: null, id: 1, state: "idle", status: "", offlineWaiters: [],
    set(state, label) {
      this.state = state;
      const p = $("#engine");
      p.className = "pill " + ({ ready: "ok", busy: "busy", loading: "busy", bad: "bad" }[state] || "");
      p.textContent = label;
      if (this.onState) this.onState(state, label);
    },
    start() {
      if (this.w) return true;
      this.ready = false;
      try { this.w = new Worker("worker.js"); }
      catch (e) {
        this.w = null; this.set("bad", "Python can't start here");
        this.lastError = "Chrome blocked the Python worker: " + e.message;
        return false;
      }
      this.w.onmessage = (e) => this.msg(e.data);
      this.w.onerror = () => this.fail("The Python engine could not start.");
      this.set("loading", "Loading Python…");
      this.w.postMessage({ type: "init" });
      try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
      return true;
    },
    msg(m) {
      if (m.type === "status") { this.set(this.cur ? "busy" : "loading", m.msg); }
      else if (m.type === "ready") { this.ready = true; this.set("ready", "Python ready ✓"); this.pump(); }
      else if (m.type === "fatal") this.fail(m.msg);
      else if (m.type === "result") {
        const c = this.cur; this.cur = null;
        this.set("ready", "Python ready ✓");
        c && c.res(m.data);
        this.pump();
      } else if (m.type === "preload-done") { this.set("ready", "Python ready ✓"); this.offlineWaiters.splice(0).forEach((f) => f(true)); }
      else if (m.type === "preload-miss") { (this.missed = this.missed || []).push(m.pkg); }
    },
    fail(msg) {
      const pending = [this.cur, ...this.q].filter(Boolean); this.cur = null; this.q = [];
      if (this.w) { this.w.terminate(); this.w = null; }
      this.ready = false;
      this.set("bad", "Python not saved yet");
      pending.forEach((p) => p.res({ items: [], fatal: true, error: "The Python engine could not be loaded.\n\nFirst time only: connect to the internet, press Run again, and the engine saves itself for offline use.\n\n(" + msg + ")" }));
      this.offlineWaiters.splice(0).forEach((f) => f(false));
    },
    run(code) { return new Promise((res) => { if (!this.start()) return res({ items: [], fatal: true, error: HOSTING_HELP + "\n\n(" + this.lastError + ")" }); this.q.push({ id: this.id++, code, res }); this.pump(); }); },
    pump() {
      if (this.cur || !this.q.length || !this.ready) return;
      this.cur = this.q.shift();
      this.set("busy", "Running… (tap to stop)");
      this.w.postMessage({ type: "run", id: this.cur.id, code: this.cur.code });
    },
    stop(msg) {
      const pending = [this.cur, ...this.q].filter(Boolean); this.cur = null; this.q = [];
      if (this.w) { this.w.terminate(); this.w = null; }
      this.ready = false; this.set("idle", "Python: stopped");
      pending.forEach((p) => p.res({ items: [], error: msg || "Stopped. (Variables from earlier cells were cleared.)" }));
    },
    restart() { this.stop("Restarted."); this.set("idle", "Python: restarted"); },
    preload(pkgs) { return new Promise((res) => { if (!this.start()) return res(false); this.missed = []; this.offlineWaiters.push(res); const go = () => this.w.postMessage({ type: "preload", pkgs }); this.ready ? go() : setTimeout(go, 0); }); },
  };
  $("#engine").addEventListener("click", () => {
    if (Py.state === "busy" && Py.cur) { if (confirm("Stop the running code? Variables will be cleared.")) Py.stop(); }
    else location.hash = "#/settings";
  });

  /* ---------- output + friendly hints ---------- */
  const HINTS = [
    [/No module named '([\w.]+)'/, (m) => "<b>" + esc(m[1]) + "</b> is not available inside browser Python. Read this example to learn it, then run it on a computer after <code>pip install " + esc(m[1].split(".")[0]) + "</code>."],
    [/NameError: name '(\w+)' is not defined/, (m) => "<b>" + esc(m[1]) + "</b> hasn't been created yet. Cells share variables like a notebook, so run the cells above first, in order, and check the spelling."],
    [/SyntaxError/, () => "Python could not understand the shape of the code. Look for a missing <code>:</code>, bracket or quote on the line shown (or the line just above)."],
    [/IndentationError/, () => "Indentation (the spaces at the start of a line) must be consistent. Use the <b>Tab</b> key on the symbol bar."],
  ];
  function renderOut(box, data) {
    box.innerHTML = "";
    (data.items || []).forEach((it) => {
      if (it.t === "text") box.appendChild(el("div", "", esc(it.v)));
      else if (it.t === "html") { const d = el("div", "tbl"); d.innerHTML = it.v; d.querySelectorAll("script").forEach((s) => s.remove()); box.appendChild(d); }
      else if (it.t === "img") { const i = el("img"); i.alt = "Plot output"; i.src = "data:image/png;base64," + it.v; box.appendChild(i); }
    });
    if (data.error) {
      box.appendChild(el("div", "err", esc(data.error)));
      if (!data.fatal) for (const [re, f] of HINTS) { const m = data.error.match(re); if (m) { box.appendChild(el("span", "hint", "💡 " + f(m))); break; } }
    }
    if (!box.childNodes.length) box.appendChild(el("span", "mt", "(ran fine — nothing to show. Use print() or end with a value.)"));
  }

  /* ---------- a runnable code cell ---------- */
  function makeCell({ title, code, orig, onChange, explain, onDelete, extra }) {
    const root = el("div", "cell"), bar = el("div", "ct"), out = el("div", "out");
    bar.appendChild(el("b", "", esc(title || "Code")));
    const run = el("button", "btn run", "▶ Run"); run.type = "button";
    const reset = el("button", "btn", "Reset"), copy = el("button", "btn", "Copy");
    const ed = makeEditor(code, { onChange: (v) => onChange && onChange(v), onRun: doRun });
    function doRun() {
      if (run.disabled) return;
      run.disabled = true; run.textContent = "Running…"; out.innerHTML = '<span class="mt">Running…</span>';
      Py.run(ed.value).then((d) => { renderOut(out, d); }).finally(() => { run.disabled = false; run.textContent = "▶ Run"; });
    }
    run.addEventListener("click", doRun);
    reset.addEventListener("click", () => { if (orig == null) return; ed.value = orig; onChange && onChange(orig); out.innerHTML = ""; });
    copy.addEventListener("click", () => { (navigator.clipboard ? navigator.clipboard.writeText(ed.value) : Promise.reject()).then(() => toast("Copied"), () => { ed.ta.select(); toast("Selected — press copy"); }); });
    bar.append(run);
    if (orig != null) bar.append(reset);
    bar.append(copy);
    if (extra) extra.forEach((b) => bar.append(b));
    if (onDelete) { const d = el("button", "btn", "✕"); d.title = "Delete cell"; d.addEventListener("click", onDelete); bar.append(d); }
    root.append(bar, ed.root);
    if (explain) root.append(el("div", "expl", inl(explain)));
    root.append(out);
    return root;
  }

  /* ---------- lessons ---------- */
  const MODS = window.MODULES || [], LESSONS = [];
  MODS.forEach((m) => (window.LESSONS || []).filter((l) => l.mod === m.id).forEach((l) => LESSONS.push(l)));
  const byId = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
  LESSONS.forEach((l) => {
    l._s = [l.t, l.tag, l.why, l.plain, l.docs, (l.fns || []).map((f) => f[0] + " " + f[1]).join(" "), (l.terms || []).map((t) => t.join(" ")).join(" "), (l.err || []).map((t) => t.join(" ")).join(" "), l.pip || ""].join(" ").toLowerCase();
  });
  const done = () => store.get("done", {});

  function lessonPage(L) {
    const page = el("div");
    const ops = store.get("open:" + L.id, {});
    page.appendChild(el("div", "mt", esc((MODS.find((m) => m.id === L.mod) || {}).title || "")));
    page.appendChild(el("h1", "", esc(L.t)));
    page.appendChild(el("p", "tag", inl(L.tag || "")));
    const badges = el("div", "badges");
    if (L.pip) badges.appendChild(el("span", "badge", "<code>" + esc(L.pip) + "</code>"));
    badges.appendChild(el("span", "badge " + (L.browser === false ? "warn" : "ok"), L.browser === false ? "Study mode: runs on a real computer" : L.browser === "partial" ? "Partly runnable here" : "Runs in this app"));
    page.appendChild(badges);

    const sec = (key, icon, title, content) => {
      const d = el("details", "card");
      d.open = ops[key] !== false;
      d.appendChild(el("summary", "", "<span>" + icon + "</span><h2>" + title + "</h2>"));
      const b = el("div", "body"); typeof content === "string" ? (b.innerHTML = content) : b.appendChild(content); d.appendChild(b);
      d.addEventListener("toggle", () => { ops[key] = d.open; store.set("open:" + L.id, ops); });
      page.appendChild(d); return b;
    };
    if (L.why) sec("why", "🧭", "Why does it exist?", md(L.why));
    if (L.plain) sec("plain", "🗣️", "In simple words", md(L.plain));
    if (L.docs || (L.terms && L.terms.length)) {
      let h = md(L.docs || "");
      if (L.terms && L.terms.length) h += '<p class="mt"><b>Decoder: words you will meet in the documentation</b></p><table class="terms">' + L.terms.map((t) => "<tr><td>" + esc(t[0]) + "</td><td>" + inl(t[1]) + "</td></tr>").join("") + "</table>";
      sec("docs", "📖", "In the words of the documentation", h);
    }
    if (L.fns && L.fns.length) {
      const wrap = el("div");
      L.fns.forEach((f) => wrap.appendChild(el("div", "fn", '<div class="sig">' + esc(f[0]) + "</div><dl><dt>What</dt><dd>" + inl(f[1]) + "</dd><dt>Why</dt><dd>" + inl(f[2] || "") + "</dd><dt>Industry</dt><dd>" + inl(f[3] || "") + "</dd></dl>")));
      sec("fns", "🧰", "Key tools, one by one", wrap);
    }
    if (L.ind && L.ind.length) sec("ind", "🏭", "How industry uses it", md(L.ind.map((x) => "- " + x).join("\n")));
    if (L.ex && L.ex.length) {
      const wrap = el("div");
      if (L.browser === false) wrap.appendChild(el("div", "note", "These examples are for <b>reading and understanding</b>. This library needs a real computer (network, a browser, a server…). Copy them to your machine to run for real."));
      else wrap.appendChild(el("div", "note", "Edit anything and press <b>▶ Run</b> (or Ctrl+Enter). Cells share variables like a notebook, so run them top to bottom. Your edits are saved automatically."));
      L.ex.forEach((x, i) => {
        const key = L.id + ":ex" + i, saved = store.get("code:" + key, null);
        wrap.appendChild(makeCell({ title: x[0], code: saved != null ? saved : x[1], orig: x[1], explain: x[2], onChange: debounce((v) => (v === x[1] ? store.del("code:" + key) : store.set("code:" + key, v)), 400) }));
      });
      sec("ex", "▶️", "Examples you can run and change", wrap);
    }
    if (L.err && L.err.length) sec("err", "⚠️", "Errors you will meet (and what they mean)", L.err.map((e) => '<div class="err-row"><code class="m">' + esc(e[0]) + "</code>" + md(e[1]) + "</div>").join(""));
    if (L.pr && L.pr.length) {
      const wrap = el("div");
      L.pr.forEach((p, i) => {
        const key = L.id + ":pr" + i, saved = store.get("code:" + key, null);
        wrap.appendChild(el("p", "", "<b>Task " + (i + 1) + ".</b> " + inl(p[0])));
        wrap.appendChild(makeCell({ title: "Your turn " + (i + 1), code: saved != null ? saved : p[1], orig: p[1], onChange: debounce((v) => (v === p[1] ? store.del("code:" + key) : store.set("code:" + key, v)), 400) }));
        if (p[2]) { const h = el("details", "mt"); h.innerHTML = "<summary>Hint</summary>" + md(p[2]); wrap.appendChild(h); }
        if (p[3]) { const h = el("details", "mt"); h.innerHTML = "<summary>Show a solution</summary>"; const pre = el("div", "cell"); const ed = makeEditor(p[3]); ed.ta.readOnly = true; pre.appendChild(ed.root); h.appendChild(pre); wrap.appendChild(h); }
      });
      sec("pr", "✍️", "Practice", wrap);
    }
    if (L.quiz && L.quiz.length) {
      const picked = store.get("quiz:" + L.id, []);
      const wrap = el("div"), score = el("p", "mt");
      const upd = () => { const n = L.quiz.filter((q, i) => picked[i] === q[2]).length; score.textContent = "Score: " + n + " / " + L.quiz.length; };
      L.quiz.forEach((q, qi) => {
        const box = el("div", "q"); box.appendChild(el("p", "", "<b>" + (qi + 1) + ".</b> " + inl(q[0])));
        const why = el("p", "why");
        const paint = () => {
          box.querySelectorAll(".opt").forEach((b, oi) => { b.classList.remove("right", "wrong"); if (picked[qi] != null) { if (oi === q[2]) b.classList.add("right"); else if (oi === picked[qi]) b.classList.add("wrong"); } });
          why.innerHTML = picked[qi] != null ? (picked[qi] === q[2] ? "✅ " : "❌ ") + inl(q[3] || "") : "";
        };
        q[1].forEach((o, oi) => { const b = el("button", "opt", inl(o)); b.type = "button"; b.addEventListener("click", () => { picked[qi] = oi; store.set("quiz:" + L.id, picked); paint(); upd(); }); box.appendChild(b); });
        box.appendChild(why); wrap.appendChild(box); paint();
      });
      wrap.appendChild(score); upd();
      sec("quiz", "✅", "Quick check", wrap);
    }
    const idx = LESSONS.indexOf(L), nav = el("div", "nav2");
    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    const doneBtn = el("button", "btn done-btn", "");
    const setDone = () => { const on = !!done()[L.id]; doneBtn.classList.toggle("on", on); doneBtn.textContent = on ? "✓ Completed" : "Mark as completed"; };
    doneBtn.addEventListener("click", () => { const d = done(); d[L.id] ? delete d[L.id] : (d[L.id] = Date.now()); store.set("done", d); setDone(); buildNav(); });
    setDone();
    nav.append(prev ? el("a", "btn", "← " + esc(prev.t)) : el("span"), doneBtn, next ? el("a", "btn", esc(next.t) + " →") : el("span"));
    if (prev) nav.firstChild.href = "#/l/" + prev.id;
    if (next) nav.lastChild.href = "#/l/" + next.id;
    page.appendChild(nav);
    return page;
  }

  /* ---------- pages ---------- */
  function homePage() {
    const p = el("div"), d = done(), total = LESSONS.length, n = Object.keys(d).filter((k) => byId[k]).length;
    const last = store.get("last", null), lastL = last && last.startsWith("#/l/") ? byId[last.slice(4)] : null;
    if (!LESSONS.length) return el("div", "note", "No lessons were loaded: <b>lessons.js</b> is missing or incomplete. Re-upload it next to index.html.");
    const hero = el("div", "hero");
    hero.innerHTML = "<h1>Learn Python the way the docs write it</h1><p class='tag'>Plain-English first. Then the exact words of the documentation. Then run it yourself — fully offline.</p><div class='bar'><i style='width:" + Math.round((100 * n) / Math.max(total, 1)) + "%'></i></div><p class='mt'>" + n + " of " + total + " lessons completed</p>";
    const row = el("div", "cells-bar");
    if (lastL) row.appendChild(el("a", "btn run", "Continue: " + esc(lastL.t))).href = last;
    else row.appendChild(el("a", "btn run", "Start here: " + esc(LESSONS[0].t))).href = "#/l/" + LESSONS[0].id;
    row.appendChild(el("a", "btn", "Open the notebook")).href = "#/play";
    row.appendChild(el("a", "btn", "Offline & settings")).href = "#/settings";
    hero.appendChild(row); p.appendChild(hero);
    MODS.forEach((m) => {
      const ls = LESSONS.filter((l) => l.mod === m.id); if (!ls.length) return;
      const c = ls.filter((l) => d[l.id]).length;
      p.appendChild(el("div", "mod", esc(m.icon + " " + m.title) + " — " + c + "/" + ls.length));
      p.appendChild(el("p", "mt", esc(m.blurb || "")));
      const g = el("div", "grid");
      ls.forEach((l) => { const a = el("a", "tile", "<b>" + (d[l.id] ? "✓ " : "") + esc(l.t) + "</b><br><small>" + esc((l.tag || "").replace(/`/g, "")) + "</small>"); a.href = "#/l/" + l.id; g.appendChild(a); });
      p.appendChild(g);
    });
    return p;
  }

  function playPage() {
    const p = el("div");
    p.appendChild(el("h1", "", "Notebook"));
    p.appendChild(el("p", "tag", "Your own scratch space. Cells share variables, everything is saved on this device, and it all works offline."));
    let cells = store.get("play", [""]);
    const list = el("div"), save = debounce(() => store.set("play", cells), 300);
    const draw = () => {
      list.innerHTML = "";
      cells.forEach((c, i) => list.appendChild(makeCell({ title: "Cell " + (i + 1), code: c, onChange: (v) => { cells[i] = v; save(); }, onDelete: cells.length > 1 ? () => { cells.splice(i, 1); store.set("play", cells); draw(); } : null })));
    };
    const bar = el("div", "cells-bar");
    const add = el("button", "btn", "+ Add cell"), all = el("button", "btn run", "▶ Run all"), rs = el("button", "btn", "↻ Restart Python");
    add.onclick = () => { cells.push(""); store.set("play", cells); draw(); };
    all.onclick = () => list.querySelectorAll(".btn.run").forEach((b) => b.click());
    rs.onclick = () => { Py.restart(); toast("Python restarted: variables cleared"); };
    bar.append(add, all, rs); p.append(bar, list); draw();
    return p;
  }

  const OFFLINE_PKGS = ["numpy", "pandas", "matplotlib", "micropip", "sqlite3", "tzdata", "pyyaml", "beautifulsoup4", "lxml", "jinja2", "openpyxl", "xlsxwriter", "pypdf", "python-docx", "pydantic", "sqlalchemy", "requests", "seaborn", "altair"];
  function settingsPage() {
    const p = el("div");
    p.appendChild(el("h1", "", "Offline & settings"));
    const c1 = el("div", "card"); c1.style.padding = "16px";
    c1.innerHTML = "<h2>1 · Make everything work offline</h2>" + md("The app itself saves automatically the first time you open it. The **Python engine** (about 10 MB) and the **libraries** (pandas, numpy, matplotlib… about 60–100 MB) are saved the first time they are used.\n\nPress the button once while you have internet, wait for it to finish, and you are done: it will work with Wi‑Fi off, on your phone and on your laptop. Do this on each device.");
    const status = el("p", "mt", ""), btn = el("button", "btn run", "⬇ Save Python + libraries for offline");
    btn.onclick = async () => {
      btn.disabled = true; status.textContent = "Working… keep this page open. It can take a few minutes.";
      Py.onState = (s, l) => { if (btn.disabled) status.textContent = l; };
      const ok = await Py.preload(OFFLINE_PKGS); Py.onState = null; btn.disabled = false;
      const miss = (Py.missed || []);
      status.textContent = ok ? "✅ Saved. You can go offline now." + (miss.length ? " (Not available in this Python build: " + miss.join(", ") + ")" : "") : "❌ Could not download. Check your internet and try again.";
      est();
    };
    const estEl = el("p", "mt", "");
    const est = () => { try { navigator.storage.estimate().then((e) => { estEl.textContent = "Stored on this device: " + (e.usage / 1048576).toFixed(0) + " MB (browser allows up to " + (e.quota / 1048576).toFixed(0) + " MB)."; }); } catch (e) {} };
    est(); c1.append(btn, status, estEl); p.appendChild(c1);

    const c2 = el("div", "card"); c2.style.padding = "16px";
    c2.innerHTML = "<h2>2 · Install it like an app</h2>" + md("- **Android (Chrome):** menu ⋮ → *Install app* / *Add to Home screen*.\n- **iPhone (Safari):** Share → *Add to Home Screen*.\n- **Laptop (Chrome/Edge):** the install icon at the right of the address bar.\n\nInstalled apps are also less likely to have their saved data cleared by the browser.");
    const keep = el("button", "btn", "Ask the browser to keep my data"); keep.onclick = async () => { try { toast((await navigator.storage.persist()) ? "Granted: data will be kept" : "Browser said no (installing the app helps)"); } catch (e) { toast("Not supported here"); } };
    c2.appendChild(keep); p.appendChild(c2);

    const c3 = el("div", "card"); c3.style.padding = "16px";
    c3.innerHTML = "<h2>3 · Your data</h2>" + md("Progress, notes you typed and notebook cells live in this browser only. Export a backup to move it to another device.");
    const ex = el("button", "btn", "Export backup"), im = el("button", "btn", "Import backup"), rst = el("button", "btn", "Reset everything"), rpy = el("button", "btn", "↻ Restart Python"), upd = el("button", "btn", "Check for app update");
    ex.onclick = () => { const b = new Blob([JSON.stringify(store.all())], { type: "application/json" }), a = el("a"); a.href = URL.createObjectURL(b); a.download = "pocket-python-backup.json"; a.click(); };
    im.onclick = () => { const f = el("input"); f.type = "file"; f.accept = ".json"; f.onchange = () => f.files[0].text().then((t) => { try { const o = JSON.parse(t); Object.keys(o).forEach((k) => k.startsWith("pp:") && localStorage.setItem(k, o[k])); toast("Imported"); location.reload(); } catch (e) { toast("That file is not a backup"); } }); f.click(); };
    rst.onclick = () => { if (confirm("Erase all progress and your saved code on this device?")) { Object.keys(store.all()).forEach((k) => localStorage.removeItem(k)); location.hash = "#/"; location.reload(); } };
    rpy.onclick = () => { Py.restart(); toast("Python restarted"); };
    upd.onclick = async () => { try { const r = await navigator.serviceWorker.getRegistration(); await r.update(); toast("Checked. Reload to use the newest version."); } catch (e) { toast("Offline or not installed"); } };
    const r = el("div", "cells-bar"); r.append(ex, im, rpy, upd, rst); c3.appendChild(r); p.appendChild(c3);

    const cd = el("div", "card"); cd.style.padding = "16px";
    cd.innerHTML = "<h2>Self-test: why isn't Python / Install working?</h2>" + md("Press the button and read each line. A ❌ tells you exactly what to fix.");
    const dOut = el("pre", "out"); dOut.style.whiteSpace = "pre-wrap";
    const dBtn = el("button", "btn run", "Run self-test");
    dBtn.onclick = async () => {
      const L = []; const add = (ok, t) => { L.push((ok ? "✅ " : "❌ ") + t); dOut.textContent = L.join("\n"); };
      dOut.textContent = "Testing…";
      add(location.protocol === "https:" || location.hostname === "localhost", "Address: " + location.origin + (location.protocol === "file:" ? "  ← opened from a file. Use your https://…github.io link." : ""));
      add("serviceWorker" in navigator, "Service worker support (needed for offline + Install)");
      try { const r = await navigator.serviceWorker.getRegistration(); add(!!(r && r.active), r && r.active ? "Offline helper is active" : "Offline helper not active yet: reload the page once while online"); } catch (e) { add(false, "Offline helper error: " + e.message); }
      add(window.matchMedia("(display-mode: standalone)").matches, "Running as an installed app (❌ is fine if you're in a browser tab)");
      try { new Worker("worker.js").terminate(); add(true, "Python worker can start"); } catch (e) { add(false, "Python worker blocked: " + e.message); }
      try { const r = await fetch("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js", { method: "HEAD" }); add(r.ok, "Python engine download address reachable (HTTP " + r.status + ")"); }
      catch (e) { add(false, "Cannot reach cdn.jsdelivr.net (no internet, ad-blocker, school/office firewall, or VPN): " + e.message); }
      try { const c = await caches.keys(); let n = 0; for (const k of c) n += (await (await caches.open(k)).keys()).length; add(n > 40, "Saved files for offline: " + n + (n > 40 ? "" : " (Python engine not saved yet: run one Python cell while online)")); } catch (e) { add(false, "Cache storage error: " + e.message); }
    };
    cd.append(dBtn, dOut); p.appendChild(cd);

    const c4 = el("div", "card"); c4.style.padding = "16px";
    c4.innerHTML = "<h2>4 · What cannot run in a browser</h2>" + md("Browser Python is real CPython, so the whole standard library and many libraries (pandas, NumPy, Matplotlib, SQLAlchemy, Jinja2, openpyxl…) work. Things that need a real operating system or server — real network calls, controlling Chrome (Playwright/Selenium), running web servers (Streamlit/Dash), schedulers, Airflow/Prefect — are taught in **study mode**: you read and understand them, and run them on a computer later.");
    p.appendChild(c4);
    return p;
  }

  /* ---------- sidebar ---------- */
  function buildNav() {
    const q = $("#search").value.trim().toLowerCase(), nav = $("#nav"), d = done(), cur = location.hash;
    nav.innerHTML = "";
    const add = (l) => { const a = el("a", "nv" + (cur === "#/l/" + l.id ? " on" : ""), '<span class="tick">' + (d[l.id] ? "✓" : "") + "</span><span>" + esc(l.t) + "</span>"); a.href = "#/l/" + l.id; nav.appendChild(a); };
    const fixed = [["#/", "🏠 Home"], ["#/play", "📓 Notebook"], ["#/settings", "⚙️ Offline & settings"]];
    if (!q) fixed.forEach(([h, t]) => { const a = el("a", "nv" + (cur === h ? " on" : ""), "<span>" + t + "</span>"); a.href = h; nav.appendChild(a); });
    if (q) { const hits = LESSONS.filter((l) => q.split(/\s+/).every((w) => l._s.includes(w))); nav.appendChild(el("div", "mod", hits.length + " result" + (hits.length === 1 ? "" : "s"))); hits.forEach(add); return; }
    MODS.forEach((m) => { const ls = LESSONS.filter((l) => l.mod === m.id); if (!ls.length) return; nav.appendChild(el("div", "mod", esc(m.icon + " " + m.title))); ls.forEach(add); });
  }
  $("#search").addEventListener("input", debounce(buildNav, 120));
  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("menu"));
  $("#scrim").addEventListener("click", () => document.body.classList.remove("menu"));
  $("#nav").addEventListener("click", (e) => { if (e.target.closest("a")) document.body.classList.remove("menu"); });

  /* ---------- theme ---------- */
  function setTheme(t) { document.documentElement.dataset.theme = t; const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === "light" ? "#f6f7fb" : "#0f1420"; }
  setTheme(store.get("theme", matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  $("#themeBtn").addEventListener("click", () => { const t = document.documentElement.dataset.theme === "light" ? "dark" : "light"; store.set("theme", t); setTheme(t); });

  /* ---------- router + remembering where you were ---------- */
  let routeKey = "";
  const saveScroll = debounce(() => { if (!routeKey) return; const s = store.get("scroll", {}); s[routeKey] = Math.round(window.scrollY); store.set("scroll", s); }, 250);
  window.addEventListener("scroll", saveScroll, { passive: true });
  window.addEventListener("pagehide", () => { saveScroll(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) saveScroll(); });

  function route() {
    const h = location.hash || "#/", main = $("#main");
    routeKey = ""; let page;
    if (h.startsWith("#/l/") && byId[h.slice(4)]) { page = lessonPage(byId[h.slice(4)]); store.set("last", h); document.title = byId[h.slice(4)].t + " · Pocket Python"; }
    else if (h === "#/play") { page = playPage(); store.set("last", h); document.title = "Notebook · Pocket Python"; }
    else if (h === "#/settings") { page = settingsPage(); document.title = "Settings · Pocket Python"; }
    else { page = homePage(); document.title = "Pocket Python"; }
    main.innerHTML = "";
    if (location.protocol === "file:") main.appendChild(el("div", "note", "⚠️ <b>You opened this from a file on your device.</b> Chrome blocks Python and the Install button this way. Put the folder on GitHub Pages and open the <b>https://…github.io/…</b> link instead (steps in README.md). Lessons can still be read here."));
    main.appendChild(page);
    const y = store.get("scroll", {})[h] || 0;
    requestAnimationFrame(() => { window.scrollTo(0, y); routeKey = h; });
    buildNav();
  }
  window.addEventListener("hashchange", () => { document.body.classList.remove("menu"); route(); });

  /* ---------- boot ---------- */
  buildSymbar();
  if (!location.hash) { const last = store.get("last", null); if (last) history.replaceState(null, "", last); }
  route();
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {});
  window.__pp = { Py, LESSONS, store };
})();

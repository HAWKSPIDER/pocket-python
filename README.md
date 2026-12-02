# Pocket Python

An offline Python lab for your phone and laptop: 40 lessons, a notebook, and an editor with a symbol bar above the keyboard. Each lesson answers: *why does it exist, in simple words, in the words of the docs (with a decoder), key tools one by one, industry use, runnable examples, common errors, practice, quiz.*

## Put it on GitHub (5 minutes)

1. Create a new **public** repository on GitHub (e.g. `pocket-python`).
2. Upload **every file in this folder**. There are no sub-folders: all 13 files sit next to `index.html`. On a computer: *Add file → Upload files* and drag all of them in. On a phone, open github.com in the browser's *Desktop site* mode and upload the files; or do it from a laptop. If `.nojekyll` is skipped, that is OK.
3. Repo → **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
4. After a minute your app is at `https://<your-username>.github.io/pocket-python/`.

## Make it work offline (do once per device)

1. Open the link on the device **while online**.
2. Go to **⚙️ Offline & settings → "Save Python + libraries for offline"** and wait until it says ✅ (about 60–100 MB).
3. Install it: Chrome/Edge → install icon in the address bar; Android Chrome → ⋮ → *Install app*; iPhone Safari → Share → *Add to Home Screen*.
4. Turn Wi‑Fi off and open it. Everything works, including running Python.

You never need to update it. If you do edit it later, the app refreshes itself quietly whenever it is online.

## How it works
- Python runs in your browser via **Pyodide** (real CPython compiled to WebAssembly) inside a Web Worker, so the page never freezes. The engine is fetched from the jsDelivr CDN **once**, then cached by the service worker (`sw.js`) for offline use.
- Your progress (last lesson, scroll position, which sections are open, your edited code, quiz answers, notebook cells) is saved in the browser's `localStorage`. Refreshing returns you to where you were. Use *Export backup* to move it between devices.
- Files: `index.html`, `app.js` (UI + editor), `lessons.js` (all lessons), `worker.js` + `boot.py` (Python runner), `sw.js` (offline).

## Add or change lessons
Open `lessons.js` and copy an `L({ ... })` block. Fields: `id, mod, t, tag, why, plain, docs, terms, fns, ind, ex, err, pr, quiz`. Use `r` + backticks for code so backslashes stay literal.

## Honest limits
- Browser Python can't start programs, open real network connections, or run servers. Lessons for `subprocess`, `requests/httpx` network calls, Scrapy, Playwright/Selenium, Streamlit/Dash, SMTP, Airflow/Prefect are marked **Study mode / Partly runnable**: you read and understand them here, then run them on a computer.
- Some libraries may be missing from the Pyodide build (e.g. Polars, DuckDB, Plotly). The app shows a friendly hint instead of a confusing error.
- Browsers can clear saved data if the device is very low on storage; installing the app and pressing *Ask the browser to keep my data* reduces that risk. The first-time download needs internet.
- `input()` can't prompt in the notebook: put the value in a variable instead.

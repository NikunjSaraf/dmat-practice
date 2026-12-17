# dMAT Practice Room

A personal, timed dMAT exam simulator. Plain static HTML — no build step, no server, no account.

**Live:** https://nikunjsaraf.github.io/dmat-practice/

## What it does

- **Full mock** in the real order and clock: Figure Sequences, Mathematical Equations and
  Latin Squares (25 minutes each), a 30-minute break, then 90 minutes of General Academic.
- **Section drills** at exam pace (75 s per Core question, ~10 min per GA passage).
- **Latin squares trainer** with step-by-step hints.
- **Results** with an estimated 0–200 score per module, a total out of 400 and a percentile.
- Questions are generated from the mock number, so mocks 1–60 are stable and repeatable.

## On your phone

Open the live link, then **Add to Home Screen**. It installs as an app and works offline
after the first visit (`sw.js` caches the shell).

## Where your data lives

Attempt history and Latin-square stats are kept in the browser's `localStorage` on each
device. Nothing is uploaded, and history does **not** sync between your phone and laptop.
Clearing site data clears your history.

## Layout

```
index.html        page shell and the <script> list
css/app.css       all styling
js/app.js         views, exam runner, scoring, storage
js/core/*.js      Figure Sequence, Equation and Latin Square generators
js/ga/*.js        one General Academic passage generator per topic
js/ga-core.js     shared GA helpers and the passage registry
js/formulas.js    the formula sheet
sw.js             offline cache
```

## Editing

After changing any file, bump `CACHE` in `sw.js` so installed devices pick the new
version up. If you add or remove a file, regenerate the `SHELL` list too, or it will not
be available offline:

```sh
python3 - <<'EOF'
import os, re, io
skip = {'sw.js', 'README.md', '.gitignore', '.nojekyll'}
files = sorted(
    os.path.relpath(os.path.join(r, n), '.')
    for r, d, ns in os.walk('.') if '.git' not in r
    for n in ns
    if os.path.relpath(os.path.join(r, n), '.') not in skip
)
shell = "const SHELL = [\n  './',\n" + "".join(f"  './{f}',\n" for f in files)
s = io.open('sw.js', encoding='utf-8').read()
io.open('sw.js', 'w', encoding='utf-8').write(
    re.sub(r"const SHELL = \[.*?\];", shell.rstrip(',\n') + "\n];", s, flags=re.S))
EOF
```

## Caveat

Scores and percentiles are estimates. The real conversion depends on everyone sitting the
exam and is not published.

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

## Editing

Everything is in `index.html`. After changing it, bump `CACHE` in `sw.js` so installed
devices pick up the new version.

## Caveat

Scores and percentiles are estimates. The real conversion depends on everyone sitting the
exam and is not published.

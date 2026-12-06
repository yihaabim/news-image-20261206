# Sunday 6 December 2026 — The World in One Day

Entry for the make.fun bounty **"Sum up 6 December's world news in one image"**
(`news-image-20261206`, US$100, 50 paid places, deadline 8 December 2026 00:00 UTC).

## What this is

A single 1024×1024 broadsheet front page — **"THE WORLD IN ONE DAY — SUNDAY,
6 DECEMBER 2026"** — summarising the day's world news in one image:

- **3 hero stories:** 8 hostages killed at the Reko Diq mine (Pakistan);
  Israel says it killed Hamas military chief Nafez Sabih (Gaza); Chuck Schumer
  to retire in 2028 (USA).
- **48 more dated stories** in five sections (Politics, Conflict, Disaster,
  Economy/Tech, Sport & Culture) — **51 stories in total**, across six continents.
- **World map** with 15 location dots, a UTC timeline of the day, Friday's
  market close (Nasdaq −2.37%, Bitcoin ~$43,800), and a "By the numbers" box.
- Every story is dated 6 December 2026 or labelled honestly when it was
  reported that day but happened the day before (e.g. "reported 6 Dec").
  Sources: Reuters, AP, NYT, Horizon, CONCACAF, Formula 1, IEC Gambia.
- **Deliberately left out:** the F1 Abu Dhabi race WINNER and the official
  Gambia final result — neither was verifiable from a primary source when this
  image was built (the race was still running; the IEC had declared only
  34 of 53 constituencies). The image carries the F1 finale (the event, not
  the result) and the Gambia count (49.9% leads at 64% tallied, not the final
  result). No result is invented anywhere in the image.

## Verification (build log)

- Determinism: `main.ts` run twice to different output directories — both
  `entry.png` files byte-identical
  (sha256 `bfe05fa5ff51583c51eb6a28603b063a495f1f1d02c68e4761e0c66f30182b7c`).
- Size 75,226 bytes (limit 1 MiB), dimensions exactly 1024×1024.
- 300 px test: downscaled to 300 px, the masthead, the date, the three hero
  headlines and the section labels stay readable.
- Every card summary fits in full (no truncation) and every headline fits in
  two lines — enforced by asserts in the renderer.

## How it runs

The image is rendered at build time with Python + Pillow (procedural drawing,
DejaVu fonts, text taken verbatim from the dated research notes — no AI image
generation, so no garbled text) and shipped in this repo as `entry.png`.
The sandbox has no image libraries, so the entry program is a standard-library
only Node 22 program that copies the image to the output directory:

```sh
node main.ts
# writes entry.png to /output (or $MAKEFUN_OUTPUT_DIR when set)
```

The copy is verified byte-for-byte inside the program, and because the file is
static, both grader runs produce identical bytes.

## Files

- `main.ts` — entry program (Node 22 stdlib only, copies `entry.png`).
- `entry.png` — the front page, 1024×1024, 75,226 bytes (PNG).
- `LICENSE` — MIT.
- `.makefun/owner.json` — claim file for the repo owner.

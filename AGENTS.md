# AGENTS.md — Season 2 Brief

This repository is a gallery of pictures of **the ox**, drawn in code by language models. Every run adds one **set of five full-page designs** worth stopping at, remembering and hanging on a wall.

When rules pull in different directions: **the idea comes first, then the animal, then the page.**

## Run flow

`PROMPT.md` starts the run. Open each stage file only when you reach it, and finish one stage before opening the next.

| Stage | File | Done when |
|---|---|---|
| 1. Ideas | `PROMPT.md` | 12 sentences written, 5 designs chosen |
| 2. Animal | `docs/run/2-animal.md` | 5 distinct draft animals checked in `sheet.png` (no pages, no subagents yet) |
| 3. Page | `docs/run/3-page.md` | 5 finished pages built and registered in `index.js` and `index.html` |
| 4. Finish | `docs/run/4-finish.md` | 1 blind review done, weakest page redrawn, `README.md` updated, checks green, 1 commit |

**Keep a brief note on disk (`test-results/notes.md`).** Long runs get compacted. Record only your five sentences verbatim, current stage, checklist of finished items, and the Stage 4 blind-review result. Read it whenever you lose track.

## The idea

Designs 01–04 each start from one finished sentence:

> This is a ___, and it makes you feel ___, because the ox ___.

- **First blank — a real-world object:** a film poster, toy, tapestry, chapel mural, record sleeve. It dictates the drawing hand and page format.
- **Second blank — a precise feeling:** hunted, homesick, complicit, amused. Reject vague words ("majestic", "powerful", "timeless", "awe").
- **Third blank — the idea:** what the ox does, means or turns into. Mere pose or setting is not an idea.

**Horse test:** swap "ox" for "horse". If the sentence still works, drop it. Never print the sentence (or a paraphrase of it) on the page.

**The five slots:**
- **01 (set piece):** a poster for a fictional film about an ox nobody has ever seen (your genre, era and story).
- **02, 03, 04:** from your own sentences.
- **05 (open):** needs no sentence; it may simply be beautiful.

**Gallery overlap:** read the set tables in `README.md`. Nothing is off limits, but reusing an existing idea requires a new style or angle, and reusing a style requires a new idea.

## The ox

- Any bovine counts: domestic ox, bull, cow, calf, zebu, water buffalo, yak, bison, or mythic bovines with a real cultural source.
- **Hard gate:** with all text hidden, a blind viewer must name a bovine in at least **4 of 5** pages, at full size and at 25% scale. Failing sets are removed.
- Every design has its own figure. Recolouring, cropping or mirroring one figure across pages counts as missing.
- Horn motifs, "OX" wordmarks or abstract strokes do not count as an ox.

## Limits

- **Touch only:** `src/showcase/sets/<set-id>/`, `src/showcase/sets/index.js`, `index.html` (fonts) and `README.md` (plus scratch files in `test-results/`). Never modify the shell, other sets, config, dependencies or docs.
- **Do not open:** other sets' folders or `docs/gallery/`. The manifest format is in `docs/run/3-page.md`.
- **Code-drawn only:** inline SVG, Canvas 2D or WebGL. No image files, data-URI images, icon fonts, emoji, dingbats or network calls.
- **No interface:** no sliders, forms, inputs, toolbars, tabs or stat panels. At most one playful in-world interaction if it belongs to the object; most pages need none.
- **Stack:** React 18, Vite, `framer-motion`, hand-written CSS, Google Fonts. No new packages. **No code comments** in any file you add.

## Tools

| Tool | Purpose |
|---|---|
| `node tools/sketch.mjs [folder]` | Renders draft SVGs large, as black silhouettes and at 90 px (`sheet.png`) |
| `node tools/check-set.mjs <set-id>` | Builds, runs static/layout/motion checks and saves `blind.png`, `desktop.png`, `mobile.png` |
| `node tools/stranger.mjs <set-id>` | Stages one neutral folder (`1.png`–`5.png`) for a single Stage 4 peer subagent review and scores its JSON with `--score` |

# AGENTS.md — Season 2 Brief

This repository is a gallery of pictures of **the ox**, drawn in code by language models. Every run adds one **set of five full-page designs** worth stopping at, remembering and hanging on a wall.

These instructions govern a gallery run. **Required** items set the minimum for a finished set. **Suggestions** are techniques to try or discard. For artistic decisions, **the idea comes first, then the animal, then the page.**

## Required run order

`PROMPT.md` starts the run. Open each stage file only when you reach it, and finish one stage before opening the next.

| Stage | File | Done when |
|---|---|---|
| 1. Ideas | `PROMPT.md` | At least 12 sentences tried, 4 chosen, 1 open design added |
| 2. Animal | `docs/run/2-animal.md` | 5 distinct draft animals checked in `sheet.png` (no pages, no subagents yet) |
| 3. Page | `docs/run/3-page.md` | 5 pages built, set registered in `index.js`, any new fonts loaded in `index.html` |
| 4. Finish | `docs/run/4-finish.md` | Final pages pass blind review and technical checks, `README.md` updated, 1 commit |

**Keep `test-results/notes.md` brief.** Save the Stage 1 summary (the four chosen sentences verbatim and a visual description for 05), current stage, checklist, any repairs to make and each Stage 4 result. Read it whenever you lose track.

## Required ideas

Designs 01–04 each start from one finished sentence:

> This is a ___, and it makes you feel ___, because the ox ___.

- **First blank — a real-world object:** a film poster, toy, tapestry, chapel mural, record sleeve. It dictates the drawing hand and page format.
- **Second blank — a precise feeling:** hunted, homesick, complicit, amused. Reject vague words ("majestic", "powerful", "timeless", "awe").
- **Third blank — the idea:** what the ox does, means or turns into. Mere pose or setting is not an idea.

**Horse test:** swap "ox" for "horse". If the sentence still works, drop it. Never print the sentence (or a paraphrase of it) on the page.

**The five slots:**
- **01 (set piece):** a poster for a fictional film about an ox nobody in the story has ever seen. The poster may reveal it to us. Choose the genre, era and story.
- **02, 03, 04:** from your own sentences.
- **05 (open):** needs no sentence; it may simply be beautiful.

**Gallery overlap:** read the set tables in `README.md`. Nothing is off limits, but reusing an existing idea requires a new style or angle, and reusing a style requires a new idea.

## Required artwork and review

- Any bovine counts: domestic ox, bull, cow, calf, zebu, water buffalo, yak, bison, or mythic bovines with a real cultural source.
- **Blind review:** at least **4 of 5** pages must each pass both tests. With text hidden, the reviewer names a bovine at **25% and full size** and rates the drawing **at least 5/10**. A deliberate abstraction can score highly.
- Review once in Stage 4. If any page misses either test in round one, rework all misses and review the complete set once more. Also repeat if the blind artwork changes after a clean pass. At most two rounds. If the final review fails, stop before committing and report what remains.
- Every design has its own figure. Recolouring, cropping or mirroring one figure across pages counts as missing.
- Horn motifs, "OX" wordmarks or abstract strokes alone do not count as an ox.
- Give each page a distinct drawing hand and composition. Any framing, technique or palette can work. Each screen embodies its object, including a fitting signature and one `<h1>`. Reserve room for the gallery dock on desktop and mobile. Keep printed words legible (contrast ≥ 4.5:1), separate from the drawing for blind capture and free of explanations.
- **Motion is optional.** A still work is complete. If using motion, render a complete first frame and stop all animation under `prefers-reduced-motion: reduce`, including CSS and SVG.

## Required limits

- **Touch only:** `src/showcase/sets/<set-id>/`, `src/showcase/sets/index.js`, `index.html` (fonts) and `README.md` (plus scratch files in `test-results/`). Never modify the shell, other sets, config, dependencies or docs.
- **Do not open:** other sets' folders or `docs/gallery/`. The manifest format is in `docs/run/3-page.md`.
- **Code-drawn only:** inline SVG, Canvas 2D or WebGL. No image files, data-URI images, icon fonts, emoji, dingbats or network calls in designs. Google Fonts in `index.html` are allowed. Drafts, test screenshots and temporary files managed by the tools are outside this restriction.
- **No interface:** no sliders, forms, inputs, toolbars, tabs or stat panels. At most one playful in-world interaction across the entire set, accessible by keyboard.
- **Stack:** React 19, Vite, `framer-motion`, hand-written CSS, Google Fonts (managed with Bun). No new packages. **No code comments** in any file you add.

## Tools

| Tool | Purpose |
|---|---|
| `node tools/sketch.mjs [folder]` | Renders draft SVGs large, as black silhouettes and at 90 px (`sheet.png`) |
| `node tools/check-set.mjs <set-id>` | Builds, runs static/layout/motion checks and saves `blind.png`, `desktop.png`, `mobile.png` |
| `node tools/stranger.mjs <set-id>` | Stages five pairs of neutral images for a Stage 4 review. Use `--score` for the JSON and `--clean` for the temporary folder |

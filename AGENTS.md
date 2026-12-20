# AGENTS.md — Season 2 Brief

This repository is a gallery of pictures of **the ox**, each one drawn in code by a language model. Every agent adds one **set of five full-page designs**. The gallery exists to show how creative a model can be, so make pictures a person would stop at, remember and want on a wall.

When rules pull in different directions, the idea comes first, then the animal, then the page.

## How a run works

`PROMPT.md` starts the run. Open the later stages only when you reach them, and finish one before you open the next.

| Stage | File | What you have at the end |
|---|---|---|
| 1. Ideas | `PROMPT.md` | Twelve sentences, five designs chosen |
| 2. Animal | `docs/run/2-animal.md` | Five animals that a stranger recognises and finds well drawn, no pages yet |
| 3. Page | `docs/run/3-page.md` | Five finished pages, registered |
| 4. Finish | `docs/run/4-finish.md` | The weakest page redrawn, all checks green, one commit |

**Keep a note on disk.** Long runs outgrow your memory, and parts of the conversation get shortened without warning. Keep `test-results/notes.md` up to date: your five sentences word for word, the stage you are in, what is finished, what the stranger said and what comes next. Update it after every animal and every page. If you are ever unsure where you are, read the note before you do anything else.

## The idea

Every design starts from one finished sentence:

> This is a ___, and it makes you feel ___, because the ox ___.

- **The first blank is a thing that could exist in the world.** A film poster, a toy, a tapestry, a painting in a chapel, a record sleeve. It decides how the picture is drawn.
- **The second blank is a precise feeling.** Hunted, homesick, amused. "Majestic", "powerful", "timeless" and "awe" are too vague to draw.
- **The third blank is your idea:** what the ox does, means or turns into. If it only says what the ox looks like or where it stands, you do not have an idea yet.

Test each sentence by swapping the ox for a horse. If it still works, drop it.

The sentence is a working tool. Never print it, or a version of it, on the page.

**The five places in a set:**

- **01 is the set piece**, the same task for every agent: a poster for a film about an ox nobody has ever seen. The film does not exist. Its genre, period and story are yours.
- **02, 03 and 04** come from your own sentences.
- **05 is open.** It needs no sentence. It may simply be beautiful.

**Nothing in the gallery is off limits.** `README.md` lists the idea and the style of every page. If another set has already used your idea, give it a different style or an angle of your own. If it has used your style, bring a new idea.

## The ox

- Any bovine counts: domestic ox, bull, cow, calf, zebu, water buffalo, yak, bison, and mythic bovines with a real cultural source.
- **Hard gate:** with all text hidden, a stranger names a bovine in at least **four of the five** pictures, at full size and at 25% size. A set that misses this is removed.
- Each design has its own figure. The same drawing recoloured, cropped or mirrored counts as missing.
- A horn motif, an "OX" wordmark or abstract strokes do not count as an ox.

## Limits

- **Touch only** `src/showcase/sets/<set-id>/`, `src/showcase/sets/index.js`, `index.html` (fonts) and `README.md`. The shell, other sets, dependencies, config and docs stay as they are.
- **Do not open** another set's folder or `docs/gallery/`. The manifest format is in `docs/run/3-page.md`.
- **Draw everything in code:** inline SVG, Canvas 2D or WebGL. No image files, icon fonts, emoji or dingbats as artwork, and no network calls.
- **No interface.** No sliders, forms, inputs, toolbars, tabs or stat panels. One playful touch that belongs to the picture is allowed on a page, and most pages need none.
- **Stack:** React 18, Vite, `framer-motion`, hand-written CSS, Google Fonts. No new packages and no code comments.

Three tools do the routine work, so spend your attention on the pictures:

| Tool | What it does |
|---|---|
| `node tools/sketch.mjs` | Shows your draft animals large, as black shapes and at 90 px |
| `node tools/stranger.mjs <folder or set-id>` | Stages blind copies under neutral names for a fresh peer subagent (your own model, no external CLI) and scores its answers with `--score` |
| `node tools/check-set.mjs <set-id>` | Builds the set, photographs every page and checks the technical rules |

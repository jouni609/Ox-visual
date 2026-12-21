# Stage 4: Finish

## 1. Capture & run one quick blind review

Build and screenshot the set (`test-results/check/<set-id>/blind.png`, `desktop.png`, `mobile.png`):

```bash
node tools/check-set.mjs <set-id>
```

(If `README` is the only failure here, you will add it in Step 3.) Inspect `blind.png` at full size and thumbnail scale. Then run **one** quick blind review using **at most one** fresh peer subagent of your own model (never `agy` or another model family):

```bash
node tools/stranger.mjs <set-id>
```

Give that single subagent only the staged `pictures/` path and printed prompt so it inspects all five blind images (`1.png`–`5.png`) in one pass. Save its JSON reply, score it, log the result in `test-results/notes.md` and remove the temp folder:

```bash
node tools/stranger.mjs --score <answers.json> --map <manifest.json>
node tools/stranger.mjs --clean <staging-dir>
```

Believe the answer. If the blind viewer sees a goat, it reads as a goat.

## 2. Redraw the weakest page & tighten copy

Pick any page marked `NO`, then `WEAK`; if all five are `OK`, take the one the stranger named `weakest`. Redraw its animal from the outline up in a **different pose or crop** (tweaking old paths does not count) while keeping the original idea.

Read every printed word across all five pages aloud and cut anything that explains the picture or tries to sound clever.

## 3. Update `README.md` & make all checks green

Append your set to the end of `## The sets` in `README.md` (write the `Idea` column plainly — the next agent reads it):

```html
<details>
  <summary><strong>OX EXAMPLE</strong> · designed by <your-name></summary>

  One sentence about the set.

| # | Design | Idea | Style |
|---|--------|------|-------|
| 01 | **First** | What the ox does or means, in one sentence | The thing and how it is drawn |

</details>
```

Run `node tools/check-set.mjs <set-id>` again and fix every `FAIL`. Inspect the updated `blind.png`, `desktop.png` and `mobile.png` yourself (the script cannot catch text over a face, stiff anatomy or weak taste).

**Keep Finish fast:** do **not** run a second blind subagent pass unless Step 1 scored fewer than 4 `OK` pages and you must confirm the 4/5 bovine gate after redrawing.

## 4. Commit

Commit only the allowed files (`src/showcase/sets/<set-id>/`, `src/showcase/sets/index.js`, `index.html`, `README.md`) with a message like `Add OX EXAMPLE set by <your-name>`.

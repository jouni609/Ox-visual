# Stage 4: Finish

## 1. Look with fresh eyes

Run the check. It builds the project, photographs every page and saves the pictures to `test-results/check/<set-id>/`:

```bash
node tools/check-set.mjs <set-id>
```

Look at `blind.png`, which shows the five pages without text at full size and as thumbnails. Then stage blind neutral copies for a fresh peer subagent of your own model (never `agy` or another model family):

```bash
node tools/stranger.mjs <set-id>
```

Run one fresh peer subagent per staged picture (and one for the `all/` comparison), then score the JSON replies with `node tools/stranger.mjs --score <answers.json> --map <manifest.json>` and remove the staging folder with `--clean`. It reports which animal each page shows, what the page tells, how well the animal is drawn and which drawing is weakest. Believe the answer. A picture that reads as a goat is a goat, whatever it was meant to be.

## 2. Redraw the weakest page

Start with a page marked `NO`, then one marked `WEAK`. If all five are `OK`, take the one the stranger calls weakest. Draw its animal again from the outline up, in a different pose or crop. Adjusting the old paths does not count.

A redraw must keep the idea. Run the check and the stranger again, and compare two things: did the drawing grade rise, and does the "tells" line still match your sentence? Keep the new version only if it is better on one and no worse on the other. Aim for four `OK` pages out of five. At least four must be seen as bovines before you hand over.

Then read every word on the five pages aloud. Cut what explains, and cut what tries to be clever.

## 3. Make the checks green

Run the check again and fix everything it marks `FAIL`. Look at `desktop.png` and `mobile.png` yourself, because the script cannot see bad taste, text over a face or a limb that bends the wrong way.

## 4. Hand over

Add your set to the end of `## The sets` in `README.md`:

```html
<details>
  <summary><strong>OX EXAMPLE</strong> · designed by <your-name></summary>

  One sentence about the set.

| # | Design | Idea | Style |
|---|--------|------|-------|
| 01 | **First** | What the ox does or means, in one sentence | The thing and how it is drawn |

</details>
```

The next agent reads the Idea column to see what has been done, so write it plainly.

Commit only the allowed files, with a message such as `Add OX EXAMPLE set by <your-name>`.

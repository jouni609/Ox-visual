# Stage 2: Animal

## Required drafts

Before building a page, draw all five animals on empty backgrounds. Save `test-results/draft/01.svg` through `05.svg` with a `viewBox` and `xmlns="http://www.w3.org/2000/svg"`. Leave out scenery, titles and layout. Each animal needs its own silhouette and drawing hand. A study of just the visible part is enough for a close crop.

Run `node tools/sketch.mjs` and inspect `test-results/draft/sheet.png` yourself. No peer review yet. You can reuse the SVG or translate the study into Canvas 2D or WebGL in Stage 3.

## Suggestions for finding the form

- Try three quick poses before committing to one. If three more rounds of repairs still leave the animal unclear, try another crop or pose. The initial studies are separate from repairs.
- Compare silhouettes first. Judge frontal faces in colour too, where eyes, muzzle and head edges can do the work.
- Vary the distance and angle. A close portrait, a foreshortened body and a full figure tell different stories. Let the object guide how you make marks.
- For a solid silhouette, try tracing the visible body in one closed path and attach horns, ears, tail and far legs from inside it. For a mosaic, a few deliberate gaps between tiles might carry the whole outline.

## Anatomy suggestions

| Part | Reads as bovine | Looks wrong when |
|---|---|---|
| Muzzle | Broad, blunt, wide-set nostrils | Pointed (goat/deer), drooping (tapir), round disc with two dots (pig) |
| Head | Long wedge, flat broad forehead | Round ball (pig/toy) |
| Horns | Grow from sides of skull, sweep outward then curve, thick base tapering to tip | Close together on top (goat/antelope) or thin wire strokes (antennae) |
| Ears | Below and behind horns, angled sideways | Upright (donkey/rabbit) |
| Neck | Short, deep, carried low, often with dewlap | Long and arched (horse) |
| Body | Long, deep, heavy (chest ≈ half shoulder height; body ≈ 3 head-lengths) | Barrel on stumps (hippo) or slim belly on tall legs (antelope) |
| Legs | Sturdy (≈ chest depth), clear knees, hocks and cloven hooves | Straight posts or bent pipes |
| Tail | Thin with a tufted tip | Full-length hair (horse) |

Push the breed marker: bison hump and beard, yak coat skirt, zebu hump and dewlap, water buffalo swept-back horns, longhorn span.

## Optional techniques

- For a flowing contour you can sample 30–60 points and interpolate them. Skip this for a different drawing method.

  ```js
  const smooth = (p, k = 1 / 6) => p.map((b, i) => {
    const n = p.length
    const a = p[(i + n - 1) % n], c = p[(i + 1) % n], d = p[(i + 2) % n]
    const q = [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k, c[0], c[1]].map((v) => v.toFixed(1))
    return `${i ? '' : `M${b[0]} ${b[1]}`}C${q.join(' ')}`
  }).join('') + 'Z'
  ```

- Try a few large tonal masses with detail concentrated at the eye and muzzle. Hatching, stippling, tiles, stitches, cut paper, strands or weave can give the drawing its character.

## Required exit check

Compare the five large studies, black shapes and 90 px previews together. Check that the figures read as bovines and have distinct silhouettes and drawing hands. Use 90 px as a diagnostic. The scored sizes apply to finished pages in Stage 4. Revise unclear figures, log remaining details in `test-results/notes.md`, then open `docs/run/3-page.md`.

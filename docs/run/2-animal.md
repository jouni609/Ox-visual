# Stage 2: Animal

Draft all five animals on an empty background before building any page. No titles, layout or scenery yet — a weak figure carried into Stage 3 stays weak at the end.

## Workflow

Draft each animal as `test-results/draft/01.svg` to `05.svg` (`viewBox`, `xmlns="http://www.w3.org/2000/svg"`, no background) so `sketch.mjs` can render it. On the page you may reuse the SVG directly or carry the same form into Canvas 2D / WebGL. Finish one animal at a time, hardest last.

For each animal:
1. **Test 3 rough poses** as simple silhouettes and keep the one that tells your idea. A lowered head, turned neck or dynamic leap carries more story than a stiff side-on stance.
2. **Draw one continuous body outline:** back, rump, near legs, belly, chest, neck and head in a single closed path. Attach horns, ears, tail and far legs separately, starting inside the body. Avoid assembling balls, boxes and straight posts.
3. **Check `sheet.png`** via `node tools/sketch.mjs` (shows each SVG large, as a black silhouette and at 90 px). Judge silhouettes first; judge head-on views in colour with eyes, muzzle and head edges drawn.
4. **Stop repairing after 3 tries.** If it still reads poorly in `sheet.png`, switch pose or crop instead of nudging old paths.

**Do not launch peer subagents in Stage 2.** Keep sketching fast and save the single blind review for Stage 4.

## Variety across the five

- **Five different drawing hands.** The object from Stage 1 dictates line, shading, texture and simplification. Five pages using the same vector outline + soft gradient style reads as one design.
- **At most two** animals stand or walk in plain side view.
- **Vary the framing, don't hide behind busts.** Cropping to head-and-shoulders can save a tough pose, but head-only figures cap legibility — include credible full- or three-quarter-body figures too.

## Bovine anatomy cues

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

## Drawing craft

- **Think in points, not hand-typed curves.** List 30–60 outline points and generate the closed curve in code:

  ```js
  const smooth = (p, k = 1 / 6) => p.map((b, i) => {
    const n = p.length
    const a = p[(i + n - 1) % n], c = p[(i + 1) % n], d = p[(i + 2) % n]
    const q = [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k, c[0], c[1]].map((v) => v.toFixed(1))
    return `${i ? '' : `M${b[0]} ${b[1]}`}C${q.join(' ')}`
  }).join('') + 'Z'
  ```

- **Work in masses:** one silhouette, 2–3 large tonal planes, then sharp detail at the eye and muzzle.
- **Let code fill strong outlines:** directional hatching, stippling, tiles, stitches, cut paper, strands or weave beat fifty uncertain highlight paths.
- **Maintain ≥ 3:1 contrast** between the figure and its local background all the way round.

## Exit check

Inspect all five together in `test-results/draft/sheet.png`. Confirm no two share the same silhouette or drawing hand and all read at 90 px. Log any spots to tighten in `test-results/notes.md`, then open `docs/run/3-page.md`.

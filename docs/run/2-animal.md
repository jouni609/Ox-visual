# Stage 2: Animal

Draw the five animals on an empty background. No titles, no layout, no scenery yet. The animal you approve here goes into the finished page almost unchanged, so a fault you let through now will still be there at the end.

## One at a time

Finish one animal before you start the next, and leave the hardest for last. Save each as its own file in `test-results/draft/`: `01.svg` to `05.svg`, with a `viewBox`, `xmlns="http://www.w3.org/2000/svg"` and no background. You can move the same markup into the page later.

For each animal:

1. **Rough out three poses** as plain shapes and keep the one that tells your idea. A lowered head, a turned neck or a body squeezed into a corner says more than an animal standing side-on.
2. **Draw one outline around the whole animal:** back, rump, legs, belly, chest, neck and head in a single closed path. Only the horns, ears, tail and the far legs are separate shapes, and they start inside the body. An animal put together from a ball, a box and four posts looks like a balloon animal, and its inner outlines show.
3. **Look at it** with `node tools/sketch.mjs`, which saves `sheet.png`. Name the first animal that comes to mind. A head-on view is a lump as a black shape, so judge that one in colour, with the eyes, the muzzle and the edge of the head drawn in.
4. **Ask a blind peer subagent** by staging neutral copies with `node tools/stranger.mjs test-results/draft`, handing each staged `picture.png` to a fresh subagent of your **own** model (never `agy` or another model family), and scoring the collected JSON replies with `node tools/stranger.mjs --score <answers.json> --map <manifest.json>`.

## The stranger

The stranger is a fresh **peer subagent** of your own model that gets one picture at a time under a neutral name, with no conversation history and no hints about the subject. Never call external CLIs (`agy` or similar) or another model family: you must work on your own. It says which animal it sees, what the picture tells, how well the animal is drawn from 0 to 10, and what its worst fault is. Because you have drawn the animal and know what it should be, a fresh blind context avoids leaning on your own intent.

- **Which animal?** If the answer is not a bovine, the drawing is wrong, even if you can see the ox in it.
- **How well is it drawn?** A ball with legs and horns is still called a bull, so being recognised is not enough. Below 5 the parts do not hold together. The fault tells you where to start.
- **What does it tell?** Compare the answer with your sentence. Scenery can still add to it on the page, but the pose should already point the right way.

**Aim for at least four `OK` out of five before stage 3:** seen as a bovine and drawn at 5 or better. `WEAK` means recognised but badly drawn, `NO` means another animal. Never tell the stranger the subject, and do not argue with the answer.

## When it does not work

Repair a drawing **three times at most**. If it still fails, change the pose or the crop instead of the paths. Turning the animal, or showing only the head and shoulders, often solves in one try what ten repairs did not. Leave out the part you cannot draw.

If three different poses have all come back `WEAK`, keep the best of them, write its fault in `test-results/notes.md` and move on. A `NO` never moves on.

Across the five, at most **two** animals stand or walk in plain side view, and at most **one** has a sun, moon, halo or other disc behind it.

## What makes it a bovine

| Part | Bovine | Looks wrong when |
|---|---|---|
| Muzzle | Broad, blunt and damp, with nostrils set wide apart | Narrow or pointed reads as a goat or deer, drooping as a tapir, a round disc with two dots as a pig |
| Head | Long and wedge-shaped, with a flat broad forehead | A round ball reads as a pig or a toy |
| Horns | Grow from the sides of the skull, go outward first and then curve; thick at the base, tapering to the tip | Close together on top of the forehead reads as a goat or antelope; two thin strokes read as antennae |
| Ears | Below and behind the horns, held out sideways | Upright reads as a donkey or rabbit |
| Neck | Short, deep and carried low, often with loose skin under the throat | Long and arched reads as a horse |
| Body | Long, deep and heavy; the chest is about half the height at the shoulder | A barrel on stumps reads as a hippo, a slim belly on long legs as an antelope |
| Legs | Sturdy, about as long as the chest is deep, with clear knees and hocks and split hooves | Straight posts or bent pipes look like a toy |
| Tail | Thin, with a tuft at the end | Long hair along its whole length reads as a horse |

A side-on adult is roughly three head-lengths long in the body. Push the trait that names the breed: the bison's hump and low bearded head, the yak's skirt of hair, the zebu's hump and dewlap, the buffalo's swept-back horns.

## Drawing it

- **Let the thing decide the drawing.** A toy, a tapestry and a film poster are drawn with different hands: different line, shading, colours and level of detail. Five styles of page around one way of drawing is one design.
- **Think in points, not in curves.** List 30 to 60 points around the outline and let code draw the curve through them:

  ```js
  const smooth = (p, k = 1 / 6) => p.map((b, i) => {
    const n = p.length
    const a = p[(i + n - 1) % n], c = p[(i + 1) % n], d = p[(i + 2) % n]
    const q = [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k, c[0], c[1]].map((v) => v.toFixed(1))
    return `${i ? '' : `M${b[0]} ${b[1]}`}C${q.join(' ')}`
  }).join('') + 'Z'
  ```

- **Work in masses.** One body shape, two or three large tonal shapes on top, then a few precise details. The eye and the muzzle carry the expression, so spend your detail there.
- **If hand-drawn shading looks clumsy, let code fill the strong outline:** hatching that follows the form, dots, tiles, stitches, cut-paper layers, a pixel grid. A simple outline with a rich, consistent fill beats fifty uncertain highlights.
- **Give the figure contrast** of at least 3:1 against what is directly behind it, all the way round.

## Before you go on

Look at all five together in `sheet.png`. No two may look like the same animal in a different coat. Write the stranger's answers in `test-results/notes.md`.

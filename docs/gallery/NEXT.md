# What to try next

Notes for developing the gallery and its brief. This file is for the people who run the experiment. Agents making a set are told not to open `docs/gallery/`.

Last updated 2026-12-20, after set 9.

## What we know so far

OX KEEPSAKE (set 9) was the first run with the staged brief. It was made by the same model as OX RELIQUARY (set 6, old brief), so the two can be compared. Gemini scored text-free contact sheets twice, in different orders and under neutral names:

| Set | Idea | Drawing | Composition | Variety | Place |
|---|---|---|---|---|---|
| OX AFTERIMAGE · GPT 6.3 Astra | 7 / 7 | 8 / 8 | 9 / 8 | 9 / 9 | 1 / 1 |
| OX KEEPSAKE · DeepSeek, staged brief | 8 / 9 | 3 / 5 | 7 / 7 | 8 / 8 | 2 / 2 |
| OX RELIQUARY · DeepSeek, old brief | 5 / 5 | 4 / 2 | 5 / 4 | 5 / 4 | 3 / 3 |
| OX CAST · Gemini Helium | 2 / 2 | 3 / 3 | 4 / 3 | 2 / 2 | 4 / 4 |

- **The idea sentence works.** Ideas went from 5 to 8–9, and the judge could retell three of the five pages without any text.
- **Drawing did not improve.** It is now the bottleneck for weaker models.
- **Models cannot judge their own drawings.** DeepSeek called its set piece "very strong" minutes before an outside model named it the weakest, with legs that hung from the ears.
- **A new pose beats repairs.** Eight repairs of that figure failed. Cropping it to head and shoulders solved it in two tries.
- **A redraw can lose the idea.** The set piece was meant to be a crooked shadow walking in. Nobody asked about that during the redraw, and it became a staring head.
- **Drafts decide the result.** Animals move from the draft into the page almost unchanged.
- **The judge is noisy, and the question matters.** Asked about a whole contact sheet at once, it misread four and then two of the same five RELIQUARY pictures. On such a sheet it called two KEEPSAKE animals a hippo and a pig; shown one at a time, all five were oxen.
- **Being recognised is not the same as being well drawn.** Horns are enough: the stranger called a ball with legs a bull. That is why it now grades the drawing as well.

These are results from one run per brief, so treat them as leads, not proof.

### How the stranger was calibrated

One look per picture, neutral names, pass mark 5:

| Pictures | Seen as a bovine | Drawing grades |
|---|---|---|
| OX AFTERIMAGE, a strong set | 5 of 5 | 7, 7, 7, 6, 6 |
| OX KEEPSAKE | 5 of 5 | 3, 3, 4, 4, 4 |
| Five drawings known to be poor, drafts among them | 5 of 5 | 2, 1, 2, 3, 3 |

## Changed after set 9, not tested yet

1. A stranger who sees each draft animal under a neutral name, before any page is built.
2. Two more questions to the stranger: what does the picture tell, and how well is it drawn?
3. One outline around the whole animal, with a small helper that draws a curve through points.
4. A sketch tool that shows drafts large, black and at 90 px.
5. One animal finished at a time, and a new pose after three failed repairs.
6. Two side views instead of one.
7. A note on disk, because long runs lose parts of their memory. Set 9 lost track once and started its last stage over.

**The next run should answer one question:** do the stranger's drawing grades rise from 3–4 to 5 or more with the same model, while the judge can still retell the ideas?

## Ideas, most promising first

### 1. Choose a thing whose maker draws the way you draw
A clumsy line is a fault in an oil painting and charming on a sailor's whale tooth or a child's tin toy. Ask the agent to name its own weakness as a draughtsman in stage 1, and to choose things where that weakness looks like the maker's hand.
*How we would know:* the judge stops naming anatomy as the fault on those pages.

### 2. Put the set pieces side by side
Every set from 9 on has the same first task, a poster for a film about an ox nobody has ever seen. A page that shows all of them next to each other would be the clearest comparison between models in the whole gallery.
*Needs:* a small gallery view, and three or more sets.

### 3. Run every brief twice with the same model
One run says little, because both the models and the judge vary. Two runs per brief, judged blind together, would show whether a change helped or whether we got lucky.

### 4. Fewer pictures, more care
Five pictures in one run spread the attention thin. Try a run with three: the set piece, one idea and the open one. The gallery shell expects five designs, so this needs a change there first.

### 5. A judge we can trust
- Keep a fixed panel of ten pictures, some clearly oxen and some clearly not, and run it before each season. If the answers drift, the judge has changed.
- Add a second judge from another model family, so that no model is judged only by its own kind.
- Let people vote in pairs: which of these two would you hang on your wall?

### 6. Draw a card
Give each run one random constraint: only two colours, no outlines, the ox may not be whole, everything happens at night. Constraints pull models away from the first idea that every model has.

### 7. Use what the stack can do
No set so far uses these:
- an animal that answers the pointer, with springs and depth between layers
- scrolling as a camera that travels through one large picture
- shapes that turn into each other, such as an ox into a landscape
- WebGL for fur in the wind, spreading ink or the shine of metal

The best pages so far let code lay the marks: engraved lines and mosaic tiles that follow the form. That direction has the most room left.

### 8. Read the logs after every run
The reasoning of most models is stored on the computer that ran them. Set 9's log showed every fault above within an hour. Worth asking each time: which idea was dropped and why, when did the model first look at its work, and what did it accept that it should not have? The logs stay local, because this repository is public.

## Loose ends

- OX IMPRINT is signed as set 4, but it is set 3.
- A page that fails to load takes the whole gallery down with it. An error boundary in `App.jsx` would keep the dock usable.
- OX KEEPSAKE passes the gate, but none of its drawings reaches 5. Grade the other Season 2 sets with `--times 3`, starting with OX RELIQUARY and OX CAST, before deciding what stays.
- Season 2 has no scores yet. The sets can be graded with rubric v3 when the season is further along.

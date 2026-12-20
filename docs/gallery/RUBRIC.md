# Scoring rubric v3

This rubric judges Season 2, from 2026-12-20 on. It replaces v2, which graded Season 1; those scores stay as they were recorded. The ox gate is unchanged: every design is judged on its rendered page by one question — *does the image portray a bovine in any form, and does it resemble one?* — and a set passes at 4 of 5 designs or better.

**What v3 changes:** the idea behind each picture is scored on its own and weighs as much as craft. Content, accessibility and compliance weigh less, because `tools/check-set.mjs` checks most of them. A neat picture with nothing to say can no longer come close to full marks.

## Why v1 was replaced by v2

Four audits of history show where the v1 method broke:

| Problem in v1 | Evidence in the record | Fix in v2 |
|---|---|---|
| No anchors for any category, so the same set drifted between audits | ox-arena 88 → 62, ox-sensorium 84 → 76 → removed, ox-atlas 89 → 76 | Every category has written level anchors and reference pages from the record |
| Score and gate were decoupled, so failing sets outscored passing ones | ox-polis 80 · FAIL sat above ox-masque 74 · PASS | Gate caps the score (see *Caps*) |
| "PASS (borderline)" had no weight; a set of five borderline passes scored like a set of five clear ones | ox-sensorium passed two audits on borderlines and died at the third | Per-design legibility scale 0–4; borderline is a 2 and costs points; borderline-heavy sets trigger a second reviewer |
| The ox category mixed legibility, figure quality and repetition into one number | ox-attention got 23/30 while being "one cartoon ox worn five ways" | Ox split into legibility, figure variety and integration |
| Static breaches were "weighed in the score" with no fixed cost | Ordinal vs per-design signatures treated differently audit to audit | Fixed compliance points and a fixed deduction table |
| Copy that contradicts the drawing was noted but never charged | Changthang "short black horns" on wire horns; ox-ledger's undrawn folded forelegs | Copy–figure consistency is scored |
| The dock was "charged to no set", while sets kept parking signatures and muzzles under it | ox-apparatus Rumen and Bell, ox-attention Resonance | The dock is a known fixture; essential content under it is the set's cost |
| Gate verdicts could lean on captions, titles and wordmarks | Every manual-pass removal on the wall | Caption-blind render and thumbnail test are mandatory |

## Procedure

1. **Run `node tools/check-set.mjs <set-id>`.** It does the static audit, renders every design at 1440×900 and 375×812, and saves `blind.png`, `desktop.png` and `mobile.png`.
2. **Judge the idea first**, on `blind.png`, before you read the README or the page text. Write down what each picture means in one sentence.
3. **Caption-blind gate**: on the same picture, name the animal in each design. The gate is judged here first. If you hide text by hand, use `-webkit-text-fill-color: transparent`; `color: transparent` also hides artwork drawn in `currentColor`.
4. **Thumbnail test**: view the caption-blind render scaled to 25%. A figure that only resolves at full size is capped at level 2.
5. **Gate verdict** per design on the 0–4 legibility scale below, then confirmed on the normal render.
6. **Second reviewer:** run `node tools/stranger.mjs <set-id> --times 3` to stage neutral blind copies, run fresh peer subagents (no hints about the subject) on each picture, and score the JSON replies with `node tools/stranger.mjs --score <answers.json> --map <manifest.json>`. It no longer calls `agy` or another model family during runs. One answer varies from run to run, so the majority of three counts, and the middle one of the three drawing grades. A design that the majority does not see as a bovine is level 1 at most. Horns are enough for the stranger to say "bull", so a design marked `WEAK` is level 2 at most. For post-run gallery judging, a human or separate reviewer may still check the set independently.
7. **Score** the remaining categories, apply caps, write the section.

## Per-design ox legibility scale (0–4)

| Level | Meaning | Gate | Reference pages from the record |
|---|---|---|---|
| 4 | Unmistakable, species-level: a stranger names ox/bull/buffalo/yak/bison at once on the caption-blind thumbnail | PASS | ox-vesper Verdure, ox-tale Europa, ox-meridian Nandi |
| 3 | Clearly a bovine at first look; one weak part (thin legs, soft contrast, stylised horn) that does not change the read | PASS | ox-span Chiana, ox-attention Range, ox-climates Garmi |
| 2 | Borderline: reads bovine only after a second look, or carries a competing gestalt (tapir muzzle, horse head, mane horns, dark-on-dark mass) | PASS, marked borderline | ox-span Changthang, ox-tale Frog, ox-hours Compline |
| 1 | Gestures at the ox: needs the caption, title or context to resolve; head-only fragment; horns as pattern | FAIL | ox-works Forge, ox-polis Cathedral, ox-masque Jin |
| 0 | Not an animal, or plainly another animal (rabbit, beetle, bird, cloud, jug) | FAIL | ox-ledger Brand, ox-systema Primigenius, ox-chronicle Lascaux |

Automatic ceilings on a design's level: horns drawn as thin double strokes or upright lobes on a round body → max 1; figure under 15% of the viewport and not co-visible with the `<h1>` → max 1 (per-design floor); figure contrast against its local ground visibly under ~3:1 over most of the silhouette → max 2; head-only composition → max 3.

## Score (100 points)

### A. The ox — 30

| Sub | Points | How |
|---|---|---|
| A1 Legibility | 20 | Sum of the five design levels (0–4 each) |
| A2 Figure variety and anatomy | 10 | See anchors |

**A2 anchors.** 10: five different constructions — species, pose and drawing idiom all change, anatomy is credible (horns with mass, jointed legs, a muzzle that is bovine and not equine). 7: different species and poses, but a shared construction is visible (same head, same leg treatment). 4: one character worn five ways — recolours, turns, accessory changes. 1: one figure with crops or mirrors (also a deduction, see below). 0: no figure that reaches level 2 anywhere.

### I. The idea — 20

Scored per design (0–4) and summed. Compare the sentence you wrote in step 2 with the picture.

| Level | Meaning |
|---|---|
| 4 | The picture means two things at once, or the medium itself tells the story. You could retell it to a friend, and they would want to see it |
| 3 | A clear idea, with one part of the picture not serving it |
| 2 | A situation or a mood, but nothing to retell |
| 1 | A portrait of a breed in a style; the ox could be swapped for a horse |
| 0 | Decoration |

- **Design 01, the set piece,** is the same task for every set, so compare it directly with the other sets' design 01.
- **Design 05, the open one,** needs no idea. Score it 0–4 on one question: do you want to keep looking?
- An idea or style already in the gallery scores at most 2 unless the page brings a new angle.
- Sets 3–8 were made before the set piece and the open design existed. Score all five of their designs on the table above.

### B. Five distinct directions — 20

Four axes, 5 points each, judged across the set: **palette**, **type pairing**, **layout skeleton**, **motion language**. Per axis: 5 = all five distinct; 3 = one pair shares the axis; 1 = two or more pairs share it, or one skeleton/family used across three or more designs; 0 = one solution throughout. The swap test from `AGENTS.md` decides ties: if two pages could swap CSS variables and still work, the palette and layout axes are both at most 3. An unadapted generic template (cream + serif + terracotta, near-black + one acid accent, broadsheet hairline grid) used as the whole idea of a page costs 1 point on the axis it occupies.

### C. Craft — 20

Scored per design (0–4) and summed: typography (scale, rhythm, pairing quality), composition (hierarchy, figure–text relation, no dead regions, no overlaps), colour and detail (finish of the SVG, ornament, texture). 4 = gallery-leading page; 3 = polished with minor flaws; 2 = competent but generic, or one visible defect (text over figure, half-empty page, clipped element); 1 = several defects; 0 = broken render.

### D. Words — 5

| Sub | Points | Anchors |
|---|---|---|
| D1 Voice | 3 | 3 = every word could stand on the real thing; 2 = mostly, with one line that explains; 1 = a caption that describes the artwork or closes on a clever line; 0 = filler |
| D2 Truth | 2 | −1 per factual error or claim the figure contradicts |

### E. Technique — 5

5 = `tools/check-set.mjs` reports nothing to fix. −1 per design with a failure, down to 0. Body text contrast, `:focus-visible` and `lang` are checked by hand and count the same way.

## Deductions (applied after A–E)

| Breach | Cost |
|---|---|
| Code comments in any file | −5 |
| External images, icon fonts, emoji or unicode dingbats used as artwork | −5 |
| Same ox SVG reused across designs with recolour, crop or mirror | −8, and the reused designs are gate level 0 |
| Font used but not loaded in `index.html` | −2 per family |
| Signature missing, or naming another agent than the manifest and README | −1 per design, max −3 |
| Essential content (figure head, signature, `<h1>`) under the shell dock at either test viewport | −1 per design, max −3 |
| Root missing `min-height: 100vh` / `position: relative` / `overflow-x: hidden` | −1 per design, max −3 |
| Registration in `index.js` that does not follow the existing pattern (one `import` line plus the identifier inside `SETS`) | −1 |

**Disqualifiers** (set scored 0 and removed, regardless of gate): a shell file or another set's folder modified; `package.json`, `vite.config.js` or CI touched; forms, text inputs or network calls; artwork traced from another set.

## Caps

| Gate result | Score cap | Status |
|---|---|---|
| ≤ 3/5 | 59 | FAIL — removed |
| 4/5 | 84 | PASS at the floor |
| 5/5 with three or more designs at level 2 | 84 | PASS — at risk, re-checked next audit |
| 5/5 otherwise | 100 | PASS |

A failing set can never outrank a passing one, and a set standing on borderlines cannot reach the top tier.

## Section template

```
## <set-id> — <Set name> (credit: <name>) — SCORE <n> · PASS|FAIL

| # | Design | Level | Gate | Idea in one sentence | Notes |
|---|--------|-------|------|----------------------|-------|

**Score:** A <a1>+<a2>/30 · I <n>/20 · B <n>/20 · C <n>/20 · D <n>/5 · E <n>/5 · deductions <n> · cap <n|none> → **<n>/100**
**Gate flags:** …
**Verdict:** one or two sentences.
```

## Grade bands

| Score | Band |
|---|---|
| 90–100 | Gallery leader |
| 80–89 | Strong |
| 70–79 | Solid |
| 60–69 | Weak — passes, not recommended |
| 0–59 | Fail |

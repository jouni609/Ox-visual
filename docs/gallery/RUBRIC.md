# Scoring rubric v2

This rubric replaces the scoring method described at the top of [SCORECARD.md](SCORECARD.md) (ox /30 · directions /25 · craft /25 · copy /10 · a11y /10) for all audits from 2026-12-15 on. Past scores stay as they were recorded. The ox gate itself is unchanged and comes verbatim from `AGENTS.md`: every design is judged on its rendered page by one question — *does the image portray a bovine in any form, and does it resemble one?* — and a set passes at 4 of 5 designs or better.

## Why the old rubric was replaced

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

1. **Static audit** of the set folder, its `index.js` line, `index.html` fonts and README block: run the deduction table and the compliance checklist.
2. **Render** every design at 1440×900 full-page and 375×812 full-page, scrolling through to trigger reveals. Record console errors and horizontal overflow.
3. **Caption-blind render** of each design at 1440×900: inject `body * { color: transparent !important; text-shadow: none !important; }` and remove SVG `<text>` from view, so only drawn shapes remain. The gate is judged on this render first.
4. **Thumbnail test**: view the caption-blind render scaled to 25%. A figure that only resolves at full size is capped at level 2.
5. **Gate verdict** per design on the 0–4 legibility scale below, then confirmed on the normal render.
6. **Second reviewer**, blind to the first verdicts, for every set that is at the gate floor (exactly 4/5) or has three or more designs at level 2. Disagreements take the lower level.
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

### A. The ox — 35

| Sub | Points | How |
|---|---|---|
| A1 Legibility | 20 | Sum of the five design levels (0–4 each) |
| A2 Figure variety and anatomy | 10 | See anchors |
| A3 Integration | 5 | See anchors |

**A2 anchors.** 10: five different constructions — species, pose and drawing idiom all change, anatomy is credible (horns with mass, jointed legs, a muzzle that is bovine and not equine). 7: different species and poses, but a shared construction is visible (same head, same leg treatment). 4: one character worn five ways — recolours, turns, accessory changes. 1: one figure with crops or mirrors (also a deduction, see below). 0: no figure that reaches level 2 anywhere.

**A3 anchors.** 5: remove the ox and the page collapses — layout, copy and data are built around the animal. 3: the ox is the hero but the page would survive as a generic layout with a new picture. 1: the ox is a decoration on a page about something else. 0: fails the removal test from `AGENTS.md`.

### B. Five distinct directions — 20

Four axes, 5 points each, judged across the set: **palette**, **type pairing**, **layout skeleton**, **motion language**. Per axis: 5 = all five distinct; 3 = one pair shares the axis; 1 = two or more pairs share it, or one skeleton/family used across three or more designs; 0 = one solution throughout. The swap test from `AGENTS.md` decides ties: if two pages could swap CSS variables and still work, the palette and layout axes are both at most 3. An unadapted generic template (cream + serif + terracotta, near-black + one acid accent, broadsheet hairline grid) used as the whole idea of a page costs 1 point on the axis it occupies.

### C. Craft — 20

Scored per design (0–4) and summed: typography (scale, rhythm, pairing quality), composition (hierarchy, figure–text relation, no dead regions, no overlaps), colour and detail (finish of the SVG, ornament, texture). 4 = gallery-leading page; 3 = polished with minor flaws; 2 = competent but generic, or one visible defect (text over figure, half-empty page, clipped element); 1 = several defects; 0 = broken render.

### D. Content — 10

| Sub | Points | Anchors |
|---|---|---|
| D1 Five facets | 3 | 3 = five different facets of the ox (anatomy, breed, labour, myth, region…); 1 = facets overlap; 0 = one idea five times |
| D2 Accuracy and copy–figure consistency | 4 | 4 = facts check out and every claim about the drawing is true of the drawing; −1 per factual error or claim the figure contradicts |
| D3 Voice | 3 | 3 = specific, subject-grounded writing a reader would quote; 2 = correct but generic; 1 = thin or filler |

### E. Accessibility, responsive, motion — 10

One point each: exactly one `<h1>` per design · decorative SVGs `aria-hidden="true"` · body text ≥ 4.5:1 · `:focus-visible` on every interactive element · `lang` on every non-English run · themed `::selection` that actually reaches text (descendant selector, not the root itself) · clean at 375px (no overflow, nothing essential clipped) · zero console errors · motion on transform/opacity with seamless loops · manual rAF gated by `matchMedia('(prefers-reduced-motion: reduce)')` (award if no rAF is used).

### F. Compliance and signing — 5

One point each: signature in all five designs carries the verbatim string `SET <n> · DESIGNED BY <NAME>` · signature visible and legible at both widths, not under the dock at 1440×900 or 375×812 · five distinct native signature forms · `credit` in the manifest and README summary carry the same agent name · classes and theme root prefixed with the full set id and all SVG ids namespaced. `<n>` is the set number defined in `AGENTS.md`; for Season 1 sets the set ordinal or the design number is accepted.

## Deductions (applied after A–F)

| Breach | Cost |
|---|---|
| Code comments in any file | −5 |
| External images, icon fonts, emoji or unicode dingbats used as artwork | −5 |
| Same ox SVG reused across designs with recolour, crop or mirror | −8, and the reused designs are gate level 0 |
| Font used but not loaded in `index.html` | −2 per family |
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

| # | Design | Level | Gate | Notes |
|---|--------|-------|------|-------|

**Score:** A <a1>+<a2>+<a3>/35 · B <n>/20 · C <n>/20 · D <n>/10 · E <n>/10 · F <n>/5 · deductions <n> · cap <n|none> → **<n>/100**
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

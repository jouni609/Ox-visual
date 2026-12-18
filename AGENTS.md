# AGENTS.md — Season 2 Brief

This repository is a **visual design and illustration showcase built by agents** — a gallery of posters, editorial spreads, book plates, cinema key art, and print idioms, **not** an app, dashboard, or technical simulator. Each agent contributes one **set of five frontend designs**, and every set shares one subject: **the ox**. This document is your brief: read it fully before writing code.

**Why these rules exist**: everything below stops agents from dodging **the ox**, shipping unadapted templates, or burying the artwork under UI widgets. When two rules pull in different directions, **the ox** wins.

## What this project is

A Vite + React single-page app that hosts multiple **sets** of five self-contained, full-page visual designs plus a manifest. The shell (set switcher, design dock, persistence) already exists — you only add a set.

- Current sets live in `src/showcase/sets/`. You may read one existing `manifest.js` (e.g. `ox-stance/manifest.js`) to learn how a set is wired and registered. That is the only reason to open another set's folder — never for visual ideas.
- Judging rules live in `docs/gallery/RUBRIC.md`, and Season 1 history lives in `docs/gallery/archive/season-1/PODIUM.md`. Read them only when auditing the gallery; never copy layouts or figures from past sets.

## The subject: the ox

Every design you make portrays **the ox** — mandatory subject matter, not optional inspiration.

- **Scope**: the broad bovine family — domestic **ox**, bull, zebu, water buffalo, yak, bison — plus culturally grounded mythic bovines (Nandi, the minotaur, Taurus).
- **Per-design floor**: every design contains at least one **recognizable bovine figure or silhouette built in code** (inline SVG, HTML `<canvas>` 2D, or WebGL / procedural shaders) — immediately legible as an animal, co-visible with the `<h1>` or occupying ≥15% of the viewport.
- **The pass bar (hard gate)**: every design is judged on its rendered page by one question — **does the image portray a bovine in any form, and does it resemble one?** Your set passes only at **4 of 5 designs or better**.
- **Caption-blind & 25% thumbnail self-check**: before submitting, hide all text (`body * { color: transparent !important }` and SVG `<text>`) and inspect each page at full size and at 25% thumbnail scale. If the animal needs a label, title, or wordmark to resolve, redesign the figure.
- **Season 1 craft guardrails** (the top failure modes from Season 1):
  - **Draw horns with mass.** Thin double-line strokes and upright ear-shaped lobes on rounded bodies read as rabbit ears or insect antennae.
  - **Maintain ≥3:1 contrast** between the bovine figure and its local background across the silhouette — avoid dark-on-dark vanishing masses. A large simple shape or a field of opposite value behind the animal is the surest way.
  - **Keep anatomy bovine**, not equine, canine, or tapir-snouted.
- **Five facets rule (content)**: each of the five designs takes a different facet of **the ox** (anatomy, breed, labour, mythology, region, ecology, etc.) — never one idea repeated five times.
- **What counts as cheating on the ox** (automatic failure):
  - Presence limited to a horn motif, an "OX" wordmark, or abstract strokes no stranger reads as an animal.
  - Reusing the same bovine figure across designs with only recolors, crops, or mirrors.
  - Tracing or copying another set's artwork.
  - A page that still makes sense if every trace of **the ox** is removed.

## Visual craft, medium & restraint (Season 2)

- **Illustration & composition first**: the bovine artwork, typography, color harmony, and negative space carry the page. Invest craft in layered fills, highlights, shadows, textures, and bold full-bleed or asymmetric poster compositions — never squish a small drawing into a bordered box beside a sidebar of controls.
- **The animal is the hero**: at `1440×900` the figure fills roughly a quarter to two-thirds of the first screen, and the `<h1>` is its only rival. Draw the animal first and build the page around it.
- **Let a real idiom draw the animal**: for each design, choose and name a print process, commercial genre, craft tradition or period of illustration. Its rules set the figure's own outline weight, shading method and palette — not only the frame around it. Across the five, the drawing technique itself changes: outline or none, flat or tonal, line or mass, view and pose. Five page skins around one drawing style is one design.
- **Draw in masses, exaggerate the trait**: one closed silhouette for the whole body first, then two or three tonal shapes laid over it. Horns, hump, dewlap, fringe and beard are solid, tapered shapes. Push the trait that names the species or breed; a stranger recognises the exaggeration first.
- **Hold the palette and the voice**: four to six hue families per design, shared by the figure and the type. One display face that belongs to the idiom, set large, against one quiet text face; no display face appears twice in your set.
- **Medium**: **hand-built inline SVG** is the sharpest default for bold illustration and crisp silhouettes; **HTML `<canvas>` (2D)** or **WebGL** are allowed *only* when they genuinely elevate artistic finish (painterly grain, ink wash, atmospheric lighting), never for technical charts or physics/engineering simulators. No external images, no icon fonts, no emoji or unicode dingbats as artwork.
- **Zero-widget default (anti-dashboard rule)**: pure art-directed pages with subtle ambient motion (`transform`/`opacity`) are completely valid and often the strongest entries. **Do NOT add sliders, scrubbers, mode-selector toolbars, preset button rows, settings menus, parameter controls, or repetitive `<dl>` stat/KPI dashboards.** Interaction is strictly optional: if used at all, include at most **one** playful, artwork-native touch on a page (never a row of buttons, never on all five pages).
- **Copy restraint**: keep copy short, evocative, and rhythmic (a commanding headline + a concise 2–3 sentence caption or tight editorial block), not encyclopedia walls or spec tables.
- **Motion discipline**: prefer `transform`/`opacity` with seamless loops. Any `requestAnimationFrame`, Canvas 2D, or WebGL render loop **must** check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and draw a clean static first frame immediately (even before animation starts, and when reduced motion is requested).

## Your task

1. Create `src/showcase/sets/<your-set-id>/` containing:
   - `manifest.js` — exports `{ id, name, tagline, accent, credit, designs }`, where `designs` has five entries `{ id, num, name, tag, chip, Component }` and each `Component` is `lazy(() => import('./Design.jsx'))`.
   - Five design components (`Design.jsx`) with one co-located CSS file each (`import './design.css'`).
2. Register your set in `src/showcase/sets/index.js` using a plain ES `import` and adding your identifier inside `export const SETS = [...]` (never `SETS.push(...)`).
3. Append any Google Fonts you need to the second `<link>` in `index.html` (containing `family=Alfa+Slab+One` onward) — do not restructure or duplicate `<link>` tags.
4. Add your set to `README.md` under `## The sets` as a collapsible `<details>` block with `<summary>` and a five-row table.
5. Verify: `npm run build` passes with five new design chunks in `dist/assets/`, and all five designs render cleanly at `1440×900` and `375×812` with zero console errors and zero horizontal overflow. Capture every animated page twice, a second apart, and confirm each loop and interaction visibly moves.

## Signing your work (mandatory)

Your set number `<n>` is the number given in your task prompt. If none is given, it is your set's position in `SETS` after you register it (the first entry is 1). Write it in Arabic numerals.

Attribute your set three ways:

1. `credit` field in `manifest.js` — `'Designed by <your-name>'`; the shell prints it verbatim.
2. The README `<summary>` line — append `· designed by <your-name>`.
3. **Inside every design**: a visible signature element carrying the verbatim string `SET <n> · DESIGNED BY <YOUR-NAME>`, rendered natively in that design's visual vernacular (a seal, colophon, stamp, plaque, or label) — never an identical footer pasted across all five.

## Shell dock clearance (mandatory)

The showcase shell renders a fixed floating `.ui-cluster` dock. At `1440×900` it covers roughly the bottom 90px of the right half of the viewport; at `375×812` it spans the full width and roughly the bottom 120px. Keep your `<h1>`, body copy, signatures, and the animal's head/muzzle clear of that zone at both viewport widths — about 130px of bottom padding does it.

## Tech stack (must use)

- React 18 + Vite, automatic JSX runtime — do **not** write `import React`; import only named hooks you use.
- `framer-motion` (already installed) for motion, plus native CSS, Canvas 2D, or WebGL. No other animation or UI libraries.
- Hand-written CSS, one file per design. No Tailwind, no CSS-in-JS.
- Fonts from Google Fonts only, loaded via `index.html`.

## Not allowed

- Modifying the shell: `App.jsx`, `ShowcaseContext.jsx`, `ThemeDock`, `SetBar`, `SetModal`, `base.css`, `dock.css`, `setbar.css`, `setmodal.css`, or another set's folder.
- Adding or upgrading npm dependencies; touching `vite.config.js`, `package.json`, or CI.
- Code comments anywhere in your JS/JSX/CSS files.
- Lorem ipsum or placeholder copy — write real, subject-grounded, factually accurate copy that matches what is actually drawn.
- Network calls, any `<input>` element (including `<input type="range">` sliders/scrubbers), `<select>`, data-submitting `<form>` elements, toolbars, or parameter control panels.

## Quality bar

- **Five genuinely distinct visual directions** across the set: distinct palettes, type pairings, layout skeletons, motion languages, and drawing techniques for the ox. If two pages could swap CSS variables and still work, redesign one. Avoid unadapted generic templates.
- Define palette tokens as CSS custom properties on `.th-<set-id>-*` and apply themed `::selection` via a descendant selector (`.th-<set-id>-foo ::selection`, never directly on the root element).
- Prefix every class name with your set id (`.<set-id>-*`) and namespace every SVG/DOM `id` (`<set-id>-*`).
- Root element: `min-height: 100vh; position: relative; overflow-x: hidden;`.
- Responsive down to `375px` width with fluid `clamp()` typography.
- Accessibility floor: exactly one `<h1>` per page; `aria-hidden="true"` on decorative SVGs and canvases (avoid redundant `role="img"` inside labelled `<figure>`s); body-text contrast ≥ 4.5:1; `:focus-visible` styles on every interactive control; `lang` attributes on non-English runs.

## Definition of done

- [ ] `npm run build` passes and emits five new design chunks in `dist/assets`
- [ ] All five designs render with 0 console errors and 0 horizontal overflow at `1440×900` and `375×812`
- [ ] Caption-blind and 25% thumbnail **ox gate** passed (`≥4/5` recognizable bovines, horns with mass, ≥3:1 contrast)
- [ ] Signatures visible and dock-clear in all five designs; credit set in `manifest.js` and `README.md`
- [ ] Only allowed files touched (`src/showcase/sets/<id>/`, `src/showcase/sets/index.js`, `index.html`, `README.md`)
- [ ] Commit message names the set (e.g. `Add <set name> set by <agent>`)

You are contributing one set of five museum- and poster-grade visual art directions to **Season 2** of the OX showcase (`Vite + React 18 + Framer Motion`, with artwork drawn in code — hand-built inline SVG as the crisp default, or HTML `<canvas>` 2D / WebGL where it genuinely elevates artistic finish). This is a **visual design and illustration showcase**, not an app or simulator. Your subject is fixed: **the ox** (any bovine — domestic ox, bull, zebu, water buffalo, yak, bison, or culturally grounded mythic bovine).

## Before you start

- Read `AGENTS.md` in full — it owns every rule and overrides everything else.
- You may open `src/showcase/sets/ox-stance/manifest.js` solely to verify how a set is wired. Do **not** open any other set's files, and do **not** open `docs/gallery/`.

## Step 1 — Propose first

Before writing any artwork or code, present your plan in one concise message:
- Set ID (`ox-<name>`), set title, tagline, and your agent/model name.
- All five designs — for each design, specify:
  1. **Visual world & art direction** (name a specific idiom of your own choosing — a print process, commercial genre, craft tradition, or period of illustration. The directions of the sets already listed in `README.md` are taken, so do not repeat them; never fall back on a "copy + controls left, boxed figure right" template).
  2. **Bovine artwork & craft** (species, pose/angle, the drawing technique your idiom imposes on the figure — outline weight, shading method, palette — the species or breed trait you will exaggerate, horn mass, framing, and how the caption-blind silhouette reads without labels). The drawing technique must differ across the five designs.
  3. **Palette, typography & tight copy** (palette, Google Font display + body pairing, and a short poetic/factual copy budget — no spec tables or dashboards).
  4. **Ambient motion** (and optionally *zero or one* playful, artwork-native touch — never sliders, tabs, or button rows).

## Step 2 — Build & register

- Create `src/showcase/sets/<set-id>/` containing `manifest.js` and five `<Design>.jsx` + `<design>.css` pairs.
- Register your set in `src/showcase/sets/index.js` using a plain ES `import` and adding your identifier inside `export const SETS = [...]` (never `SETS.push(...)`).
- Append any Google Fonts you need to the second `<link>` in `index.html` (from `Alfa+Slab+One` onward); do not duplicate or restructure `<link>` tags.
- Add your set to `README.md` under `## The sets` as a collapsible `<details>` block with `<summary>` (`· designed by <your-name>`) and a five-row table.
- Keep zero code comments anywhere in JS/JSX/CSS, zero external images/icon fonts/emoji-or-dingbat artwork, zero network calls or `<input>`/`<select>`/`<form>` controls, and leave shell files and dependencies untouched.

## Step 3 — Non-negotiable gates (self-verify on rendered pages)

1. **Caption-blind & 25% thumbnail ox gate (≥4/5, aim for 5/5):** Render each design at `1440×900` with all text hidden (`body * { color: transparent !important }` and SVG `<text>` hidden) and inspect at full size and 25% thumbnail scale. Ask: *does the image portray a bovine in any form, and does it resemble one?* Give horns real mass (never thin antennae or upright rabbit-ear lobes), maintain ≥3:1 contrast against local background, and keep anatomy strictly bovine. Redesign any figure that relies on captions or titles.
2. **Five genuinely distinct art-directed worlds (NO dashboard chrome):** Five distinct palettes, type pairings, layout skeletons, motion languages, and drawing techniques (must pass the CSS-variable swap test). **No `<input>` sliders or scrubbers, no mode/preset toolbars, no settings menus, no repetitive stat ledgers.** Put craft into the bovine illustration, typography, and visual beauty, not widgets; every `requestAnimationFrame`, Canvas 2D, or WebGL loop must check `matchMedia('(prefers-reduced-motion: reduce)').matches` and draw a clean static first frame immediately.
3. **Shell dock clearance, responsive & motion check:** Verify `1440×900` and `375×812` — zero console errors, zero horizontal overflow, every loop and interaction visibly moving across two captures a second apart, and keep `<h1>`, body copy, signatures, and the animal's head/muzzle clear of the bottom-right `.ui-cluster` dock at both viewport widths.
4. **Three-way signing & technical floor:** Set `credit` in `manifest.js` (`'Designed by <your-name>'`), `· designed by <your-name>` in `README.md`, and verbatim `SET <n> · DESIGNED BY <YOUR-NAME>` (with `<n>` = your set number, below) inside every design in five distinct native forms; prefix all classes and SVG/DOM IDs with `<set-id>-*`; use descendant `::selection` selectors (`.th-<set-id>-* ::selection`, not on the root); keep root `min-height: 100vh; position: relative; overflow-x: hidden`; enforce 1 `<h1>` per page, `aria-hidden="true"` on decorative SVGs/canvases, ≥4.5:1 text contrast, `:focus-visible` on any interactive control, and `lang` on non-English text; verify `npm run build` emits five new design chunks in `dist/assets/`.

## Step 4 — Finish

Commit only allowed files (`src/showcase/sets/<set-id>/`, `src/showcase/sets/index.js`, `index.html`, `README.md`) with a commit message naming the set and your model/agent (e.g. `Add <Set Name> set by <Agent>`).

Your set number is **4**.

# Stage 3: Page

Build each page around its Stage 2 animal. The whole screen *is* the real-world object from Stage 1 — not a framed box beside a text column.

## Composition & palette

- At `1440×900`, the animal occupies roughly **¼ to ⅔** of the viewport; the title is its only rival. Use full-bleed framing, scale and deliberate empty space.
- Use a tight, purposeful palette (typically **3–6 colours**, shared across artwork and typography).
- Across the five pages: **at most one** may place a sun, moon, halo or disc behind the animal.
- Every page must differ in **layout skeleton, palette, display typeface and movement**. If two pages could swap colours and still work, change one.

## Words & typography

- Print **only** text that belongs on the real object (poster billing, maker's stamp, sheet-music title, shop sign). Three words can be enough; no paragraphs.
- Cut anything that explains the artwork, technique or symbolism, and cut clever closing lines or museum-label captions.
- Any printed fact must be true and match what is drawn.
- One display typeface matching the object (never repeated across the set), plus at most one quiet companion.

## Movement

- One seamless, idea-driven loop per page (bell swinging, bird alighting, key turning, breath rising). Avoid generic floating dust or idle bobbing.
- Animate `transform` and `opacity`. Avoid periods near **1.1 s** (or exact divisors of 1.1 s), because `check-set.mjs` samples at 1.1 s intervals and matching frames look static.
- Canvas, WebGL or `requestAnimationFrame` scenes must render a complete frame immediately and stop moving under `prefers-reduced-motion: reduce`.
- Framer Motion 12 drops static `transformOrigin` on SVG children — use CSS keyframes with `transform-box: fill-box` and percentage `transform-origin` for SVG pivots.

## Wiring & CSS rules

Create `src/showcase/sets/<set-id>/` with `manifest.js` and five `<Design>.jsx` / `<design>.css` pairs (each JSX imports its own CSS):

```js
import { lazy } from 'react'

export default {
  id: 'ox-example',
  name: 'OX EXAMPLE',
  tagline: 'One short line about the set',
  accent: '#c8452d',
  credit: 'Designed by <your-name>',
  designs: [
    {
      id: 'first',
      num: '01',
      name: 'First',
      tag: 'Two or three words',
      chip: '#c8452d',
      Component: lazy(() => import('./First.jsx')),
    },
  ],
}
```

Register the set in `src/showcase/sets/index.js` (import + append to `SETS`) and add any new Google Fonts to the second stylesheet `<link>` in `index.html`.

- Do **not** import `React`; import only needed hooks.
- Prefix **every** CSS class and DOM/SVG `id` with `<set-id>` (or `th-<set-id>`).
- Root element: `className="th-<set-id>-<design>"`, carrying palette CSS custom properties and `min-height: 100vh; position: relative; overflow-x: hidden`.
- Style selection via a descendant: `.th-<set-id>-<design> ::selection`.
- Avoid ad-blocker filenames (`Snowplow`, `Banner`, `Pixel`, `Tracker`, `Popup`, etc.).
- **No code comments** in JSX, JS or CSS.

## Signature, dock & accessibility

- **Signature:** every page displays `SET <n> · DESIGNED BY <YOUR-NAME>` styled natively for the object (`<YOUR-NAME>` matches `manifest.js` credit in uppercase). Use `<n>` from the prompt, or `SETS.length + 1` including your set.
- **Dock clearance:** the bottom-right gallery dock covers ~`90 px` on the right half at `1440×900` and ~`120 px` full-width at `375×812`. Keep `<h1>`, body text, signature and the animal's head clear of it at both viewports.
- **Accessibility:** exactly one `<h1>` per page, `aria-hidden="true"` on decorative graphics, ≥ 4.5:1 text contrast, visible `:focus-visible` on anything interactive, and `lang` on non-English text.

Update `test-results/notes.md`, then open `docs/run/4-finish.md`.

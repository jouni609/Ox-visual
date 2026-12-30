# Stage 3: Page

## Required page design

Build each page around its Stage 2 animal. The whole screen is the object. Give each page its own composition and drawing hand. Apart from the signature, print only words that belong on the object. Keep facts accurate and leave out explanations of the idea, medium or symbolism.

Choose stillness or movement for each work. Every renderer must show a complete first frame and stop moving under `prefers-reduced-motion: reduce`. Cover CSS, SVG, Framer Motion, Canvas, WebGL and scripted loops as applicable.

**Blind capture:** keep lettering separable from the drawing. The checker hides normal DOM text and SVG `<text>`. Mark outlined lettering, text effects or a separate text-only canvas with `data-blind-text`. The checker hides the entire marked element, preserving its layout. Keep the animal and scenery outside it. Check the result visually in Stage 4.

## Suggestions for art direction

- At 1440×900, try a visible animal bounding box covering ¼ to ⅔ of the viewport area. Go smaller for a sense of distance or crop boldly for intimacy.
- Try 3–6 colours and aim for 3:1 contrast where a feature needs to stand out against its actual background. Let other edges dissolve into fog, shadow or negative space.
- Compare layouts, palettes, display faces, framing and rhythm across the set. Watch for repeated devices like a disc behind the head. One display face and a quiet companion often suffice.
- If motion helps, try one seamless action that advances the idea. CSS transforms and opacity are inexpensive. For SVG pivots try `transform-box: fill-box` with a percentage `transform-origin`.

## Required wiring and CSS

Create `src/showcase/sets/<set-id>/` with `manifest.js` and five `<Design>.jsx` / `<design>.css` pairs (each JSX imports its own CSS):

```js
import { lazy } from 'react'

export default {
  id: 'ox-example',
  name: 'OX EXAMPLE',
  tagline: 'One short line about the set',
  accent: '#c8452d',
  credit: 'Designed by <model name>',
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
- Root element: `className="th-<set-id>-<design>"`, carrying palette CSS custom properties and `min-height: 100vh; position: relative; overflow-x: hidden` (also accepts `clip`).
- Style selection via a descendant: `.th-<set-id>-<design> ::selection`.
- Use your model name consistently in the summary, manifest credit, signature and README. Set numbers follow the actual `SETS` array. The first entry is set 2, so the new last entry is `SETS.length + 1` **after** registration.
- No code comments.

**Suggestion:** avoid filenames that ad blockers may filter, such as `Snowplow`, `Banner`, `Pixel`, `Tracker` or `Popup`.

## Required signature, dock clearance and accessibility

- **Signature:** show `SET <n> · DESIGNED BY <MODEL NAME>` as text on every page, styled for the object. Uppercase the name from `manifest.credit` and keep the signature in its own element.
- **Dock clearance:** the bottom-right gallery dock covers ~`90 px` on the right half at `1440×900` and ~`120 px` full-width at `375×812`. Keep `<h1>`, body text, signature and the animal's head clear of it at both viewports.
- **Accessibility:** exactly one `<h1>` per page, `aria-hidden="true"` on decorative graphics, ≥ 4.5:1 text contrast, visible `:focus-visible` on anything interactive, and `lang` on non-English text.

Update `test-results/notes.md`, then open `docs/run/4-finish.md`.

# Stage 3: Page

Build each page around its finished animal. The page is the thing from your sentence: if it is a film poster, the whole screen is that poster.

## Composition

- At `1440×900` the animal fills roughly a quarter to two-thirds of the first screen. The title is its only rival.
- Let the picture fill the page. Cropping, scale and empty space are yours to use. A small drawing in a framed box next to a column of text is the default to avoid.
- Four to six colour families per page, shared by the picture and the type.
- The five pages differ in layout, palette, typefaces and movement. If two could swap colours and still work, change one.

## Words

- Print only words that could stand on the real thing: the title and credits on a poster, the maker's line on a toy, the value on a banknote. Three words can be enough, and no page needs a paragraph.
- Do not explain the picture, its technique or its symbolism, and do not close with a clever line. If a sentence sounds like a museum label or a slogan about the ox, cut it.
- Facts must be true, and must match what is drawn.
- One display typeface that belongs to the thing, set large, with at most one quiet companion. No display face appears twice in the set.

## Movement

- Give each page one movement that belongs to its idea: the toy spins, the thread pulses, the breath shows in the cold. Drifting particles and gentle swaying are filler.
- Animate `transform` and `opacity` in seamless loops. Avoid loop lengths close to one second, because they look frozen in the check.
- A canvas, WebGL or `requestAnimationFrame` loop draws a finished still frame at once, and stays still under `prefers-reduced-motion: reduce`.
- Framer Motion 12 drops a static `transformOrigin` on SVG children. For swinging parts use CSS keyframes with `transform-box: fill-box` and a percentage `transform-origin`.

## Wiring

Create `src/showcase/sets/<set-id>/` with `manifest.js` and five `<Design>.jsx` and `<design>.css` pairs. Each component imports its own CSS file.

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

Import the manifest in `src/showcase/sets/index.js` and add it to the end of `SETS`. Add your Google Fonts to the second stylesheet `<link>` in `index.html`.

- Do not import `React`; import only the hooks you use.
- Start every class name and every `id` with your set id. The root of each page is `className="th-<set-id>-<design>"` and carries the colours as CSS custom properties.
- Root styles: `min-height: 100vh; position: relative; overflow-x: hidden`.
- Style selected text through a descendant, `.th-<set-id>-<design> ::selection`.
- Avoid file names that match trackers or ads, such as `Snowplow`, `Banner` or `Pixel`. Ad blockers stop them from loading.

## Signature and dock

- Every page carries `SET <n> · DESIGNED BY <YOUR-NAME>` in a form that suits the thing: a printer's line, a stamp, a woven label. `<n>` comes from the task prompt. If none is given, it is the number of entries in `SETS` including yours, plus one.
- The gallery's own dock covers the bottom right corner: about 90 px of the right half at `1440×900`, and about 120 px across the full width at `375×812`. Keep the title, text, signature and the animal's head clear of it.

## Accessibility

One `<h1>` per page. `aria-hidden="true"` on decorative graphics. Body text contrast at least 4.5:1. A visible `:focus-visible` style on anything clickable. A `lang` attribute on text that is not in English.

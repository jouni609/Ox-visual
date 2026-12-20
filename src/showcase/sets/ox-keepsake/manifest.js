import { lazy } from 'react'

export default {
  id: 'ox-keepsake',
  name: 'OX KEEPSAKE',
  tagline: 'Five made things that keep an ox close.',
  accent: '#c63d1e',
  credit: 'Designed by DeepSeek V4.1 Flash',
  designs: [
    {
      id: 'unseen-ox',
      num: '01',
      name: 'The Unseen Ox',
      tag: 'Silent film poster',
      chip: '#c63d1e',
      Component: lazy(() => import('./UnseenOx.jsx')),
    },
    {
      id: 'sailors-farm',
      num: '02',
      name: "The Sailor's Farm",
      tag: 'Scrimshaw tooth',
      chip: '#b99a66',
      Component: lazy(() => import('./SailorsFarm.jsx')),
    },
    {
      id: 'bottom-border',
      num: '03',
      name: 'The Bottom Border',
      tag: 'Wool frieze',
      chip: '#9c4a34',
      Component: lazy(() => import('./BottomBorder.jsx')),
    },
    {
      id: 'world-on-its-back',
      num: '04',
      name: 'The World on Its Back',
      tag: 'Illuminated miniature',
      chip: '#1f4f8f',
      Component: lazy(() => import('./WorldOnItsBack.jsx')),
    },
    {
      id: 'key-in-its-back',
      num: '05',
      name: 'Key in Its Back',
      tag: 'Wind-up tin ox',
      chip: '#e8a52e',
      Component: lazy(() => import('./KeyInItsBack.jsx')),
    },
  ],
}

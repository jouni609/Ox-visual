import { lazy } from 'react'

export default {
  id: 'ox-telltale',
  name: 'OX TELLTALE',
  tagline: 'Five animals give the game away.',
  accent: '#ff7042',
  credit: 'Designed by GPT 6.3 Astra',
  designs: [
    {
      id: 'sounding',
      num: '01',
      name: 'The Sounding',
      tag: 'Deep sea mystery',
      chip: '#18b8b3',
      Component: lazy(() => import('./Sounding.jsx')),
    },
    {
      id: 'spots',
      num: '02',
      name: 'Runaway Spots',
      tag: 'Picture book',
      chip: '#ffc82b',
      Component: lazy(() => import('./Spots.jsx')),
    },
    {
      id: 'wire',
      num: '03',
      name: 'On the Wire',
      tag: 'Sheet music',
      chip: '#ed5228',
      Component: lazy(() => import('./Wire.jsx')),
    },
    {
      id: 'cuts',
      num: '04',
      name: 'Prime Cuts',
      tag: 'Butcher’s enamel',
      chip: '#ad2024',
      Component: lazy(() => import('./Cuts.jsx')),
    },
    {
      id: 'copper',
      num: '05',
      name: 'Copperhead',
      tag: 'Lacquer inlay',
      chip: '#c17b44',
      Component: lazy(() => import('./Copper.jsx')),
    },
  ],
}

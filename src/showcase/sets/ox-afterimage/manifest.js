import { lazy } from 'react'

export default {
  id: 'ox-afterimage',
  name: 'OX AFTERIMAGE',
  tagline: 'Five bovines remembered in ink, air, wool, dots and glass.',
  accent: '#fa462c',
  credit: 'Designed by GPT 6.3 Astra',
  designs: [
    {
      id: 'minotaur',
      num: '01',
      name: 'Minotaur',
      tag: 'Thriller one-sheet',
      chip: '#fa462c',
      Component: lazy(() => import('./Minotaur.jsx')),
    },
    {
      id: 'alpage',
      num: '02',
      name: 'Alpage',
      tag: 'Alpine airbrush',
      chip: '#59bce9',
      Component: lazy(() => import('./Alpage.jsx')),
    },
    {
      id: 'windproof',
      num: '03',
      name: 'Windproof',
      tag: 'Jacquard wool',
      chip: '#dc6236',
      Component: lazy(() => import('./Windproof.jsx')),
    },
    {
      id: 'steps',
      num: '04',
      name: 'First Steps',
      tag: 'Comic splash',
      chip: '#ffe64a',
      Component: lazy(() => import('./FirstSteps.jsx')),
    },
    {
      id: 'garden',
      num: '05',
      name: 'Moon Garden',
      tag: 'Leaded glass',
      chip: '#9888e4',
      Component: lazy(() => import('./MoonGarden.jsx')),
    },
  ],
}

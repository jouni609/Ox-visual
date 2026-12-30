import { lazy } from 'react'

export default {
  id: 'ox-upturned',
  name: 'OX UPTURNED',
  tagline: 'Five things that come loose, from a storm to a winter coat.',
  accent: '#f88847',
  credit: 'Designed by GPT-6 (Codex)',
  designs: [
    {
      id: 'fork',
      num: '01',
      name: 'Fork County',
      tag: 'Twin funnels',
      chip: '#f88847',
      Component: lazy(() => import('./Fork.jsx')),
    },
    {
      id: 'oops',
      num: '02',
      name: 'Oops!',
      tag: 'Nursery rhyme',
      chip: '#ffd949',
      Component: lazy(() => import('./Oops.jsx')),
    },
    {
      id: 'nine',
      num: '03',
      name: 'No. 9',
      tag: 'Brass knocker',
      chip: '#216054',
      Component: lazy(() => import('./Nine.jsx')),
    },
    {
      id: 'thaw',
      num: '04',
      name: 'First Thaw',
      tag: 'Prairie post',
      chip: '#bf4a2d',
      Component: lazy(() => import('./Thaw.jsx')),
    },
    {
      id: 'drift',
      num: '05',
      name: 'Drift',
      tag: 'Pool mural',
      chip: '#4be1ba',
      Component: lazy(() => import('./Drift.jsx')),
    },
  ],
}

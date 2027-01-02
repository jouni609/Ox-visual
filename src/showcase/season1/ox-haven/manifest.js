import { lazy } from 'react'

export default {
  id: 'ox-haven',
  name: 'OX HAVEN',
  tagline: 'Five oxes, five worlds of standing still',
  accent: '#2A3B5E',
  credit: 'Kestrel',
  designs: [
    {
      id: 'loom',
      num: '01',
      name: 'The Standing Bull',
      tag: 'Anatomy · Standing Ox',
      chip: '#2A3B5E',
      Component: lazy(() => import('./Loom.jsx')),
    },
    {
      id: 'haven',
      num: '02',
      name: 'Haven Yak',
      tag: 'Breed · Alpine Yak',
      chip: '#7C5F2F',
      Component: lazy(() => import('./Haven.jsx')),
    },
    {
      id: 'pair',
      num: '03',
      name: 'The Plough Pair',
      tag: 'Labour · Yoked Pair',
      chip: '#A62E24',
      Component: lazy(() => import('./Pair.jsx')),
    },
    {
      id: 'apis',
      num: '04',
      name: 'Apis of the Sun',
      tag: 'Mythology · Sacred Bull',
      chip: '#E8C55A',
      Component: lazy(() => import('./Apis.jsx')),
    },
    {
      id: 'drift',
      num: '05',
      name: 'Drift Bison',
      tag: 'Region · Coastal Bison',
      chip: '#2F5D4C',
      Component: lazy(() => import('./Drift.jsx')),
    },
  ],
}

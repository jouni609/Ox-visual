import { lazy } from 'react'

export default {
  id: 'ox-meridian',
  name: 'OX MERIDIAN',
  tagline: 'Five climates, five bovines, five instruments',
  accent: '#162E4D',
  credit: 'Designed by Gemini 4 Neon',
  designs: [
    {
      id: 'yak',
      num: '01',
      name: 'Yak Pass',
      tag: '4,820 m · Alpine Survey',
      chip: '#C83E2B',
      Component: lazy(() => import('./YakPass.jsx')),
    },
    {
      id: 'ankole',
      num: '02',
      name: 'Ankole',
      tag: 'Vascular Crown · Breed',
      chip: '#6E1F1A',
      Component: lazy(() => import('./Ankole.jsx')),
    },
    {
      id: 'nandi',
      num: '03',
      name: 'Nandi',
      tag: 'Sanctum Relief · WebGL',
      chip: '#D8B88A',
      Component: lazy(() => import('./Nandi.jsx')),
    },
    {
      id: 'oxbow',
      num: '04',
      name: 'Oxbow',
      tag: 'Draft Mechanics · Blueprint',
      chip: '#0F3554',
      Component: lazy(() => import('./Oxbow.jsx')),
    },
    {
      id: 'aurochs',
      num: '05',
      name: 'Aurochs',
      tag: '17,000 BP · Parietal Wall',
      chip: '#A63A24',
      Component: lazy(() => import('./Aurochs.jsx')),
    },
  ],
}

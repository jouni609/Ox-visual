import { lazy } from 'react'

export default {
  id: 'ox-crown',
  name: 'OX CROWN',
  tagline: 'Five prints of the horned earth',
  accent: '#C83E2B',
  credit: 'Designed by Gemini 4 Neon',
  designs: [
    {
      id: 'yak',
      num: '01',
      name: 'High Yak',
      tag: 'Alpine Silkscreen · Tibet',
      chip: '#1C4E78',
      Component: lazy(() => import('./HighYak.jsx')),
    },
    {
      id: 'ankole',
      num: '02',
      name: 'Ankole',
      tag: 'Savanna Gouache · East Africa',
      chip: '#D88B28',
      Component: lazy(() => import('./Ankole.jsx')),
    },
    {
      id: 'nandi',
      num: '03',
      name: 'Nandi',
      tag: 'Sanctum Bronze · South India',
      chip: '#DDA959',
      Component: lazy(() => import('./Nandi.jsx')),
    },
    {
      id: 'bison',
      num: '04',
      name: 'Bison',
      tag: 'Prairie Risograph · Plains',
      chip: '#B5CA52',
      Component: lazy(() => import('./Bison.jsx')),
    },
    {
      id: 'knossos',
      num: '05',
      name: 'Knossos',
      tag: 'Aegean Fresco · Crete',
      chip: '#0E4B80',
      Component: lazy(() => import('./Knossos.jsx')),
    },
  ],
}

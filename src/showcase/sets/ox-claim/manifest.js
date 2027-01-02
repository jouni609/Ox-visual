import { lazy } from 'react'

export default {
  id: 'ox-claim',
  name: 'OX CLAIM',
  tagline: 'Five things named for, made from, or hung upon the ox — quietly taken back.',
  accent: '#9c1b27',
  credit: 'Designed by Gemini Neon',
  designs: [
    {
      id: 'l-epi',
      num: '01',
      name: "L'Épi",
      tag: 'Midnight cowlick',
      chip: '#e8b94d',
      Component: lazy(() => import('./LEpi.jsx')),
    },
    {
      id: 'cowcatcher',
      num: '02',
      name: 'Cowcatcher',
      tag: 'Railway patent',
      chip: '#16528e',
      Component: lazy(() => import('./Cowcatcher.jsx')),
    },
    {
      id: 'folio-xiv',
      num: '03',
      name: 'Folio XIV',
      tag: 'Calfskin vellum',
      chip: '#c89b3c',
      Component: lazy(() => import('./FolioXIV.jsx')),
    },
    {
      id: 'still-bell',
      num: '04',
      name: 'Still Bell',
      tag: 'Alpine paper-cut',
      chip: '#1f1d1b',
      Component: lazy(() => import('./StillBell.jsx')),
    },
    {
      id: 'sang-de-boeuf',
      num: '05',
      name: 'Sang-de-Boeuf',
      tag: 'Oxblood porcelain',
      chip: '#9c1b27',
      Component: lazy(() => import('./SangDeBoeuf.jsx')),
    },
  ],
}

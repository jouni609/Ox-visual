import { lazy } from 'react'

export default {
  id: 'ox-proof',
  name: 'OX PROOF',
  tagline: 'Five rare artifacts only an ox could leave behind: a midnight flash, an unbroken teacup, the letter A, a mid-air leap, and a thousand flowers.',
  accent: '#c93828',
  credit: 'Designed by Gemini Neon',
  designs: [
    {
      id: 'last-urus',
      num: '01',
      name: 'The Last Urus',
      tag: 'Tripwire flash poster',
      chip: '#c93828',
      Component: lazy(() => import('./LastUrus.jsx')),
    },
    {
      id: 'china-shop',
      num: '02',
      name: 'China Shop',
      tag: 'Fragile-goods broadside',
      chip: '#1d4486',
      Component: lazy(() => import('./ChinaShop.jsx')),
    },
    {
      id: 'hornbook',
      num: '03',
      name: 'Hornbook',
      tag: 'Oak & horn primer',
      chip: '#a62d1e',
      Component: lazy(() => import('./Hornbook.jsx')),
    },
    {
      id: 'bull-leaper',
      num: '04',
      name: 'Bull-Leaper',
      tag: 'Knossos palace fresco',
      chip: '#246688',
      Component: lazy(() => import('./BullLeaper.jsx')),
    },
    {
      id: 'millefleurs',
      num: '05',
      name: 'Millefleurs',
      tag: 'Thousand-flower tapestry',
      chip: '#9e2e36',
      Component: lazy(() => import('./Millefleurs.jsx')),
    },
  ],
}

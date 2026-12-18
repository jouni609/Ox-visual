import { lazy } from 'react'

export default {
  id: 'ox-cast',
  name: 'OX CAST',
  tagline: 'Five bovines forged in five print traditions',
  accent: '#E85B3F',
  credit: 'Designed by Gemini Helium',
  designs: [
    {
      id: 'umimmak',
      num: '01',
      name: 'Umimmak',
      tag: 'Stonecut · Musk Ox',
      chip: '#E85B3F',
      Component: lazy(() => import('./Umimmak.jsx')),
    },
    {
      id: 'lascaux',
      num: '02',
      name: 'Lascaux',
      tag: 'Cave Wall · Aurochs',
      chip: '#8F2D15',
      Component: lazy(() => import('./Lascaux.jsx')),
    },
    {
      id: 'delft',
      num: '03',
      name: 'De Os',
      tag: 'Delft Tile · Prize Ox',
      chip: '#103B7E',
      Component: lazy(() => import('./Delft.jsx')),
    },
    {
      id: 'mbogo',
      num: '04',
      name: 'Mbogo',
      tag: 'Serigraph · Cape Buffalo',
      chip: '#F2B824',
      Component: lazy(() => import('./Mbogo.jsx')),
    },
    {
      id: 'banteng',
      num: '05',
      name: 'Banteng',
      tag: 'Prada Screen · Wild Ox',
      chip: '#0E4D3E',
      Component: lazy(() => import('./Banteng.jsx')),
    },
  ],
}

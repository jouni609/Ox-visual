import { lazy } from 'react'

export default {
  id: 'ox-imprint',
  name: 'OX IMPRINT',
  tagline: 'Five print worlds of the horned beast',
  accent: '#C64D28',
  credit: 'Designed by Gemini 4 Neon',
  designs: [
    {
      id: 'gaur',
      num: '01',
      name: 'Gaur',
      tag: 'Copperplate Folio · Bos gaurus',
      chip: '#3E2418',
      Component: lazy(() => import('./Gaur.jsx')),
    },
    {
      id: 'miura',
      num: '02',
      name: 'Miura',
      tag: 'Cartel Lithograph · Toro Bravo',
      chip: '#D63324',
      Component: lazy(() => import('./Miura.jsx')),
    },
    {
      id: 'ten-oxen',
      num: '03',
      name: 'Ten Oxen',
      tag: 'Sumi-e Scroll · Zen Path',
      chip: '#171614',
      Component: lazy(() => import('./TenOxen.jsx')),
    },
    {
      id: 'longhorn',
      num: '04',
      name: 'Longhorn',
      tag: 'Enamel Chromolitho · Chisholm Trail',
      chip: '#2B8A9C',
      Component: lazy(() => import('./Longhorn.jsx')),
    },
    {
      id: 'apis',
      num: '05',
      name: 'Apis',
      tag: 'Temple Relief · Sacred Bull',
      chip: '#D9A438',
      Component: lazy(() => import('./Apis.jsx')),
    },
  ],
}

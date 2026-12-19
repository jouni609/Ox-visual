import { lazy } from 'react'

export default {
  id: 'ox-at-large',
  name: 'OX AT LARGE',
  tagline: 'Five places an ox turns up',
  accent: '#D81E5B',
  credit: 'Designed by Claude Opus 5.5',
  designs: [
    {
      id: 'horn',
      num: '01',
      name: 'Horn OK Please',
      tag: 'Truck Tailgate · Bail Pola',
      chip: '#D81E5B',
      Component: lazy(() => import('./Horn.jsx')),
    },
    {
      id: 'pecunia',
      num: '02',
      name: 'Pecunia',
      tag: 'Banknote Intaglio',
      chip: '#1F5B45',
      Component: lazy(() => import('./Pecunia.jsx')),
    },
    {
      id: 'luke',
      num: '03',
      name: 'Luke',
      tag: 'Apse Mosaic · Rome',
      chip: '#E08A5B',
      Component: lazy(() => import('./Luke.jsx')),
    },
    {
      id: 'plod',
      num: '04',
      name: 'Plod',
      tag: 'Phenakistoscope · 1833',
      chip: '#B4713A',
      Component: lazy(() => import('./Plod.jsx')),
    },
    {
      id: 'oxford',
      num: '05',
      name: 'Oxford',
      tag: 'City Arms',
      chip: '#1B4F9C',
      Component: lazy(() => import('./Oxford.jsx')),
    },
  ],
}

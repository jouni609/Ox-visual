import { lazy } from 'react'

export default {
  id: 'ox-sightings',
  name: 'OX SIGHTINGS',
  tagline: "Five things an ox did while you weren't looking.",
  accent: '#eeb55a',
  credit: 'Designed by Claude Sonnet 5.5',
  designs: [
    {
      id: 'audhumla',
      num: '01',
      name: 'Auðumbla',
      tag: 'Film poster',
      chip: '#3f7f97',
      Component: lazy(() => import('./Audhumla.jsx')),
    },
    {
      id: 'finish',
      num: '02',
      name: 'Photo Finish',
      tag: 'Racecourse print',
      chip: '#cf2b17',
      Component: lazy(() => import('./Finish.jsx')),
    },
    {
      id: 'plate',
      num: '03',
      name: 'Seeing Red',
      tag: 'Colour-vision plate',
      chip: '#8d9c4c',
      Component: lazy(() => import('./Plate.jsx')),
    },
    {
      id: 'helping',
      num: '04',
      name: 'Second Helping',
      tag: 'Paper peep-show',
      chip: '#ad572d',
      Component: lazy(() => import('./Helping.jsx')),
    },
    {
      id: 'ebru',
      num: '05',
      name: 'Ebru',
      tag: 'Marbled paper',
      chip: '#14233f',
      Component: lazy(() => import('./Ebru.jsx')),
    },
  ],
}

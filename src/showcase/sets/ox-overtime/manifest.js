import { lazy } from 'react'

export default {
  id: 'ox-overtime',
  name: 'OX OVERTIME',
  tagline: 'Five jobs it was never thanked for',
  accent: '#e8552b',
  credit: 'Designed by Claude Opus 5.6',
  designs: [
    { id: 'deck-zero', num: '01', name: 'Deck Zero', tag: 'Space film, 1974', chip: '#1c7f8f', Component: lazy(() => import('./DeckZero.jsx')) },
    { id: 'otto', num: '02', name: 'Otto', tag: 'Italian shoe shop', chip: '#1f49b6', Component: lazy(() => import('./Otto.jsx')) },
    { id: 'beehive', num: '03', name: 'Iz vola med', tag: 'Painted beehive', chip: '#a4481f', Component: lazy(() => import('./Beehive.jsx')) },
    { id: 'furrow', num: '04', name: 'Boustrophedon', tag: 'Dot-matrix printout', chip: '#b9dcc0', Component: lazy(() => import('./Furrow.jsx')) },
    { id: 'rest-day', num: '05', name: 'Rest Day', tag: 'Straw marquetry', chip: '#d9a441', Component: lazy(() => import('./RestDay.jsx')) },
  ],
}

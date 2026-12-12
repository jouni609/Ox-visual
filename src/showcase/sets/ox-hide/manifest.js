import { lazy } from 'react'

export default {
  id: 'ox-hide',
  name: 'Horn & Hide',
  tagline: 'From a Highland fringe to the stars',
  accent: '#fc7850',
  credit: 'Designed by GPT 6.3 Astra',
  designs: [
    { id: 'coo', num: '01', name: 'Hairy Coo', tag: 'Sticker Club', chip: '#ffb9cf', Component: lazy(() => import('./Coo.jsx')) },
    { id: 'range', num: '02', name: 'Open Range', tag: 'Prairie Cinema', chip: '#ed773c', Component: lazy(() => import('./Range.jsx')) },
    { id: 'pull', num: '03', name: 'The Pull', tag: 'Relief Print', chip: '#176049', Component: lazy(() => import('./Pull.jsx')) },
    { id: 'pool', num: '04', name: 'Still Water', tag: 'Rain Garden', chip: '#73e2e4', Component: lazy(() => import('./Pool.jsx')) },
    { id: 'sky', num: '05', name: 'Taurus', tag: 'Celestial Atlas', chip: '#b59bfd', Component: lazy(() => import('./Sky.jsx')) },
  ],
}

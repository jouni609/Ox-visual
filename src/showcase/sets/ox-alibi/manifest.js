import { lazy } from 'react'

export default {
  id: 'ox-alibi',
  name: 'OX ALIBI',
  tagline: 'It is not what it looks like.',
  accent: '#ffc04a',
  credit: 'Designed by Claude Sonnet 5.6',
  designs: [
    { id: 'beast', num: '01', name: 'Hollow Combe', tag: 'Creature feature', chip: '#c9261a', Component: lazy(() => import('./Beast.jsx')) },
    { id: 'customs', num: '02', name: 'Customs', tag: 'Baggage X-ray', chip: '#f08a1d', Component: lazy(() => import('./Customs.jsx')) },
    { id: 'cuckoo', num: '03', name: 'Kuckuck', tag: 'Carved clock', chip: '#8a4a24', Component: lazy(() => import('./Cuckoo.jsx')) },
    { id: 'gum', num: '04', name: 'Bubble Cud', tag: 'Gum wrapper', chip: '#ff5e99', Component: lazy(() => import('./Gum.jsx')) },
    { id: 'evensong', num: '05', name: 'Evensong', tag: 'Murmuration', chip: '#4a3566', Component: lazy(() => import('./Evensong.jsx')) },
  ],
}

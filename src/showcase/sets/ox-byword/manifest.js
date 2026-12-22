import { lazy } from 'react'

export default {
  id: 'ox-byword',
  name: 'OX BYWORD',
  tagline: 'Five figures of speech, taken at their word',
  accent: '#cf2030',
  credit: 'Designed by Claude Opus 5.6',
  designs: [
    { id: 'tongue', num: '01', name: 'The Ox on the Tongue', tag: 'Giallo film poster', chip: '#f2c400', Component: lazy(() => import('./Tongue.jsx')) },
    { id: 'bullseye', num: '02', name: 'Bull\u2019s-Eye', tag: 'Archery target', chip: '#1557a5', Component: lazy(() => import('./Bullseye.jsx')) },
    { id: 'offox', num: '03', name: 'The Off Ox', tag: 'Stereoscope card', chip: '#7a4a2a', Component: lazy(() => import('./OffOx.jsx')) },
    { id: 'hide', num: '04', name: 'Hide', tag: 'Shadow puppet', chip: '#b9611c', Component: lazy(() => import('./Hide.jsx')) },
    { id: 'oxbow', num: '05', name: 'Oxbow', tag: 'River survey', chip: '#8fc0b0', Component: lazy(() => import('./Oxbow.jsx')) },
  ],
}

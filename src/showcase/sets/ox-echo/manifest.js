import { lazy } from 'react'

export default {
  id: 'ox-echo',
  name: 'OX ECHO',
  tagline: 'Five ways a bovine leaves a mark, from a call to a trail in snow',
  accent: '#EB4427',
  credit: 'Designed by GPT 6.3 Astra',
  designs: [
    {
      id: 'bellow',
      num: '01',
      name: 'Bellow',
      tag: 'Jazz Sleeve · Voice',
      chip: '#EB4427',
      Component: lazy(() => import('./Bellow.jsx')),
    },
    {
      id: 'buttercup',
      num: '02',
      name: 'Buttercup',
      tag: 'Butter Wrap · Milk',
      chip: '#FBB940',
      Component: lazy(() => import('./Buttercup.jsx')),
    },
    {
      id: 'europa',
      num: '03',
      name: 'Europa',
      tag: 'Black Figure · Myth',
      chip: '#CF744B',
      Component: lazy(() => import('./Europa.jsx')),
    },
    {
      id: 'snowplow',
      num: '04',
      name: 'Snowplow',
      tag: 'Shin-hanga · Winter',
      chip: '#8CB8D4',
      Component: lazy(() => import('./WinterBison.jsx')),
    },
    {
      id: 'ankole',
      num: '05',
      name: 'Ankole',
      tag: 'Blacklight · Horns',
      chip: '#FF47AB',
      Component: lazy(() => import('./Ankole.jsx')),
    },
  ],
}

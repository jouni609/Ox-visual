import { lazy } from 'react'

export default {
  id: 'ox-reliquary',
  name: 'OX RELIQUARY',
  tagline: 'Five shrines of the horned beast',
  accent: '#C9281C',
  credit: 'Designed by DeepSeek V4.1 Flash',
  designs: [
    {
      id: 'nguni',
      num: '01',
      name: 'Nguni',
      tag: 'Ndebele Mural · Long-Horned Ox',
      chip: '#1CA7A0',
      Component: lazy(() => import('./Nguni.jsx')),
    },
    {
      id: 'puszta',
      num: '02',
      name: 'Puszta',
      tag: 'Constructivist Broadside · Hortobágy Grey',
      chip: '#C9281C',
      Component: lazy(() => import('./Puszta.jsx')),
    },
    {
      id: 'wisent',
      num: '03',
      name: 'Wisent',
      tag: 'Polish Poster · Białowieża Forest',
      chip: '#1E3A31',
      Component: lazy(() => import('./Wisent.jsx')),
    },
    {
      id: 'nandi',
      num: '04',
      name: 'Nandi',
      tag: 'Chola Bronze · Temple Bull',
      chip: '#C9973F',
      Component: lazy(() => import('./Nandi.jsx')),
    },
    {
      id: 'reine',
      num: '05',
      name: 'Reine',
      tag: 'Grosvenor Linocut · Valais Cow Fight',
      chip: '#E2472D',
      Component: lazy(() => import('./Reine.jsx')),
    },
  ],
}

import * as F from './forest.js'
import { random, smooth } from './smooth.js'
import './cuckoo.css'

const DOOR = 'M290 800 L290 350 C290 200 710 200 710 350 L710 800Z'
const CASE = 'M500 -30 L952 262 L904 274 L904 1080 L96 1080 L96 274 L48 262Z'

const f = (v) => v.toFixed(1)

const gouge = (x, y, angle, length, width) => {
  const dx = Math.cos(angle) * length / 2
  const dy = Math.sin(angle) * length / 2
  const nx = -Math.sin(angle) * width
  const ny = Math.cos(angle) * width
  return `M${f(x - dx)} ${f(y - dy)}Q${f(x + nx)} ${f(y + ny)} ${f(x + dx)} ${f(y + dy)}Q${f(x + nx * 0.25)} ${f(y + ny * 0.25)} ${f(x - dx)} ${f(y - dy)}`
}

function cuts(seed, box, count, length, width, flow) {
  const rnd = random(seed)
  const [x, y, w, h] = box
  let light = ''
  let dark = ''
  for (let i = 0; i < count; i += 1) {
    const px = x + rnd() * w
    const py = y + rnd() * h
    const d = gouge(px, py, flow(px, py) + (rnd() - 0.5) * 0.3, length * (0.6 + rnd() * 0.8), width * (0.5 + rnd()))
    if (rnd() > 0.5) light += d
    else dark += d
  }
  return { light, dark }
}

const radial = (cx, cy) => (x, y) => Math.atan2(y - cy, x - cx)
const around = (cx, cy) => (x, y) => Math.atan2(y - cy, x - cx) + Math.PI / 2

const GRAIN = cuts(3, [60, 0, 880, 1080], 900, 90, 4, () => Math.PI / 2)
const HEADCUTS = cuts(7, [355, 215, 290, 420], 420, 30, 6, radial(500, 250))
const NECKCUTS = cuts(11, [255, 420, 490, 390], 380, 46, 7, around(500, 300))
const MUZZLECUTS = cuts(13, [360, 585, 280, 165], 90, 26, 5, around(500, 820))
const HORNCUTS = cuts(17, [105, 55, 790, 200], 260, 26, 4, (x) => (x < 500 ? 0.5 : -0.5))

const leaf = smooth([[0, 0], [14, -20], [8, -34], [26, -44], [18, -60], [30, -76], [12, -82], [0, -106, 1], [-12, -82], [-30, -76], [-18, -60], [-26, -44], [-8, -34], [-14, -20]])

const LEAVES = (() => {
  const rnd = random(29)
  const list = []
  for (let i = 0; i < 9; i += 1) {
    const u = i / 9
    list.push([500 - u * 440, -12 + u * 284, -122 + rnd() * 40, 0.85 + rnd() * 0.3])
    list.push([500 - u * 440 - 14, -4 + u * 284 + 10, 176 + rnd() * 40, 0.66 + rnd() * 0.22])
    list.push([500 + u * 440, -12 + u * 284, 122 - rnd() * 40, 0.85 + rnd() * 0.3])
    list.push([500 + u * 440 + 14, -4 + u * 284 + 10, -176 - rnd() * 40, 0.66 + rnd() * 0.22])
  }
  for (let i = 0; i < 7; i += 1) {
    const y = 330 + i * 112
    list.push([112, y + 60, -34 - rnd() * 20, 0.72], [888, y + 60, 34 + rnd() * 20, 0.72])
    list.push([112, y + 60, 24 + rnd() * 16, 0.55], [888, y + 60, -24 - rnd() * 16, 0.55])
  }
  return list
})()

const NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']

function Cut({ set, light = '#fff1cf', dark = '#2a0f06', a = 0.3, b = 0.35 }) {
  return (
    <>
      <path d={set.light} fill={light} opacity={a} />
      <path d={set.dark} fill={dark} opacity={b} />
    </>
  )
}

function Cone({ x, y }) {
  const rows = [0, 1, 2, 3, 4, 5, 6]
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -20 C34 -10 44 40 30 90 C20 130 6 150 0 152 C-6 150 -20 130 -30 90 C-44 40 -34 -10 0 -20Z" fill="#3b1c0c" />
      {rows.map((r) => [-2, -1, 0, 1, 2].map((c) => {
        const cx = c * 15 + (r % 2) * 7 - 3
        const cy = r * 21 - 4
        const limit = 36 - Math.abs(r - 2) * 5
        return Math.abs(cx) > limit ? null : <path key={`${r}${c}`} d={`M${cx - 9} ${cy} Q${cx} ${cy + 24} ${cx + 9} ${cy} Q${cx} ${cy + 7} ${cx - 9} ${cy}Z`} fill="#8c5129" stroke="#2a1208" strokeWidth="1.5" />
      }))}
    </g>
  )
}

export default function Cuckoo() {
  return (
    <div className="th-ox-alibi-cuckoo">
      <h1 lang="de">Kuckuck!</h1>
      <p className="ox-alibi-cuckoo-moo" lang="de">Muh.</p>
      <svg className="ox-alibi-cuckoo-clock" viewBox="0 -44 1000 1244" aria-hidden="true">
        <defs>
          <linearGradient id="ox-alibi-cuckoo-wood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9a5a2e" />
            <stop offset="0.5" stopColor="#6b3418" />
            <stop offset="1" stopColor="#3d1a0b" />
          </linearGradient>
          <radialGradient id="ox-alibi-cuckoo-gloss" cx="0.35" cy="0.25" r="0.85">
            <stop offset="0" stopColor="#fff2d6" stopOpacity="0.55" />
            <stop offset="0.45" stopColor="#fff2d6" stopOpacity="0" />
            <stop offset="1" stopColor="#2a0c04" stopOpacity="0.55" />
          </radialGradient>
          <clipPath id="ox-alibi-cuckoo-case"><path d={CASE} /></clipPath>
          <clipPath id="ox-alibi-cuckoo-door"><path d="M290 800 L290 350 C290 200 710 200 710 350 L710 800Z M0 800 L1000 800 L1000 -100 L0 -100Z" /></clipPath>
          <clipPath id="ox-alibi-cuckoo-head"><path d={F.HEAD} /></clipPath>
          <clipPath id="ox-alibi-cuckoo-neck"><path d={F.NECK} /></clipPath>
          <clipPath id="ox-alibi-cuckoo-horns">{F.HORNS.map((d) => <path key={d} d={d} />)}</clipPath>
          <clipPath id="ox-alibi-cuckoo-nose"><path d={F.MUZZLE} /></clipPath>
        </defs>

        <g transform="translate(500 1010)">
          <g className="ox-alibi-cuckoo-pendulum">
            <rect x="-7" y="0" width="14" height="140" fill="#4a2410" />
            <path transform="translate(0 196) scale(1.15)" d={leaf} fill="#a5622f" stroke="#2a1006" strokeWidth="4" />
            <path transform="translate(0 196) scale(1.15)" d="M0 -6 L0 -92 M0 -30 L16 -46 M0 -30 L-16 -46 M0 -52 L18 -70 M0 -52 L-18 -70" fill="none" stroke="#3a190a" strokeWidth="3" />
          </g>
        </g>
        <path d="M176 800 L176 990 M824 800 L824 940" stroke="#c99a4c" strokeWidth="6" strokeDasharray="12 5" />

        <path d={CASE} fill="url(#ox-alibi-cuckoo-wood)" stroke="#1f0c04" strokeWidth="6" />
        <g clipPath="url(#ox-alibi-cuckoo-case)">
          <Cut set={GRAIN} light="#d8955a" dark="#200a02" a={0.28} b={0.4} />
          {[220, 340, 660, 780].map((x) => <rect key={x} x={x} y="0" width="3" height="1080" fill="#1f0c04" opacity="0.6" />)}
        </g>
        <path d="M500 -30 L952 262 L928 292 L500 20 L72 292 L48 262Z" fill="#54270f" stroke="#1f0c04" strokeWidth="5" />
        <path d="M500 -18 L936 264 M500 -18 L64 264" stroke="#d79a5e" strokeWidth="5" opacity="0.7" />

        {LEAVES.map(([x, y, r, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <path d={leaf} fill={i % 3 === 0 ? '#8d4d25' : '#73391a'} stroke="#1f0c04" strokeWidth="3.5" />
            <path d="M0 0 L0 -92 M0 -28 L17 -44 M0 -28 L-17 -44 M0 -52 L19 -70 M0 -52 L-19 -70" fill="none" stroke="#e0a466" strokeWidth="2.5" opacity="0.8" />
          </g>
        ))}

        <path d="M258 824 L258 344 C258 152 742 152 742 344 L742 824Z" fill="#8f5029" stroke="#1f0c04" strokeWidth="5" />
        <path d="M274 812 L274 348 C274 176 726 176 726 348 L726 812" fill="none" stroke="#e0a466" strokeWidth="6" />
        <path d={DOOR} fill="#160804" />
        <g stroke="#1f0c04" strokeWidth="5">
          <path d="M290 340 L150 300 L138 742 L290 800Z" fill="#7a3f1d" />
          <path d="M270 360 L170 332 L162 718 L270 764Z" fill="#94552b" />
          <path d="M710 340 L854 330 L866 770 L710 800Z" fill="#6b3418" />
          <path d="M732 362 L832 356 L842 738 L732 766Z" fill="#84461f" />
        </g>

        <g className="ox-alibi-cuckoo-ox">
          <g clipPath="url(#ox-alibi-cuckoo-door)">
            <g transform="translate(0 6)">
              <path d={F.NECK} fill="#8d3b1e" />
              <g clipPath="url(#ox-alibi-cuckoo-neck)">
                <Cut set={NECKCUTS} a={0.22} b={0.45} />
                <ellipse cx="500" cy="740" rx="200" ry="80" fill="#1c0702" opacity="0.55" />
              </g>
            </g>
          </g>
          <path d="M290 808 C286 710 300 620 350 540 L410 580 C376 640 360 720 362 808Z" fill="#8d3b1e" stroke="#24100a" strokeWidth="6" strokeLinejoin="round" />
          <path d="M310 776 C310 700 328 632 362 578 M336 778 C338 714 352 656 386 596" fill="none" stroke="#c2683a" strokeWidth="5" strokeLinecap="round" />
          <g transform="translate(0 6)">
            {F.EARS.map((d) => <path key={d} d={d} fill="#9c4424" stroke="#24100a" strokeWidth="6" />)}
            {F.EAR_INNERS.map((d) => <path key={d} d={d} fill="#d99a82" />)}
            <path d={F.HEAD} fill="#f2e6cc" stroke="#24100a" strokeWidth="7" />
            <g clipPath="url(#ox-alibi-cuckoo-head)">
              {F.PATCHES.map((d) => <path key={d} d={d} fill="#a8482a" />)}
              <Cut set={HEADCUTS} a={0.34} b={0.2} />
              <path d={F.HEAD} fill="url(#ox-alibi-cuckoo-gloss)" />
            </g>
            {F.HORNS.map((d) => <path key={d} d={d} fill="#e6c684" stroke="#24100a" strokeWidth="7" />)}
            <g clipPath="url(#ox-alibi-cuckoo-horns)">
              <Cut set={HORNCUTS} light="#fff6da" dark="#6b4318" a={0.6} b={0.5} />
              <circle cx="116" cy="58" r="62" fill="#3a2013" opacity="0.85" />
              <circle cx="884" cy="58" r="62" fill="#3a2013" opacity="0.85" />
            </g>
            <path d={F.FORELOCK} fill="#c2683a" stroke="#4a1d0c" strokeWidth="3" />
            <path d={F.MUZZLE} fill="#e0a088" stroke="#24100a" strokeWidth="6" />
            <g clipPath="url(#ox-alibi-cuckoo-nose)">
              <Cut set={MUZZLECUTS} a={0.32} b={0.22} />
              <path d={F.MUZZLE} fill="url(#ox-alibi-cuckoo-gloss)" />
            </g>
            {F.NOSTRILS.map((d) => <path key={d} d={d} fill="#45160f" />)}
            <path d="M434 716 Q500 700 566 716" fill="none" stroke="#6d2a1c" strokeWidth="6" strokeLinecap="round" />
            {F.EYES.map(([x, y], i) => (
              <g key={x}>
                <path d={`M${x - 40} ${y - 44} Q${x + (i ? 6 : -6)} ${y - 70} ${x + 40} ${y - (i ? 58 : 32)}`} transform={i ? `translate(${2 * x} 0) scale(-1 1)` : undefined} fill="none" stroke="#2a0d06" strokeWidth="10" strokeLinecap="round" />
                <circle cx={x} cy={y} r="33" fill="#fffaf0" stroke="#24100a" strokeWidth="6" />
                <circle cx={x + (i ? -8 : 8)} cy={y - 6} r="17" fill="#1a0a05" />
                <circle cx={x + (i ? -3 : 13)} cy={y - 12} r="5.5" fill="#fff" />
              </g>
            ))}
          </g>
        </g>

        <g stroke="#1f0c04" strokeWidth="5">
          <path d="M236 800 L764 800 L748 846 L252 846Z" fill="#a5622f" />
          <path d="M252 808 L748 808" stroke="#e6ad70" strokeWidth="5" />
        </g>
        <g transform="translate(318 800)">
          <path d="M-30 -30 C-6 -44 30 -40 34 -16 L42 34 C36 50 8 48 6 30 L2 10 L-4 30 C-10 50 -42 46 -44 28 L-40 -10 C-40 -20 -36 -26 -30 -30Z" fill="#8d3b1e" />
          <path d="M-44 6 C-22 -4 20 -4 40 8 L42 34 C36 50 8 48 6 30 L2 10 L-4 30 C-10 50 -42 46 -44 28Z" fill="#33180d" />
        </g>
        <g stroke="#f0c48a" strokeWidth="6" strokeLinecap="round" fill="none">
          <path className="ox-alibi-cuckoo-chip" d="M262 236 l-26 -26 M248 262 l-40 -8 M738 236 l26 -26 M752 262 l40 -8" />
        </g>

        <circle cx="500" cy="946" r="118" fill="#54270f" stroke="#1f0c04" strokeWidth="6" />
        <circle cx="500" cy="946" r="100" fill="#f2e6cc" stroke="#c99a4c" strokeWidth="7" />
        {NUMERALS.map((n, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2
          return <text key={n} x={500 + Math.cos(a) * 76} y={946 + Math.sin(a) * 76 + 7} textAnchor="middle" fontSize="21" fontWeight="700" fill="#24100a" fontFamily="'Grenze Gotisch', serif">{n}</text>
        })}
        <path d="M500 946 L493 920 L500 890 L507 920Z" fill="#24100a" />
        <path d="M497 946 L498 900 L500 878 L502 900 L503 946Z" fill="#24100a" />
        <circle cx="500" cy="946" r="10" fill="#c99a4c" stroke="#24100a" strokeWidth="3" />

        <Cone x={176} y={990} />
        <Cone x={824} y={940} />
      </svg>
      <p className="ox-alibi-cuckoo-plate">SET 14 · DESIGNED BY CLAUDE SONNET 5.6</p>
    </div>
  )
}

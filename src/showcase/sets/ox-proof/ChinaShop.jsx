import { useState } from 'react'
import { catmullClosed, catmullOpen } from './curve.js'
import './china-shop.css'

const BODY_PTS = [
  [532, 178, 0.14], [592, 182, 0.14], [648, 198, 0.14],
  [686, 208, 0.12], [716, 220, 0.12], [746, 244, 0.12],
  [778, 282, 0.12], [804, 314, 0.10], [816, 334, 0.08],
  [816, 358, 0.08], [802, 378, 0.08], [774, 384, 0.08],
  [748, 374, 0.10], [716, 362, 0.12], [686, 348, 0.12],
  [674, 372, 0.12], [668, 404, 0.14], [656, 434, 0.14],
  [638, 456, 0.12], [664, 476, 0.10], [692, 496, 0.08],
  [698, 518, 0.08], [676, 558, 0.08], [666, 582, 0.05],
  [672, 600, 0.04], [678, 622, 0.02], [656, 624, 0.02],
  [644, 612, 0.04], [636, 594, 0.04], [638, 578, 0.05],
  [648, 548, 0.08], [652, 520, 0.08], [612, 504, 0.10],
  [572, 478, 0.12], [540, 458, 0.14], [468, 464, 0.16],
  [398, 452, 0.16], [342, 428, 0.14], [316, 432, 0.12],
  [298, 462, 0.12], [276, 498, 0.12], [264, 532, 0.08],
  [276, 582, 0.08], [284, 610, 0.06], [300, 628, 0.04],
  [316, 650, 0.02], [274, 652, 0.02], [260, 644, 0.04],
  [254, 624, 0.04], [254, 606, 0.06], [244, 566, 0.08],
  [222, 524, 0.08], [226, 482, 0.10], [208, 436, 0.12],
  [188, 372, 0.14], [192, 310, 0.14], [206, 260, 0.10],
  [230, 234, 0.12], [274, 220, 0.14], [326, 222, 0.14],
  [394, 230, 0.16], [468, 202, 0.14],
]

const FAR_FORE_PTS = [
  [588, 442, 0.12], [588, 492, 0.10], [584, 534, 0.08],
  [586, 550, 0.08], [594, 592, 0.08], [598, 614, 0.06],
  [612, 630, 0.04], [626, 650, 0.02], [586, 652, 0.02],
  [574, 644, 0.04], [568, 624, 0.04], [566, 608, 0.06],
  [558, 570, 0.08], [550, 534, 0.08], [534, 490, 0.10],
  [516, 442, 0.12],
]

const FAR_HIND_PTS = [
  [234, 428, 0.12], [210, 480, 0.10], [194, 520, 0.08],
  [186, 570, 0.08], [182, 604, 0.06], [192, 624, 0.04],
  [206, 648, 0.02], [170, 648, 0.02], [158, 638, 0.04],
  [154, 618, 0.04], [154, 600, 0.06], [156, 562, 0.08],
  [150, 514, 0.08], [168, 472, 0.10], [192, 418, 0.12],
]

const NEAR_HORN_PTS = [
  [680, 224, 0.10], [706, 222, 0.14], [742, 206, 0.14],
  [774, 174, 0.14], [788, 134, 0.10], [784, 114, 0.02],
  [772, 136, 0.10], [754, 168, 0.14], [724, 194, 0.14],
  [684, 204, 0.10],
]

const FAR_HORN_PTS = [
  [708, 214, 0.10], [736, 204, 0.14], [768, 182, 0.14],
  [794, 148, 0.14], [808, 112, 0.10], [808, 94, 0.02],
  [794, 116, 0.10], [774, 146, 0.14], [746, 174, 0.14],
  [706, 198, 0.10],
]

const NEAR_EAR_PTS = [
  [670, 244, 0.10], [642, 238, 0.12], [612, 244, 0.12],
  [594, 256, 0.04], [614, 270, 0.12], [644, 270, 0.12],
  [672, 262, 0.10],
]

const FAR_EAR_PTS = [
  [718, 240, 0.10], [742, 232, 0.12], [760, 238, 0.04],
  [746, 252, 0.12], [724, 252, 0.10],
]

const TAIL_SHAFT_PTS = [
  [210, 258, 0.12], [180, 294, 0.14], [160, 354, 0.14],
  [168, 418, 0.14], [146, 464, 0.14],
]

const TAIL_TUFT_PTS = [
  [151, 452, 0.10], [132, 470, 0.14], [120, 498, 0.12],
  [130, 524, 0.04], [142, 510, 0.06], [148, 522, 0.04],
  [160, 494, 0.12], [158, 468, 0.14],
]

const BODY_PATH = catmullClosed(BODY_PTS)
const FAR_FORE_PATH = catmullClosed(FAR_FORE_PTS)
const FAR_HIND_PATH = catmullClosed(FAR_HIND_PTS)
const NEAR_HORN_PATH = catmullClosed(NEAR_HORN_PTS)
const FAR_HORN_PATH = catmullClosed(FAR_HORN_PTS)
const NEAR_EAR_PATH = catmullClosed(NEAR_EAR_PTS)
const FAR_EAR_PATH = catmullClosed(FAR_EAR_PTS)
const TAIL_PATH = catmullOpen(TAIL_SHAFT_PTS)
const TAIL_TUFT_PATH = catmullClosed(TAIL_TUFT_PTS)

function GingerJar({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M-26 0 C-36 -22 -36 -54 -22 -74 L22 -74 C36 -54 36 -22 26 0 Z" fill="#f7f3e8" stroke="#1b3f7e" strokeWidth="2.4" />
      <path d="M-20 -74 L-16 -86 L16 -86 L20 -74 Z" fill="#1d4486" />
      <ellipse cx="0" cy="-90" rx="14" ry="7" fill="#f7f3e8" stroke="#1b3f7e" strokeWidth="2.2" />
      <circle cx="0" cy="-99" r="5" fill="#1d4486" />
      <path d="M-28 -26 Q0 -18 28 -26 M-28 -52 Q0 -44 28 -52" fill="none" stroke="#1d4486" strokeWidth="2" />
      <circle cx="-11" cy="-38" r="6" fill="none" stroke="#2c5ba8" strokeWidth="2" />
      <circle cx="10" cy="-36" r="5" fill="none" stroke="#2c5ba8" strokeWidth="2" />
      <path d="M-4 -44 Q0 -34 4 -24" stroke="#2c5ba8" strokeWidth="1.8" fill="none" />
    </g>
  )
}

function TeacupStack({ x, y, count = 4 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {Array.from({ length: count }, (_, i) => {
        const cy = -i * 25
        const tilt = i % 2 === 0 ? -1.4 : 1.6
        return (
          <g key={i} transform={`translate(0, ${cy}) rotate(${tilt})`}>
            <ellipse cx="0" cy="0" rx="28" ry="5" fill="#f8f4ea" stroke="#1d4486" strokeWidth="2" />
            <path d="M-19 -2 C-18 -14 -14 -20 -16 -22 L16 -22 C14 -20 18 -14 19 -2 Z" fill="#f9f6ee" stroke="#1d4486" strokeWidth="2" />
            <path d="M16 -17 C25 -18 26 -7 18 -6" fill="none" stroke="#1d4486" strokeWidth="2.2" />
            <path d="M-14 -13 Q0 -9 14 -13" fill="none" stroke="#2c5ba8" strokeWidth="1.8" strokeDasharray="4 3" />
          </g>
        )
      })}
    </g>
  )
}

function WillowPlate({ x, y, r = 38 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r={r} fill="#f8f4ea" stroke="#1d4486" strokeWidth="2.4" />
      <circle cx="0" cy="0" r={r * 0.78} fill="none" stroke="#1d4486" strokeWidth="1.6" strokeDasharray="5 3" />
      <circle cx="0" cy="0" r={r * 0.56} fill="#e4edf8" stroke="#2a57a3" strokeWidth="1.4" />
      <path d={`M${-r * 0.35} ${r * 0.1} Q0 ${-r * 0.12} ${r * 0.35} ${r * 0.1}`} fill="none" stroke="#1d4486" strokeWidth="1.8" />
      <path d={`M${-r * 0.14} ${-r * 0.24} Q0 ${-r * 0.36} ${r * 0.14} ${-r * 0.22}`} fill="none" stroke="#1d4486" strokeWidth="1.8" />
    </g>
  )
}

function TallVase({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M-18 0 C-26 -24 -32 -66 -18 -96 C-12 -108 -10 -126 -16 -138 L16 -138 C10 -126 12 -108 18 -96 C32 -66 26 -24 18 0 Z" fill="#f7f3e8" stroke="#1b3f7e" strokeWidth="2.4" />
      <path d="M-23 -42 Q0 -34 23 -42 M-22 -74 Q0 -66 22 -74 M-14 -120 Q0 -116 14 -120" fill="none" stroke="#1d4486" strokeWidth="2.2" />
      <path d="M-14 -58 Q-4 -66 4 -54 Q10 -46 16 -58" fill="none" stroke="#2c5ba8" strokeWidth="2" />
      <ellipse cx="0" cy="-138" rx="16" ry="4" fill="#dce7f5" stroke="#1b3f7e" strokeWidth="2" />
    </g>
  )
}

export default function ChinaShop() {
  const [shivering, setShivering] = useState(false)

  const triggerShiver = () => {
    setShivering(false)
    requestAnimationFrame(() => setShivering(true))
  }

  return (
    <main className="th-ox-proof-china-shop">
      <header className="ox-proof-cs-header">
        <div className="ox-proof-cs-eyebrow">EST. 1884 · FINE BLUE &amp; WHITE PORCELAIN · LONDON</div>
        <h1 className="ox-proof-cs-title">CHINA SHOP</h1>
      </header>

      <div className="ox-proof-cs-stage">
        <svg className="ox-proof-cs-scene" viewBox="0 0 1440 820" aria-hidden="true">
          <defs>
            <clipPath id="ox-proof-cs-body"><path d={BODY_PATH} /></clipPath>
            <clipPath id="ox-proof-cs-ff"><path d={FAR_FORE_PATH} /></clipPath>
            <clipPath id="ox-proof-cs-fh"><path d={FAR_HIND_PATH} /></clipPath>
            <clipPath id="ox-proof-cs-nh"><path d={NEAR_HORN_PATH} /></clipPath>
            <clipPath id="ox-proof-cs-fh2"><path d={FAR_HORN_PATH} /></clipPath>
            <linearGradient id="ox-proof-cs-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efe7d5" />
              <stop offset="68%" stopColor="#e5dac2" />
              <stop offset="100%" stopColor="#d8cab0" />
            </linearGradient>
            <linearGradient id="ox-proof-cs-wood" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#351f15" />
              <stop offset="50%" stopColor="#4c2f20" />
              <stop offset="100%" stopColor="#2e1a11" />
            </linearGradient>
            <linearGradient id="ox-proof-cs-coat" x1="0.4" y1="0.05" x2="0.52" y2="1">
              <stop offset="0%" stopColor="#583220" />
              <stop offset="34%" stopColor="#3d2115" />
              <stop offset="72%" stopColor="#27140d" />
              <stop offset="100%" stopColor="#160a06" />
            </linearGradient>
            <linearGradient id="ox-proof-cs-far" x1="0.2" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#170b07" />
              <stop offset="52%" stopColor="#28140d" />
              <stop offset="100%" stopColor="#120805" />
            </linearGradient>
            <radialGradient id="ox-proof-cs-shoulder" cx="46%" cy="38%" r="54%">
              <stop offset="0%" stopColor="#945539" stopOpacity="0.72" />
              <stop offset="60%" stopColor="#623522" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#2b150e" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ox-proof-cs-rib" cx="50%" cy="42%" r="54%">
              <stop offset="0%" stopColor="#7a442c" stopOpacity="0.46" />
              <stop offset="65%" stopColor="#4e291b" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#2b150e" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ox-proof-cs-thigh" cx="48%" cy="38%" r="54%">
              <stop offset="0%" stopColor="#884d33" stopOpacity="0.62" />
              <stop offset="62%" stopColor="#552e1e" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#24110b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ox-proof-cs-horn-n" x1="0.1" y1="0.9" x2="0.9" y2="0.1">
              <stop offset="0%" stopColor="#bda884" />
              <stop offset="46%" stopColor="#f3e8ce" />
              <stop offset="78%" stopColor="#54473b" />
              <stop offset="100%" stopColor="#1c1614" />
            </linearGradient>
            <linearGradient id="ox-proof-cs-horn-f" x1="0.1" y1="0.9" x2="0.9" y2="0.1">
              <stop offset="0%" stopColor="#a89371" />
              <stop offset="48%" stopColor="#e5d7b7" />
              <stop offset="78%" stopColor="#473c32" />
              <stop offset="100%" stopColor="#181210" />
            </linearGradient>
            <linearGradient id="ox-proof-cs-muzzle" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#55443f" />
              <stop offset="45%" stopColor="#241c19" />
              <stop offset="100%" stopColor="#0f0b0a" />
            </linearGradient>
            <linearGradient id="ox-proof-cs-hoof" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#66564e" />
              <stop offset="55%" stopColor="#271f1b" />
              <stop offset="100%" stopColor="#0f0b09" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1440" height="680" fill="url(#ox-proof-cs-wall)" />

          <g opacity="0.52">
            <rect x="330" y="128" width="780" height="548" fill="#dfd4be" stroke="#9b876c" strokeWidth="2" />
            <line x1="330" y1="256" x2="1110" y2="256" stroke="#6c4935" strokeWidth="10" />
            <line x1="330" y1="398" x2="1110" y2="398" stroke="#6c4935" strokeWidth="10" />
            <line x1="330" y1="540" x2="1110" y2="540" stroke="#6c4935" strokeWidth="10" />
            <WillowPlate x={410} y={208} r={34} />
            <WillowPlate x={510} y={208} r={34} />
            <WillowPlate x={932} y={208} r={34} />
            <WillowPlate x={1030} y={208} r={34} />
            <GingerJar x={420} y={392} scale={0.78} />
            <GingerJar x={1016} y={392} scale={0.82} />
            <TeacupStack x={386} y={534} count={3} />
            <TeacupStack x={1054} y={534} count={3} />
          </g>

          <rect x="0" y="676" width="1440" height="144" fill="#ece4d3" />
          <g>
            {Array.from({ length: 16 }, (_, i) => {
              const x1 = i * 110 - 120
              const x2 = x1 + 55
              return (
                <g key={i}>
                  <polygon points={`${x1},676 ${x2},676 ${x2 - 42},748 ${x1 - 54},748`} fill={i % 2 === 0 ? '#1d4486' : '#f7f2e6'} opacity="0.22" />
                  <polygon points={`${x1 - 54},748 ${x2 - 42},748 ${x2 - 92},820 ${x1 - 114},820`} fill={i % 2 === 0 ? '#f7f2e6' : '#1d4486'} opacity="0.24" />
                </g>
              )
            })}
            <line x1="0" y1="676" x2="1440" y2="676" stroke="#3b2318" strokeWidth="4" />
          </g>

          <g>
            <rect x="28" y="88" width="276" height="632" fill="#2e1b12" stroke="#1e100a" strokeWidth="4" />
            <rect x="44" y="106" width="244" height="594" fill="#d9ceba" />
            <rect x="28" y="256" width="276" height="18" fill="url(#ox-proof-cs-wood)" />
            <rect x="28" y="420" width="276" height="18" fill="url(#ox-proof-cs-wood)" />
            <rect x="28" y="580" width="276" height="18" fill="url(#ox-proof-cs-wood)" />
            <rect x="28" y="698" width="276" height="24" fill="url(#ox-proof-cs-wood)" />

            <WillowPlate x={106} y={196} r={44} />
            <WillowPlate x={222} y={196} r={44} />
            <TallVase x={96} y={418} scale={0.96} />
            <GingerJar x={182} y={418} scale={0.98} />
            <g className={`ox-proof-cs-wobble-l ${shivering ? 'ox-proof-cs-shiver' : ''}`}>
              <TeacupStack x={252} y={418} count={4} />
            </g>
            <GingerJar x={106} y={578} scale={1.08} />
            <TallVase x={208} y={578} scale={0.92} />
            <TeacupStack x={108} y={696} count={3} />
            <GingerJar x={218} y={696} scale={0.94} />
          </g>

          <g>
            <rect x="1136" y="88" width="276" height="632" fill="#2e1b12" stroke="#1e100a" strokeWidth="4" />
            <rect x="1152" y="106" width="244" height="594" fill="#d9ceba" />
            <rect x="1136" y="256" width="276" height="18" fill="url(#ox-proof-cs-wood)" />
            <rect x="1136" y="420" width="276" height="18" fill="url(#ox-proof-cs-wood)" />
            <rect x="1136" y="580" width="276" height="18" fill="url(#ox-proof-cs-wood)" />
            <rect x="1136" y="698" width="276" height="24" fill="url(#ox-proof-cs-wood)" />

            <WillowPlate x={1216} y={196} r={44} />
            <WillowPlate x={1332} y={196} r={44} />
            <g className={`ox-proof-cs-wobble-r ${shivering ? 'ox-proof-cs-shiver' : ''}`}>
              <TeacupStack x={1188} y={418} count={5} />
            </g>
            <GingerJar x={1268} y={418} scale={0.96} />
            <TallVase x={1348} y={418} scale={0.94} />
            <TallVase x={1214} y={578} scale={0.96} />
            <GingerJar x={1318} y={578} scale={1.06} />
            <TeacupStack x={1224} y={696} count={3} />
            <GingerJar x={1332} y={696} scale={0.94} />
          </g>

          <g transform="translate(16, -24)">
          <g className={`ox-proof-cs-chandelier ${shivering ? 'ox-proof-cs-shiver-swing' : ''}`}>
            <line x1="948" y1="0" x2="948" y2="86" stroke="#b9842c" strokeWidth="5" />
            <circle cx="948" cy="92" r="10" fill="#d4a043" stroke="#6b4612" strokeWidth="2" />
            <path d="M846 138 C876 112 912 98 948 98 C984 98 1020 112 1050 138" fill="none" stroke="#c48e33" strokeWidth="4.5" />
            <line x1="846" y1="138" x2="846" y2="162" stroke="#b9842c" strokeWidth="2.5" />
            <line x1="948" y1="102" x2="948" y2="152" stroke="#b9842c" strokeWidth="2.5" />
            <line x1="1050" y1="138" x2="1050" y2="164" stroke="#b9842c" strokeWidth="2.5" />

            <g transform="translate(846, 178)">
              <ellipse cx="0" cy="4" rx="22" ry="4" fill="#f7f3e8" stroke="#1d4486" strokeWidth="2" />
              <path d="M-15 2 C-14 -10 -12 -16 -14 -18 L14 -18 C12 -16 14 -10 15 2 Z" fill="#f9f6ee" stroke="#1d4486" strokeWidth="2" />
              <path d="M14 -13 C22 -14 22 -4 14 -3" fill="none" stroke="#1d4486" strokeWidth="2" />
            </g>

            <g transform="translate(948, 174)">
              <path d="M-24 12 C-30 -6 -26 -24 -12 -30 L12 -30 C26 -24 30 -6 24 12 Z" fill="#f7f3e8" stroke="#1d4486" strokeWidth="2.2" />
              <path d="M24 -14 C36 -18 38 4 24 6" fill="none" stroke="#1d4486" strokeWidth="2.6" />
              <path d="M-24 -6 C-34 -12 -38 -20 -42 -24" fill="none" stroke="#1d4486" strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="0" cy="-32" rx="12" ry="5" fill="#1d4486" />
              <path d="M-20 -8 Q0 -2 20 -8" fill="none" stroke="#2c5ba8" strokeWidth="2" />
            </g>

            <g transform="translate(1050, 182)">
              <ellipse cx="0" cy="4" rx="22" ry="4" fill="#f7f3e8" stroke="#1d4486" strokeWidth="2" />
              <path d="M-15 2 C-14 -10 -12 -16 -14 -18 L14 -18 C12 -16 14 -10 15 2 Z" fill="#f9f6ee" stroke="#1d4486" strokeWidth="2" />
              <path d="M-14 -13 C-22 -14 -22 -4 -14 -3" fill="none" stroke="#1d4486" strokeWidth="2" />
            </g>
          </g>
          </g>

          <g transform="translate(324, 698)">
            <ellipse cx="0" cy="4" rx="34" ry="8" fill="#1d4486" opacity="0.16" />
            <TallVase x={0} y={0} scale={0.78} />
          </g>

          <g transform="translate(888, 728)" className={shivering ? 'ox-proof-cs-shiver' : ''}>
            <ellipse cx="0" cy="8" rx="34" ry="8" fill="#1d4486" opacity="0.18" />
            <ellipse cx="0" cy="4" rx="30" ry="6" fill="#f9f6ee" stroke="#1d4486" strokeWidth="2.2" />
            <path d="M-20 2 C-18 -14 -14 -22 -16 -24 L16 -24 C14 -22 18 -14 20 2 Z" fill="#f9f6ee" stroke="#1d4486" strokeWidth="2.2" />
            <path d="M16 -18 C27 -20 27 -5 17 -4" fill="none" stroke="#1d4486" strokeWidth="2.4" />
            <path d="M-14 -12 Q0 -7 14 -12" fill="none" stroke="#2c5ba8" strokeWidth="2" strokeDasharray="4 3" />
          </g>

          <g transform="translate(1078, 710)">
            <ellipse cx="0" cy="8" rx="38" ry="8" fill="#1d4486" opacity="0.18" />
            <TeacupStack x={0} y={4} count={3} />
          </g>

          <g transform="translate(274, 152) scale(0.92)">
            <ellipse cx="474" cy="656" rx="284" ry="22" fill="#2b1b12" opacity="0.22" />

            <path d={FAR_EAR_PATH} fill="#22110c" stroke="#120906" strokeWidth="2.6" strokeLinejoin="round" />

            <path d={FAR_HORN_PATH} fill="url(#ox-proof-cs-horn-f)" stroke="#120906" strokeWidth="2.6" strokeLinejoin="round" />
            <g clipPath="url(#ox-proof-cs-fh2)" opacity="0.42">
              <path d="M726 196 Q732 204 734 212 M744 186 Q750 194 752 202 M762 174 Q768 182 770 190 M780 156 Q786 164 788 172" fill="none" stroke="#4f3d2b" strokeWidth="1.6" />
            </g>

            <g>
              <path d={FAR_FORE_PATH} fill="url(#ox-proof-cs-far)" stroke="#120906" strokeWidth="2.8" strokeLinejoin="round" />
              <g clipPath="url(#ox-proof-cs-ff)">
                <path d="M566 462 C578 494 580 530 584 568 L566 568 C560 532 554 494 544 462 Z" fill="#462519" opacity="0.48" />
                <path d="M568 624 C590 624 612 628 630 650 L574 654 L566 638 Z" fill="url(#ox-proof-cs-hoof)" />
                <path d="M598 628 L606 650" stroke="#080504" strokeWidth="2.1" />
                <path d="M554 532 Q568 536 582 536" fill="none" stroke="#6d4330" strokeWidth="1.7" opacity="0.55" />
              </g>
              <path d={FAR_FORE_PATH} fill="none" stroke="#120906" strokeWidth="2.8" strokeLinejoin="round" />
            </g>

            <g>
              <path d={FAR_HIND_PATH} fill="url(#ox-proof-cs-far)" stroke="#120906" strokeWidth="2.8" strokeLinejoin="round" />
              <g clipPath="url(#ox-proof-cs-fh)">
                <path d="M154 622 C174 622 194 626 210 648 L162 650 L152 634 Z" fill="url(#ox-proof-cs-hoof)" />
                <path d="M182 626 L190 646" stroke="#080504" strokeWidth="2" />
                <path d="M162 516 Q178 518 192 520" fill="none" stroke="#6d4330" strokeWidth="1.6" opacity="0.5" />
              </g>
              <path d={FAR_HIND_PATH} fill="none" stroke="#120906" strokeWidth="2.8" strokeLinejoin="round" />
            </g>

            <path d={TAIL_PATH} fill="none" stroke="#120906" strokeWidth="11" strokeLinecap="round" />
            <path d={TAIL_PATH} fill="none" stroke="#361c14" strokeWidth="6.5" strokeLinecap="round" />
            <path d={TAIL_PATH} fill="none" stroke="#75412b" strokeWidth="2" strokeLinecap="round" transform="translate(-1.5, -1)" />
            <path d={TAIL_TUFT_PATH} fill="#1b0e0a" stroke="#120906" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M146 468 Q134 492 132 516 M152 474 Q144 496 142 518" fill="none" stroke="#683a26" strokeWidth="1.5" strokeLinecap="round" />

            <g>
              <path d={BODY_PATH} fill="url(#ox-proof-cs-coat)" />
              <g clipPath="url(#ox-proof-cs-body)">
                <ellipse cx="566" cy="264" rx="116" ry="88" fill="url(#ox-proof-cs-shoulder)" />
                <path d="M518 274 C576 266 632 308 648 378 C656 426 670 462 692 496 C668 512 634 498 594 476 C544 456 516 402 516 334 Z" fill="#633724" opacity="0.52" />
                <path d="M538 296 C576 292 612 326 624 378 C632 422 652 464 676 496 C658 502 634 486 604 466 C562 436 534 362 538 296 Z" fill="#884d33" opacity="0.44" />
                <ellipse cx="436" cy="316" rx="108" ry="78" fill="url(#ox-proof-cs-rib)" />
                <ellipse cx="266" cy="346" rx="88" ry="108" fill="url(#ox-proof-cs-thigh)" />
                <path d="M234 240 C294 222 380 238 466 208 C522 180 592 184 654 204 C610 200 544 200 482 224 C398 250 306 236 238 254 Z" fill="#be7c55" opacity="0.72" />
                <path d="M708 224 C742 244 778 282 804 322 L790 330 C766 294 732 258 698 238 Z" fill="#b06f4b" opacity="0.66" />
                <path d="M626 332 C658 340 678 376 670 416 C660 442 638 456 610 460 L620 414 C630 382 628 354 626 332 Z" fill="#160a06" opacity="0.72" />
                <path d="M652 342 Q640 376 628 412 M664 358 Q654 392 642 426 M636 332 Q620 366 608 400" fill="none" stroke="#8b5035" strokeWidth="2.1" strokeLinecap="round" opacity="0.58" />
                <path d="M316 404 C392 426 480 434 570 426 L570 474 L314 474 Z" fill="#120705" opacity="0.68" />
                <path d="M636 456 C668 474 690 492 696 514 C688 536 672 560 662 582 L650 576 C660 554 674 532 678 512 C672 496 650 480 622 464 Z" fill="#9c5c3d" opacity="0.60" />
                <path d="M614 494 C638 500 656 508 660 520 L644 552 L630 546 L642 520 Z" fill="#120705" opacity="0.54" />
                <path d="M294 460 C278 494 266 520 268 546 C274 578 282 602 294 620 L280 622 C268 600 258 570 254 538 C256 510 270 482 286 454 Z" fill="#8b5136" opacity="0.52" />
                <path d="M540 204 Q570 222 592 252 M560 200 Q592 218 614 248 M582 202 Q612 220 632 246" fill="none" stroke="#c9885e" strokeWidth="1.5" strokeOpacity="0.46" strokeLinecap="round" />
                <path d="M238 424 Q232 462 226 502 M264 534 Q244 528 228 524 M662 508 Q678 512 694 516" fill="none" stroke="#b97b54" strokeWidth="1.6" strokeOpacity="0.48" strokeLinecap="round" />
                <path d="M640 590 C658 592 672 598 680 622 L650 628 L634 604 Z" fill="url(#ox-proof-cs-hoof)" />
                <path d="M662 598 L666 623" stroke="#090504" strokeWidth="2.2" />
                <path d="M646 604 L670 610" stroke="#a88f7d" strokeWidth="1.3" opacity="0.55" />
                <path d="M258 622 C284 622 304 626 320 650 L268 654 L256 638 Z" fill="url(#ox-proof-cs-hoof)" />
                <path d="M292 626 L298 650" stroke="#090504" strokeWidth="2.2" />
                <path d="M270 638 L306 640" stroke="#a88f7d" strokeWidth="1.3" opacity="0.55" />
                <path d="M822 324 C798 316 772 324 764 344 C758 362 768 384 790 388 L824 388 Z" fill="url(#ox-proof-cs-muzzle)" />
                <path d="M808 332 C794 326 778 330 772 340 C782 336 796 336 808 340 Z" fill="#9a8780" opacity="0.52" />
                <path d="M806 346 C800 340 792 343 793 351 C794 358 803 358 806 352 Z" fill="#070505" />
                <path d="M780 352 C774 346 766 350 768 358 C770 364 778 363 780 356 Z" fill="#070505" />
                <path d="M810 370 Q788 376 766 366" fill="none" stroke="#090606" strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <path d={BODY_PATH} fill="none" stroke="#120906" strokeWidth="2.8" strokeLinejoin="round" />
            </g>

            <path d="M684 222 Q698 230 712 224 M692 234 Q706 242 720 236" fill="none" stroke="#8d543a" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M708 264 Q726 252 742 262" fill="none" stroke="#a66848" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="725" cy="274" rx="12" ry="9.2" transform="rotate(14 725 274)" fill="#f6efe2" stroke="#120906" strokeWidth="2.2" />
            <ellipse cx="729" cy="271" rx="7.2" ry="7.2" fill="#2d1710" />
            <circle cx="730" cy="270" r="4.1" fill="#080505" />
            <circle cx="727.5" cy="267.5" r="2.3" fill="#fffdf8" />
            <path d="M714 282 Q726 287 738 282" fill="none" stroke="#8a5138" strokeWidth="1.6" strokeLinecap="round" />

            <path d="M548 296 C532 342 540 404 578 468" fill="none" stroke="#120906" strokeWidth="2.1" strokeLinecap="round" opacity="0.62" />
            <path d="M654 514 C668 510 682 510 694 516" fill="none" stroke="#120906" strokeWidth="1.9" strokeLinecap="round" opacity="0.68" />
            <path d="M320 238 C334 268 324 304 298 322" fill="none" stroke="#120906" strokeWidth="1.8" strokeLinecap="round" opacity="0.52" />
            <path d="M298 460 C276 430 254 390 238 336" fill="none" stroke="#120906" strokeWidth="2" strokeLinecap="round" opacity="0.58" />
            <path d="M234 426 C230 464 228 494 224 520" fill="none" stroke="#120906" strokeWidth="1.8" strokeLinecap="round" opacity="0.58" />

            <path d={NEAR_EAR_PATH} fill="#321911" stroke="#120906" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M662 250 Q636 246 608 256 Q634 265 660 260 Z" fill="#6f3e2e" />

            <path d={NEAR_HORN_PATH} fill="url(#ox-proof-cs-horn-n)" stroke="#120906" strokeWidth="2.8" strokeLinejoin="round" />
            <g clipPath="url(#ox-proof-cs-nh)" opacity="0.46">
              <path d="M696 204 Q702 214 704 224 M714 200 Q720 210 724 220 M732 192 Q738 202 742 210 M750 180 Q756 188 762 196 M766 164 Q772 172 776 178" fill="none" stroke="#4f3d2b" strokeWidth="1.8" />
              <path d="M696 212 C734 206 764 180 780 132" fill="none" stroke="#fff9eb" strokeWidth="2.4" opacity="0.65" />
            </g>
          </g>
        </svg>
      </div>

      <footer className="ox-proof-cs-footer">
        <div className="ox-proof-cs-meta">
          <button
            type="button"
            className="ox-proof-cs-bell-btn"
            onClick={triggerShiver}
            aria-label="Test the shelves"
          >
            HANDLE WITH CARE · NO BREAKAGES
          </button>
          <span className="ox-proof-cs-sig">SET 11 · DESIGNED BY GEMINI NEON</span>
        </div>
      </footer>
    </main>
  )
}

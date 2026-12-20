import * as c from './art-rest.js'
import { seeded } from './art-marble.js'
import './helping.css'

const k = 'ox-sightings-sh'
const line = '#3a1f14'

const rand = seeded(31)
const straw = (count, x, y, w, h, len) => {
  let d = ''
  for (let i = 0; i < count; i++) {
    const px = x + rand() * w
    const py = y + rand() * h
    const a = (rand() - 0.5) * 1.3
    const l = len * (0.5 + rand())
    d += `M${px.toFixed(0)} ${py.toFixed(0)}l${(Math.cos(a) * l).toFixed(0)} ${(Math.sin(a) * l * 0.6).toFixed(0)}`
  }
  return d
}
const bedBack = straw(240, -40, 560, 1060, 80, 56)
const bedFront = straw(130, -20, 620, 1020, 44, 48)
const snow = Array.from({ length: 34 }, () => [rand() * 200, rand() * 200, 1.4 + rand() * 2.6])
const grass = Array.from({ length: 46 }, (_, i) => `M${336 + i * 13} 570q${(rand() * 10 - 5).toFixed(0)} -18 ${(rand() * 14 - 7).toFixed(0)} -${(24 + rand() * 26).toFixed(0)}`).join('')
const daisies = [[398, 500], [452, 528], [512, 496], [566, 522], [624, 502], [676, 530], [398, 450], [792, 510], [846, 498]]

function Window() {
  return (
    <g clipPath={`url(#${k}-window)`}>
      <rect x="330" y="240" width="600" height="340" fill="#7cc7ee" />
      <g className="ox-sightings-sh-sun">
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M768 290L776 318L760 318Z" fill="#ffd75a" transform={`rotate(${i * 30} 768 350)`} />)}
      </g>
      <circle cx="768" cy="350" r="30" fill="#ffcc2f" />
      <g className="ox-sightings-sh-cloud" fill="#fffdf4">
        <path d="M410 356c4-22 36-26 46-8 10-20 46-14 46 8 24-2 30 24 8 26H410c-22 0-22-26 0-26Z" />
        <path d="M606 322c4-14 24-18 32-6 8-14 32-8 32 6 18 0 20 18 4 18h-68c-14 0-14-18 0-18Z" />
      </g>
      <path d="M330 446C420 386 520 402 612 436S800 388 930 420V580H330Z" fill="#5d9b4a" />
      <path d="M512 420l18-30 18 30Z M524 420v12h12v-12Z" fill="#b8503a" />
      <path d="M330 486C440 446 560 492 660 478S840 450 930 480V580H330Z" fill="#8cbd3c" />
      <path d="M582 470c2-26 16-38 32-38s28 14 30 38Z" fill="#e8b84a" stroke="#a9781f" strokeWidth="3" />
      <path d="M596 448l20-12M606 462l28-18" stroke="#a9781f" strokeWidth="2.5" />
      <path d="M330 524C450 500 600 534 700 520S860 500 930 514V580H330Z" fill="#e3b53a" />
      <path d={grass} fill="none" stroke="#b8871c" strokeWidth="3" strokeLinecap="round" />
      {daisies.map(([x, y]) => (
        <g key={`${x}${y}`}>
          {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={x} cy={y - 8} rx="4" ry="8" fill="#fffaf0" transform={`rotate(${i * 60} ${x} ${y})`} />)}
          <circle cx={x} cy={y} r="4.5" fill="#e8890f" />
        </g>
      ))}
      <g className="ox-sightings-sh-bird" fill="none" stroke="#2a3a6b" strokeWidth="4" strokeLinecap="round">
        <path d="M470 414q12-12 22 0q10-12 22 0" />
        <path d="M540 388q9-9 16 0q8-9 16 0" />
      </g>
      <path d={c.windowShape} fill="none" stroke="#1d0f09" strokeWidth="20" opacity=".3" />
    </g>
  )
}

export default function Helping() {
  return (
    <section className="th-ox-sightings-helping">
      <div className="ox-sightings-sh-wall" aria-hidden="true">
        <svg className="ox-sightings-sh-pane" viewBox="0 0 200 200">
          <clipPath id={`${k}-pane`}><path d="M20 190V80C20 36 56 10 100 10s80 26 80 70v110Z" /></clipPath>
          <g clipPath={`url(#${k}-pane)`}>
            <rect width="200" height="200" fill="#16264f" />
            <circle cx="142" cy="58" r="22" fill="#f3f0dc" />
            <path d="M0 150C50 122 100 160 140 140S190 130 200 140V200H0Z" fill="#c9d8ee" />
            <path d="M40 148l14-40 14 40Z M62 152l12-30 12 30Z" fill="#35507e" />
            <g className="ox-sightings-sh-snow" fill="#ffffff">
              {snow.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
              {snow.map(([x, y, r]) => <circle key={`b${x}-${y}`} cx={x} cy={y - 200} r={r} />)}
            </g>
          </g>
          <path d="M20 190V80C20 36 56 10 100 10s80 26 80 70v110ZM100 10V190M20 108H180" fill="none" stroke="#8a5a36" strokeWidth="9" />
        </svg>
      </div>

      <svg className="ox-sightings-sh-cow" viewBox="0 40 1000 630" aria-hidden="true" overflow="visible">
        <clipPath id={`${k}-window`}><path d={c.windowShape} /></clipPath>
        <path d={bedBack} stroke="#d9a53c" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g className="ox-sightings-sh-tail">
          <path d={c.tail} fill="none" stroke="#7a3f22" strokeWidth="15" strokeLinecap="round" />
          <path d={c.tuft} fill={line} />
        </g>
        <path d={c.body} fill="#ad572d" stroke={line} strokeWidth="6" strokeLinejoin="round" />
        {c.patches.map((d) => <path key={d} d={d} fill="#f4e6cc" />)}
        <Window />
        <path d={c.windowShape} fill="none" stroke="#f7ead0" strokeWidth="10" strokeLinejoin="round" />
        <path d={c.windowShape} fill="none" stroke={line} strokeWidth="3" />
        <path d={c.hindLeg} fill="#bb6236" stroke={line} strokeWidth="6" strokeLinejoin="round" />
        <path d={c.foreLeg} fill="#bb6236" stroke={line} strokeWidth="6" strokeLinejoin="round" />
        {c.hooves.map((d) => <path key={d} d={d} fill="#ead9b4" stroke={line} strokeWidth="5" />)}

        <path d={c.hornLeft} fill="#f0dfb8" stroke={line} strokeWidth="5" />
        <path d={c.hornRight} fill="#f0dfb8" stroke={line} strokeWidth="5" />
        <g className="ox-sightings-sh-ear-left">
          <path d={c.earLeft} fill="#ad572d" stroke={line} strokeWidth="5" />
          <path d={c.earInLeft} fill="#e0957e" />
        </g>
        <path d={c.earRight} fill="#ad572d" stroke={line} strokeWidth="5" />
        <path d={c.earInRight} fill="#e0957e" />
        <path d={c.head} fill="#b35b2f" stroke={line} strokeWidth="6" />
        <path d={c.blaze} fill="#f6ead2" />
        <g fill="#8d4524">
          <path d="M140 250q30-30 62-12q-30 2-44 34Z" />
          <path d="M312 248q-30-30-60-12q30 2 42 34Z" />
        </g>
        {c.eyes.map((e) => (
          <g key={e.x}>
            <ellipse cx={e.x} cy={e.y} rx="15" ry="10" fill="#1c0f09" />
            <circle cx={e.x - 5} cy={e.y - 3} r="3.5" fill="#fff" />
          </g>
        ))}
        {c.eyes.map((e) => (
          <g key={e.y + e.x}>
            <path d={`M${e.x - 19} ${e.y}Q${e.x} ${e.y - 19} ${e.x + 19} ${e.y}Q${e.x} ${e.y - 4} ${e.x - 19} ${e.y}Z`} fill="#c4723f" stroke={line} strokeWidth="4" strokeLinejoin="round" />
            <path d={`M${e.x - 22} ${e.y - 26}Q${e.x} ${e.y - 36} ${e.x + 22} ${e.y - 26}`} fill="none" stroke="#8d4524" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
        <g className="ox-sightings-sh-chew">
          <path d={c.muzzle} fill="#e6af9a" stroke={line} strokeWidth="5" />
          {c.nostrils.map((d) => <path key={d} d={d} fill={line} />)}
          <path d={c.mouth} fill="none" stroke={line} strokeWidth="6" strokeLinecap="round" />
          <g fill="none" strokeLinecap="round">
            <path d={c.straw} stroke="#e7b53f" strokeWidth="6" />
            <path d="M340 440q22 4 40 0" stroke="#e7b53f" strokeWidth="4" />
          </g>
          <circle cx="388" cy="438" r="11" fill="#fffaf0" />
          <circle cx="388" cy="438" r="4.5" fill="#e8890f" />
        </g>
        <path d={bedFront} stroke="#efc054" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>

      <svg className="ox-sightings-sh-post ox-sightings-sh-left" viewBox="0 0 100 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H72C60 120 88 240 70 380C58 520 84 660 66 780L78 900H0Z" fill="#5b321f" />
        <path d="M0 0H40C32 160 52 300 38 460S50 740 36 900H0Z" fill="#3b1f15" />
      </svg>
      <svg className="ox-sightings-sh-post ox-sightings-sh-right" viewBox="0 0 100 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M100 0H28C40 120 12 240 30 380C42 520 16 660 34 780L22 900H100Z" fill="#5b321f" />
        <path d="M100 0H60C68 160 48 300 62 460S50 740 64 900H100Z" fill="#3b1f15" />
      </svg>

      <header className="ox-sightings-sh-gable">
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H1440V150C1320 120 1240 196 1120 176S900 236 720 236S440 186 320 196S110 120 0 160Z" fill="#8c2f25" />
          <path d="M0 160C110 120 200 186 320 196S540 236 720 236S1000 196 1120 176S1320 120 1440 150V172C1320 146 1240 218 1120 198S900 258 720 258S440 208 320 218S110 146 0 184Z" fill="#f4f1e6" />
        </svg>
        <p>Paper Peep-Show, No. 4</p>
        <h1>July, Again</h1>
      </header>

      <p className="ox-sightings-sh-imprint">SET 10 · DESIGNED BY CLAUDE SONNET 5.5</p>
    </section>
  )
}

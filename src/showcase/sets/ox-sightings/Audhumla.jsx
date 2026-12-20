import * as a from './art-audhumla.js'
import { seeded } from './art-marble.js'
import './audhumla.css'

const k = 'ox-sightings-au'

function fur(seed, count, box, angle, length) {
  const rand = seeded(seed)
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = box[0] + rand() * box[2]
    const y = box[1] + rand() * box[3]
    const turn = ((angle(x, y) + (rand() - 0.5) * 16) * Math.PI) / 180
    const len = length * (0.5 + rand())
    const dx = Math.cos(turn) * len
    const dy = Math.sin(turn) * len
    d += `M${x.toFixed(0)} ${y.toFixed(0)}q${(dx / 2 - dy * 0.14).toFixed(1)} ${(dy / 2 + dx * 0.14).toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)}`
  }
  return d
}

const flow = (x, y) => (x < 640 ? 128 + (y - 500) * 0.03 : 96 + (y - 400) * 0.05)
const coatLight = fur(11, 620, [220, 220, 900, 760], flow, 26)
const coatDark = fur(29, 520, [260, 420, 860, 600], flow, 30)
const sky = seeded(5)
const stars = Array.from({ length: 90 }, () => [sky() * 1600, sky() * 560, 0.6 + sky() * sky() * 2.6])

export default function Audhumla() {
  return (
    <section className="th-ox-sightings-audhumla">
      <svg className="ox-sightings-au-sky" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${k}-night`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#070b1c" />
            <stop offset=".58" stopColor="#14335a" />
            <stop offset=".8" stopColor="#3f7f97" />
            <stop offset="1" stopColor="#0d1f36" />
          </linearGradient>
          <linearGradient id={`${k}-veil`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fe0c2" stopOpacity="0" />
            <stop offset=".7" stopColor="#7fe0c2" stopOpacity=".32" />
            <stop offset="1" stopColor="#7fe0c2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1600" height="1000" fill={`url(#${k}-night)`} />
        <g fill={`url(#${k}-veil)`}>
          <path d="M-40 520C220 380 330 90 610 70C560 250 700 330 560 520C430 640 180 600-40 660Z" />
          <path d="M520 600C760 420 700 160 1040 40C1000 260 1260 220 1180 480C1080 620 760 560 520 600Z" opacity=".7" />
          <path d="M1120 560C1340 420 1350 170 1640 90L1640 520C1480 560 1300 520 1120 560Z" opacity=".55" />
        </g>
        <g fill="#f3ead6">
          {stars.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity=".75" />)}
        </g>
        <path d="M-20 824L130 770L250 806L420 736L560 800L690 770L860 826L1040 756L1220 812L1400 740L1620 806L1620 1000L-20 1000Z" fill="#1c4463" />
        <path d="M-20 866C260 828 420 900 700 868C960 838 1130 900 1620 850L1620 1000L-20 1000Z" fill="#0c1b31" />
      </svg>

      <svg className="ox-sightings-au-cow" viewBox="0 0 960 1200" overflow="visible" aria-hidden="true">
        <defs>
          <linearGradient id={`${k}-hide`} gradientUnits="userSpaceOnUse" x1="320" y1="260" x2="900" y2="980">
            <stop offset="0" stopColor="#fdf3da" />
            <stop offset=".45" stopColor="#ecd7b4" />
            <stop offset="1" stopColor="#8d6a63" />
          </linearGradient>
          <linearGradient id={`${k}-horn`} gradientUnits="userSpaceOnUse" x1="480" y1="60" x2="660" y2="280">
            <stop offset="0" stopColor="#fff0c4" />
            <stop offset="1" stopColor="#b3874f" />
          </linearGradient>
          <linearGradient id={`${k}-ice`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d5f6fb" />
            <stop offset="1" stopColor="#4f9cc0" />
          </linearGradient>
          <linearGradient id={`${k}-tongue`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8304f" />
            <stop offset=".6" stopColor="#e66680" />
            <stop offset="1" stopColor="#f48d9c" />
          </linearGradient>
          <radialGradient id={`${k}-nose`} cx=".3" cy=".3" r=".8">
            <stop offset="0" stopColor="#e7aba0" />
            <stop offset="1" stopColor="#9d5d64" />
          </radialGradient>
          <clipPath id={`${k}-headclip`}><path d={a.head} /></clipPath>
          <radialGradient id={`${k}-mist`}>
            <stop offset="0" stopColor="#e9fbff" stopOpacity=".9" />
            <stop offset="1" stopColor="#e9fbff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path d={a.iceSide} fill="#2f6f95" />
        <path d={a.iceFront} fill={`url(#${k}-ice)`} />
        <path d={a.iceTop} fill="#e4fbfc" />
        <path d={a.hair} fill="#8a5a30" stroke="#3a2416" strokeWidth="4" />
        <path d={a.face} fill="#e6c3a8" stroke="#5a3428" strokeWidth="4" />
        <g fill="none" stroke="#5a3428" strokeWidth="5" strokeLinecap="round">
          {a.faceLines.slice(2).map((d) => <path key={d} d={d} />)}
          <g className="ox-sightings-au-shut">{a.faceLines.slice(0, 2).map((d) => <path key={d} d={d} />)}</g>
        </g>
        <g className="ox-sightings-au-open">
          <ellipse cx="177" cy="1063" rx="19" ry="11" fill="#fff6ea" stroke="#5a3428" strokeWidth="4" />
          <ellipse cx="257" cy="1063" rx="19" ry="11" fill="#fff6ea" stroke="#5a3428" strokeWidth="4" />
          <circle cx="181" cy="1061" r="8" fill="#2c6f98" />
          <circle cx="261" cy="1061" r="8" fill="#2c6f98" />
        </g>
        <path d={a.iceFront} fill="#a8ecf6" opacity=".24" />
        <g fill="#f4feff" opacity=".7">{a.glints.map((d) => <path key={d} d={d} />)}</g>
        <path d={a.ice} fill="none" stroke="#e4fbfc" strokeWidth="4" strokeLinejoin="round" />
        <path d={a.iceFront} fill="none" stroke="#e4fbfc" strokeWidth="2.5" />

        <g className="ox-sightings-au-head">
          <path d={a.hornFar} fill="#8f7350" stroke="#241318" strokeWidth="5" />
          <path d={a.cavity} fill="#4a1622" />
          <path d={a.head} fill={`url(#${k}-hide)`} stroke="#241318" strokeWidth="6" strokeLinejoin="round" />
          <g clipPath={`url(#${k}-headclip)`}>
            <path d={a.jawShade} fill="#9a7462" opacity=".55" />
            <path d={a.neckShade} fill="#6d4c57" opacity=".55" />
            <path d={a.forehead} fill="#fffaec" opacity=".85" />
            {a.folds.map((d) => <path key={d} d={d} fill="#8d6a63" opacity=".4" />)}
            <path d={coatLight} fill="none" stroke="#fff8e6" strokeWidth="2.6" strokeLinecap="round" opacity=".55" />
            <path d={coatDark} fill="none" stroke="#7a5650" strokeWidth="2.2" strokeLinecap="round" opacity=".4" />
            <path d={a.head} fill="none" stroke="#79cfe0" strokeWidth="22" opacity=".38" />
          </g>
          <path d={a.lowerLip} fill={`url(#${k}-nose)`} stroke="#241318" strokeWidth="5" />
          <path d={a.mouth} fill="none" stroke="#241318" strokeWidth="8" strokeLinecap="round" />
          <g className="ox-sightings-au-tongue">
            <path d={a.tongue} fill={`url(#${k}-tongue)`} stroke="#5c1c32" strokeWidth="6" strokeLinejoin="round" />
            <path d={a.tongueGroove} fill="none" stroke="#8f2b48" strokeWidth="6" strokeLinecap="round" />
          </g>
          <path d={a.muzzle} fill={`url(#${k}-nose)`} stroke="#241318" strokeWidth="5" />
          <path d={a.nostril} fill="#2e1119" />
          <path d="M252 646C268 622 296 612 322 618" fill="none" stroke="#f6cfc4" strokeWidth="9" strokeLinecap="round" />
          <path d={a.jaw} fill="none" stroke="#8a6458" strokeWidth="6" strokeLinecap="round" />
          <path d={a.ear} fill={`url(#${k}-hide)`} stroke="#241318" strokeWidth="6" />
          <path d={a.earInner} fill="#b66a70" />
          <path d={a.eyeball} fill="#c7a688" />
          <path d={a.lid} fill="#b0917a" />
          <path d={a.closed} fill="none" stroke="#2a1410" strokeWidth="8" strokeLinecap="round" />
          <g fill="none" stroke="#2a1c22" strokeWidth="5" strokeLinecap="round">
            {a.lashes.map((d) => <path key={d} d={d} />)}
          </g>
          <path d={a.brow} fill="none" stroke="#8a6458" strokeWidth="7" strokeLinecap="round" />
          <path d={a.hornNear} fill={`url(#${k}-horn)`} stroke="#241318" strokeWidth="6" />
          <g fill="none" stroke="#8a6440" strokeWidth="5" strokeLinecap="round">
            {a.hornRings.map((d) => <path key={d} d={d} />)}
          </g>
          <path d={a.lock} fill="#d9bd8f" stroke="#241318" strokeWidth="4" />
          <g className="ox-sightings-au-breath" fill={`url(#${k}-mist)`}>
            <ellipse cx="196" cy="668" rx="62" ry="40" />
            <ellipse cx="138" cy="656" rx="80" ry="52" />
            <ellipse cx="84" cy="678" rx="60" ry="36" />
          </g>
        </g>
      </svg>

      <div className="ox-sightings-au-type">
        <p className="ox-sightings-au-source">A film from the Prose Edda</p>
        <h1 lang="is">Auðumbla</h1>
        <p className="ox-sightings-au-line">Day one, hair. Day two, a head.<br />Day three, a man.</p>
        <p className="ox-sightings-au-bill">SET 10 · DESIGNED BY CLAUDE SONNET 5.5</p>
      </div>
    </section>
  )
}

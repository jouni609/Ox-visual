import { smooth, tube } from './relief.js'
import './otto.css'

const WHITE = '#fdf8ea', SHADE = '#b4c8e0', DEEP = '#86a3c9', INK = '#17162a', RED = '#e4291c', DARK = '#9e1212'
const T = (p, w) => smooth(tube(p, w))
const PUMP = 'M3 -44C10 -34 9 -20 5 -12L7 0H-1L-7 -15C-26 -20 -42 -3 -58 0H-96C-107 0 -108 -10 -98 -14C-80 -20 -66 -28 -55 -40C-46 -29 -24 -26 3 -44Z'

const Shape = ({ d, f }) => <path d={d} fill={f} />

const Pump = ({ x = 0, y = 0, flip, size = 0.86 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
    <path d={PUMP} fill={RED} />
    <path d="M-55 -40C-46 -29 -24 -26 3 -44C-12 -37 -40 -38 -55 -40Z" fill={DARK} />
    <path d="M-100 -8C-86 -14 -76 -17 -66 -23" stroke="#ffb49e" strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
)

const Foot = ({ x, y, bare }) => (
  <g>
    <Shape f={INK} d={`M${x - 17} ${y - 66}C${x - 20} ${y - 40} ${x - 34} ${y - 30} ${x - 40} ${y - 6}L${x - 14} ${y - 4}L${x} ${y - 34}L${x + 14} ${y - 4}L${x + 40} ${y - 6}C${x + 34} ${y - 30} ${x + 20} ${y - 40} ${x + 17} ${y - 66}Z`} />
    <Pump x={x - 18} y={y + 27} />
    {!bare && <Pump x={x + 18} y={y + 27} flip />}
  </g>
)

const BODY = [[250, 330], [318, 292], [396, 276], [470, 292], [580, 306], [690, 296], [770, 282], [832, 300], [866, 356], [868, 440], [846, 520], [800, 566], [720, 560], [620, 590], [510, 606], [420, 606], [340, 590], [282, 530], [246, 440]]
const HEAD = [[0, -132], [36, -130], [62, -104], [72, -62], [64, -10], [50, 44], [52, 84], [60, 116], [48, 148], [0, 160], [-48, 148], [-60, 116], [-52, 84], [-50, 44], [-64, -10], [-72, -62], [-62, -104], [-36, -130]]

const Side = ({ m }) => (
  <g transform={`scale(${m} 1)`}>
    <Shape f="#ecd9ae" d={T([[34, -112], [82, -130], [130, -166], [146, -226]], [36, 34, 26, 5])} />
    <Shape f={INK} d={T([[131, -168], [144, -198], [146, -227]], [26, 17, 4])} />
    <Shape f={m > 0 ? SHADE : WHITE} d={smooth([[58, -92], [104, -104], [154, -90], [170, -66], [128, -54], [82, -56]])} />
    <Shape f={INK} d={smooth([[78, -82], [118, -88], [150, -74], [118, -66], [86, -68]])} />
  </g>
)

const Eye = ({ m }) => (
  <g transform={`scale(${m} 1)`}>
    <Shape f={INK} d={smooth([[28, -46], [42, -60], [62, -52], [64, -38], [48, -30], [32, -34]])} />
    <circle cx={m > 0 ? 40 : 52} cy="-50" r="5" fill={WHITE} />
    <path className="ox-overtime-otto-lid" d="M22 -64L68 -64L70 -28L24 -26Z" fill={m > 0 ? SHADE : WHITE} />
    <path d="M22 -76Q42 -94 66 -72" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
  </g>
)

const BOXES = [[0, 176, 190], [204, 176, 190], [98, 118, 190], [22, 60, 190], [110, 2, 190]]
const LIDS = ['#fdf8ea', '#e4291c', '#1f49b6', '#fdf8ea', '#e4291c']

export default function Otto() {
  return (
    <main className="th-ox-overtime-otto" lang="it">
      <div className="ox-overtime-otto-floor" aria-hidden="true" />
      <svg className="ox-overtime-otto-boxes" viewBox="-6 -20 420 262" aria-hidden="true">
        {BOXES.map(([x, y, w], i) => (
          <g key={y + x} transform={`translate(${x} ${y})`}>
            <rect x="4" y="14" width={w - 8} height="44" fill={i % 2 ? '#f6ddb0' : '#16337f'} />
            <rect x={w * 0.62} y="14" width={w * 0.38 - 4} height="44" fill={i % 2 ? '#d9b77c' : '#0f245f'} />
            <rect width={w} height="17" fill={LIDS[i]} />
            <g transform={`translate(${w * 0.36} 53) scale(.42)`}><path d={PUMP} fill={i % 2 ? RED : '#f7bf35'} /></g>
          </g>
        ))}
      </svg>
      <svg className="ox-overtime-otto-ox" viewBox="60 40 900 940" aria-hidden="true">
        <g fill="#d18c14">
          <ellipse cx="402" cy="963" rx="112" ry="8" /><ellipse cx="612" cy="963" rx="112" ry="8" /><ellipse cx="830" cy="963" rx="112" ry="8" />
        </g>
        <Shape f={SHADE} d={T([[650, 500], [606, 620], [640, 728], [622, 800], [610, 880]], [170, 104, 58, 38, 32])} />
        <Foot x={608} y={936} />
        <g className="ox-overtime-otto-lift">
          <Shape f={SHADE} d={T([[330, 500], [262, 610], [198, 690], [206, 712], [230, 800]], [130, 100, 62, 54, 32])} />
          <Foot x={236} y={852} bare />
        </g>
        <g className="ox-overtime-otto-tail">
          <path d="M846 316C900 330 912 420 896 520" stroke={WHITE} strokeWidth="15" fill="none" strokeLinecap="round" />
          <Shape f={INK} d={smooth([[888, 508], [904, 508], [920, 570], [902, 640], [880, 570]])} />
        </g>
        <Shape f={WHITE} d={smooth(BODY)} />
        <Shape f={SHADE} d={smooth([[430, 600], [540, 572], [660, 556], [760, 510], [790, 566], [700, 566], [600, 594], [500, 608]])} />
        <Shape f={WHITE} d={T([[780, 400], [778, 530], [838, 706], [834, 790], [826, 880]], [170, 162, 66, 40, 34])} />
        <Shape f={SHADE} d={smooth([[704, 570], [756, 640], [806, 700], [822, 780], [818, 880], [810, 880], [808, 760], [770, 680]])} />
        <Foot x={826} y={936} />
        <Shape f={WHITE} d={T([[400, 480], [404, 590], [404, 716], [403, 744], [403, 800], [402, 880]], [150, 108, 64, 60, 38, 34])} />
        <Shape f={SHADE} d={smooth([[352, 590], [384, 650], [380, 740], [392, 880], [384, 880], [374, 740], [366, 660]])} />
        <Foot x={402} y={936} />
        <path d="M470 330C452 400 462 470 480 520M716 330C700 370 716 420 730 450M806 330C826 344 838 370 838 400" stroke={SHADE} strokeWidth="13" fill="none" strokeLinecap="round" />
        <Shape f={SHADE} d={smooth([[214, 380], [290, 340], [352, 400], [350, 500], [320, 560], [270, 500], [240, 460]])} />
        <g transform="translate(236 330) rotate(9)">
          <Side m={-1} /><Side m={1} />
          <Shape f={WHITE} d={smooth(HEAD)} />
          <Shape f={SHADE} d={smooth([[14, -120], [58, -100], [70, -60], [60, -6], [48, 44], [50, 84], [26, 60], [34, 0], [34, -60]])} />
          <Shape f={DEEP} d={smooth([[-34, -132], [-16, -150], [0, -140], [18, -152], [36, -130], [22, -104], [6, -84], [-10, -100], [-24, -96]])} />
          <Eye m={-1} /><Eye m={1} />
          <Shape f={INK} d={smooth([[-46, 86], [0, 76], [46, 86], [58, 116], [44, 146], [0, 156], [-44, 146], [-58, 116]])} />
          <ellipse cx="-28" cy="108" rx="10" ry="7" fill="#737a96" transform="rotate(-24 -28 108)" /><ellipse cx="28" cy="108" rx="10" ry="7" fill="#737a96" transform="rotate(24 28 108)" />
          <path d="M-26 138Q0 126 26 138" stroke="#8b92ab" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
        <g transform="translate(415 138)">
          <g className="ox-overtime-otto-hung"><g transform="rotate(64)"><Pump x={4} y={40} flip size={1} /></g></g>
        </g>
        <Shape f={INK} d={smooth([[402, 150], [412, 138], [416, 112], [420, 138], [414, 154]])} />
      </svg>
      <div className="ox-overtime-otto-words">
        <p className="ox-overtime-otto-script">Calzature</p>
        <h1 className="ox-overtime-otto-name" aria-label="Otto"><span>Ot</span><span>to</span></h1>
      </div>
      <p className="ox-overtime-otto-shop">Firenze, via de’ Neri 8</p>
      <p className="ox-overtime-otto-sign" lang="en">SET 16 · DESIGNED BY CLAUDE OPUS 5.6</p>
      <svg className="ox-overtime-otto-grain" aria-hidden="true">
        <filter id="ox-overtime-otto-brush"><feTurbulence type="fractalNoise" baseFrequency=".012 .55" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 .04  0 0 0 0 .05  0 0 0 0 .16  0 0 0 2.4 -1.12" /></filter>
        <rect width="100%" height="100%" filter="url(#ox-overtime-otto-brush)" />
      </svg>
    </main>
  )
}

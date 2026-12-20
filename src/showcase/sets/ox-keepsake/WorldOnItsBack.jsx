import { cr } from './shapes.js'
import './world-on-its-back.css'

const P = {
  body: [[160, 108], [150, 124], [142, 150], [134, 176], [128, 200], [128, 222], [140, 244], [156, 250], [174, 240], [184, 228], [206, 232], [232, 238], [282, 242], [320, 234], [348, 216], [366, 184], [364, 154], [348, 128], [312, 118], [286, 110], [266, 94], [248, 72], [222, 64], [196, 76], [176, 98]],
  hornL: [[72, 112], [48, 106], [26, 92], [10, 70], [2, 42], [13, 40], [24, 62], [42, 82], [64, 96], [88, 102], [94, 118]],
  hornR: [[132, 112], [156, 106], [178, 92], [194, 70], [202, 42], [191, 40], [180, 62], [162, 82], [140, 96], [116, 102], [110, 118]],
  earL: [[64, 140], [38, 132], [16, 140], [24, 160], [50, 166], [72, 154]],
  earR: [[140, 140], [166, 132], [188, 140], [180, 160], [154, 166], [132, 154]],
  head: [[102, 100], [134, 108], [150, 136], [148, 170], [138, 196], [122, 208], [102, 212], [82, 207], [65, 195], [54, 168], [54, 134], [70, 108]],
  legFN: [[158, 204], [206, 208], [204, 236], [200, 258], [198, 274], [200, 296], [156, 296], [150, 286], [160, 270], [160, 244], [150, 222], [146, 210]],
  legFF: [[216, 206], [250, 210], [248, 246], [244, 270], [246, 292], [212, 292], [208, 284], [214, 266], [214, 238], [204, 220]],
  legHN: [[300, 214], [348, 214], [350, 250], [342, 276], [344, 294], [300, 294], [294, 284], [304, 262], [300, 236]],
  legHF: [[354, 204], [384, 206], [388, 242], [382, 270], [384, 290], [348, 290], [344, 280], [352, 258], [350, 230], [340, 214]],
  tail: [[358, 136], [382, 128], [394, 146], [398, 184], [390, 214], [378, 212], [384, 180], [382, 152], [360, 150]],
  tuft: [[378, 208], [394, 204], [402, 226], [390, 250], [370, 240], [370, 220]],
}

const D = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, cr(v)]))

const S = '#33231a'
const G = '#d9ae52'
const GL = '#f0d48a'
const GD = '#a87b2e'
const LAP = '#245590'
const LAPD = '#183e6e'
const LAPL = '#3a75b0'
const TUR = '#2e9396'
const TURL = '#63bdb4'
const ROSE = '#d07a6e'
const CREAM = '#f3e6c8'
const INK = '#1c1410'

const DOTS = [[190, 160], [200, 174], [206, 190], [232, 158], [252, 206], [272, 172], [286, 196], [308, 164], [328, 184], [334, 212], [232, 216], [258, 150], [288, 222], [344, 176], [296, 138], [238, 92], [258, 108], [264, 126], [226, 104]]

function Flower({ cx, cy, r, petal, center, n = 6, rot = 0 }) {
  const petals = Array.from({ length: n }, (_, i) => (
    <ellipse
      key={i}
      cx="0"
      cy={(-r * 0.58).toFixed(1)}
      rx={(r * 0.36).toFixed(1)}
      ry={(r * 0.52).toFixed(1)}
      fill={petal}
      stroke={S}
      strokeWidth="1.1"
      transform={`rotate(${((i * 360) / n).toFixed(0)})`}
    />
  ))
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {petals}
      <circle r={(r * 0.3).toFixed(1)} fill={center} stroke={S} strokeWidth="1.1" />
      <circle r={(r * 0.1).toFixed(1)} fill={CREAM} />
    </g>
  )
}

function Leaf({ x, y, len, rot, fill }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0 C ${len * 0.3} ${-len * 0.36} ${len * 0.78} ${-len * 0.26} ${len} 0 C ${len * 0.7} ${len * 0.2} ${len * 0.28} ${len * 0.22} 0 0 Z`} fill={fill} stroke={S} strokeWidth="1.4" />
      <path d={`M ${len * 0.08} 0 C ${len * 0.4} ${-len * 0.05} ${len * 0.66} ${-len * 0.03} ${len * 0.9} 0`} fill="none" stroke={G} strokeWidth="1.2" />
    </g>
  )
}

function OxArt() {
  return (
    <g transform="translate(38 82) scale(0.79)">
      <g fill={LAPD} stroke={S} strokeWidth="2.6" strokeLinejoin="round">
        <path d={D.legFF} />
        <path d={D.legHF} />
      </g>
      <g fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round">
        <path d="M228 220 C230 244 228 266 228 280" />
        <path d="M364 214 C368 238 368 258 366 272" />
      </g>
      <path d={D.tail} fill={LAPD} stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M364 142 C382 154 388 190 382 208" fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round" />
      <path d={D.tuft} fill={G} stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
      <g fill="none" stroke={GD} strokeLinecap="round">
        <path d="M384 214 C382 224 380 234 377 242" strokeWidth="1.8" />
        <path d="M390 212 C390 222 388 234 384 240" strokeWidth="1.6" />
        <path d="M378 212 C376 222 374 230 372 236" strokeWidth="1.6" />
      </g>
      <g fill={LAP} stroke={S} strokeWidth="2.6" strokeLinejoin="round">
        <path d={D.legFN} />
        <path d={D.legHN} />
      </g>
      <g fill="none" stroke={G} strokeWidth="2.4" strokeLinecap="round">
        <path d="M168 214 C168 238 168 260 170 274" />
        <path d="M318 220 C320 244 318 264 318 278" />
      </g>
      <g fill="none" stroke={GL} strokeWidth="1.8" strokeLinecap="round">
        <path d="M188 216 C188 238 186 256 186 268" />
        <path d="M334 222 C334 242 332 260 330 272" />
      </g>
      <path d={D.body} fill="url(#ox-keepsake-world-lapis)" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
      <g clipPath="url(#ox-keepsake-world-cBody)">
        <path d="M114 188 L174 192 C180 216 170 244 150 254 C134 252 122 238 116 218 Z" fill={TUR} />
        <path d="M128 196 C130 214 136 230 148 242" fill="none" stroke={GL} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M146 196 C148 214 154 228 164 238" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" opacity=".85" />
        <path d="M170 150 C192 134 226 132 250 146 C230 158 196 162 170 150 Z" fill={TUR} stroke={S} strokeWidth="2" />
        <path d="M182 148 C204 142 224 142 240 146" fill="none" stroke={GL} strokeWidth="2" strokeLinecap="round" />
        <path d="M212 208 C242 190 282 190 306 206 C280 218 240 220 212 208 Z" fill={LAPD} stroke={S} strokeWidth="2" />
        <path d="M224 207 C250 198 280 198 298 205" fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M236 212 C256 206 278 206 292 210" fill="none" stroke={GL} strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
        <g fill="none" stroke={G} strokeWidth="4.4" strokeLinecap="round">
          <path d="M344 174 C356 184 354 202 338 206 C322 210 310 196 318 184 C324 174 340 178 338 190 C337 195 331 196 329 192" />
          <path d="M296 152 C284 142 266 146 264 160 C262 174 278 180 288 172 C294 166 290 156 280 158" />
          <path d="M244 86 C258 90 268 102 270 116 C258 112 244 114 234 124" />
          <path d="M222 94 C226 106 232 116 240 124" />
          <path d="M186 186 C196 178 210 182 212 192 C214 202 200 206 194 198 C191 194 194 188 200 189" />
        </g>
        <g fill="none" stroke={GL} strokeWidth="1.6" strokeLinecap="round">
          <path d="M344 174 C356 184 354 202 338 206 C322 210 310 196 318 184" />
          <path d="M296 152 C284 142 266 146 264 160 C262 174 278 180 288 172" />
          <path d="M186 186 C196 178 210 182 212 192" />
        </g>
        <path d="M176 104 C190 88 208 74 228 70 C240 68 252 74 262 86 C276 100 296 110 318 116 C338 124 350 134 358 152" fill="none" stroke={G} strokeWidth="2.2" strokeDasharray="1 5.4" strokeLinecap="round" />
        <path d="M160 214 C200 226 260 230 322 224" fill="none" stroke={GL} strokeWidth="1.8" strokeDasharray="1 5" strokeLinecap="round" />
        <Flower cx="236" cy="166" r="11" petal={ROSE} center={GL} n={6} rot={10} />
        <Flower cx="286" cy="186" r="9" petal={CREAM} center={G} n={5} rot={0} />
        <Flower cx="322" cy="146" r="9" petal={ROSE} center={GL} n={6} rot={20} />
        <Flower cx="332" cy="220" r="8" petal={CREAM} center={G} n={5} rot={36} />
        <Flower cx="204" cy="192" r="7" petal={TURL} center={GL} n={5} rot={0} />
        <Flower cx="270" cy="222" r="7" petal={ROSE} center={GL} n={5} rot={14} />
        <Leaf x={168} y={176} len={17} rot={20} fill={TUR} />
        <Leaf x={300} y={214} len={16} rot={-40} fill={TURL} />
        <Leaf x={260} y={134} len={14} rot={10} fill={TURL} />
        {DOTS.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="1.9" fill={GL} />
            <circle cx={x} cy={y} r="0.8" fill={GD} />
          </g>
        ))}
      </g>
      <path d={D.body} fill="none" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
      <g fill={G} stroke={S} strokeWidth="2.4" strokeLinejoin="round">
        <path d="M213 272 C226 268 240 270 246 275 L250 284 L244 292 L212 292 L208 284 Z" />
        <path d="M352 268 C366 264 378 266 384 270 L388 279 L384 286 L376 290 L348 290 L344 280 Z" />
        <path d="M160 274 C174 270 190 272 200 278 L202 288 L198 294 L158 294 L151 286 Z" />
        <path d="M303 274 C318 270 334 272 344 276 L349 283 L343 292 L300 294 L294 284 Z" />
      </g>
      <g fill="none" stroke={S} strokeWidth="2" strokeLinecap="round">
        <path d="M229 280 L229 291" /><path d="M366 274 L366 288" /><path d="M179 282 L179 293" /><path d="M321 280 L321 293" />
      </g>
      <g fill="none" stroke={GL} strokeWidth="1.6" strokeLinecap="round">
        <path d="M215 276 C222 274 232 275 240 278" /><path d="M354 272 C362 270 372 271 380 274" />
        <path d="M162 278 C172 275 186 276 196 280" /><path d="M305 278 C316 275 330 276 340 279" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M160 108 C176 126 188 150 190 174 C190 192 185 206 179 216" stroke={S} strokeWidth="15" />
        <path d="M160 108 C176 126 188 150 190 174 C190 192 185 206 179 216" stroke={G} strokeWidth="10.5" />
        <path d="M160 108 C176 126 188 150 190 174 C190 192 185 206 179 216" stroke={GD} strokeWidth="1.6" strokeDasharray="2 5" />
      </g>
      <g stroke={S} strokeWidth="1.6">
        <circle cx="165" cy="118" r="3.6" fill={TUR} /><circle cx="176" cy="136" r="3.8" fill={TUR} /><circle cx="185" cy="156" r="3.8" fill={TUR} /><circle cx="188" cy="176" r="3.8" fill={TUR} /><circle cx="184" cy="196" r="3.6" fill={TUR} />
      </g>
      <g fill={CREAM}>
        <circle cx="164" cy="117" r="1.2" /><circle cx="175" cy="135" r="1.2" /><circle cx="184" cy="155" r="1.2" /><circle cx="187" cy="175" r="1.2" /><circle cx="183" cy="195" r="1.2" />
      </g>
      <g>
        <path d="M179 218 C177 228 173 236 171 244" fill="none" stroke={S} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M179 218 C177 228 173 236 171 244" fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="171" cy="244" r="4.4" fill={TUR} stroke={S} strokeWidth="1.6" />
        <path d="M169 248 C165 254 163 260 163 266 M171 249 C171 256 171 262 171 268 M173 249 C176 255 178 261 179 265" fill="none" stroke={S} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M169 248 C165 254 163 260 163 266 M171 249 C171 256 171 262 171 268 M173 249 C176 255 178 261 179 265" fill="none" stroke={G} strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <path d={D.hornL} fill={G} stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
      <path d={D.hornR} fill={G} stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
      <g fill="none" strokeLinecap="round">
        <path d="M70 106 C48 98 26 82 12 56" stroke={GL} strokeWidth="2.6" />
        <path d="M64 100 C62 108 62 114 66 120" stroke={GD} strokeWidth="2.2" />
        <path d="M44 86 C40 92 38 98 40 104" stroke={GD} strokeWidth="2.2" />
        <path d="M26 68 C22 74 18 80 14 82" stroke={GD} strokeWidth="2.2" />
        <path d="M12 52 C8 56 6 60 4 64" stroke={GD} strokeWidth="2" />
        <path d="M134 106 C156 98 178 82 192 56" stroke={GL} strokeWidth="2.6" />
        <path d="M140 100 C142 108 142 114 138 120" stroke={GD} strokeWidth="2.2" />
        <path d="M160 86 C164 92 166 98 164 104" stroke={GD} strokeWidth="2.2" />
        <path d="M178 68 C182 74 186 80 190 82" stroke={GD} strokeWidth="2.2" />
        <path d="M192 52 C196 56 198 60 200 64" stroke={GD} strokeWidth="2" />
      </g>
      <path d="M2 44 C2 38 8 34 14 36 C10 38 8 42 10 46 Z" fill={S} />
      <path d="M202 44 C202 38 196 34 190 36 C194 38 196 42 194 46 Z" fill={S} />
      <path d={D.earL} fill={LAPL} stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M62 146 C48 142 32 144 24 148 C32 156 48 159 62 154 Z" fill={ROSE} stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M54 149 C44 148 36 148 30 149" fill="none" stroke={GL} strokeWidth="1.6" strokeLinecap="round" />
      <path d={D.earR} fill={LAPL} stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M142 146 C156 142 172 144 180 148 C172 156 156 159 142 154 Z" fill={ROSE} stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M150 149 C160 148 168 148 174 149" fill="none" stroke={GL} strokeWidth="1.6" strokeLinecap="round" />
      <path d={D.head} fill="url(#ox-keepsake-world-lapis)" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
      <g clipPath="url(#ox-keepsake-world-cHead)">
        <path d="M54 168 C70 204 132 208 150 164 L154 216 L50 216 Z" fill="#122f58" opacity=".4" />
        <path d="M66 120 C76 108 90 103 104 103" fill="none" stroke={LAPL} strokeWidth="4" strokeLinecap="round" opacity=".7" />
      </g>
      <path d={D.head} fill="none" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
      <g>
        <Flower cx="102" cy="121" r="8.5" petal={CREAM} center={ROSE} n={8} rot={0} />
        <path d="M60 170 C62 160 74 160 77 167 C76 174 67 175 65 169" fill="none" stroke={G} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M144 170 C142 160 130 160 127 167 C128 174 137 175 139 169" fill="none" stroke={G} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M62 146 C68 137 84 136 92 143 C86 152 70 154 62 146 Z" fill={CREAM} stroke={S} strokeWidth="2" />
        <ellipse cx="77.5" cy="144.6" rx="5.4" ry="3.6" fill={INK} />
        <circle cx="75.8" cy="143.4" r="1.3" fill={CREAM} />
        <path d="M58 137 C68 129 84 129 95 136" fill="none" stroke={S} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M66 152 C72 156 82 156 89 151" fill="none" stroke={S} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M142 146 C136 137 120 136 112 143 C118 152 134 154 142 146 Z" fill={CREAM} stroke={S} strokeWidth="2" />
        <ellipse cx="126.5" cy="144.6" rx="5.4" ry="3.6" fill={INK} />
        <circle cx="124.8" cy="143.4" r="1.3" fill={CREAM} />
        <path d="M146 137 C136 129 120 129 109 136" fill="none" stroke={S} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M138 152 C132 156 122 156 115 151" fill="none" stroke={S} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M102 164 C122 164 136 176 134 190 C132 202 118 208 102 208 C86 208 72 202 70 190 C68 176 82 164 102 164 Z" fill={CREAM} stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M92 170 C98 167 106 167 112 170" fill="none" stroke={GL} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M84 184 C88 180 96 182 96 189 C96 194 90 196 86 193 C83 191 82 187 84 184 Z" fill={INK} />
        <path d="M120 184 C116 180 108 182 108 189 C108 194 114 196 118 193 C121 191 122 187 120 184 Z" fill={INK} />
        <path d="M86 187 C88 185 91 185 93 187" fill="none" stroke={G} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M118 187 C116 185 113 185 111 187" fill="none" stroke={G} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M88 198 C94 203 110 203 116 198" fill="none" stroke={S} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M102 192 L102 203" fill="none" stroke={S} strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </g>
  )
}

const MEDS = [
  { bg: TUR, fg: GL, kind: 0 },
  { bg: ROSE, fg: CREAM, kind: 1 },
  { bg: G, fg: INK, kind: 2 },
  { bg: CREAM, fg: LAPD, kind: 3 },
  { bg: TURL, fg: INK, kind: 0 },
  { bg: ROSE, fg: GL, kind: 2 },
  { bg: G, fg: LAPD, kind: 1 },
]

function WheelMark({ kind, color }) {
  if (kind === 0) return <path d="M0 -4.8 L4.2 0 L0 4.8 L-4.2 0 Z" fill={color} />
  if (kind === 1) return <path d="M -3.2 -2 A 3.9 3.9 0 1 0 3 2.4 A 4.8 4.8 0 1 1 -3.2 -2 Z" fill={color} />
  if (kind === 2) return <g fill={color}><circle cx="-3" cy="0" r="1.5" /><circle cx="3" cy="0" r="1.5" /><circle cx="0" cy="-3" r="1.1" opacity=".8" /></g>
  return <path d="M0 -5 L1.5 -1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5 -1.5 Z" fill={color} />
}

function Wheel() {
  const meds = MEDS.map((m, i) => {
    const a = ((-90 + (i * 360) / 7) * Math.PI) / 180
    const x = (Math.cos(a) * 32).toFixed(1)
    const y = (Math.sin(a) * 32).toFixed(1)
    return (
      <g key={i} transform={`translate(${x} ${y})`}>
        <circle r="8.8" fill={m.bg} stroke={S} strokeWidth="1.9" />
        <circle r="6.7" fill="none" stroke={m.fg} strokeWidth="1" opacity=".7" />
        <WheelMark kind={m.kind} color={m.fg} />
      </g>
    )
  })
  const spokes = Array.from({ length: 7 }, (_, i) => {
    const a = ((-90 + (i * 360) / 7 + 25.7) * Math.PI) / 180
    return <line key={i} x1={(Math.cos(a) * 12).toFixed(1)} y1={(Math.sin(a) * 12).toFixed(1)} x2={(Math.cos(a) * 48).toFixed(1)} y2={(Math.sin(a) * 48).toFixed(1)} stroke={GL} strokeWidth="2.2" strokeLinecap="round" opacity=".85" />
  })
  const beads = Array.from({ length: 14 }, (_, i) => {
    const a = ((i * 360) / 14 * Math.PI) / 180
    return <circle key={i} cx={(Math.cos(a) * 50.2).toFixed(1)} cy={(Math.sin(a) * 50.2).toFixed(1)} r="1.7" fill={GL} stroke={S} strokeWidth="1" />
  })
  return (
    <g>
      <circle r="52" fill={LAPD} stroke={S} strokeWidth="2.6" />
      {spokes}
      <circle r="48.6" fill="none" stroke={G} strokeWidth="4.4" />
      <circle r="52" fill="none" stroke={GL} strokeWidth="2.1" />
      <circle r="18" fill="#16355e" stroke={G} strokeWidth="2.2" />
      {beads}
      {meds}
      <circle r="11.5" fill={G} stroke={S} strokeWidth="2.3" />
      <circle r="6.2" fill={TUR} stroke={S} strokeWidth="1.7" />
      <circle r="2.4" fill={ROSE} />
    </g>
  )
}

function Fish() {
  const BODY = 'M 44 338 C 72 318 124 310 186 312 C 246 314 298 322 340 338 C 300 354 248 362 186 364 C 124 365 72 357 44 338 Z'
  return (
    <g>
      <path d="M 330 338 C 350 325 372 315 394 314 C 386 326 378 333 369 338 C 380 347 388 355 396 365 C 374 363 352 353 330 344 Z" fill="#237c84" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
      <g fill="none" stroke={G} strokeWidth="1.7" strokeLinecap="round">
        <path d="M 344 336 C 358 330 372 324 386 320" />
        <path d="M 346 341 C 360 338 374 335 388 333" />
        <path d="M 346 345 C 360 350 374 355 388 360" />
        <path d="M 342 346 C 352 352 362 357 372 360" />
      </g>
      <path d={BODY} fill="url(#ox-keepsake-world-fish)" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
      <g clipPath="url(#ox-keepsake-world-cFish)">
        <path d={BODY} fill="url(#ox-keepsake-world-scales)" />
        <path d="M 72 347 C 118 357 186 361 258 356 C 288 353 314 348 338 339 C 304 351 248 357 186 359 C 138 360 100 356 72 347 Z" fill="#9bd8c8" opacity=".55" />
        <path d="M 86 320 C 128 312 186 311 240 318" fill="none" stroke={GL} strokeWidth="2.2" strokeLinecap="round" opacity=".8" />
        <path d="M 104 322 C 100 335 101 348 112 358" fill="none" stroke={S} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 116 326 C 112 336 114 346 122 354" fill="none" stroke={G} strokeWidth="1.8" strokeDasharray="2 4" strokeLinecap="round" />
        <path d="M 328 332 C 342 335 350 338 358 342" fill="none" stroke={GL} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <path d={BODY} fill="none" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M 112 342 C 128 333 148 334 160 343 C 148 352 128 354 112 350 Z" fill={G} stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 122 343 C 132 339 144 340 152 343 M 122 348 C 132 347 142 347 150 346" fill="none" stroke={GD} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="82" cy="331" r="8.4" fill={CREAM} stroke={S} strokeWidth="2.4" />
      <circle cx="80.4" cy="332" r="4.3" fill={INK} />
      <circle cx="79" cy="330.4" r="1.4" fill={CREAM} />
      <path d="M 70 321 C 78 316 88 316 96 320" fill="none" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 44 338 C 51 343 58 344 66 341" fill="none" stroke={S} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="52" cy="331" r="1.8" fill={INK} />
      <g fill="none" strokeLinecap="round">
        <path d="M 46 341 C 34 346 26 354 20 363" stroke={S} strokeWidth="3.6" />
        <path d="M 46 341 C 34 346 26 354 20 363" stroke={G} strokeWidth="1.8" />
        <path d="M 49 334 C 36 329 28 322 21 314" stroke={S} strokeWidth="3.4" />
        <path d="M 49 334 C 36 329 28 322 21 314" stroke={G} strokeWidth="1.7" />
      </g>
      <path d="M 126 311 C 138 302 154 300 166 304 C 156 310 144 314 132 315 Z" fill={G} stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 140 306 C 146 304 152 304 158 305" fill="none" stroke={GD} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  )
}

function Cloud({ x, y, s = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 30 C6 16 22 14 32 20 C36 6 58 2 72 12 C84 6 102 14 100 28 C116 30 118 44 106 50 C90 58 68 52 60 42 C48 52 28 54 16 46 C8 42 4 36 0 30 Z" fill={CREAM} fillOpacity=".9" stroke={G} strokeWidth="2.6" strokeLinejoin="round" />
      <g fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round">
        <path d="M22 32 C30 24 42 26 42 34 C42 40 34 42 32 36" />
        <path d="M58 22 C68 18 78 22 78 30 C78 37 68 38 66 32" />
        <path d="M88 34 C96 34 100 40 96 44" />
        <path d="M38 44 C48 48 58 46 66 42" />
      </g>
      <circle cx="50" cy="12" r="3.2" fill={G} />
      <circle cx="104" cy="41" r="2.8" fill={ROSE} />
      <circle cx="10" cy="39" r="2.4" fill={TUR} />
    </g>
  )
}

const FISH_BODY = 'M 44 338 C 72 318 124 310 186 312 C 246 314 298 322 340 338 C 300 354 248 362 186 364 C 124 365 72 357 44 338 Z'

function PanelArt() {
  const specks = [[132, 34, 1.7, GL], [154, 64, 1.1, G], [302, 26, 1.4, G], [332, 148, 1.5, GL], [34, 108, 1.3, G], [364, 206, 1.4, GL], [16, 250, 1.2, G], [388, 234, 1.2, G], [118, 104, 1.1, G], [290, 112, 1.2, G], [346, 274, 1.3, GL], [26, 312, 1.3, G], [372, 140, 1.2, TURL], [160, 88, 1.2, TURL], [314, 174, 1.1, G]]
  return (
    <svg className="ox-keepsake-world-art" viewBox="0 0 400 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ox-keepsake-world-ground" cx=".5" cy=".46" r=".74">
          <stop offset="0" stopColor="#f8efd8" />
          <stop offset=".68" stopColor="#f0e2c4" />
          <stop offset="1" stopColor="#e1cfa6" />
        </radialGradient>
        <radialGradient id="ox-keepsake-world-lapis" cx=".42" cy=".35" r=".8">
          <stop offset="0" stopColor={LAPL} />
          <stop offset=".5" stopColor={LAP} />
          <stop offset="1" stopColor={LAPD} />
        </radialGradient>
        <linearGradient id="ox-keepsake-world-fish" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7bc9bd" />
          <stop offset=".58" stopColor={TUR} />
          <stop offset="1" stopColor="#1e6f7d" />
        </linearGradient>
        <pattern id="ox-keepsake-world-scales" width="9" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 0 C2 3 7 3 9 0" fill="none" stroke={GL} strokeWidth="1.2" opacity=".82" />
          <path d="M-4.5 3.5 C-2.5 6.5 2.5 6.5 4.5 3.5 M4.5 3.5 C6.5 6.5 11.5 6.5 13.5 3.5" fill="none" stroke={G} strokeWidth="1" opacity=".62" />
        </pattern>
        <clipPath id="ox-keepsake-world-cBody"><path d={D.body} /></clipPath>
        <clipPath id="ox-keepsake-world-cHead"><path d={D.head} /></clipPath>
        <clipPath id="ox-keepsake-world-cFish"><path d={FISH_BODY} /></clipPath>
        <filter id="ox-keepsake-world-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="5" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .38 0 0 0 0 .3 0 0 0 0 .2 0 0 0 .1 0" />
          <feComposite operator="in" in2="SourceGraphic" />
        </filter>
      </defs>

      <rect width="400" height="380" fill="url(#ox-keepsake-world-ground)" />

      <g>
        <g fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round" opacity=".85">
          <path d="M 18 150 C 28 180 22 220 31 252 C 35 268 32 286 26 302" />
          <path d="M 382 150 C 372 180 378 216 369 248 C 365 262 368 278 374 292" />
          <path d="M 28 180 C 42 172 54 176 60 188" />
          <path d="M 24 226 C 38 216 50 220 56 232" />
          <path d="M 372 178 C 358 170 346 174 340 186" />
          <path d="M 376 226 C 362 218 350 222 344 234" />
        </g>
        <Leaf x={30} y={182} len={16} rot={-28} fill={TUR} />
        <Leaf x={26} y={228} len={15} rot={-18} fill={TURL} />
        <Leaf x={370} y={180} len={16} rot={208} fill={TUR} />
        <Leaf x={374} y={228} len={15} rot={198} fill={ROSE} />
        <Flower cx={26} cy={274} r={7.5} petal={ROSE} center={GL} n={6} rot={8} />
        <Flower cx={374} cy={270} r={7} petal={TURL} center={GL} n={6} rot={18} />
        <Flower cx={378} cy={30} r={8} petal={ROSE} center={GL} n={8} rot={0} />
        <Leaf x={362} y={34} len={15} rot={162} fill={TUR} />
        <Leaf x={380} y={42} len={14} rot={122} fill={TURL} />
      </g>

      <Cloud x={14} y={16} s={0.82} />
      <Cloud x={388} y={38} s={0.78} flip />
      <Cloud x={394} y={102} s={0.46} flip />

      {specks.map(([x, y, r, fill], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={fill} />
          <circle cx={x} cy={y} r={r * 2.4} fill="none" stroke={fill} strokeWidth=".6" opacity=".5" />
        </g>
      ))}

      <Fish />

      <g transform="translate(231 80)">
        <g className="ox-keepsake-world-wheel">
          <Wheel />
        </g>
      </g>

      <g>
        <path d="M 231 134 C 220 138 210 136 202 128 C 212 126 220 128 226 132 Z" fill={TUR} stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 231 134 C 242 138 252 136 260 128 C 250 126 242 128 236 132 Z" fill={TUR} stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="231" cy="134" r="4.6" fill={G} stroke={S} strokeWidth="1.8" />
      </g>

      <OxArt />

      <g>
        <path d="M 18 366 C 38 360 58 364 74 368" fill="none" stroke={G} strokeWidth="2" strokeLinecap="round" opacity=".85" />
        <path d="M 326 368 C 346 364 366 360 384 364" fill="none" stroke={G} strokeWidth="2" strokeLinecap="round" opacity=".85" />
        <path d="M 24 360 C 30 354 36 356 36 362 M 366 358 C 372 352 378 354 378 360" fill="none" stroke={TUR} strokeWidth="1.8" strokeLinecap="round" />
      </g>

      <rect width="400" height="380" fill="#5a462a" opacity=".5" filter="url(#ox-keepsake-world-grain)" />
    </svg>
  )
}

function WorldBg() {
  return (
    <svg className="ox-keepsake-world-bg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ox-keepsake-world-bgg" cx=".24" cy=".28" r=".92">
          <stop offset="0" stopColor="#2f64a4" />
          <stop offset=".46" stopColor="#1f4a82" />
          <stop offset="1" stopColor="#102b52" />
        </radialGradient>
        <pattern id="ox-keepsake-world-bgp" width="170" height="170" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#e3bd68" strokeWidth="1.8" strokeLinecap="round" opacity=".46">
            <path d="M0 85 C 22 40 58 34 85 85 C 112 136 148 130 170 85" />
            <path d="M85 0 C 85 28 66 46 40 54 C 22 60 10 72 0 85" />
            <path d="M85 170 C 85 142 104 124 130 116 C 148 110 160 98 170 85" />
            <path d="M46 55 C 52 44 66 40 78 46" />
            <path d="M124 115 C 118 126 104 130 92 124" />
            <path d="M58 118 C 66 130 80 134 92 130" />
            <path d="M112 52 C 104 40 90 36 78 40" />
          </g>
          <g fill="#d9ae52" opacity=".26">
            <path d="M85 85 C 68 64 66 42 85 22 C 104 42 102 64 85 85 Z" />
            <path d="M85 85 C 104 68 126 66 146 85 C 126 104 104 102 85 85 Z" />
            <path d="M20 100 C 34 88 50 88 58 100 C 44 110 30 110 20 100 Z" />
            <path d="M132 70 C 118 58 102 58 94 70 C 108 80 122 80 132 70 Z" />
          </g>
          <circle cx="85" cy="85" r="8" fill="#2e9396" opacity=".55" />
          <circle cx="85" cy="85" r="3.4" fill="#d07a6e" opacity=".82" />
          <circle cx="20" cy="30" r="4" fill="#d07a6e" opacity=".6" />
          <circle cx="150" cy="140" r="4" fill="#2e9396" opacity=".55" />
          <circle cx="146" cy="32" r="2.4" fill="#f0d48a" opacity=".82" />
          <circle cx="24" cy="138" r="2.4" fill="#f0d48a" opacity=".82" />
        </pattern>
      </defs>
      <rect width="1440" height="900" fill="url(#ox-keepsake-world-bgg)" />
      <rect width="1440" height="900" fill="url(#ox-keepsake-world-bgp)" />
      <ellipse cx="300" cy="240" rx="460" ry="370" fill="#5b96d4" opacity=".14" />
      <g fill="none" stroke="#e3bd68" strokeWidth="2" opacity=".55">
        <path d="M 42 42 C 200 42 310 42 390 42 C 330 72 310 110 300 160" />
        <path d="M 40 860 C 190 860 288 860 372 860 C 312 830 292 792 282 746" />
        <path d="M 1398 42 C 1250 42 1150 42 1076 42" />
      </g>
    </svg>
  )
}

export default function WorldOnItsBack() {
  return (
    <section className="th-ox-keepsake-world">
      <WorldBg />
      <div className="ox-keepsake-world-layout">
        <div className="ox-keepsake-world-left">
          <header className="ox-keepsake-world-cartouche">
            <svg className="ox-keepsake-world-crest" viewBox="0 0 120 44" aria-hidden="true" focusable="false">
              <path d="M 60 4 C 66 14 78 18 90 14 C 84 24 86 34 96 40 C 82 40 72 34 66 24 C 64 34 58 40 46 42 C 54 32 52 22 44 16 C 54 18 58 12 60 4 Z" fill="none" stroke="#a87b2e" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M 60 10 L 66 22 L 60 34 L 54 22 Z" fill="#2e9396" stroke="#33231a" strokeWidth="1.4" />
              <circle cx="60" cy="22" r="3.4" fill="#d9ae52" stroke="#33231a" strokeWidth="1.2" />
              <path d="M 12 26 C 24 18 34 22 40 28 C 32 34 20 34 12 26 Z M 108 26 C 96 18 86 22 80 28 C 88 34 100 34 108 26 Z" fill="#d07a6e" stroke="#33231a" strokeWidth="1.4" />
              <path d="M 2 26 H 12 M 108 26 H 118" fill="none" stroke="#a87b2e" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p className="ox-keepsake-world-fa" lang="fa" dir="rtl">جهان بر پشت گاو</p>
            <h1 className="ox-keepsake-world-title" aria-label="The World on Its Back">
              <span aria-hidden="true">The World</span>{' '}<span aria-hidden="true">on Its</span>{' '}<span aria-hidden="true">Back</span>
            </h1>
            <svg className="ox-keepsake-world-divider" viewBox="0 0 220 20" aria-hidden="true" focusable="false">
              <path d="M 4 10 H 82 M 138 10 H 216" fill="none" stroke="#a87b2e" strokeWidth="1.6" strokeDasharray="2.5 4" strokeLinecap="round" />
              <path d="M 110 2 L 120 10 L 110 18 L 100 10 Z" fill="#2e9396" stroke="#33231a" strokeWidth="1.5" />
              <path d="M 110 6 L 116 10 L 110 14 L 104 10 Z" fill="#f0d48a" />
              <path d="M 88 10 C 92 4 98 4 100 10 C 98 16 92 16 88 10 Z M 132 10 C 128 4 122 4 120 10 C 122 16 128 16 132 10 Z" fill="#d07a6e" stroke="#33231a" strokeWidth="1.4" />
            </svg>
            <p className="ox-keepsake-world-colophon" lang="fa" dir="rtl">شیراز ۹۶۸</p>
          </header>
          <footer className="ox-keepsake-world-foot">
            <p className="ox-keepsake-world-sig">SET 9 · DESIGNED BY DEEPSEEK V4.1 FLASH</p>
          </footer>
        </div>
        <div className="ox-keepsake-world-panel">
          <div className="ox-keepsake-world-panel-inner">
            <PanelArt />
          </div>
        </div>
      </div>
    </section>
  )
}

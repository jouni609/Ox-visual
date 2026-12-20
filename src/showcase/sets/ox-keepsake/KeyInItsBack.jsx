import { useEffect, useRef, useState } from 'react'
import { cr } from './shapes.js'
import './key-in-its-back.css'

const P = {
  body: [[224, 96], [268, 94], [300, 104], [326, 126], [340, 158], [336, 190], [310, 214], [268, 228], [222, 226], [190, 212], [172, 188], [178, 154], [198, 120]],
  head: [[174, 142], [150, 134], [114, 136], [82, 148], [56, 168], [40, 194], [42, 222], [60, 246], [88, 260], [120, 264], [150, 252], [174, 232], [188, 206], [190, 174]],
  hornL: [[98, 140], [66, 138], [38, 126], [18, 106], [8, 90], [4, 98], [16, 118], [40, 138], [70, 152], [104, 162], [126, 150]],
  hornR: [[160, 134], [184, 112], [206, 84], [220, 58], [224, 70], [212, 94], [192, 120], [170, 148], [146, 154], [142, 142]],
  earL: [[90, 162], [58, 158], [32, 170], [38, 188], [64, 194], [94, 184]],
  earR: [[178, 168], [208, 160], [228, 172], [212, 188], [184, 188], [172, 178]],
  frontNear: [[88, 222], [136, 232], [132, 258], [126, 276], [134, 288], [128, 296], [86, 296], [80, 288], [86, 274], [88, 250], [78, 234]],
  frontFar: [[156, 242], [200, 234], [206, 260], [200, 278], [210, 290], [202, 296], [164, 296], [158, 288], [164, 274], [156, 256]],
  hindNear: [[260, 218], [302, 224], [306, 250], [298, 274], [308, 288], [300, 296], [262, 296], [254, 288], [262, 272], [258, 246]],
  hindFar: [[316, 202], [348, 196], [358, 228], [354, 258], [364, 282], [356, 292], [320, 292], [312, 282], [320, 260], [312, 234]],
  tail: [[334, 156], [356, 146], [372, 128], [378, 110], [368, 106], [360, 124], [344, 140], [324, 146]],
  tuft: [[372, 114], [382, 90], [398, 82], [398, 104], [386, 122], [372, 128]],
}

const D = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, cr(v)]))

const INK = '#231a12'
const Y = '#f2b63a'
const YD = '#d99426'
const YL = '#f9dc8e'
const R = '#c8402c'
const RD = '#962c1d'
const T = '#1f7a7c'
const TD = '#155a5e'
const TL = '#63b6ae'
const CREAM = '#f8ecd0'
const BONE = '#f0dcab'
const STEEL = '#b9c0bd'
const STL = '#eef1ec'
const STD = '#6e7774'
const HOOF = '#3a2a1e'
const MUZ = '#f7e2ba'

const PANEL = 'M214 118 C246 106 292 108 320 124 C332 146 332 178 318 198 C290 214 248 216 216 204 C204 180 202 144 214 118 Z'
const MUZZLE = 'M42 200 C56 194 78 198 86 212 C90 226 80 242 62 244 C48 242 38 228 40 212 Z'

function Chip({ x, y, s = 1, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-7 -3 L0 -5 L6 -2 L7 2 L2 5 L-5 4 L-8 1 Z" fill={STEEL} stroke={INK} strokeWidth="1" />
      <path d="M-4 -2 L1 -3 L3 0 L-1 2 Z" fill={STL} />
    </g>
  )
}

function OxArt() {
  return (
    <>
      <g className="ox-keepsake-key-spinner">
        <path d="M286 114 L288 56 L302 56 L302 114 Z" fill={STEEL} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M292 108 L293 62" fill="none" stroke={STL} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M298 108 L298 62" fill="none" stroke={STD} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M286 58 C278 42 266 26 252 24 C241 23 238 38 246 50 C254 61 270 67 286 67 Z" fill={STEEL} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M304 58 C312 42 324 26 338 24 C349 23 352 38 344 50 C336 61 320 67 304 67 Z" fill={STEEL} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M281 57 C273 45 263 33 252 30" fill="none" stroke={STL} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M309 57 C317 45 327 33 338 30" fill="none" stroke={STL} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M247 49 C254 59 268 64 282 65" fill="none" stroke={R} strokeWidth="4.2" strokeLinecap="round" />
        <path d="M343 49 C336 59 322 64 308 65" fill="none" stroke={R} strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="256" cy="43" r="4.4" fill="#e9d3a6" stroke={INK} strokeWidth="2.2" />
        <circle cx="334" cy="43" r="4.4" fill="#e9d3a6" stroke={INK} strokeWidth="2.2" />
        <circle cx="294" cy="58" r="7.8" fill={STEEL} stroke={INK} strokeWidth="2.6" />
        <circle cx="294" cy="58" r="3.4" fill={R} stroke={INK} strokeWidth="1.6" />
        <circle cx="293" cy="57" r="1" fill={STL} />
      </g>

      <path d={D.tail} fill={T} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M338 148 C352 140 366 124 372 110" fill="none" stroke={TL} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="1 5" />
      <path d={D.tuft} fill={R} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <g fill="none" stroke={YL} strokeWidth="2" strokeLinecap="round">
        <path d="M378 116 C382 106 388 98 394 92" />
        <path d="M384 118 C388 110 392 104 396 98" />
      </g>

      <g>
        <path d={D.frontFar} fill={YD} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <g clipPath="url(#ox-keepsake-key-cFF)">
          <path d="M182 236 L210 236 L210 282 L196 282 C198 262 194 248 182 242 Z" fill={R} opacity=".28" />
          <path d="M182 236 L210 236 L210 282 L196 282 C198 262 194 248 182 242 Z" fill="url(#ox-keepsake-key-half)" />
        </g>
        <path d="M168 248 C166 258 164 264 164 270" fill="none" stroke={YL} strokeWidth="2.6" strokeLinecap="round" opacity=".8" />
        <path d="M164 258 C174 262 188 262 200 258" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M162 274 C176 268 194 268 204 276 L210 290 L202 296 L164 296 L158 288 Z" fill={HOOF} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M168 281 C178 277 190 277 198 281" fill="none" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" opacity=".6" />
        <path d="M184 276 L184 296" fill="none" stroke={INK} strokeWidth="2.2" />

        <path d={D.hindFar} fill={YD} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <g clipPath="url(#ox-keepsake-key-cHF)">
          <path d="M342 200 L364 200 L364 258 L350 258 C356 238 352 218 342 208 Z" fill={R} opacity=".28" />
          <path d="M342 200 L364 200 L364 258 L350 258 C356 238 352 218 342 208 Z" fill="url(#ox-keepsake-key-half)" />
        </g>
        <path d="M326 212 C324 224 322 234 322 244" fill="none" stroke={YL} strokeWidth="2.6" strokeLinecap="round" opacity=".8" />
        <path d="M324 234 C334 238 346 238 356 234" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M318 262 C330 256 346 256 356 264 L364 282 L356 292 L320 292 L312 282 Z" fill={HOOF} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M324 270 C334 266 346 266 352 270" fill="none" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" opacity=".6" />
        <path d="M338 264 L338 292" fill="none" stroke={INK} strokeWidth="2.2" />
      </g>

      <g>
        <path d={D.frontNear} fill={Y} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <g clipPath="url(#ox-keepsake-key-cFN)">
          <path d="M110 230 L138 230 L138 292 L118 292 C124 268 124 246 110 234 Z" fill={YD} opacity=".8" />
          <path d="M110 230 L138 230 L138 292 L118 292 C124 268 124 246 110 234 Z" fill="url(#ox-keepsake-key-half)" />
        </g>
        <path d="M94 240 C92 250 92 260 94 268" fill="none" stroke={YL} strokeWidth="3" strokeLinecap="round" />
        <path d="M94 252 C104 256 116 256 128 252" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="111" cy="254" r="2.4" fill={STEEL} stroke={INK} strokeWidth="1.2" />
        <path d="M84 274 C98 268 118 268 128 276 L134 288 L128 296 L86 296 L80 288 Z" fill={HOOF} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M90 281 C100 277 114 277 124 282" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" opacity=".85" />
        <path d="M108 276 L108 296" fill="none" stroke={INK} strokeWidth="2.2" />
        <Chip x={122} y={262} s={.8} rot={18} />

        <path d={D.hindNear} fill={Y} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <g clipPath="url(#ox-keepsake-key-cHN)">
          <path d="M286 214 L310 214 L310 292 L294 292 C300 268 300 242 286 224 Z" fill={YD} opacity=".8" />
          <path d="M286 214 L310 214 L310 292 L294 292 C300 268 300 242 286 224 Z" fill="url(#ox-keepsake-key-half)" />
        </g>
        <path d="M268 228 C266 238 266 248 268 258" fill="none" stroke={YL} strokeWidth="3" strokeLinecap="round" />
        <path d="M266 242 C278 246 290 246 302 242" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="284" cy="244" r="2.4" fill={STEEL} stroke={INK} strokeWidth="1.2" />
        <path d="M260 272 C274 266 292 266 302 274 L308 288 L300 296 L262 296 L254 288 Z" fill={HOOF} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M266 279 C276 275 290 275 298 280" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" opacity=".85" />
        <path d="M281 274 L281 296" fill="none" stroke={INK} strokeWidth="2.2" />
        <Chip x={291} y={258} s={.8} rot={-16} />
      </g>

      <path d={D.hornR} fill={BONE} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M180 122 C198 104 212 84 220 64" fill="none" stroke="#fff6dc" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M150 150 C156 146 160 140 162 134" fill="none" stroke={YD} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M162 140 C168 136 172 130 174 124" fill="none" stroke={YD} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M214 64 C217 60 220 58 224 60 C224 66 222 70 220 74 Z" fill={HOOF} />

      <path d={D.earR} fill={TD} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M186 172 C200 166 216 168 224 174 C216 182 200 184 186 180 Z" fill={T} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      <path d={D.hornL} fill={BONE} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M92 146 C64 140 38 126 20 106" fill="none" stroke="#fff6dc" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M112 141 C116 147 116 154 112 160" fill="none" stroke={YD} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M100 140 C103 146 103 152 100 157" fill="none" stroke={YD} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M14 94 C10 92 6 92 4 96 C8 100 12 104 16 108 Z" fill={HOOF} />

      <path d={D.earL} fill={T} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M80 166 C64 164 48 170 40 178 C50 186 66 188 84 180 Z" fill={TL} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      <path d={D.body} fill={Y} />
      <g clipPath="url(#ox-keepsake-key-cBody)">
        <path d="M176 190 C196 208 224 222 268 226 C296 226 320 218 336 196 L344 206 L306 240 L170 236 Z" fill={YD} opacity=".55" />
        <path d="M176 190 C196 208 224 222 268 226 C296 226 320 218 336 196 L344 206 L306 240 L170 236 Z" fill="url(#ox-keepsake-key-half)" />
        <path d="M196 116 C222 100 262 94 300 102 C318 110 330 122 336 136" fill="none" stroke={YL} strokeWidth="4" strokeLinecap="round" opacity=".9" />
        <path d="M194 212 C224 224 266 228 304 220" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" opacity=".7" />
        <path d={PANEL} fill={R} />
        <g clipPath="url(#ox-keepsake-key-cPanel)">
          <path d="M296 108 L344 108 L344 216 L282 216 C302 190 314 150 296 108 Z" fill={RD} opacity=".5" />
          <path d="M296 108 L344 108 L344 216 L282 216 C302 190 314 150 296 108 Z" fill="url(#ox-keepsake-key-halfR)" />
          <path d="M222 122 C244 114 264 112 284 112" fill="none" stroke={YL} strokeWidth="3" strokeLinecap="round" opacity=".8" />
        </g>
        <path d={PANEL} fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M222 124 C250 114 288 116 312 130 C322 148 322 174 310 192 C286 204 250 206 224 196 C214 176 214 146 222 124 Z" fill="none" stroke="#f5d88f" strokeWidth="2.2" strokeDasharray="1 5.2" strokeLinecap="round" />
        <g fill={CREAM}><circle cx="236" cy="122" r="2.4" /><circle cx="252" cy="118" r="2.4" /><circle cx="270" cy="118" r="2.4" /><circle cx="288" cy="120" r="2.4" /><circle cx="304" cy="125" r="2.4" /></g>
        <path d="M266 132 C272 146 280 154 292 162 C280 170 272 178 266 192 C260 178 252 170 240 162 C252 154 260 146 266 132 Z" fill={T} stroke={CREAM} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M266 146 L280 162 L266 178 L252 162 Z" fill={CREAM} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="266" cy="162" r="5.2" fill={R} stroke={INK} strokeWidth="1.4" />
        <g fill={CREAM}><circle cx="232" cy="150" r="2.2" /><circle cx="300" cy="150" r="2.2" /><circle cx="234" cy="178" r="2.2" /><circle cx="300" cy="176" r="2.2" /></g>
        <path d="M212 197 C246 209 288 209 320 198 L322 204 C288 215 246 215 212 203 Z" fill={T} />
        <path d="M188 206 C214 220 252 226 290 224 C308 222 322 216 332 206" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d="M196 208 C220 220 254 224 290 222" fill="none" stroke={YL} strokeWidth="1.4" strokeDasharray="2 6" strokeLinecap="round" opacity=".9" />
        <g fill={STEEL} stroke={INK} strokeWidth="1.2"><circle cx="250" cy="224" r="2.6" /><circle cx="300" cy="219" r="2.6" /></g>
        <Chip x={328} y={166} s={1.05} rot={-18} /><Chip x={250} y={95} s={1} rot={6} /><Chip x={238} y={220} s={.9} rot={4} />
      </g>
      <path d={D.body} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />

      <ellipse cx="294" cy="105" rx="15" ry="6.2" fill={STEEL} stroke={INK} strokeWidth="2.4" />
      <path d="M283 103 C288 100 300 100 305 103" fill="none" stroke={STL} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="286" cy="105.5" r="1.4" fill={INK} /><circle cx="302" cy="105.5" r="1.4" fill={INK} />

      <path d={D.head} fill={Y} />
      <g clipPath="url(#ox-keepsake-key-cHead)">
        <path d="M118 264 C150 256 176 234 190 206 L198 244 L138 282 L64 270 Z" fill={YD} opacity=".5" />
        <path d="M118 264 C150 256 176 234 190 206 L198 244 L138 282 L64 270 Z" fill="url(#ox-keepsake-key-half)" />
        <path d="M56 176 C74 154 102 142 134 140" fill="none" stroke={YL} strokeWidth="4" strokeLinecap="round" opacity=".9" />
        <path d="M132 142 C150 136 168 142 178 154 C170 164 150 166 134 160 C128 154 128 148 132 142 Z" fill={R} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M140 146 C150 143 160 145 166 150" fill="none" stroke={YL} strokeWidth="2" strokeLinecap="round" opacity=".8" />
        <path d="M 118 214 C 126 210 136 210 144 214" fill="none" stroke={YL} strokeWidth="2.4" strokeLinecap="round" opacity=".75" />
        <Chip x={148} y={236} s={.95} rot={14} />
        <path d="M166 144 C180 166 182 198 170 228" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M172 150 C183 170 185 197 175 222" fill="none" stroke={YL} strokeWidth="1.3" strokeDasharray="2 6" strokeLinecap="round" opacity=".9" />
        <g fill={STEEL} stroke={INK} strokeWidth="1.2"><circle cx="174" cy="158" r="2.6" /><circle cx="180" cy="184" r="2.6" /><circle cx="177" cy="210" r="2.6" /></g>
      </g>
      <path d={D.head} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />

      <path d={MUZZLE} fill={MUZ} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M50 206 C58 202 68 204 76 209" fill="none" stroke={CREAM} strokeWidth="2.2" strokeLinecap="round" opacity=".9" />
      <ellipse cx="56" cy="217" rx="4.6" ry="5.8" fill={INK} transform="rotate(-14 56 217)" />
      <ellipse cx="74" cy="213.5" rx="3.4" ry="4.8" fill={INK} transform="rotate(-18 74 213.5)" />
      <circle cx="54.4" cy="215" r="1.4" fill={CREAM} /><circle cx="73" cy="212" r="1" fill={CREAM} />
      <path d="M48 232 C58 240 74 238 84 228" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M84 228 C87 225 88 222 87 219" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      <ellipse cx="94" cy="176" rx="10.6" ry="11.6" fill="#f9f0da" stroke={INK} strokeWidth="2.6" />
      <circle cx="89" cy="177" r="5.6" fill={INK} />
      <circle cx="87" cy="174.6" r="1.9" fill={CREAM} />
      <path d="M82 170 C87 163 98 163 105 170" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M84 183 C90 188 99 188 105 183" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity=".75" />

      <path d="M112 144 C118 142 124 142 130 144" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </>
  )
}

const SILHOUETTE = [D.tail, D.tuft, D.frontFar, D.hindFar, D.frontNear, D.hindNear, D.body, D.head, D.hornL, D.hornR, D.earL, D.earR, MUZZLE]

function ShadowArt() {
  return (
    <svg className="ox-keepsake-key-cast" viewBox="-8 12 416 296" aria-hidden="true" focusable="false">
      <defs>
        <filter id="ox-keepsake-key-castblur" filterUnits="userSpaceOnUse" x="-430" y="250" width="940" height="150">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <filter id="ox-keepsake-key-contactblur" filterUnits="userSpaceOnUse" x="-40" y="270" width="500" height="50">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g filter="url(#ox-keepsake-key-castblur)" opacity=".46">
        <g transform="matrix(1 0 1.1 -0.105 -325.6 327.08)" fill="#8a4519">
          {SILHOUETTE.map((d, i) => <path key={i} d={d} />)}
        </g>
      </g>
      <ellipse cx="210" cy="295" rx="150" ry="7" fill="#6f3a12" opacity=".42" filter="url(#ox-keepsake-key-contactblur)" />
    </svg>
  )
}

function Grain() {
  return (
    <svg className="ox-keepsake-key-grain" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <filter id="ox-keepsake-key-grainf" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="11" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .36 0 0 0 0 .24 0 0 0 0 .1 0 0 0 .3 0" />
          <feComposite operator="in" in2="SourceGraphic" />
        </filter>
      </defs>
      <rect width="1440" height="900" fill="#8a5a22" filter="url(#ox-keepsake-key-grainf)" />
    </svg>
  )
}

export default function KeyInItsBack() {
  const [winding, setWinding] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const wind = () => {
    setWinding(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setWinding(false), 1700)
  }
  return (
    <section className={`th-ox-keepsake-key${winding ? ' ox-keepsake-key-winding' : ''}`}>
      <div className="ox-keepsake-key-sun" aria-hidden="true" />
      <div className="ox-keepsake-key-layout">
        <div className="ox-keepsake-key-copy">
          <p className="ox-keepsake-key-kicker">
            <svg className="ox-keepsake-key-spark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 2 L14.6 9.4 L22 12 L14.6 14.6 L12 22 L9.4 14.6 L2 12 L9.4 9.4 Z" fill="#c8402c" stroke="#231a12" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
            A Wind-Up Ox · No. 7
          </p>
          <h1 className="ox-keepsake-key-title">
            <span className="ox-keepsake-key-l1">Key</span>{' '}
            <span className="ox-keepsake-key-l2">in Its</span>{' '}
            <span className="ox-keepsake-key-l3">Back</span>
          </h1>
          <div className="ox-keepsake-key-ribbon">
            <div className="ox-keepsake-key-plate">
              <p className="ox-keepsake-key-turn">Turn the Key</p>
            </div>
            <svg className="ox-keepsake-key-arrow" viewBox="0 0 132 54" aria-hidden="true" focusable="false">
              <path d="M6 42 C34 48 64 44 96 24" fill="none" stroke="#1f7a7c" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.5 11" />
              <path d="M82 12 L112 20 L94 44" fill="none" stroke="#1f7a7c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="ox-keepsake-key-stage">
          <ShadowArt />
          <svg className="ox-keepsake-key-oxsvg" viewBox="-8 12 416 296" aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="ox-keepsake-key-cBody"><path d={D.body} /></clipPath>
              <clipPath id="ox-keepsake-key-cHead"><path d={D.head} /></clipPath>
              <clipPath id="ox-keepsake-key-cPanel"><path d={PANEL} /></clipPath>
              <clipPath id="ox-keepsake-key-cFF"><path d={D.frontFar} /></clipPath>
              <clipPath id="ox-keepsake-key-cHF"><path d={D.hindFar} /></clipPath>
              <clipPath id="ox-keepsake-key-cFN"><path d={D.frontNear} /></clipPath>
              <clipPath id="ox-keepsake-key-cHN"><path d={D.hindNear} /></clipPath>
              <pattern id="ox-keepsake-key-half" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
                <circle cx="1.6" cy="1.6" r=".85" fill="#6b3c0e" />
              </pattern>
              <pattern id="ox-keepsake-key-halfR" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
                <circle cx="1.6" cy="1.6" r=".85" fill="#3d0d09" />
              </pattern>
            </defs>
            <g className="ox-keepsake-key-rock">
              <g className="ox-keepsake-key-hop">
                <OxArt />
              </g>
            </g>
          </svg>
          <button type="button" className="ox-keepsake-key-wound" onClick={wind} aria-label="Turn the wind-up key">
            <span className="ox-keepsake-key-woundring" aria-hidden="true" />
          </button>
        </div>
        <footer className="ox-keepsake-key-foot">
          <p className="ox-keepsake-key-sig">SET 9 · DESIGNED BY DEEPSEEK V4.1 FLASH</p>
        </footer>
      </div>
      <Grain />
    </section>
  )
}

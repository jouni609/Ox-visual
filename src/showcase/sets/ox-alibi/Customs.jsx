import * as Z from './zebu.js'
import { smooth } from './smooth.js'
import './customs.css'

const RUMEN = smooth([[566, 292], [620, 240], [700, 232], [760, 250], [840, 238], [898, 284], [902, 360], [854, 414], [780, 426], [722, 402], [650, 418], [582, 386]])
const RETICULUM = smooth([[452, 382], [486, 344], [540, 342], [568, 384], [558, 440], [510, 462], [464, 440]])
const OMASUM = smooth([[576, 426], [612, 412], [654, 430], [658, 462], [620, 474], [582, 462]])
const ABOMASUM = smooth([[668, 434], [718, 424], [790, 438], [852, 432], [860, 452], [806, 468], [724, 470], [674, 460]])

const SPINE = [
  [204, 210], [232, 228], [262, 242], [294, 252], [328, 258], [364, 260], [402, 254], [440, 250], [478, 250], [516, 256], [556, 260], [598, 262], [642, 262], [688, 260], [734, 258], [780, 252], [824, 248], [866, 240], [906, 236], [944, 240], [978, 250],
]

const RIBS = [
  [430, 262, 396, 400], [468, 262, 434, 440], [508, 268, 478, 462], [552, 272, 526, 472], [598, 274, 576, 474], [646, 274, 630, 470], [696, 272, 690, 456], [744, 268, 748, 424],
]

const HUMP = [[364, 260, 394, 170], [402, 254, 430, 146], [440, 250, 462, 144], [478, 250, 494, 164], [516, 256, 524, 202]]

const BONES = [
  'M392 268 C430 270 468 300 452 360 L420 356 C412 320 396 294 392 268Z',
  'M426 354 C446 352 462 366 456 388 L440 470 L458 484 L446 500 L420 488 L428 468 L432 394Z',
  'M426 494 L458 494 L470 560 L462 570 L444 566Z',
  'M460 566 L480 566 L486 662 L496 674 L470 676 L468 662Z',
  'M462 678 L500 678 L512 700 L462 700Z',
  'M880 232 C926 222 974 238 996 272 C970 262 958 280 940 300 C916 330 890 318 900 290 C884 270 874 250 880 232Z',
  'M938 296 C956 300 960 320 952 338 L920 412 L934 434 L912 444 L896 426 L902 402 L930 322 C926 306 928 298 938 296Z',
  'M904 436 L928 440 L1006 510 L1002 530 L980 522Z',
  'M982 526 L1004 530 L990 584 L990 662 L1000 674 L974 676 L974 586Z',
  'M970 680 L1004 680 L1016 700 L968 700Z',
]

const FAR_BONES = 'M556 450 L590 456 L572 556 L578 668 L560 668 L554 556Z M884 430 L920 434 L888 536 L896 668 L878 668 L868 532Z'

const SKULL = 'M92 312 C96 286 120 262 140 232 C156 206 176 186 206 184 C232 184 244 204 236 228 C228 248 214 250 204 270 C196 290 178 296 150 304 L112 328 C96 332 88 324 92 312Z'
const JAW = 'M104 340 L170 322 C194 314 214 292 220 262 L238 266 C240 300 222 334 188 342 L116 350 C102 352 98 344 104 340Z'

function Item({ x, delay, children, cls = '' }) {
  return (
    <g transform={`translate(${x[0]} ${x[1]})`}>
      <g className={`ox-alibi-customs-item ${cls}`} style={{ animationDelay: `${delay}s` }}>{children}</g>
    </g>
  )
}

const when = (x) => -(8.3 - ((x - 40) / 1080) * 8.3)

function Scan() {
  return (
    <svg className="ox-alibi-customs-scan" viewBox="40 30 1070 700" aria-hidden="true">
      <g className="ox-alibi-customs-film">
        <path d={Z.FAR_HORN} fill="#e6a04a" opacity="0.5" />
        {Z.FAR_LEGS.map((d) => <path key={d} d={d} fill="#f7a63e" stroke="#b9630f" strokeWidth="2.5" opacity="0.62" />)}
        <path d={Z.TAIL} fill="#f7a640" opacity="0.5" />
        <path d={Z.BODY} fill="#ffb347" opacity="0.5" />
        <path d={Z.BODY} fill="none" stroke="#e8850f" strokeWidth="14" opacity="0.45" />
        <path d={Z.BODY} fill="none" stroke="#a9520a" strokeWidth="2.5" />
        <path d={Z.EAR} fill="#f39322" opacity="0.55" />
        <path d={Z.HORN} fill="#e07b12" opacity="0.8" />
        <path d={Z.HORN} fill="none" stroke="#8d4206" strokeWidth="2.5" />

        <g stroke="#a9520a" fill="#c96f16" opacity="0.62">
          {BONES.map((d) => <path key={d} d={d} strokeWidth="2" />)}
          <path d={SKULL} strokeWidth="2" />
          <path d={JAW} strokeWidth="2" />
          {SPINE.map(([x, y], i) => <ellipse key={x} cx={x} cy={y} rx={i < 6 ? 14 : 18} ry="11" strokeWidth="2" />)}
          {HUMP.map(([x1, y1, x2, y2]) => <path key={x1} d={`M${x1 - 8} ${y1 - 8} L${x2 - 3} ${y2} L${x2 + 4} ${y2 + 2} L${x1 + 8} ${y1 - 8}Z`} />)}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <ellipse key={i} cx={1000 + i * 8 + (i > 3 ? 4 : 0)} cy={268 + i * 42} rx={9 - i * 0.7} ry="15" />)}
        </g>
        <path d={FAR_BONES} fill="#d98a2c" opacity="0.4" />
        <g fill="none" stroke="#b9630f" strokeWidth="8" strokeLinecap="round" opacity="0.4">
          {RIBS.map(([x1, y1, x2, y2]) => <path key={x1} d={`M${x1} ${y1} C${x1 + 30} ${y1 + 60} ${x2 + 40} ${y2 - 60} ${x2} ${y2}`} />)}
        </g>
        <ellipse cx="164" cy="232" rx="17" ry="14" fill="#fff6e4" stroke="#8d4206" strokeWidth="3" />
        <circle cx="166" cy="233" r="7" fill="#4a2408" />
        <path d="M112 322 L168 306 L170 318 L116 336Z" fill="none" stroke="#8d4206" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${120 + i * 9} ${320 - i * 2.6} l3 14`} stroke="#8d4206" strokeWidth="2" />)}
        <path d="M88 296 q14 -8 20 4" stroke="#8d4206" strokeWidth="6" fill="none" strokeLinecap="round" />

        <g fill="#ffd089" fillOpacity="0.55" stroke="#c4660a" strokeWidth="4">
          <path d={RUMEN} />
          <path d={RETICULUM} />
          <path d={OMASUM} />
          <path d={ABOMASUM} />
        </g>
        <g stroke="#c4660a" strokeWidth="1.6" fill="none" opacity="0.7">
          {[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => {
            const cx = 468 + c * 20 + (r % 2) * 10
            const cy = 362 + r * 18
            return <path key={`${r}-${c}`} d={`M${cx - 9} ${cy - 5} l9 -5 l9 5 v10 l-9 5 l-9 -5z`} />
          }))}
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${586 + i * 15} 420 q${8 - i * 3} 24 ${-2} 48`} />)}
        </g>
      </g>

      <g className="ox-alibi-customs-things">
        <Item x={[624, 344]} delay={when(624)}>
          <path d="M-24 -58 L8 -62 L14 -8 C18 2 34 6 44 16 C52 30 38 44 22 42 C-2 40 -20 26 -22 6Z" fill="#f08a1d" stroke="#9c4c06" strokeWidth="2.5" />
          <path d="M-22 -44 L10 -48 M-21 -30 L12 -34 M-20 -16 L13 -20" stroke="#23935c" strokeWidth="7" />
        </Item>
        <Item x={[706, 306]} delay={when(706)} cls="ox-alibi-customs-phone">
          <g transform="rotate(-18)">
            <rect x="-30" y="-58" width="60" height="116" rx="10" fill="#2a9a66" stroke="#12603d" strokeWidth="3" />
            <rect x="-23" y="-46" width="46" height="88" rx="3" fill="#cfe4ff" stroke="#1d5fd0" strokeWidth="2.5" />
            <rect x="-22" y="10" width="44" height="26" fill="#1d5fd0" />
            <circle cx="0" cy="50" r="5" fill="#1d5fd0" />
            <circle cx="0" cy="-14" r="14" fill="#1d5fd0" />
            <path d="M-6 -20 q1 16 15 14 l1 -6 -6 -2 -3 3 q-4 -2 -5 -6 l3 -3 -2 -6z" fill="#fff" />
          </g>
          <g className="ox-alibi-customs-ring" fill="none" stroke="#1d5fd0" strokeWidth="4" strokeLinecap="round">
            <path d="M28 -66 q18 8 22 28 M38 -80 q28 12 32 44" />
            <path d="M-52 30 q4 22 24 34 M-66 34 q6 34 36 50" />
          </g>
        </Item>
        <Item x={[834, 344]} delay={when(834)}>
          <g transform="rotate(24)">
            <rect x="-20" y="-66" width="40" height="132" rx="12" fill="#2fa36b" stroke="#12603d" strokeWidth="3" />
            <circle cx="0" cy="-48" r="7" fill="#d93a2b" />
            {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={-10 + c * 10} cy={-26 + r * 13} r="3.6" fill="#1d5fd0" />))}
            <rect x="-10" y="32" width="20" height="22" rx="3" fill="#1d5fd0" />
          </g>
        </Item>
        <Item x={[760, 276]} delay={when(760)}>
          <g transform="rotate(14) scale(1.05)">
            <path d="M-22 30 L-24 -6 C-40 -16 -40 -28 -30 -30 L-18 -16 L-18 -38 C-18 -48 -8 -48 -7 -38 L-5 -16 L-2 -46 C-1 -56 9 -55 9 -45 L9 -16 L13 -40 C15 -49 25 -47 23 -38 L20 -10 C28 8 22 20 18 30Z" fill="#f39a2b" stroke="#9c4c06" strokeWidth="2.5" />
            <path d="M-22 30 L18 30 L18 42 L-22 42Z" fill="#1d5fd0" />
          </g>
        </Item>
        <Item x={[772, 388]} delay={when(772)}>
          <g>
            <path d="M-40 6 C-42 -8 -28 -8 -18 -4 C-20 -34 24 -40 26 -10 L44 -8 L28 4 C46 6 46 28 22 32 C-10 38 -38 30 -40 6Z" fill="#ffa51e" stroke="#9c4c06" strokeWidth="2.5" />
            <circle cx="12" cy="-18" r="4" fill="#4a2408" />
            <path d="M-14 12 q14 12 30 0" stroke="#9c4c06" strokeWidth="3" fill="none" />
          </g>
        </Item>
        <Item x={[686, 258]} delay={when(686)}>
          <g transform="rotate(-8)" fill="#bcd6ff" fillOpacity="0.7" stroke="#1d5fd0" strokeWidth="6">
            <circle cx="-26" cy="0" r="20" />
            <circle cx="26" cy="0" r="20" />
            <path d="M-7 -4 q7 -8 14 0 M-46 -4 l-16 -12 M46 -4 l18 -10" fill="none" strokeLinecap="round" />
          </g>
        </Item>
        <Item x={[662, 394]} delay={when(662)}>
          <g transform="rotate(-6)">
            <path d="M-38 18 C-20 16 -16 4 -12 -8 C-8 -24 6 -26 14 -20 C24 -30 40 -24 38 -12 C36 -4 26 -4 20 -2 C18 6 18 10 22 20 L12 22 L6 10 L-2 12 L-4 22 L-14 22 L-12 12 C-22 18 -30 22 -38 18Z" fill="#2fa36b" stroke="#12603d" strokeWidth="2.5" />
            <circle cx="28" cy="-18" r="3" fill="#fff" />
          </g>
        </Item>
        <Item x={[842, 288]} delay={when(842)}>
          <g transform="rotate(30)" fill="#1d5fd0">
            <path d="M-32 -8 L-18 -8 L-10 -22 L14 -22 L22 -8 L34 -6 L34 10 L-32 10Z" fill="#3f7fe0" />
            <path d="M-6 -18 L-12 -9 L4 -9 L4 -18Z M8 -18 L8 -9 L18 -9 L12 -18Z" fill="#dce9ff" />
            <circle cx="-17" cy="12" r="10" />
            <circle cx="19" cy="12" r="10" />
          </g>
        </Item>
        <Item x={[496, 382]} delay={when(496)}>
          <g stroke="#1348ab" fill="#1d5fd0">
            <circle cx="0" cy="-16" r="15" fill="none" strokeWidth="5" />
            <g transform="rotate(30)"><path d="M-4 0 h8 v40 l-4 5 -4 -5 v-6 h-6 v-6 h6 v-6 h-6 v-6 h6z" /></g>
            <g transform="rotate(-14)"><path d="M-3 0 h7 v32 l7 0 v6 h-7 v6 h-7z" /></g>
          </g>
        </Item>
        <Item x={[534, 420]} delay={when(534)}>
          <circle cx="0" cy="0" r="15" fill="#3f7fe0" stroke="#1348ab" strokeWidth="3" />
          <circle cx="0" cy="0" r="9" fill="none" stroke="#dce9ff" strokeWidth="2" />
          <circle cx="-22" cy="16" r="11" fill="#1d5fd0" />
        </Item>
        <Item x={[618, 446]} delay={when(618)}>
          <circle cx="0" cy="0" r="17" fill="none" stroke="#1d5fd0" strokeWidth="7" />
          <path d="M-7 -20 l7 -9 7 9 -7 6z" fill="#8fb6f5" stroke="#1348ab" strokeWidth="2" />
        </Item>
        <Item x={[744, 450]} delay={when(744)}>
          <g transform="rotate(84)" fill="#1d5fd0">
            <ellipse cx="0" cy="-34" rx="11" ry="16" />
            <rect x="-3.5" y="-22" width="7" height="58" rx="3.5" />
          </g>
        </Item>
        <Item x={[808, 448]} delay={when(808)}>
          <path d="M-10 -12 C-4 -18 4 -10 8 -16 C18 -14 14 0 10 4 L6 18 L2 8 L-4 8 L-8 18 L-12 2 C-16 -4 -14 -10 -10 -12Z" fill="#f7c27a" stroke="#9c4c06" strokeWidth="2.5" />
        </Item>
      </g>
    </svg>
  )
}

export default function Customs() {
  return (
    <div className="th-ox-alibi-customs">
      <header className="ox-alibi-customs-sign">
        <svg viewBox="0 0 80 60" aria-hidden="true">
          <path d="M6 30 L34 6 L34 20 L74 20 L74 40 L34 40 L34 54Z" fill="currentColor" />
        </svg>
        <h1>Nothing to declare</h1>
      </header>
      <div className="ox-alibi-customs-screen">
        <Scan />
        <div className="ox-alibi-customs-beam" aria-hidden="true" />
      </div>
      <div className="ox-alibi-customs-belt" aria-hidden="true">
        <span />
      </div>
      <p className="ox-alibi-customs-read">
        <span>Lane 4</span>
        <span>SET 14 · DESIGNED BY CLAUDE SONNET 5.6</span>
      </p>
    </div>
  )
}

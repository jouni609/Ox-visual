import { motion } from 'framer-motion'
import './wisent.css'

const PINE = '#1E3A31'
const PINE_DEEP = '#11241E'
const PINE_MID = '#3A6554'
const BONE = '#EFE5CF'
const OXBLOOD = '#9A3224'
const INK = '#14171A'
const SAGE = '#88A695'

const FIR =
  'M -10 0 L -10 -30 L -37 -24 L -20 -62 L -45 -58 L -26 -100 L -49 -98 L -28 -142 L -43 -140 L -18 -178 L -6 -176 L 0 -208 L 6 -176 L 18 -178 L 43 -140 L 28 -142 L 49 -98 L 26 -100 L 45 -58 L 20 -62 L 37 -24 L 10 -30 L 10 0 Z'

const TREES_BACK = [
  { x: 436, y: 194, h: 142, w: 0.82, d: 0.8, dur: 6.8 },
  { x: 548, y: 234, h: 170, w: 0.9, d: 1.6, dur: 7.4 },
  { x: 628, y: 250, h: 156, w: 0.86, d: 0.3, dur: 6.2 },
]

const TREES_FRONT = [
  { x: 386, y: 186, h: 110, w: 0.78, d: 0.2, dur: 5.8 },
  { x: 420, y: 194, h: 150, w: 0.92, d: 1.1, dur: 6.6 },
  { x: 462, y: 204, h: 176, w: 1.0, d: 0.6, dur: 7.1 },
  { x: 506, y: 220, h: 196, w: 1.06, d: 1.9, dur: 6.4 },
  { x: 552, y: 234, h: 208, w: 1.08, d: 0.0, dur: 7.6 },
  { x: 596, y: 243, h: 190, w: 1.0, d: 1.4, dur: 6.9 },
  { x: 640, y: 248, h: 164, w: 0.94, d: 0.9, dur: 6.1 },
  { x: 676, y: 253, h: 118, w: 0.78, d: 2.1, dur: 7.3 },
]

const BISON =
  'M 372 164 C 436 176 506 214 586 234 C 636 244 682 248 716 262 C 746 278 764 316 758 352 C 754 374 748 388 740 400 L 668 396 C 640 404 566 404 476 392 C 424 386 374 368 338 360 C 308 366 282 362 262 346 C 246 342 232 350 220 358 C 198 370 172 376 154 366 C 138 358 128 344 130 328 C 134 308 150 296 162 280 C 180 254 202 226 230 208 C 250 188 288 168 328 164 C 342 162 358 162 372 164 Z'

const LEGS_FAR = [
  'M 724 344 C 730 374 738 404 744 430 C 748 446 752 460 754 474 L 788 474 C 786 456 782 436 776 414 C 768 384 762 360 756 340 Z',
  'M 344 356 C 336 384 330 410 326 432 C 322 448 320 462 318 474 L 356 474 C 358 456 362 438 368 418 C 376 394 384 372 390 352 Z',
]

const LEGS_NEAR = [
  'M 676 346 C 676 376 680 402 688 424 C 694 442 698 458 700 474 L 734 474 C 734 458 732 440 728 420 C 724 396 720 372 716 348 Z',
  'M 404 346 C 398 376 396 402 398 426 C 400 444 402 460 404 474 L 444 474 C 446 456 448 438 452 420 C 458 396 464 372 466 346 Z',
]

const BEARD = 'M 152 358 L 138 396 L 158 388 L 150 430 L 176 408 L 180 452 L 202 414 L 216 440 L 226 396 L 248 370 Z'
const CHEST_RUFF = 'M 258 348 L 244 388 L 268 376 L 266 416 L 294 386 L 304 414 L 322 378 L 336 400 L 344 360 Z'
const BELLY_FRINGE =
  'M 452 388 L 468 420 L 488 394 L 510 426 L 532 396 L 558 428 L 580 398 L 606 424 L 626 398 L 648 420 L 668 392 Z'
const LEG_RUFF = 'M 404 388 L 382 408 L 398 410 L 380 438 L 398 434 L 388 460 L 404 448 Z'

const NEAR_HORN = 'M 256 238 C 244 196 206 160 142 158 C 180 180 210 206 228 258 Z'
const FAR_HORN = 'M 274 232 C 276 184 258 142 216 120 C 236 156 248 194 252 252 Z'

const SNOW =
  'M 118 492 C 200 476 300 470 410 472 C 540 474 670 468 800 458 C 866 454 920 460 962 472 C 900 484 820 488 740 492 C 610 500 470 502 340 508 C 250 512 176 508 118 492 Z'

const FLAKES_A = [
  [160, 70, 3], [240, 150, 2.4], [312, 46, 2.8], [398, 92, 2.2], [470, 58, 3.2], [556, 120, 2.6],
  [634, 72, 2.4], [704, 140, 3], [764, 60, 2.4], [212, 250, 2.6], [330, 318, 2.2], [842, 228, 2.8],
  [886, 330, 2.4], [766, 286, 2.2],
]

const FLAKES_B = [
  [138, 186, 3.2], [286, 196, 3], [364, 232, 2.4], [430, 76, 2.6], [524, 176, 2.8], [602, 90, 3],
  [668, 190, 2.4], [738, 96, 2.6], [812, 168, 3.2], [864, 74, 2.6], [904, 410, 3], [190, 356, 2.8],
  [786, 350, 2.6], [852, 282, 2.2],
]

export default function Wisent() {
  return (
    <main className="th-ox-reliquary-wisent ox-reliquary-wisent">
      <div className="ox-reliquary-wisent-inner">
        <motion.div
          className="ox-reliquary-wisent-meta"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ox-reliquary-wisent-chip">OX RELIQUARY · 03</span>
          <span className="ox-reliquary-wisent-place" lang="pl">
            BIAŁOWIEŻA · POLAND
          </span>
        </motion.div>

        <motion.div
          className="ox-reliquary-wisent-art"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 -12 1040 590" aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="ox-reliquary-wisent-clip">
                <path d={BISON} />
              </clipPath>
              <path id="ox-reliquary-wisent-fir" d={FIR} />
            </defs>

            <circle cx="468" cy="280" r="292" fill={BONE} />
            <path
              d="M 198 112 C 224 62 264 26 314 4"
              fill="none"
              stroke={BONE}
              strokeWidth="15"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              d="M 346 34 C 384 20 424 14 466 16"
              fill="none"
              stroke="#D8CCB0"
              strokeWidth="11"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M 690 468 C 712 444 728 416 738 386"
              fill="none"
              stroke="#D8CCB0"
              strokeWidth="13"
              strokeLinecap="round"
              opacity="0.55"
            />

            <g transform="translate(-26 0)">
            <g className="ox-reliquary-wisent-tail">
              <path
                d="M 716 262 C 752 268 778 292 782 326 C 784 350 776 372 764 390"
                fill="none"
                stroke={INK}
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path d="M 764 376 C 786 390 794 420 778 448 C 758 432 750 402 756 380 Z" fill={INK} />
            </g>

            {LEGS_FAR.map((d) => (
              <path key={d} d={d} fill={INK} />
            ))}
            {LEGS_NEAR.map((d) => (
              <path key={d} d={d} fill={INK} />
            ))}
            <path d={LEG_RUFF} fill={INK} />

            <g className="ox-reliquary-wisent-beast">
              <path d={BISON} fill={INK} />

              <g clipPath="url(#ox-reliquary-wisent-clip)">
                <path
                  d="M 286 196 C 322 172 360 166 398 176 C 374 188 350 204 330 222 C 312 210 298 202 286 196 Z"
                  fill="#6F8F7F"
                  opacity="0.9"
                />
                <path
                  d="M 180 262 C 200 232 228 208 262 192 C 248 212 236 232 226 254 C 210 252 194 256 180 262 Z"
                  fill={SAGE}
                  opacity="0.85"
                />
                <path
                  d="M 500 232 C 560 236 630 252 692 286 C 706 296 716 310 720 324 C 680 302 620 280 560 270 C 540 256 520 242 500 232 Z"
                  fill="#3E6254"
                  opacity="0.95"
                />
                <path
                  d="M 448 300 C 486 282 532 288 570 312 C 530 322 490 334 452 350 C 458 332 456 314 448 300 Z"
                  fill={OXBLOOD}
                  opacity="0.95"
                />
                <path
                  d="M 540 342 C 590 336 644 344 690 362 C 650 370 596 376 552 372 C 546 360 542 350 540 342 Z"
                  fill="#587A6B"
                  opacity="0.85"
                />
                <path
                  d="M 300 286 C 340 272 388 276 424 294 C 386 300 344 314 310 332 C 310 314 306 298 300 286 Z"
                  fill="#4C7061"
                  opacity="0.9"
                />
                <path
                  d="M 338 170 C 408 190 474 224 544 246"
                  fill="none"
                  stroke={BONE}
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <g fill="none" stroke={BONE} strokeWidth="5" strokeLinecap="round" opacity="0.3">
                  <path d="M 300 214 C 330 196 364 190 398 194" />
                  <path d="M 320 244 C 356 226 396 222 432 234" />
                  <path d="M 250 236 C 268 214 292 200 320 192" />
                  <path d="M 520 262 C 580 270 636 288 684 314" />
                  <path d="M 548 302 C 600 302 652 316 696 338" />
                  <path d="M 560 378 C 600 382 644 388 684 392" />
                </g>
              </g>

              <path d={BEARD} fill={INK} />
              <path d={CHEST_RUFF} fill={INK} />
              <path d={BELLY_FRINGE} fill={INK} />

              <path d={FAR_HORN} fill={INK} />
              <path d={NEAR_HORN} fill={INK} />
              <path
                d="M 152 164 C 186 170 216 192 236 224"
                fill="none"
                stroke={SAGE}
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.65"
              />
              <path
                d="M 224 128 C 248 144 264 172 268 206"
                fill="none"
                stroke={SAGE}
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path d="M 248 226 C 260 208 280 206 292 218 C 280 228 268 240 260 254 Z" fill={INK} />

              <ellipse cx="214" cy="268" rx="12" ry="7.5" fill={BONE} transform="rotate(-24 214 268)" />
              <circle cx="211" cy="269" r="3.6" fill={INK} />
              <path d="M 194 254 C 206 244 224 242 238 250" fill="none" stroke={BONE} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
              <path d="M 142 332 C 148 327 155 329 157 336" fill="none" stroke={BONE} strokeWidth="5" strokeLinecap="round" />
              <path d="M 160 314 C 172 306 186 306 198 312" fill="none" stroke={SAGE} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
            </g>

            <g className="ox-reliquary-wisent-snow-a">
              {FLAKES_A.map(([x, y, r]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={BONE} opacity="0.85" />
              ))}
            </g>
            <g className="ox-reliquary-wisent-snow-b">
              {FLAKES_B.map(([x, y, r]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={BONE} opacity="0.7" />
              ))}
            </g>

            {TREES_BACK.map((t) => (
              <g
                key={`b-${t.x}`}
                className="ox-reliquary-wisent-tree"
                style={{ animationDelay: `${t.d}s`, animationDuration: `${t.dur}s` }}
              >
                <use href="#ox-reliquary-wisent-fir" transform={`translate(${t.x} ${t.y}) scale(${t.w} ${t.h / 208})`} fill={PINE_MID} />
              </g>
            ))}
            {TREES_FRONT.map((t) => (
              <g
                key={`f-${t.x}`}
                className="ox-reliquary-wisent-tree"
                style={{ animationDelay: `${t.d}s`, animationDuration: `${t.dur}s` }}
              >
                <use href="#ox-reliquary-wisent-fir" transform={`translate(${t.x} ${t.y}) scale(${t.w} ${t.h / 208})`} fill={PINE_DEEP} />
              </g>
            ))}

            <path d={SNOW} fill={BONE} />
            <path d="M 300 502 C 400 514 540 514 690 500 C 630 518 440 524 300 502 Z" fill={OXBLOOD} />
            <path d="M 180 488 C 262 480 344 480 424 482" fill="none" stroke={PINE} strokeWidth="4" strokeLinecap="round" opacity="0.35" />
            <path d="M 560 490 C 640 486 724 482 800 472" fill="none" stroke={PINE} strokeWidth="4" strokeLinecap="round" opacity="0.35" />

            <g className="ox-reliquary-wisent-breath">
              <circle cx="108" cy="352" r="8" fill={BONE} />
              <circle cx="90" cy="360" r="11" fill={BONE} />
              <circle cx="68" cy="372" r="14" fill={BONE} />
            </g>
            </g>
          </svg>
        </motion.div>

        <div className="ox-reliquary-wisent-foot">
          <motion.header
            className="ox-reliquary-wisent-head"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="ox-reliquary-wisent-kicker">
              <span className="ox-reliquary-wisent-dash" aria-hidden="true" />
              <span lang="pl">ŻUBR</span> · EUROPEAN BISON
            </p>
            <h1 className="ox-reliquary-wisent-title">WISENT</h1>
          </motion.header>

          <motion.div
            className="ox-reliquary-wisent-aside"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="ox-reliquary-wisent-body">
              The European bison, <strong lang="pl">żubr</strong>, once ranged across the continent; by 1927 the
              last wild one was gone. Rebuilt from a handful of zoo animals, the herd walks{' '}
              <span lang="pl">Białowieża&apos;s</span> ancient forest again — Europe&apos;s largest land animal,
              carrying a wood on its shoulders.
            </p>
            <motion.div
              className="ox-reliquary-wisent-sig"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <span className="ox-reliquary-wisent-sig-mark" aria-hidden="true" />
              <span>SET 6 · DESIGNED BY DEEPSEEK V4.1 FLASH</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}

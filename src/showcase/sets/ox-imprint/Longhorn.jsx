import { motion, useReducedMotion } from 'framer-motion'
import './longhorn.css'

const HORN_RINGS_LEFT = [
  'M 454 198 Q 446 214 452 230',
  'M 426 202 Q 418 218 424 234',
  'M 396 208 Q 388 223 394 238',
  'M 366 212 Q 358 226 364 240',
]

const HORN_RINGS_RIGHT = [
  'M 588 198 Q 596 214 590 230',
  'M 616 202 Q 624 218 618 234',
  'M 646 208 Q 654 223 648 238',
  'M 676 212 Q 684 226 678 240',
]

export default function Longhorn() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <main className="th-ox-imprint-longhorn ox-imprint-lh-root">
      <div className="ox-imprint-lh-sky-bands" aria-hidden="true">
        <div className="ox-imprint-lh-band-amber" />
        <div className="ox-imprint-lh-band-cream" />
        <div className="ox-imprint-lh-band-adobe" />
        <div className="ox-imprint-lh-band-mesa" />
      </div>

      <div className="ox-imprint-lh-frame">
        <header className="ox-imprint-lh-header">
          <div className="ox-imprint-lh-brand-plate" aria-label="Ranch brand imprint">
            <span className="ox-imprint-lh-rivet" aria-hidden="true" />
            <span className="ox-imprint-lh-signature">SET 4 &middot; DESIGNED BY GEMINI 4 NEON</span>
            <span className="ox-imprint-lh-rivet" aria-hidden="true" />
          </div>

          <div className="ox-imprint-lh-title-stack">
            <p className="ox-imprint-lh-sub">CHISHOLM TRAIL &middot; CHROMOLITHOGRAPH IV</p>
            <h1 className="ox-imprint-lh-title">LONGHORN</h1>
          </div>
        </header>

        <figure className="ox-imprint-lh-figure">
          <motion.svg
            className="ox-imprint-lh-svg"
            viewBox="0 0 1200 570"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <pattern
                id="ox-imprint-lh-hatch"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(40)"
              >
                <line x1="0" y1="0" x2="0" y2="8" stroke="#2C160E" strokeWidth="2.2" opacity="0.34" />
              </pattern>
              <linearGradient id="ox-imprint-lh-horn-l" x1="100%" y1="50%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#E9BE6B" />
                <stop offset="35%" stopColor="#FBF2DC" />
                <stop offset="78%" stopColor="#EFE1BE" />
                <stop offset="92%" stopColor="#462B1E" />
                <stop offset="100%" stopColor="#26140D" />
              </linearGradient>
              <linearGradient id="ox-imprint-lh-horn-r" x1="0%" y1="50%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E9BE6B" />
                <stop offset="35%" stopColor="#FBF2DC" />
                <stop offset="78%" stopColor="#EFE1BE" />
                <stop offset="92%" stopColor="#462B1E" />
                <stop offset="100%" stopColor="#26140D" />
              </linearGradient>
            </defs>

            <circle cx="520" cy="248" r="204" fill="#FBF2DC" stroke="#2C160E" strokeWidth="4.5" />
            <circle cx="520" cy="248" r="188" fill="none" stroke="#E8A333" strokeWidth="3.5" strokeDasharray="12 10" />

            <g className="ox-imprint-lh-clouds">
              <path
                d="M 42 74 H 236 C 254 74 254 94 234 94 H 96 C 76 94 76 110 94 110 H 196"
                fill="none"
                stroke="#FBF2DC"
                strokeWidth="7.5"
                strokeLinecap="round"
                opacity="0.86"
              />
              <path
                d="M 902 64 H 1134 C 1154 64 1154 84 1132 84 H 974"
                fill="none"
                stroke="#FBF2DC"
                strokeWidth="7.5"
                strokeLinecap="round"
                opacity="0.86"
              />
            </g>

            <g className="ox-imprint-lh-buttes">
              <path
                d="M 28 486 L 104 374 L 228 374 L 284 426 L 372 426 L 424 486 Z"
                fill="#D46F38"
                stroke="#2C160E"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              <path
                d="M 796 486 L 866 382 L 1018 382 L 1068 420 L 1168 420 L 1188 486 Z"
                fill="#D46F38"
                stroke="#2C160E"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              <path
                d="M 88 532 Q 360 468 624 478 Q 890 488 1120 536 Q 912 566 616 566 Q 318 566 88 532 Z"
                fill="#8C3116"
                stroke="#2C160E"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              <path
                d="M 164 532 Q 402 496 632 504 Q 858 512 1046 534 Q 840 554 616 554 Q 368 554 164 532 Z"
                fill="url(#ox-imprint-lh-hatch)"
              />
            </g>

            <ellipse cx="662" cy="542" rx="284" ry="22" fill="#2C160E" opacity="0.48" />

            <g className="ox-imprint-lh-steer">
              <g className="ox-imprint-lh-tail">
                <path
                  d="M 884 294 C 918 320 930 392 924 468"
                  fill="none"
                  stroke="#2C160E"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 884 294 C 918 320 930 392 924 468"
                  fill="none"
                  stroke="#C64D28"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 922 456 C 908 474 908 500 924 514 C 940 500 942 474 926 456 Z"
                  fill="#FBF2DC"
                  stroke="#2C160E"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </g>

              <path
                d="M 792 384 L 774 466 L 780 532 L 806 532 L 814 462 L 836 392 Z"
                fill="#8E3217"
                stroke="#2C160E"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              <polygon points="774,528 808,528 812,546 768,546" fill="#2C160E" />

              <path
                d="M 556 382 L 544 464 L 540 534 L 568 534 L 580 464 L 598 386 Z"
                fill="#8E3217"
                stroke="#2C160E"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              <polygon points="534,530 570,530 574,548 530,548" fill="#2C160E" />

              <path
                d="M 484 272
                   C 514 238 566 226 626 236
                   C 686 248 756 254 818 250
                   C 864 248 896 272 898 312
                   C 900 352 884 398 864 434
                   L 856 544
                   L 826 544
                   L 822 448
                   L 794 408
                   C 738 424 654 426 588 416
                   L 516 420
                   L 496 548
                   L 466 548
                   L 468 434
                   C 454 396 456 312 484 272 Z"
                fill="#C64D28"
                stroke="#2C160E"
                strokeWidth="4.6"
                strokeLinejoin="round"
              />

              <path
                d="M 624 238
                   C 672 246 724 252 768 252
                   C 782 288 766 336 726 356
                   C 684 374 636 356 616 322
                   C 598 292 604 256 624 238 Z"
                fill="#FBF2DC"
                stroke="#2C160E"
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path
                d="M 818 252
                   C 856 250 886 270 894 304
                   C 870 318 844 334 832 362
                   C 806 346 798 298 818 252 Z"
                fill="#FBF2DC"
                stroke="#2C160E"
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path
                d="M 466 462 L 504 462 L 496 544 L 466 544 Z"
                fill="#FBF2DC"
                stroke="#2C160E"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M 824 474 L 860 474 L 856 544 L 826 544 Z"
                fill="#FBF2DC"
                stroke="#2C160E"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              <path
                d="M 526 378
                   C 604 396 718 394 796 376
                   L 794 408
                   C 736 424 652 426 588 416
                   L 516 420 Z"
                fill="#8E3217"
              />
              <path
                d="M 526 378
                   C 604 396 718 394 796 376
                   L 794 408
                   C 736 424 652 426 588 416
                   L 516 420 Z"
                fill="url(#ox-imprint-lh-hatch)"
              />

              <path
                d="M 520 242
                   C 564 232 608 238 648 254
                   C 602 266 562 266 520 264 Z"
                fill="#E8A333"
                opacity="0.88"
              />

              <polygon points="460,542 502,542 506,562 456,562" fill="#2C160E" />
              <polygon points="820,540 862,540 866,560 816,560" fill="#2C160E" />

              <g className="ox-imprint-lh-head-assembly">
                <path
                  d="M 494 196
                     C 430 198 370 218 302 224
                     C 206 230 132 198 46 106
                     C 102 226 184 268 296 260
                     C 374 256 436 238 492 232 Z"
                  fill="url(#ox-imprint-lh-horn-l)"
                  stroke="#2C160E"
                  strokeWidth="4.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 548 196
                     C 614 198 678 218 750 224
                     C 854 232 942 198 1044 100
                     C 982 226 888 268 764 260
                     C 682 254 612 238 550 232 Z"
                  fill="url(#ox-imprint-lh-horn-r)"
                  stroke="#2C160E"
                  strokeWidth="4.6"
                  strokeLinejoin="round"
                />

                <g fill="none" stroke="#2C160E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65">
                  {HORN_RINGS_LEFT.map((d, index) => (
                    <path key={index} d={d} />
                  ))}
                  {HORN_RINGS_RIGHT.map((d, index) => (
                    <path key={index} d={d} />
                  ))}
                </g>

                <g className="ox-imprint-lh-ear-l">
                  <path
                    d="M 468 238 C 434 234 402 246 392 266 C 414 280 448 278 472 264 Z"
                    fill="#C64D28"
                    stroke="#2C160E"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                  />
                  <path d="M 462 250 C 438 248 418 254 408 262 C 424 268 446 268 464 258 Z" fill="#FBF2DC" />
                </g>
                <g className="ox-imprint-lh-ear-r">
                  <path
                    d="M 574 238 C 608 234 640 246 650 266 C 628 280 594 278 570 264 Z"
                    fill="#C64D28"
                    stroke="#2C160E"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                  />
                  <path d="M 580 250 C 604 248 624 254 634 262 C 618 268 596 268 578 258 Z" fill="#FBF2DC" />
                </g>

                <path
                  d="M 476 206
                     C 496 190 546 190 566 206
                     C 582 224 584 260 572 294
                     L 556 344
                     C 548 366 494 366 486 344
                     L 470 294
                     C 458 260 460 224 476 206 Z"
                  fill="#C64D28"
                  stroke="#2C160E"
                  strokeWidth="4.6"
                  strokeLinejoin="round"
                />

                <path
                  d="M 498 206 L 544 206 L 534 316 L 508 316 Z"
                  fill="#FBF2DC"
                  stroke="#2C160E"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                <path
                  d="M 484 318
                     C 502 310 540 310 558 318
                     C 566 334 560 362 540 368
                     L 502 368
                     C 482 362 476 334 484 318 Z"
                  fill="#DF9C83"
                  stroke="#2C160E"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                />
                <ellipse cx="502" cy="342" rx="7.5" ry="5.5" transform="rotate(20 502 342)" fill="#2C160E" />
                <ellipse cx="540" cy="342" rx="7.5" ry="5.5" transform="rotate(-20 540 342)" fill="#2C160E" />
                <path
                  d="M 504 358 Q 521 364 538 358"
                  fill="none"
                  stroke="#2C160E"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <path d="M 472 256 L 498 262 L 494 272 L 474 268 Z" fill="#FBF2DC" stroke="#2C160E" strokeWidth="3" />
                <circle cx="485" cy="265" r="4.2" fill="#2C160E" />
                <path d="M 570 256 L 544 262 L 548 272 L 568 268 Z" fill="#FBF2DC" stroke="#2C160E" strokeWidth="3" />
                <circle cx="557" cy="265" r="4.2" fill="#2C160E" />
                <path d="M 468 250 L 502 258 M 574 250 L 540 258" stroke="#2C160E" strokeWidth="4.2" strokeLinecap="round" />
              </g>
            </g>

            <g className="ox-imprint-lh-shimmer" opacity="0.48">
              <path d="M 110 432 Q 170 426 230 432" fill="none" stroke="#FBF2DC" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 910 432 Q 974 426 1038 432" fill="none" stroke="#FBF2DC" strokeWidth="3.2" strokeLinecap="round" />
            </g>
          </motion.svg>
        </figure>

        <footer className="ox-imprint-lh-footer">
          <p className="ox-imprint-lh-copy">
            Spanning up to eight feet tip to tip, the Texas Longhorn carried Spanish frontier blood across the
            sun-bleached mesas of the Chisholm Trail. Lean-ribbed and brass-horned, it turns a desert horizon into a
            single unforgettable silhouette.
          </p>
        </footer>
      </div>
    </main>
  )
}

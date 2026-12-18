import { motion, useReducedMotion } from 'framer-motion'
import './apis.css'

const FRIEZE_BLOCKS = Array.from({ length: 20 }, (_, index) => ({
  x: 152 + index * 41,
  color: index % 3 === 0 ? '#2B8F8E' : index % 3 === 1 ? '#C93B2B' : '#1B3B6B',
}))

export default function Apis() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <main className="th-ox-imprint-apis ox-imprint-apis-root">
      <div className="ox-imprint-apis-pilaster ox-imprint-apis-pilaster-l" aria-hidden="true" />
      <div className="ox-imprint-apis-pilaster ox-imprint-apis-pilaster-r" aria-hidden="true" />

      <div className="ox-imprint-apis-sanctuary">
        <header className="ox-imprint-apis-architrave">
          <div className="ox-imprint-apis-title-group">
            <p className="ox-imprint-apis-kicker">SERAPEUM OF MEMPHIS &middot; LIVING HERALD OF PTAH</p>
            <h1 className="ox-imprint-apis-title">APIS</h1>
          </div>

          <aside className="ox-imprint-apis-cartouche" aria-label="Royal cartouche imprint">
            <span className="ox-imprint-apis-cartouche-inner">SET 4 &middot; DESIGNED BY GEMINI 4 NEON</span>
          </aside>
        </header>

        <figure className="ox-imprint-apis-stele">
          <motion.svg
            className="ox-imprint-apis-svg"
            viewBox="0 0 1120 640"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.78, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <linearGradient id="ox-imprint-apis-limestone" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F4ECD7" />
                <stop offset="65%" stopColor="#EBE0C4" />
                <stop offset="100%" stopColor="#DDD0AF" />
              </linearGradient>
              <linearGradient id="ox-imprint-apis-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5D782" />
                <stop offset="42%" stopColor="#D9A438" />
                <stop offset="76%" stopColor="#A6741D" />
                <stop offset="100%" stopColor="#ECC564" />
              </linearGradient>
              <radialGradient id="ox-imprint-apis-sun" cx="38%" cy="34%" r="68%">
                <stop offset="0%" stopColor="#F16645" />
                <stop offset="56%" stopColor="#C93B2B" />
                <stop offset="100%" stopColor="#872116" />
              </radialGradient>
              <linearGradient id="ox-imprint-apis-obsidian" x1="0%" y1="0%" x2="100%" y2="95%">
                <stop offset="0%" stopColor="#2A2933" />
                <stop offset="48%" stopColor="#1A1920" />
                <stop offset="100%" stopColor="#111015" />
              </linearGradient>
              <linearGradient id="ox-imprint-apis-glint" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFF6D6" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#FFF6D6" stopOpacity="0" />
              </linearGradient>
              <clipPath id="ox-imprint-apis-disc-clip">
                <circle cx="338" cy="148" r="46" />
              </clipPath>
            </defs>

            <path
              d="M 118 614 L 118 220 C 118 80 268 22 560 22 C 852 22 1002 80 1002 220 L 1002 614 Z"
              fill="url(#ox-imprint-apis-gold)"
            />
            <path
              d="M 134 602 L 134 224 C 134 96 278 38 560 38 C 842 38 986 96 986 224 L 986 602 Z"
              fill="#14294A"
            />
            <path
              d="M 148 590 L 148 228 C 148 110 288 52 560 52 C 832 52 972 110 972 228 L 972 590 Z"
              fill="url(#ox-imprint-apis-limestone)"
              stroke="url(#ox-imprint-apis-gold)"
              strokeWidth="4"
            />

            <g className="ox-imprint-apis-torchglow" opacity="0.5">
              <ellipse cx="558" cy="316" rx="348" ry="206" fill="#FFF7E2" />
            </g>

            <g className="ox-imprint-apis-incense" fill="none" strokeLinecap="round">
              <path
                d="M 186 520 C 170 462 204 416 184 358 C 166 306 196 254 182 208"
                stroke="#2B8F8E"
                strokeWidth="4"
                opacity="0.28"
              />
              <path
                d="M 936 520 C 952 464 918 414 938 354 C 954 302 924 252 940 202"
                stroke="#D9A438"
                strokeWidth="4"
                opacity="0.3"
              />
            </g>

            <g className="ox-imprint-apis-winged-top">
              <circle cx="560" cy="96" r="16" fill="url(#ox-imprint-apis-sun)" stroke="url(#ox-imprint-apis-gold)" strokeWidth="2.8" />
              <path
                d="M 542 96 C 482 86 420 96 368 118 C 424 114 484 112 542 106 Z"
                fill="#2B8F8E"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.4"
              />
              <path
                d="M 578 96 C 638 86 700 96 752 118 C 696 114 636 112 578 106 Z"
                fill="#2B8F8E"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.4"
              />
              <path
                d="M 538 104 C 488 106 436 114 398 130 C 446 124 494 120 540 112 Z"
                fill="#1B3B6B"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2"
              />
              <path
                d="M 582 104 C 632 106 684 114 722 130 C 674 124 626 120 580 112 Z"
                fill="#1B3B6B"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2"
              />
            </g>

            <rect x="148" y="540" width="824" height="50" fill="#14294A" stroke="url(#ox-imprint-apis-gold)" strokeWidth="3.5" />
            {FRIEZE_BLOCKS.map((block, index) => (
              <rect
                key={index}
                x={block.x}
                y="550"
                width="32"
                height="30"
                fill={block.color}
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2"
              />
            ))}

            <g className="ox-imprint-apis-bull">
              <g className="ox-imprint-apis-tail">
                <path
                  d="M 792 264 C 824 278 836 336 838 414 L 840 480"
                  fill="none"
                  stroke="url(#ox-imprint-apis-gold)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 792 264 C 824 278 836 336 838 414 L 840 480"
                  fill="none"
                  stroke="#18171D"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 840 470 C 824 492 824 518 840 532 C 856 518 856 492 840 470 Z"
                  fill="#2B8F8E"
                  stroke="url(#ox-imprint-apis-gold)"
                  strokeWidth="3"
                />
              </g>

              <path
                d="M 408 378 C 386 408 364 438 352 464 L 334 530 L 362 530 L 386 468 C 402 438 424 410 448 386 Z"
                fill="#282834"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <polygon points="320,526 364,526 368,542 312,542" fill="url(#ox-imprint-apis-gold)" />

              <path
                d="M 716 376 C 694 408 678 434 670 462 L 664 530 L 690 530 L 704 466 C 722 438 740 410 758 384 Z"
                fill="#282834"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <polygon points="652,526 694,526 698,542 644,542" fill="url(#ox-imprint-apis-gold)" />

              <path
                d="M 358 242
                   C 394 214 446 210 500 226
                   C 562 242 648 240 732 234
                   C 778 230 806 258 806 304
                   C 806 352 794 398 784 442
                   Q 782 486 792 530
                   L 762 530
                   Q 752 486 742 444
                   L 724 396
                   C 656 414 556 418 476 410
                   L 462 468
                   Q 460 498 464 530
                   L 434 530
                   Q 432 496 422 458
                   L 402 406
                   C 366 394 342 368 334 334
                   Z"
                fill="url(#ox-imprint-apis-obsidian)"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3.8"
                strokeLinejoin="round"
              />

              <polygon points="420,526 466,526 470,542 414,542" fill="url(#ox-imprint-apis-gold)" />
              <polygon points="750,526 794,526 798,542 742,542" fill="url(#ox-imprint-apis-gold)" />

              <path
                d="M 362 346
                   C 368 386 392 418 426 426
                   L 442 384
                   C 412 374 388 354 374 332 Z"
                fill="#1E1D24"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              <path
                d="M 526 238 L 704 236 L 702 356 L 524 356 Z"
                fill="#C93B2B"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3.6"
              />
              <path
                d="M 544 254 L 686 254 L 684 338 L 542 338 Z"
                fill="#2B8F8E"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.8"
              />
              <polygon
                points="614,262 674,296 614,330 554,296"
                fill="#14294A"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.6"
              />
              <circle cx="614" cy="296" r="14" fill="url(#ox-imprint-apis-gold)" />
              <path
                d="M 524 356 L 546 372 L 568 356 L 590 372 L 612 356 L 634 372 L 656 356 L 678 372 L 702 356"
                fill="none"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              <path
                d="M 766 280
                   C 738 282 722 302 726 324
                   C 730 344 748 356 772 350
                   C 754 344 744 330 744 314
                   C 744 298 752 286 766 280 Z"
                fill="#F4ECD7"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.6"
              />

              <path
                d="M 358 258
                   C 396 286 422 334 424 388
                   L 462 372
                   C 458 312 428 260 386 234 Z"
                fill="#2B8F8E"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M 372 246
                   C 410 272 438 320 442 378"
                fill="none"
                stroke="#C93B2B"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 384 240
                   C 420 264 446 312 452 372"
                fill="none"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.6"
              />

              <circle
                cx="338"
                cy="148"
                r="46"
                fill="url(#ox-imprint-apis-sun)"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="4.5"
              />
              <g clipPath="url(#ox-imprint-apis-disc-clip)">
                <rect
                  className="ox-imprint-apis-glint-bar"
                  x="270"
                  y="94"
                  width="56"
                  height="112"
                  fill="url(#ox-imprint-apis-glint)"
                  transform="skewX(-22)"
                />
              </g>
              <path
                d="M 322 192
                   C 304 186 296 164 304 148
                   C 312 134 304 118 294 112
                   C 312 112 324 128 320 148
                   C 316 164 324 180 336 190 Z"
                fill="url(#ox-imprint-apis-gold)"
                stroke="#6D490E"
                strokeWidth="1.8"
              />

              <path
                d="M 320 232
                   C 278 216 248 184 244 140
                   C 242 108 256 84 274 68
                   C 268 102 274 138 294 168
                   C 308 188 324 200 338 206 Z"
                fill="url(#ox-imprint-apis-gold)"
                stroke="#5F400C"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path
                d="M 358 232
                   C 400 216 430 184 434 140
                   C 436 108 422 84 404 68
                   C 410 102 404 138 384 168
                   C 370 188 354 200 340 206 Z"
                fill="url(#ox-imprint-apis-gold)"
                stroke="#5F400C"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />

              <path
                d="M 366 254 C 394 246 426 250 442 264 C 424 278 394 282 368 274 Z"
                fill="#1D1C23"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M 374 263 C 396 260 414 262 426 266 C 412 272 394 272 374 268 Z" fill="#2B8F8E" />

              <path
                d="M 368 236
                   C 348 216 312 214 288 230
                   C 266 246 244 276 222 304
                   C 206 322 198 340 206 358
                   C 214 374 240 378 268 372
                   C 306 364 342 346 368 318
                   C 382 296 384 256 368 236 Z"
                fill="url(#ox-imprint-apis-obsidian)"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="3.6"
                strokeLinejoin="round"
              />

              <polygon
                points="324,230 288,246 316,272"
                fill="#F4ECD7"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2"
              />

              <path
                d="M 244 316
                   C 224 318 206 330 204 348
                   C 206 364 226 376 252 372
                   C 262 356 258 330 244 316 Z"
                fill="#292832"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.6"
              />
              <ellipse cx="222" cy="346" rx="7.5" ry="5" transform="rotate(18 222 346)" fill="#0D0C10" />
              <path
                d="M 212 362 Q 230 368 248 360"
                fill="none"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              <path
                d="M 262 284 Q 282 272 304 282 Q 284 294 262 284 Z"
                fill="#F4ECD7"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.4"
              />
              <circle cx="282" cy="283" r="5" fill="#121116" />
              <path
                d="M 258 274 Q 282 262 314 274 L 326 280"
                fill="none"
                stroke="url(#ox-imprint-apis-gold)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </g>
          </motion.svg>
        </figure>

        <footer className="ox-imprint-apis-epigraph">
          <p className="ox-imprint-apis-copy">
            Chosen in Memphis for the white triangle on its brow and the pale crescent on its flank, the living Apis
            bull carried the solar disc between gilded horns as the earthly stride of Ptah.
          </p>
        </footer>
      </div>
    </main>
  )
}

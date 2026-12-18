import { motion } from 'framer-motion'
import './banteng.css'

const FIREFLIES = [
  { id: 'f1', cx: 148, cy: 196, r: 3.4, cls: 'ox-cast-bt-fly-a' },
  { id: 'f2', cx: 286, cy: 118, r: 2.8, cls: 'ox-cast-bt-fly-b' },
  { id: 'f3', cx: 612, cy: 144, r: 3.6, cls: 'ox-cast-bt-fly-c' },
  { id: 'f4', cx: 702, cy: 256, r: 2.6, cls: 'ox-cast-bt-fly-a' },
  { id: 'f5', cx: 120, cy: 368, r: 3.0, cls: 'ox-cast-bt-fly-b' },
  { id: 'f6', cx: 668, cy: 404, r: 3.2, cls: 'ox-cast-bt-fly-c' },
  { id: 'f7', cx: 432, cy: 96, r: 2.5, cls: 'ox-cast-bt-fly-a' },
  { id: 'f8', cx: 214, cy: 468, r: 2.9, cls: 'ox-cast-bt-fly-b' },
]

export default function Banteng() {
  return (
    <main className="ox-cast-bt-root th-ox-cast-banteng">
      <div className="ox-cast-bt-border" aria-hidden="true" />

      <div className="ox-cast-bt-layout">
        <section className="ox-cast-bt-editorial">
          <div className="ox-cast-bt-head">
            <motion.p
              className="ox-cast-bt-kicker"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              PLATE V · <span lang="jv">PRADA</span> GOLD LACQUER
            </motion.p>
            <motion.h1
              className="ox-cast-bt-title"
              lang="id"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Banteng
            </motion.h1>
            <p className="ox-cast-bt-latin" lang="la">
              Bos javanicus · Monsoon Forest Ox
            </p>
          </div>

          <motion.div
            className="ox-cast-bt-copy"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
          >
            <p>
              Known from Java&apos;s volcanic woods by its bright ivory rump and
              four tall white stockings, the wild banteng steps through twilight
              clearings beneath sweeping crescent horns. Here it is laid in
              gilded <span lang="jv">prada</span> linework over deep malachite
              lacquer.
            </p>
          </motion.div>

          <footer className="ox-cast-bt-seal-wrap">
            <div className="ox-cast-bt-diamond" aria-hidden="true">
              <span>V</span>
            </div>
            <div className="ox-cast-bt-seal-text">
              <span className="ox-cast-bt-seal-kicker">BALAI PRADA · FOLIO EDITION</span>
              <span className="ox-cast-bt-sig">SET 4 · DESIGNED BY GEMINI HELIUM</span>
            </div>
          </footer>
        </section>

        <figure className="ox-cast-bt-arch-wrap">
          <svg
            className="ox-cast-bt-svg"
            viewBox="0 0 800 660"
            fill="none"
            aria-hidden="true"
            focusable="false"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <clipPath id="ox-cast-bt-arch-clip">
                <path d="M 48 624 L 48 292 C 48 124 198 34 400 34 C 602 34 752 124 752 292 L 752 624 Z" />
              </clipPath>
              <linearGradient id="ox-cast-bt-bg" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#0E342C" />
                <stop offset="56%" stopColor="#175245" />
                <stop offset="100%" stopColor="#0A2822" />
              </linearGradient>
              <linearGradient id="ox-cast-bt-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F9DF8B" />
                <stop offset="48%" stopColor="#E6B64B" />
                <stop offset="100%" stopColor="#B88628" />
              </linearGradient>
              <linearGradient id="ox-cast-bt-hide" x1="20%" y1="0%" x2="82%" y2="100%">
                <stop offset="0%" stopColor="#F2B854" />
                <stop offset="44%" stopColor="#E2843A" />
                <stop offset="100%" stopColor="#C4632D" />
              </linearGradient>
              <radialGradient id="ox-cast-bt-moon" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF6DD" />
                <stop offset="72%" stopColor="#F7E5B8" />
                <stop offset="100%" stopColor="#E6B64B" stopOpacity="0.2" />
              </radialGradient>
            </defs>

            <g clipPath="url(#ox-cast-bt-arch-clip)">
              <rect x="48" y="34" width="704" height="590" fill="url(#ox-cast-bt-bg)" />

              <circle
                className="ox-cast-bt-moon-glow"
                cx="420"
                cy="252"
                r="186"
                fill="url(#ox-cast-bt-moon)"
                opacity="0.28"
              />
              <circle cx="420" cy="252" r="134" fill="#F9EBC8" opacity="0.22" />
              <circle
                cx="420"
                cy="252"
                r="134"
                stroke="url(#ox-cast-bt-gold)"
                strokeWidth="2.2"
                strokeDasharray="10 6"
                opacity="0.72"
              />

              <g className="ox-cast-bt-fronds-l" opacity="0.88">
                <path
                  d="M 52 544 C 76 462 114 388 182 324 C 154 398 134 468 112 548 Z"
                  fill="#0E4236"
                  stroke="#E6B64B"
                  strokeWidth="1.2"
                />
                <path
                  d="M 48 446 Q 112 400 182 362 M 58 468 Q 108 426 164 396 M 44 374 Q 98 338 158 312 M 54 300 Q 104 264 166 242"
                  stroke="#E6B64B"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  opacity="0.72"
                />
                <path
                  d="M 38 426 C 72 382 118 352 174 338 C 148 368 116 392 84 416 C 68 428 52 438 38 426 Z"
                  fill="#114C3E"
                  stroke="#E6B64B"
                  strokeWidth="1.2"
                />
                <path
                  d="M 52 290 C 86 248 134 224 188 216 C 154 246 116 274 74 304 Z"
                  fill="#0E4236"
                  stroke="#E6B64B"
                  strokeWidth="1.2"
                />
              </g>

              <g className="ox-cast-bt-fronds-r" opacity="0.88">
                <path
                  d="M 748 544 C 724 462 686 388 620 324 C 646 398 666 468 688 548 Z"
                  fill="#0E4236"
                  stroke="#E6B64B"
                  strokeWidth="1.2"
                />
                <path
                  d="M 752 446 Q 688 400 618 362 M 742 468 Q 692 426 636 396 M 756 374 Q 702 338 642 312 M 746 300 Q 696 264 634 242"
                  stroke="#E6B64B"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  opacity="0.72"
                />
                <path
                  d="M 762 426 C 728 382 682 352 626 338 C 652 368 684 392 716 416 C 732 428 748 438 762 426 Z"
                  fill="#114C3E"
                  stroke="#E6B64B"
                  strokeWidth="1.2"
                />
                <path
                  d="M 748 290 C 714 248 666 224 612 216 C 646 246 684 274 726 304 Z"
                  fill="#0E4236"
                  stroke="#E6B64B"
                  strokeWidth="1.2"
                />
              </g>

              <path
                d="M 48 548 Q 220 520 400 538 Q 580 554 752 528 L 752 624 L 48 624 Z"
                fill="#0A2822"
              />
              <path
                d="M 48 548 Q 220 520 400 538 Q 580 554 752 528"
                stroke="url(#ox-cast-bt-gold)"
                strokeWidth="2.4"
              />
              <path
                d="M 96 574 Q 256 558 408 576 Q 560 592 706 568"
                stroke="#F2C968"
                strokeWidth="1.4"
                opacity="0.52"
              />

              <g className="ox-cast-bt-ox">
                <path
                  d="M 196 272 C 164 294 148 342 150 398 L 152 436"
                  stroke="#F2C968"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 151 420 C 138 436 136 460 150 476 C 164 460 168 436 151 420 Z"
                  fill="#1E1815"
                  stroke="#F2C968"
                  strokeWidth="2"
                />

                <path
                  d="M 268 358 C 266 394 252 424 246 456 L 236 534 L 266 536 L 284 454 C 296 426 308 398 312 368 Z"
                  fill="#C4632D"
                  stroke="#F2C968"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M 246 458 L 284 456 L 266 534 L 236 534 Z"
                  fill="#F9F0DA"
                  stroke="#F2C968"
                  strokeWidth="1.9"
                />
                <path d="M 232 526 L 268 528 L 270 544 L 228 542 Z" fill="#18211E" />

                <path
                  d="M 526 364 C 538 398 548 426 560 456 L 580 534 L 610 532 L 588 448 C 580 416 572 390 564 362 Z"
                  fill="#C4632D"
                  stroke="#F2C968"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M 560 458 L 590 452 L 610 532 L 580 534 Z"
                  fill="#F9F0DA"
                  stroke="#F2C968"
                  strokeWidth="1.9"
                />
                <path d="M 578 524 L 614 522 L 618 540 L 576 540 Z" fill="#18211E" />

                <path
                  d="M 196 308 C 204 256 244 230 298 228 C 364 226 418 214 470 190 C 512 170 554 172 590 202 C 618 224 644 240 660 258 L 650 322 C 622 346 596 388 564 400 C 532 412 496 398 470 392 C 402 400 322 400 270 384 C 228 372 194 350 196 308 Z"
                  fill="url(#ox-cast-bt-hide)"
                />

                <path
                  d="M 196 308 C 204 256 244 230 292 228 C 266 266 254 316 264 372 C 230 370 200 348 196 308 Z"
                  fill="#F9F0DA"
                />

                <path
                  d="M 412 222 C 458 194 518 180 562 200 C 584 236 566 292 522 328 C 482 320 436 298 412 222 Z"
                  fill="#F2B854"
                  opacity="0.5"
                />

                <g fill="none" stroke="#FFF2C2" strokeWidth="1.5" strokeLinecap="round" opacity="0.82">
                  <path d="M 304 256 C 330 242 358 244 374 268 C 384 284 374 304 356 304 C 338 304 334 286 348 278" />
                  <path d="M 318 328 C 348 312 384 316 404 340 C 414 352 406 368 390 368 C 374 368 370 352 384 346" />
                  <path d="M 432 246 C 460 226 498 228 518 254 C 528 272 516 296 496 296 C 478 296 474 274 490 266" />
                  <path d="M 454 326 C 484 308 524 314 544 342 C 554 358 544 378 524 376" />
                  <circle cx="348" cy="278" r="2.5" fill="#FFF2C2" />
                  <circle cx="490" cy="266" r="2.5" fill="#FFF2C2" />
                  <circle cx="384" cy="346" r="2.3" fill="#FFF2C2" />
                </g>

                <path
                  d="M 196 308 C 204 256 244 230 298 228 C 364 226 418 214 470 190 C 512 170 554 172 590 202 C 618 224 644 240 660 258 L 650 322 C 622 346 596 388 564 400 C 532 412 496 398 470 392 C 402 400 322 400 270 384 C 228 372 194 350 196 308 Z"
                  stroke="url(#ox-cast-bt-gold)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                <path
                  d="M 218 338 C 224 382 228 418 216 456 L 204 540 L 236 542 L 254 456 C 266 420 276 388 278 352"
                  fill="#E2843A"
                  stroke="url(#ox-cast-bt-gold)"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 214 460 L 252 458 L 236 542 L 204 540 Z"
                  fill="#F9F0DA"
                  stroke="url(#ox-cast-bt-gold)"
                  strokeWidth="2"
                />
                <path d="M 198 532 L 240 534 L 242 552 L 194 550 Z" fill="#18211E" />

                <path
                  d="M 492 346 C 504 386 510 422 510 458 L 510 542 L 542 542 L 544 458 C 548 422 554 386 558 348"
                  fill="#E2843A"
                  stroke="url(#ox-cast-bt-gold)"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 508 460 L 544 460 L 542 542 L 510 542 Z"
                  fill="#F9F0DA"
                  stroke="url(#ox-cast-bt-gold)"
                  strokeWidth="2"
                />
                <path d="M 506 534 L 546 534 L 550 552 L 502 552 Z" fill="#18211E" />

                <path
                  d="M 588 214 C 566 198 544 202 538 220 C 552 236 574 238 594 228 Z"
                  fill="#E2843A"
                  stroke="url(#ox-cast-bt-gold)"
                  strokeWidth="2.4"
                />

                <path
                  d="M 604 194 C 578 158 576 112 602 84 C 612 72 622 78 616 96 C 602 128 608 162 632 184 Z"
                  fill="#EDE2C4"
                  stroke="#E6B64B"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M 602 84 C 612 72 622 78 616 96 C 612 108 606 116 598 122 C 594 108 594 94 602 84 Z"
                  fill="#18211E"
                />

                <path
                  d="M 656 200 C 694 178 724 140 728 92 C 730 72 716 70 708 90 C 694 128 672 162 640 180 Z"
                  fill="#F9F0DA"
                  stroke="#E6B64B"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M 728 92 C 730 72 716 70 708 90 C 702 104 700 116 706 126 C 718 118 726 104 728 92 Z"
                  fill="#18211E"
                />

                <path
                  d="M 594 194 C 616 174 648 176 668 196 C 686 218 702 252 706 286 C 708 308 692 326 670 328 C 646 328 626 312 612 284 C 598 256 584 222 594 194 Z"
                  fill="#E2843A"
                  stroke="url(#ox-cast-bt-gold)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M 604 190 C 624 178 646 180 662 194 C 652 210 632 214 612 208 Z"
                  fill="#F9F0DA"
                  stroke="#E6B64B"
                  strokeWidth="2"
                />
                <path
                  d="M 658 274 C 678 268 700 274 706 292 C 708 312 692 326 670 326 C 656 320 650 296 658 274 Z"
                  fill="#F9F0DA"
                  stroke="#E6B64B"
                  strokeWidth="2"
                />
                <ellipse cx="688" cy="298" rx="6" ry="3.8" transform="rotate(-24 688 298)" fill="#18211E" />
                <path d="M 668 314 Q 686 322 700 312" stroke="#18211E" strokeWidth="2.6" strokeLinecap="round" />

                <path d="M 622 232 L 650 232 L 642 246 L 626 244 Z" fill="#18211E" stroke="#F9DF8B" strokeWidth="1.4" />
                <circle cx="638" cy="238" r="2.6" fill="#FFF6DD" />
              </g>

              <g className="ox-cast-bt-lotus-l">
                <ellipse cx="148" cy="574" rx="46" ry="12" fill="#155748" stroke="#E6B64B" strokeWidth="1.8" />
                <path d="M 148 566 C 132 544 134 522 148 510 C 162 522 164 544 148 566 Z" fill="#E25B77" stroke="#F9DF8B" strokeWidth="1.5" />
                <path d="M 148 566 C 122 556 108 538 112 520 C 128 524 142 540 148 566 Z" fill="#C94561" stroke="#F9DF8B" strokeWidth="1.4" />
                <path d="M 148 566 C 174 556 188 538 184 520 C 168 524 154 540 148 566 Z" fill="#C94561" stroke="#F9DF8B" strokeWidth="1.4" />
              </g>

              <g className="ox-cast-bt-lotus-r">
                <ellipse cx="648" cy="576" rx="42" ry="11" fill="#155748" stroke="#E6B64B" strokeWidth="1.8" />
                <path d="M 648 568 C 634 548 636 528 648 518 C 660 528 662 548 648 568 Z" fill="#E25B77" stroke="#F9DF8B" strokeWidth="1.5" />
                <path d="M 648 568 C 624 558 612 542 616 526 C 630 530 642 544 648 568 Z" fill="#C94561" stroke="#F9DF8B" strokeWidth="1.4" />
                <path d="M 648 568 C 672 558 684 542 680 526 C 666 530 654 544 648 568 Z" fill="#C94561" stroke="#F9DF8B" strokeWidth="1.4" />
              </g>

              <g className="ox-cast-bt-fireflies">
                {FIREFLIES.map((f) => (
                  <circle
                    key={f.id}
                    className={f.cls}
                    cx={f.cx}
                    cy={f.cy}
                    r={f.r}
                    fill="#FFF2B8"
                  />
                ))}
              </g>
            </g>

            <path
              className="ox-cast-bt-arch-frame"
              d="M 48 624 L 48 292 C 48 124 198 34 400 34 C 602 34 752 124 752 292 L 752 624 Z"
              stroke="url(#ox-cast-bt-gold)"
              strokeWidth="6"
              fill="none"
            />
            <path
              d="M 32 638 L 32 290 C 32 108 190 18 400 18 C 610 18 768 108 768 290 L 768 638 Z"
              stroke="#E6B64B"
              strokeWidth="2"
              opacity="0.65"
              fill="none"
            />
            <circle cx="400" cy="18" r="9" fill="#F9DF8B" />
            <circle cx="400" cy="18" r="4" fill="#0B2C26" />
          </svg>
        </figure>
      </div>
    </main>
  )
}

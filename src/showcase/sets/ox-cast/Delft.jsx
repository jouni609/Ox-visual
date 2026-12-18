import { useState } from 'react'
import { motion } from 'framer-motion'
import './delft.css'

const TILE_COLS = [240, 480, 720]
const TILE_ROWS = [220, 440]

const ROSETTES = [
  { x: 240, y: 220 },
  { x: 480, y: 220 },
  { x: 720, y: 220 },
  { x: 240, y: 440 },
  { x: 480, y: 440 },
  { x: 720, y: 440 },
]

export default function Delft() {
  const [sheenPhase, setSheenPhase] = useState(0)

  const handleGlazeClick = () => {
    setSheenPhase((prev) => (prev + 1) % 3)
  }

  return (
    <main className="ox-cast-dl-root th-ox-cast-delft">
      <div className="ox-cast-dl-grid">
        <section className="ox-cast-dl-sidebar">
          <div className="ox-cast-dl-head">
            <motion.p
              className="ox-cast-dl-kicker"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              PLATE III · <span lang="nl">DELFTS BLAUW</span> · 1668
            </motion.p>
            <motion.h1
              className="ox-cast-dl-title"
              lang="nl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              De Os
            </motion.h1>
            <p className="ox-cast-dl-sub">
              Twelve tin-glazed earthenware tiles · <span lang="la">Bos taurus</span>
            </p>
          </div>

          <motion.div
            className="ox-cast-dl-copy"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
          >
            <p>
              Painted in cobalt oxide over unfired white tin glaze, Dutch prized
              oxen filled parlor chimney-pieces beside windmills and tulips.
              When the kiln cools, each brushstroke turns permanently oceanic
              blue beneath glass.
            </p>
            <span className="ox-cast-dl-tip">
              Tap the tile panel to shift the daylight glaze.
            </span>
          </motion.div>

          <footer className="ox-cast-dl-mark">
            <div className="ox-cast-dl-kiln" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                <circle cx="20" cy="20" r="17" stroke="#A83B28" strokeWidth="2.2" />
                <circle cx="20" cy="20" r="12" stroke="#A83B28" strokeWidth="1" strokeDasharray="3 2" />
                <path d="M 13 24 L 20 11 L 27 24 Z" fill="#A83B28" />
                <path d="M 15 27 H 25" stroke="#A83B28" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="ox-cast-dl-mark-text">
              <span className="ox-cast-dl-mark-label">DELFT KILN · MAKER MARK</span>
              <span className="ox-cast-dl-sig">SET 4 · DESIGNED BY GEMINI HELIUM</span>
            </div>
          </footer>
        </section>

        <figure className="ox-cast-dl-panel-wrap">
          <button
            type="button"
            className={`ox-cast-dl-panel ox-cast-dl-sheen-${sheenPhase}`}
            onClick={handleGlazeClick}
            aria-label="Shift gallery daylight reflection across the Delftware ox tile panel"
          >
            <div className="ox-cast-dl-sheen-sweep" aria-hidden="true" />
            <svg
              className="ox-cast-dl-svg"
              viewBox="0 0 960 660"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="ox-cast-dl-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#DCE8F5" />
                  <stop offset="52%" stopColor="#EFF4F8" />
                  <stop offset="100%" stopColor="#F8F5EE" />
                </linearGradient>
                <linearGradient id="ox-cast-dl-cobalt" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#12428C" />
                  <stop offset="58%" stopColor="#265CAD" />
                  <stop offset="100%" stopColor="#103B7E" />
                </linearGradient>
                <linearGradient id="ox-cast-dl-wash" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3B72BF" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#103B7E" stopOpacity="0.92" />
                </linearGradient>
                <filter id="ox-cast-dl-bleed" x="-3%" y="-3%" width="106%" height="106%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.028"
                    numOctaves="2"
                    seed="9"
                    result="n"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="n"
                    scale="1.6"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </defs>

              <rect width="960" height="660" fill="url(#ox-cast-dl-sky)" />

              <rect
                x="18"
                y="18"
                width="924"
                height="624"
                stroke="#103B7E"
                strokeWidth="3.2"
                fill="none"
              />
              <rect
                x="28"
                y="28"
                width="904"
                height="604"
                stroke="#4D80C4"
                strokeWidth="1.2"
                fill="none"
              />

              <g opacity="0.58" fill="#8BB2DC">
                <path d="M 78 138 C 96 106 142 96 176 116 C 194 94 238 92 258 118 C 282 114 304 128 308 148 L 62 148 Z" />
                <path d="M 556 112 C 578 82 622 76 654 96 C 682 70 732 76 752 104 C 786 98 814 114 824 134 L 542 134 Z" />
              </g>

              <g opacity="0.88" stroke="#103B7E" strokeWidth="2.4" strokeLinecap="round">
                <path d="M 102 456 L 118 394 L 138 394 L 154 456 Z" fill="#E3EDF7" />
                <path d="M 118 394 L 128 378 L 138 394 Z" fill="#1E4D94" />
                <g className="ox-cast-dl-sails">
                  <path d="M 128 396 L 90 342 M 128 396 L 182 358 M 128 396 L 166 450 M 128 396 L 74 434" strokeWidth="3" />
                  <path d="M 96 352 L 106 346 L 122 372 L 112 378 Z" fill="#7DA7DB" strokeWidth="1.2" />
                  <path d="M 174 364 L 180 374 L 154 390 L 148 380 Z" fill="#7DA7DB" strokeWidth="1.2" />
                  <path d="M 160 442 L 150 448 L 134 422 L 144 416 Z" fill="#7DA7DB" strokeWidth="1.2" />
                  <path d="M 82 428 L 76 418 L 102 402 L 108 412 Z" fill="#7DA7DB" strokeWidth="1.2" />
                </g>
              </g>

              <path
                d="M 28 456 Q 220 442 468 454 Q 716 466 932 448 L 932 632 L 28 632 Z"
                fill="#DCE8F4"
              />
              <path
                d="M 28 456 Q 220 442 468 454 Q 716 466 932 448"
                stroke="#2C62B0"
                strokeWidth="2"
              />

              <path
                d="M 104 548 C 230 508 450 500 662 512 C 760 518 824 532 862 554 C 770 578 580 588 378 584 C 228 580 132 566 104 548 Z"
                fill="#8BB2DC"
                opacity="0.6"
              />
              <path
                d="M 134 556 C 260 530 462 522 652 532 C 742 536 798 548 826 562 C 722 578 538 584 358 578 C 228 574 160 564 134 556 Z"
                fill="#2C62B0"
                opacity="0.34"
              />

              <g filter="url(#ox-cast-dl-bleed)">
                <clipPath id="ox-cast-dl-body-clip">
                  <path d="M 252 308 C 248 250 286 216 340 210 C 414 202 486 196 558 184 C 608 176 654 176 696 202 C 724 218 742 238 758 260 L 758 342 C 742 384 720 418 692 426 C 658 436 626 420 598 416 C 518 426 424 426 356 404 C 314 390 278 390 260 362 C 252 344 250 326 252 308 Z" />
                </clipPath>

                <path
                  d="M 250 256 C 218 282 204 334 208 394 L 210 434"
                  stroke="#103B7E"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 208 418 C 194 434 192 460 206 478 C 220 460 224 436 208 418 Z"
                  fill="#103B7E"
                />

                <path
                  d="M 332 372 C 344 402 350 430 342 458 L 336 520 L 364 522 L 378 456 C 384 428 386 400 384 374 Z"
                  fill="#DCE7F3"
                  stroke="#103B7E"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path d="M 332 512 L 368 514 L 372 532 L 328 530 Z" fill="#103B7E" />

                <path
                  d="M 604 374 L 620 452 L 626 518 L 656 520 L 654 450 L 656 374 Z"
                  fill="#DCE7F3"
                  stroke="#103B7E"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path d="M 622 510 L 660 512 L 664 530 L 618 528 Z" fill="#103B7E" />

                <path
                  d="M 252 308 C 248 250 286 216 340 210 C 414 202 486 196 558 184 C 608 176 654 176 696 202 C 724 218 742 238 758 260 L 758 342 C 742 384 720 418 692 426 C 658 436 626 420 598 416 C 518 426 424 426 356 404 C 314 390 278 390 260 362 C 252 344 250 326 252 308 Z"
                  fill="#F8F5EE"
                />

                <g clipPath="url(#ox-cast-dl-body-clip)">
                  <path
                    d="M 244 236 C 276 206 336 204 374 228 C 398 244 410 294 388 338 C 362 386 308 396 244 372 Z"
                    fill="url(#ox-cast-dl-cobalt)"
                  />
                  <path
                    d="M 434 192 C 482 178 548 174 584 202 C 612 224 610 288 578 332 C 542 378 468 370 434 334 C 408 306 408 228 434 192 Z"
                    fill="url(#ox-cast-dl-cobalt)"
                  />
                  <path
                    d="M 596 190 C 640 176 704 186 738 220 C 756 268 740 356 702 418 C 660 426 618 392 606 340 C 594 288 584 226 596 190 Z"
                    fill="url(#ox-cast-dl-wash)"
                  />
                  <path
                    d="M 412 376 C 464 366 520 374 562 406 L 562 440 L 404 440 Z"
                    fill="#5A8BC7"
                    opacity="0.62"
                  />
                  <path
                    d="M 294 286 Q 326 278 360 292 M 462 246 Q 510 236 556 254 M 474 286 Q 518 278 564 294"
                    stroke="#F8F5EE"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.34"
                  />
                </g>

                <path
                  d="M 272 346 C 280 390 292 426 280 462 L 266 530 L 300 532 L 318 456 C 328 424 336 392 342 356"
                  fill="#F8F5EE"
                  stroke="#103B7E"
                  strokeWidth="3.8"
                  strokeLinejoin="round"
                />
                <path d="M 262 520 L 304 522 L 308 542 L 258 540 Z" fill="#103B7E" />
                <path
                  d="M 284 378 C 300 384 316 382 328 374 L 320 426 C 308 430 294 430 284 424 Z"
                  fill="#2C62B0"
                  opacity="0.88"
                />

                <path
                  d="M 642 354 C 652 396 660 428 664 460 L 668 530 L 702 532 L 704 456 C 708 424 714 392 716 350"
                  fill="#F8F5EE"
                  stroke="#103B7E"
                  strokeWidth="3.8"
                  strokeLinejoin="round"
                />
                <path d="M 664 522 L 706 524 L 710 544 L 658 542 Z" fill="#103B7E" />
                <path
                  d="M 652 384 C 674 388 696 384 712 374 L 706 426 C 688 432 670 432 658 426 Z"
                  fill="#103B7E"
                  opacity="0.88"
                />

                <path
                  d="M 252 308 C 248 250 286 216 340 210 C 414 202 486 196 558 184 C 608 176 654 176 696 202 C 724 218 742 238 758 260 L 758 342 C 742 384 720 418 692 426 C 658 436 626 420 598 416 C 518 426 424 426 356 404 C 314 390 278 390 260 362 C 252 344 250 326 252 308 Z"
                  stroke="#103B7E"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                  fill="none"
                />

                <path
                  d="M 656 204 C 674 254 674 314 660 366"
                  stroke="#C59A38"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path d="M 662 364 L 680 364 L 684 384 L 658 384 Z" fill="#C59A38" stroke="#103B7E" strokeWidth="2.2" />

                <path
                  d="M 702 222 C 678 214 654 224 646 244 C 664 256 688 254 708 240 Z"
                  fill="#2C62B0"
                  stroke="#103B7E"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M 786 220 C 810 212 834 222 842 242 C 824 254 800 252 782 240 Z"
                  fill="#103B7E"
                  stroke="#103B7E"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                <path
                  d="M 718 202 C 682 184 660 148 666 112 C 670 94 682 96 688 114 C 694 142 714 168 742 184 Z"
                  fill="#F8F5EE"
                  stroke="#103B7E"
                  strokeWidth="3.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 666 112 C 670 94 682 96 688 114 C 689 126 688 138 682 146 C 670 138 664 126 666 112 Z"
                  fill="#103B7E"
                />

                <path
                  d="M 786 202 C 822 182 854 146 860 106 C 862 88 850 86 842 104 C 830 136 802 166 768 184 Z"
                  fill="#F8F5EE"
                  stroke="#103B7E"
                  strokeWidth="3.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 860 106 C 862 88 850 86 842 104 C 836 118 836 130 842 140 C 852 132 858 120 860 106 Z"
                  fill="#103B7E"
                />

                <path
                  d="M 708 192 C 736 174 776 174 802 196 C 814 224 812 272 798 312 C 790 340 776 356 754 358 C 730 356 716 340 708 312 C 694 270 694 224 708 192 Z"
                  fill="#F8F5EE"
                  stroke="#103B7E"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M 718 192 C 742 178 776 178 796 196 C 788 220 770 230 754 226 C 736 226 720 214 718 192 Z"
                  fill="#103B7E"
                />
                <path
                  d="M 728 232 L 732 292 M 780 232 L 776 292"
                  stroke="#79A4D8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <path
                  d="M 724 302 C 742 294 766 294 784 302 C 794 322 790 344 774 354 C 756 360 738 358 726 348 C 716 336 716 316 724 302 Z"
                  fill="#2C62B0"
                  stroke="#103B7E"
                  strokeWidth="3.2"
                />
                <ellipse cx="738" cy="328" rx="6.2" ry="3.8" transform="rotate(-28 738 328)" fill="#103B7E" />
                <ellipse cx="770" cy="328" rx="6.2" ry="3.8" transform="rotate(28 770 328)" fill="#103B7E" />
                <path
                  d="M 740 344 Q 754 352 768 344"
                  stroke="#103B7E"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />

                <path d="M 712 246 L 738 250 L 732 260 L 714 256 Z" fill="#103B7E" />
                <circle cx="725" cy="253" r="3" fill="#F8F5EE" />
                <path d="M 796 246 L 770 250 L 776 260 L 794 256 Z" fill="#103B7E" />
                <circle cx="783" cy="253" r="3" fill="#F8F5EE" />
              </g>

              <g className="ox-cast-dl-tulips">
                <path d="M 164 552 C 162 528 164 510 166 492" stroke="#103B7E" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M 152 486 C 150 470 158 462 166 472 C 174 462 182 470 180 486 C 178 498 154 498 152 486 Z" fill="#2C62B0" stroke="#103B7E" strokeWidth="2" />
                <path d="M 806 552 C 808 528 810 508 812 490" stroke="#103B7E" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M 798 486 C 796 470 804 462 812 472 C 820 462 828 470 826 486 C 824 498 800 498 798 486 Z" fill="#103B7E" />
              </g>

              <g opacity="0.78">
                {TILE_COLS.map((x) => (
                  <line
                    key={`vc-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="660"
                    stroke="#CFC4B0"
                    strokeWidth="3.2"
                  />
                ))}
                {TILE_ROWS.map((y) => (
                  <line
                    key={`hr-${y}`}
                    x1="0"
                    y1={y}
                    x2="960"
                    y2={y}
                    stroke="#CFC4B0"
                    strokeWidth="3.2"
                  />
                ))}
              </g>

              <g opacity="0.72" fill="#2C62B0">
                {ROSETTES.map((pt) => (
                  <g key={`ros-${pt.x}-${pt.y}`} transform={`translate(${pt.x} ${pt.y})`}>
                    <circle r="11" fill="#F8F5EE" stroke="#103B7E" strokeWidth="1.2" opacity="0.92" />
                    <path d="M 0 -9 L 3 -3 L 9 0 L 3 3 L 0 9 L -3 3 L -9 0 L -3 -3 Z" />
                    <circle r="2.2" fill="#F8F5EE" />
                  </g>
                ))}
              </g>
            </svg>
          </button>
        </figure>
      </div>
    </main>
  )
}

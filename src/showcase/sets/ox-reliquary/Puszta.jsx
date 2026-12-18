import { motion } from 'framer-motion'
import './puszta.css'

const INK = '#161412'
const PAPER = '#EAE0C8'
const LIGHT = '#F4EBD7'
const RED = '#C9281C'

const TICKS = Array.from({ length: 28 }, (_, i) => i * (360 / 28))

const BODY =
  'M 84 196 C 130 160 220 150 310 152 C 390 154 450 138 500 118 C 530 106 560 104 584 112 C 612 104 640 86 664 74 C 676 68 690 68 702 74 C 736 82 764 118 786 152 C 802 176 818 196 828 218 C 840 238 836 264 818 272 C 798 280 774 280 748 274 C 724 270 706 262 690 248 C 668 230 652 228 636 240 C 622 252 612 276 600 300 C 586 324 570 344 544 356 C 512 370 460 376 396 376 C 330 378 262 374 212 360 C 158 346 106 304 84 254 C 74 232 74 210 84 196 Z'

const HIND_LEG =
  'M 136 290 C 114 316 98 348 92 380 C 88 398 84 412 88 424 C 92 436 104 444 110 460 C 116 476 118 490 120 506 L 158 506 C 160 490 164 476 170 460 C 178 438 184 414 190 388 C 198 356 200 326 192 296 Z'
const HIND_HOOF = 'M 112 502 L 164 502 L 176 526 L 100 526 Z'
const FORE_LEG =
  'M 506 294 C 492 320 486 350 486 380 C 486 402 492 420 498 438 C 504 456 508 480 510 506 L 556 506 C 558 490 562 472 568 454 C 578 428 588 400 594 370 C 600 342 596 314 586 296 Z'
const FORE_HOOF = 'M 502 502 L 564 502 L 578 526 L 494 526 Z'

const NEAR_HORN =
  'M 684 62 C 658 18 610 -10 560 -6 C 520 -2 492 8 468 -22 C 484 14 514 36 554 36 C 600 36 646 52 686 98 Z'
const FAR_HORN =
  'M 686 56 C 704 20 738 -2 772 0 C 792 2 806 6 822 -12 C 810 20 790 38 762 42 C 736 46 712 66 692 96 Z'

export default function Puszta() {
  return (
    <main className="th-ox-reliquary-puszta ox-reliquary-puszta">
      <svg
        className="ox-reliquary-puszta-backdrop"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id="ox-reliquary-puszta-stripe"
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-38)"
          >
            <rect width="22" height="22" fill={PAPER} />
            <rect width="10" height="22" fill={INK} />
          </pattern>
        </defs>

        <g className="ox-reliquary-puszta-disc">
          <circle cx="1075" cy="340" r="266" fill={INK} />
          <g className="ox-reliquary-puszta-ticks">
            {TICKS.map((a, i) => (
              <line
                key={a}
                x1="1075"
                y1={i % 2 === 0 ? '88' : '104'}
                x2="1075"
                y2="128"
                stroke={LIGHT}
                strokeWidth={i % 2 === 0 ? '7' : '4'}
                transform={`rotate(${a} 1075 340)`}
              />
            ))}
          </g>
          <circle cx="1075" cy="340" r="206" fill="none" stroke={LIGHT} strokeWidth="3" strokeDasharray="4 14" />
          <polygon points="1075,340 1262,150 1300,188" fill={RED} />
          <polygon points="1075,340 892,154 858,190" fill={LIGHT} opacity="0.92" />
          <circle cx="1075" cy="340" r="22" fill={LIGHT} />
          <circle cx="1075" cy="340" r="9" fill={INK} />
        </g>

        <polygon points="1440,212 1440,438 608,900 368,900" fill={RED} />
        <polygon points="1440,474 1440,506 690,900 636,900" fill={INK} />
        <polygon points="1440,534 1440,552 764,900 736,900" fill={INK} />
        <polygon points="1440,596 1440,900 1230,900" fill="url(#ox-reliquary-puszta-stripe)" opacity="0.9" />
      </svg>

      <div className="ox-reliquary-puszta-inner">
        <motion.div
          className="ox-reliquary-puszta-meta"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ox-reliquary-puszta-chip">OX RELIQUARY · 02</span>
          <span className="ox-reliquary-puszta-place">HORTOBÁGY · HUNGARY</span>
        </motion.div>

        <motion.header
          className="ox-reliquary-puszta-head"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="ox-reliquary-puszta-title" lang="hu">
            PUSZTA
          </h1>
          <p className="ox-reliquary-puszta-kicker">
            <span className="ox-reliquary-puszta-square" aria-hidden="true" />
            STEPPE &amp; DRAFT — HUNGARIAN GREY OX
            <span className="ox-reliquary-puszta-hu" lang="hu">
              MAGYAR SZÜRKE
            </span>
          </p>
        </motion.header>

        <motion.div
          className="ox-reliquary-puszta-art"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 -34 860 574" aria-hidden="true" focusable="false">
            <defs>
              <pattern
                id="ox-reliquary-puszta-ht"
                width="9"
                height="9"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="9" height="9" fill={LIGHT} />
                <circle cx="4.5" cy="4.5" r="2.65" fill={INK} />
              </pattern>
              <pattern
                id="ox-reliquary-puszta-htd"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="8" height="8" fill={LIGHT} />
                <circle cx="4" cy="4" r="3.25" fill={INK} />
              </pattern>
              <clipPath id="ox-reliquary-puszta-clip">
                <path d={BODY} />
              </clipPath>
              <path id="ox-reliquary-puszta-p-hind" d={HIND_LEG} />
              <path id="ox-reliquary-puszta-p-hindhoof" d={HIND_HOOF} />
              <path id="ox-reliquary-puszta-p-fore" d={FORE_LEG} />
              <path id="ox-reliquary-puszta-p-forehoof" d={FORE_HOOF} />
            </defs>

            <g className="ox-reliquary-puszta-tail">
              <path
                d="M 88 204 C 52 232 34 292 44 352 C 50 384 56 404 64 424"
                fill="none"
                stroke={INK}
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path d="M 62 408 C 38 438 40 486 72 520 C 94 484 96 438 76 410 Z" fill={INK} />
            </g>

            <g transform="translate(48 2)">
              <use href="#ox-reliquary-puszta-p-hind" fill="url(#ox-reliquary-puszta-htd)" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
              <use href="#ox-reliquary-puszta-p-hindhoof" fill={INK} />
            </g>
            <g transform="translate(36 -2) rotate(-12 590 330)">
              <use href="#ox-reliquary-puszta-p-fore" fill="url(#ox-reliquary-puszta-htd)" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
              <use href="#ox-reliquary-puszta-p-forehoof" fill={INK} />
            </g>

            <use href="#ox-reliquary-puszta-p-hind" fill="url(#ox-reliquary-puszta-ht)" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
            <use href="#ox-reliquary-puszta-p-hindhoof" fill={INK} />
            <use href="#ox-reliquary-puszta-p-fore" fill="url(#ox-reliquary-puszta-ht)" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
            <use href="#ox-reliquary-puszta-p-forehoof" fill={INK} />

            <path d={BODY} fill="url(#ox-reliquary-puszta-ht)" />

            <g clipPath="url(#ox-reliquary-puszta-clip)">
              <path
                d="M 78 232 C 102 188 158 160 232 156 C 202 194 186 238 190 290 C 194 314 206 336 222 354 C 180 346 140 324 110 296 C 88 274 76 254 78 232 Z"
                fill={INK}
              />
              <path
                d="M 470 148 C 510 138 552 148 578 174 C 590 200 584 232 566 260 C 548 284 522 300 496 308 C 512 280 520 246 514 212 C 510 186 494 164 470 148 Z"
                fill="url(#ox-reliquary-puszta-htd)"
              />
              <path
                d="M 160 332 C 208 360 272 372 344 372 C 412 372 470 364 516 346 C 496 368 452 378 396 379 C 328 380 250 368 190 342 C 178 336 168 334 160 332 Z"
                fill={INK}
              />
              <path
                d="M 560 300 C 588 322 590 344 562 360 C 536 372 504 374 480 368 C 510 358 540 338 548 314 Z"
                fill={INK}
              />
              <path
                d="M 690 226 C 714 238 740 254 770 262 C 750 276 722 274 700 262 C 688 252 686 236 690 226 Z"
                fill={INK}
              />
              <path
                d="M 790 190 C 812 206 832 232 830 254 C 820 274 794 282 764 276 C 776 244 780 214 790 190 Z"
                fill="url(#ox-reliquary-puszta-htd)"
              />
              <path
                d="M 590 110 C 618 100 646 84 668 72 C 690 78 704 96 716 116 C 690 118 660 128 632 146 C 610 158 592 168 576 186 C 574 156 580 130 590 110 Z"
                fill="url(#ox-reliquary-puszta-htd)"
              />
            </g>

            <path d={BODY} fill="none" stroke={INK} strokeWidth="10" strokeLinejoin="round" />

            <path
              d="M 678 114 C 652 106 620 112 592 132 C 620 152 654 154 686 142 Z"
              fill={LIGHT}
              stroke={INK}
              strokeWidth="10"
              strokeLinejoin="round"
            />
            <path d="M 662 124 C 642 120 622 126 608 134 C 626 144 648 144 664 136 Z" fill="url(#ox-reliquary-puszta-htd)" />

            <path d={FAR_HORN} fill={LIGHT} stroke={INK} strokeWidth="10" strokeLinejoin="round" />
            <path d="M 732 -2 C 724 14 722 32 728 48" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M 764 0 C 754 14 750 30 752 44" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />

            <path d={NEAR_HORN} fill={LIGHT} stroke={INK} strokeWidth="10" strokeLinejoin="round" />
            <path d="M 624 -6 C 618 10 618 26 626 42" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M 584 -6 C 580 8 580 24 588 38" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />

            <path d="M 684 62 C 696 46 716 44 730 56 C 716 62 704 74 692 88 Z" fill={INK} />

            <ellipse cx="752" cy="168" rx="14.5" ry="10.5" fill={INK} />
            <circle cx="757" cy="164" r="3.6" fill={LIGHT} />
            <path d="M 724 152 C 742 138 766 142 780 158" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />

            <path d="M 806 236 C 816 226 830 234 828 246 C 822 256 810 254 804 244 Z" fill={INK} />
            <path d="M 816 268 C 796 274 776 274 758 268" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          </svg>
        </motion.div>

        <motion.section
          className="ox-reliquary-puszta-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="ox-reliquary-puszta-body">
            Out of the Hortobágy salt steppe come the grey cattle of Hungary — tall, spare, horns raised like
            lyres against the sky. For centuries the <span lang="hu">csikós</span> herdsmen have ridden beside
            them, driving the herd from the puszta toward the markets of Europe.
          </p>
          <div className="ox-reliquary-puszta-sig">
            <span>SET 6 · DESIGNED BY DEEPSEEK V4.1 FLASH</span>
          </div>
        </motion.section>
      </div>
    </main>
  )
}

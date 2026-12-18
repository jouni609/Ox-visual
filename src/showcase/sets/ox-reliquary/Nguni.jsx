import { motion } from 'framer-motion'
import './nguni.css'

const INK = '#171512'
const CHALK = '#F7F3EA'
const MARIGOLD = '#F2B01E'
const TURQ = '#1CA7A0'
const CORAL = '#E1542F'

const FRIEZE_CELLS = [
  { c: MARIGOLD, k: 'up' },
  { c: INK, k: 'down' },
  { c: TURQ, k: 'up' },
  { c: CORAL, k: 'diamond' },
  { c: INK, k: 'up' },
  { c: MARIGOLD, k: 'down' },
  { c: CORAL, k: 'up' },
  { c: TURQ, k: 'diamond' },
]

function triPath(x, kind, color) {
  if (kind === 'up') return <polygon key={x} points={`${x},54 ${x + 32},9 ${x + 64},54`} fill={color} />
  if (kind === 'down') return <polygon key={x} points={`${x},9 ${x + 32},54 ${x + 64},9`} fill={color} />
  return <polygon key={x} points={`${x + 32},7 ${x + 59},31 ${x + 32},56 ${x + 5},31`} fill={color} />
}

function FriezeTile({ offset }) {
  return (
    <g transform={`translate(${offset} 0)`}>
      {FRIEZE_CELLS.map((cell, i) => triPath(i * 64, cell.k, cell.c))}
    </g>
  )
}

const BEAD_COLORS = [CORAL, INK, MARIGOLD, TURQ]

const BEADS = Array.from({ length: 46 }, (_, i) => i)

const BODY =
  'M 100 262 C 140 238 210 232 290 234 C 372 236 446 220 512 204 C 544 196 580 194 606 206 C 640 198 688 168 718 154 C 732 148 746 150 758 160 L 800 250 L 760 300 C 742 308 728 316 716 330 C 700 350 688 368 678 390 C 668 414 654 438 630 454 C 604 470 566 478 516 478 C 446 480 360 476 290 464 C 262 460 240 452 222 440 C 168 418 116 380 96 330 C 86 302 88 274 100 262 Z'

const HEAD =
  'M 736 152 C 772 152 806 172 836 204 C 856 226 872 250 886 272 C 898 290 902 316 892 332 C 880 348 858 352 838 346 C 820 350 800 350 782 344 C 756 336 736 322 722 300 C 704 276 704 240 712 214 C 718 190 722 164 736 152 Z'

const PATCH_SADDLE =
  'M 92 330 C 96 276 134 240 200 236 C 266 232 322 250 360 286 C 382 306 398 324 420 342 C 380 350 342 340 310 356 C 282 372 252 398 224 430 C 188 420 148 394 120 366 C 104 348 94 340 92 330 Z'
const PATCH_HUMP =
  'M 462 246 C 494 210 544 196 594 206 C 624 212 652 196 686 190 C 700 232 694 288 674 330 C 652 350 614 366 578 360 C 540 354 510 332 490 300 C 478 280 468 260 462 246 Z'
const PATCH_CHEST =
  'M 584 358 C 626 354 668 332 696 300 C 716 328 712 378 688 412 C 662 444 620 464 572 472 L 550 430 C 556 402 568 376 584 358 Z'
const PATCH_FLANK =
  'M 290 398 C 326 364 374 352 420 362 C 458 370 484 394 496 426 C 470 458 416 472 356 470 C 322 468 290 452 274 430 C 276 416 282 406 290 398 Z'
const PATCH_MUZZLE =
  'M 856 244 C 874 252 894 274 904 298 L 912 348 L 878 372 L 816 360 C 822 330 836 282 856 244 Z'

const HIND_LEG =
  'M 150 380 C 122 412 118 450 138 480 C 150 498 158 512 164 532 C 168 548 170 560 172 580 L 222 580 C 224 560 228 540 236 520 C 248 488 262 454 272 418 C 276 400 270 386 260 374 Z'
const HIND_HOOF = 'M 164 576 L 226 576 L 244 596 L 156 596 Z'
const FORE_LEG =
  'M 548 376 C 536 406 540 438 558 464 C 572 484 580 510 584 538 C 586 554 586 564 588 580 L 640 580 C 642 560 646 538 654 514 C 664 484 674 452 676 420 C 678 400 672 386 662 372 Z'
const FORE_HOOF = 'M 580 576 L 644 576 L 660 596 L 570 596 Z'

const COLLAR = [
  [618, 212, MARIGOLD],
  [629, 237, CHALK],
  [638, 263, CORAL],
  [644, 288, TURQ],
  [647, 314, MARIGOLD],
  [647, 340, CHALK],
  [645, 366, CORAL],
  [640, 392, TURQ],
]

export default function Nguni() {
  return (
    <main className="th-ox-reliquary-nguni ox-reliquary-nguni">
      <div className="ox-reliquary-nguni-frieze" aria-hidden="true">
        <svg viewBox="0 0 2048 64" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
          <rect width="2048" height="64" fill={CHALK} />
          <g className="ox-reliquary-nguni-march">
            <FriezeTile offset={0} />
            <FriezeTile offset={512} />
            <FriezeTile offset={1024} />
            <FriezeTile offset={1536} />
            <FriezeTile offset={2048} />
          </g>
          <rect y="0" width="2048" height="8" fill={INK} />
          <rect y="56" width="2048" height="8" fill={INK} />
        </svg>
      </div>

      <div className="ox-reliquary-nguni-inner">
        <motion.div
          className="ox-reliquary-nguni-meta"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ox-reliquary-nguni-chip">OX RELIQUARY · 01</span>
          <span className="ox-reliquary-nguni-place">NDEBELE MURAL · SOUTHERN AFRICA</span>
        </motion.div>

        <motion.header
          className="ox-reliquary-nguni-head"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="ox-reliquary-nguni-title">NGUNI</h1>
          <svg className="ox-reliquary-nguni-zig" viewBox="0 0 300 100" aria-hidden="true" focusable="false">
            <polyline points="4,26 29,4 54,26 79,4 104,26 129,4 154,26 179,4 204,26 229,4 254,26 279,4 296,18" />
            <polyline points="4,54 29,32 54,54 79,32 104,54 129,32 154,54 179,32 204,54 229,32 254,54 279,32 296,46" />
            <polyline points="4,82 29,60 54,82 79,60 104,82 129,60 154,82 179,60 204,82 229,60 254,82 279,60 296,74" />
          </svg>
          <div className="ox-reliquary-nguni-bars" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </motion.header>

        <div className="ox-reliquary-nguni-beads" aria-hidden="true">
          <svg viewBox="0 0 1472 28" aria-hidden="true" focusable="false">
            {BEADS.map((i) => (
              <rect key={i} x={i * 32 + 3} y="3" width="26" height="22" rx="9" fill={BEAD_COLORS[i % 4]} />
            ))}
          </svg>
        </div>

        <section className="ox-reliquary-nguni-stage">
          <motion.div
            className="ox-reliquary-nguni-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="ox-reliquary-nguni-kicker">
              <span className="ox-reliquary-nguni-kicker-dot" aria-hidden="true" />
              HORN &amp; HIDE
            </p>
            <p className="ox-reliquary-nguni-body">
              The Nguni cattle of southern Africa carry their history in their hides — brindled, dappled,
              patched in ochre, white and black. Their lyre horns rise like painted roof beams: every ox is a
              walking mural.
            </p>
            <div className="ox-reliquary-nguni-sig">
              <span className="ox-reliquary-nguni-sig-beads" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>SET 6 · DESIGNED BY DEEPSEEK V4.1 FLASH</span>
            </div>
          </motion.div>

          <motion.div
            className="ox-reliquary-nguni-art"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg viewBox="40 32 920 610" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
              <defs>
                <pattern id="ox-reliquary-nguni-dots-ink" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="3.2" fill={INK} />
                  <circle cx="15" cy="15" r="3.2" fill={INK} />
                </pattern>
                <pattern id="ox-reliquary-nguni-dots-chalk" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="3" fill={CHALK} />
                  <circle cx="15" cy="15" r="3" fill={CHALK} />
                </pattern>
                <clipPath id="ox-reliquary-nguni-clip">
                  <path d={BODY} />
                </clipPath>
                <clipPath id="ox-reliquary-nguni-headclip">
                  <path d={HEAD} />
                </clipPath>
                <path id="ox-reliquary-nguni-p-saddle" d={PATCH_SADDLE} />
                <path id="ox-reliquary-nguni-p-hump" d={PATCH_HUMP} />
                <path id="ox-reliquary-nguni-p-chest" d={PATCH_CHEST} />
                <path id="ox-reliquary-nguni-p-flank" d={PATCH_FLANK} />
                <path id="ox-reliquary-nguni-p-hind" d={HIND_LEG} />
                <path id="ox-reliquary-nguni-p-hindhoof" d={HIND_HOOF} />
                <path id="ox-reliquary-nguni-p-fore" d={FORE_LEG} />
                <path id="ox-reliquary-nguni-p-forehoof" d={FORE_HOOF} />
              </defs>

              <g className="ox-reliquary-nguni-tail">
                <path
                  d="M 106 264 C 74 292 60 352 72 410 C 78 438 82 452 88 466"
                  fill="none"
                  stroke={INK}
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <path d="M 86 446 C 60 472 60 516 92 552 C 114 516 116 474 96 448 Z" fill={INK} />
                <rect x="82" y="450" width="22" height="10" rx="5" fill={MARIGOLD} transform="rotate(62 93 455)" />
              </g>

              <g transform="translate(62 2)">
                <use href="#ox-reliquary-nguni-p-hind" fill="#DCD3C0" stroke={INK} strokeWidth="9" strokeLinejoin="round" />
                <use href="#ox-reliquary-nguni-p-hindhoof" fill={INK} />
              </g>
              <g transform="translate(-26 4)">
                <use href="#ox-reliquary-nguni-p-fore" fill="#DCD3C0" stroke={INK} strokeWidth="9" strokeLinejoin="round" />
                <use href="#ox-reliquary-nguni-p-forehoof" fill={INK} />
              </g>

              <use href="#ox-reliquary-nguni-p-hind" fill={CHALK} stroke={INK} strokeWidth="9" strokeLinejoin="round" />
              <use href="#ox-reliquary-nguni-p-hindhoof" fill={INK} />
              <use href="#ox-reliquary-nguni-p-fore" fill={CHALK} stroke={INK} strokeWidth="9" strokeLinejoin="round" />
              <use href="#ox-reliquary-nguni-p-forehoof" fill={INK} />

              <path d={BODY} fill={CHALK} />

              <g clipPath="url(#ox-reliquary-nguni-clip)">
                <use href="#ox-reliquary-nguni-p-saddle" fill={INK} />
                <use href="#ox-reliquary-nguni-p-saddle" fill="url(#ox-reliquary-nguni-dots-chalk)" />
                <use
                  href="#ox-reliquary-nguni-p-saddle"
                  fill="none"
                  stroke={INK}
                  strokeWidth="7"
                  strokeLinejoin="round"
                />

                <use href="#ox-reliquary-nguni-p-flank" fill={MARIGOLD} />
                <use href="#ox-reliquary-nguni-p-flank" fill="url(#ox-reliquary-nguni-dots-ink)" />
                <use
                  href="#ox-reliquary-nguni-p-flank"
                  fill="none"
                  stroke={INK}
                  strokeWidth="7"
                  strokeLinejoin="round"
                />

                <use href="#ox-reliquary-nguni-p-hump" fill={TURQ} />
                <use href="#ox-reliquary-nguni-p-hump" fill="url(#ox-reliquary-nguni-dots-ink)" />
                <use
                  href="#ox-reliquary-nguni-p-hump"
                  fill="none"
                  stroke={INK}
                  strokeWidth="7"
                  strokeLinejoin="round"
                />

                <use href="#ox-reliquary-nguni-p-chest" fill={CORAL} />
                <use href="#ox-reliquary-nguni-p-chest" fill="url(#ox-reliquary-nguni-dots-ink)" />
                <use
                  href="#ox-reliquary-nguni-p-chest"
                  fill="none"
                  stroke={INK}
                  strokeWidth="7"
                  strokeLinejoin="round"
                />
              </g>

              <path d={BODY} fill="none" stroke={INK} strokeWidth="9" strokeLinejoin="round" />

              <path
                d="M 736 198 C 710 190 676 204 640 236 C 672 254 710 256 742 236 Z"
                fill={CHALK}
                stroke={INK}
                strokeWidth="8"
                strokeLinejoin="round"
              />
              <path d="M 722 212 C 702 210 682 218 664 232 C 682 242 702 242 720 234 Z" fill={CORAL} />

              <path d={HEAD} fill={CHALK} />

              <g clipPath="url(#ox-reliquary-nguni-headclip)">
                <path d={PATCH_MUZZLE} fill={CORAL} />
                <path d={PATCH_MUZZLE} fill="url(#ox-reliquary-nguni-dots-ink)" />
              </g>

              <path d={HEAD} fill="none" stroke={INK} strokeWidth="9" strokeLinejoin="round" />

              <path d="M 872 300 C 882 290 896 298 894 312 C 888 322 876 320 870 310 Z" fill={INK} />
              <path d="M 884 330 C 866 338 848 340 828 336" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />

              <ellipse cx="802" cy="222" rx="15" ry="11.5" fill={INK} />
              <circle cx="807" cy="218" r="3.8" fill={CHALK} />
              <path d="M 776 203 C 796 192 822 196 836 214" fill="none" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />

              <path
                d="M 752 166 C 770 128 802 100 842 92 C 874 86 902 92 934 66 C 912 104 884 124 850 130 C 818 136 790 156 772 194 Z"
                fill={INK}
              />
              <path
                d="M 768 176 C 788 142 816 114 846 104 C 872 98 896 96 916 82"
                fill="none"
                stroke={CHALK}
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.55"
              />
              <rect
                x="754"
                y="140"
                width="16"
                height="46"
                rx="5"
                fill={MARIGOLD}
                stroke={INK}
                strokeWidth="4"
                transform="rotate(40 762 163)"
              />

              <path
                d="M 756 164 C 726 112 674 80 612 80 C 556 80 512 96 480 60 C 506 98 546 126 596 130 C 654 134 706 146 758 200 Z"
                fill={INK}
              />
              <path
                d="M 730 152 C 700 112 660 94 612 94 C 566 94 528 100 500 82"
                fill="none"
                stroke={CHALK}
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.55"
              />
              <rect
                x="716"
                y="132"
                width="16"
                height="46"
                rx="5"
                fill={TURQ}
                stroke={INK}
                strokeWidth="4"
                transform="rotate(-42 724 155)"
              />

              <path d="M 736 158 C 748 142 770 142 784 154 C 770 158 756 168 746 180 Z" fill={INK} />

              <path
                d="M 618 212 Q 662 300 640 392"
                fill="none"
                stroke={INK}
                strokeWidth="32"
                strokeLinecap="round"
              />
              {COLLAR.map(([cx, cy, color], i) => (
                <circle key={i} cx={cx} cy={cy} r="13.5" fill={color} stroke={INK} strokeWidth="5" />
              ))}

              <rect x="56" y="596" width="888" height="12" fill={INK} />
              {Array.from({ length: 30 }, (_, i) => (
                <circle
                  key={i}
                  cx={70 + i * 30}
                  cy={626}
                  r="5.5"
                  fill={[MARIGOLD, TURQ, CORAL, INK][i % 4]}
                />
              ))}
            </svg>
          </motion.div>
        </section>
      </div>
    </main>
  )
}

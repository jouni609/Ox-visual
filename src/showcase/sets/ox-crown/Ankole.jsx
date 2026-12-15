import { motion, useReducedMotion } from 'framer-motion'
import './ankole.css'

export default function Ankole() {
  const reduced = useReducedMotion()

  return (
    <main className="ox-crown-ankole-page th-ox-crown-ankole">
      <div className="ox-crown-ankole-weave-top" aria-hidden="true" />

      <div className="ox-crown-ankole-layout">
        <aside className="ox-crown-ankole-editorial">
          <p className="ox-crown-ankole-kicker">PLATE 02 · BOS TAURUS AFRICANUS</p>
          <h1 className="ox-crown-ankole-title">ANKOLE</h1>
          <p className="ox-crown-ankole-copy">
            Named <em lang="rw">Inyambo</em> — cattle of kings — the Ankole-Watusi carries a vascular crown spanning over two meters from tip to tip. Each hollow honeycomb horn radiates savanna heat away from the blood.
          </p>

          <div className="ox-crown-ankole-selvedge" role="note">
            <span className="ox-crown-ankole-stitch" aria-hidden="true" />
            <span className="ox-crown-ankole-sig">SET 3 · DESIGNED BY GEMINI 4 NEON</span>
          </div>
        </aside>

        <figure
          className="ox-crown-ankole-stage"
          aria-label="Heraldic gouache portrait of an Ankole-Watusi bull with colossal sweeping ivory lyre horns framed against a golden savanna sun disc"
        >
          <motion.svg
            className="ox-crown-ankole-svg"
            viewBox="0 0 1120 820"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <radialGradient id="ox-crown-ankole-sun" cx="50%" cy="46%" r="52%">
                <stop offset="0%" stopColor="#FFF9EB" />
                <stop offset="72%" stopColor="#FAF0D7" />
                <stop offset="100%" stopColor="#F1DCAA" />
              </radialGradient>
              <linearGradient id="ox-crown-ankole-horn-l" x1="1" y1="0.85" x2="0.1" y2="0.05">
                <stop offset="0%" stopColor="#9C652E" />
                <stop offset="32%" stopColor="#E7C995" />
                <stop offset="72%" stopColor="#FAF2DE" />
                <stop offset="93%" stopColor="#6E4420" />
                <stop offset="100%" stopColor="#2A160B" />
              </linearGradient>
              <linearGradient id="ox-crown-ankole-horn-r" x1="0" y1="0.85" x2="0.9" y2="0.05">
                <stop offset="0%" stopColor="#9C652E" />
                <stop offset="32%" stopColor="#E7C995" />
                <stop offset="72%" stopColor="#FAF2DE" />
                <stop offset="93%" stopColor="#6E4420" />
                <stop offset="100%" stopColor="#2A160B" />
              </linearGradient>
              <linearGradient id="ox-crown-ankole-hide" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#8A2716" />
                <stop offset="48%" stopColor="#65190E" />
                <stop offset="100%" stopColor="#3B0D08" />
              </linearGradient>
              <linearGradient id="ox-crown-ankole-muzzle" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#3D1D1A" />
                <stop offset="100%" stopColor="#1D0D0C" />
              </linearGradient>
            </defs>

            <g className="ox-crown-ankole-halo">
              <circle cx="560" cy="360" r="306" fill="none" stroke="#182346" strokeWidth="2.5" strokeDasharray="10 14" opacity="0.34" />
              <circle cx="560" cy="360" r="280" fill="url(#ox-crown-ankole-sun)" stroke="#8E351A" strokeWidth="4" />
            </g>

            <path
              d="M270 815 C286 676 346 566 436 510 C478 484 516 472 560 472 C604 472 642 484 684 510 C774 566 834 676 850 815 Z"
              fill="url(#ox-crown-ankole-hide)"
              stroke="#240906"
              strokeWidth="4"
            />

            <path
              d="M364 568 C406 516 456 488 560 482 C664 488 714 516 756 568 C706 552 642 544 560 544 C478 544 414 552 364 568 Z"
              fill="#B23C22"
              opacity="0.72"
            />
            <path
              d="M298 815 C318 696 362 612 430 564 C402 642 386 724 382 815 Z"
              fill="#2A0B08"
              opacity="0.6"
            />
            <path
              d="M822 815 C802 696 758 612 690 564 C718 642 734 724 738 815 Z"
              fill="#2A0B08"
              opacity="0.6"
            />

            <g className="ox-crown-ankole-dewlap">
              <path
                d="M500 572 C492 652 512 728 560 778 C608 728 628 652 620 572 Z"
                fill="#4D120A"
                stroke="#220805"
                strokeWidth="3.5"
              />
              <path
                d="M524 580 C520 644 532 702 560 742 C588 702 600 644 596 580 Z"
                fill="#7D2415"
              />
              <path
                d="M560 584 L560 740"
                stroke="#2D0A06"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            <path
              d="M424 584 Q560 648 696 584"
              fill="none"
              stroke="#182346"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M432 588 Q560 650 688 588"
              fill="none"
              stroke="#FAF1DA"
              strokeWidth="4"
              strokeDasharray="6 12"
              strokeLinecap="round"
            />

            <g className="ox-crown-ankole-ear-l">
              <path
                d="M474 374 C422 362 364 372 332 398 C356 432 414 446 472 424 Z"
                fill="#5B160D"
                stroke="#240906"
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path
                d="M454 390 C418 384 382 390 362 404 C384 420 422 424 456 410 Z"
                fill="#C46B48"
              />
            </g>

            <g className="ox-crown-ankole-ear-r">
              <path
                d="M646 374 C698 362 756 372 788 398 C764 432 706 446 648 424 Z"
                fill="#5B160D"
                stroke="#240906"
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path
                d="M666 390 C702 384 738 390 758 404 C736 420 698 424 664 410 Z"
                fill="#C46B48"
              />
            </g>

            <path
              d="M506 374 C368 358 214 334 128 242 C68 178 60 98 118 38 C108 106 138 168 206 212 C286 262 396 276 520 294 C530 324 524 356 506 374 Z"
              fill="url(#ox-crown-ankole-horn-l)"
              stroke="#241108"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M500 356 C376 340 232 314 152 232 C106 184 94 128 108 78"
              fill="none"
              stroke="#5A2F13"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M502 308 C392 292 276 272 192 216 C140 182 114 134 114 82"
              fill="none"
              stroke="#FFFDF7"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.84"
            />
            <path
              d="M472 294 C464 318 462 344 468 368 M434 288 C426 312 424 338 430 362 M396 282 C388 304 386 330 392 354 M358 274 C350 296 348 320 354 344"
              fill="none"
              stroke="#6E3E1B"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.65"
            />

            <path
              d="M614 374 C752 358 906 334 992 242 C1052 178 1060 98 1002 38 C1012 106 982 168 914 212 C834 262 724 276 600 294 C590 324 596 356 614 374 Z"
              fill="url(#ox-crown-ankole-horn-r)"
              stroke="#241108"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M620 356 C744 340 888 314 968 232 C1014 184 1026 128 1012 78"
              fill="none"
              stroke="#5A2F13"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M618 308 C728 292 844 272 928 216 C980 182 1006 134 1006 82"
              fill="none"
              stroke="#FFFDF7"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.84"
            />
            <path
              d="M648 294 C656 318 658 344 652 368 M686 288 C694 312 696 338 690 362 M724 282 C732 304 734 330 728 354 M762 274 C770 296 772 320 766 344"
              fill="none"
              stroke="#6E3E1B"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.65"
            />

            <path
              d="M474 328 C514 294 606 294 646 328 C674 362 676 426 658 476 L632 558 C616 594 588 608 560 608 C532 608 504 594 488 558 L462 476 C444 426 446 362 474 328 Z"
              fill="#6C1C10"
              stroke="#240906"
              strokeWidth="4.2"
              strokeLinejoin="round"
            />

            <path
              d="M492 344 C524 326 596 326 628 344 L610 470 C590 486 530 486 510 470 Z"
              fill="#9E311B"
            />
            <path
              d="M532 356 L560 338 L588 356 L576 436 L560 456 L544 436 Z"
              fill="#FAF0D7"
              opacity="0.92"
            />

            <path
              d="M466 410 C486 398 510 400 524 414 C510 426 486 426 468 418 Z"
              fill="#190B09"
            />
            <circle cx="496" cy="413" r="4.5" fill="#FAF0D7" />

            <path
              d="M654 410 C634 398 610 400 596 414 C610 426 634 426 652 418 Z"
              fill="#190B09"
            />
            <circle cx="624" cy="413" r="4.5" fill="#FAF0D7" />

            <path
              d="M488 518 C504 494 616 494 632 518 C646 544 638 584 612 600 C586 614 534 614 508 600 C482 584 474 544 488 518 Z"
              fill="url(#ox-crown-ankole-muzzle)"
              stroke="#120605"
              strokeWidth="3.5"
            />
            <path
              d="M510 518 C536 508 584 508 610 518"
              fill="none"
              stroke="#8B5A4C"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.68"
            />
            <ellipse cx="526" cy="554" rx="14" ry="19" transform="rotate(-24 526 554)" fill="#0B0404" />
            <ellipse cx="594" cy="554" rx="14" ry="19" transform="rotate(24 594 554)" fill="#0B0404" />
            <path
              d="M524 588 Q560 600 596 588"
              fill="none"
              stroke="#6B3D34"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </motion.svg>
        </figure>
      </div>

      <div className="ox-crown-ankole-baseband" aria-hidden="true" />
    </main>
  )
}

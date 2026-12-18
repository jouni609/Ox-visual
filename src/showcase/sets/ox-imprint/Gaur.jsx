import { motion, useReducedMotion } from 'framer-motion'
import './gaur.css'

const HATCH_LINES = [
  'M 468 188 Q 520 176 584 186',
  'M 454 202 Q 524 190 606 200',
  'M 442 218 Q 528 205 624 218',
  'M 432 234 Q 530 220 638 236',
  'M 426 252 Q 522 238 648 256',
  'M 552 268 Q 604 282 652 318',
  'M 538 286 Q 592 302 642 342',
  'M 526 306 Q 582 324 632 366',
  'M 518 328 Q 572 348 622 390',
  'M 572 356 Q 604 378 634 410',
  'M 580 384 Q 608 404 636 430',
  'M 412 318 Q 464 334 514 332',
  'M 404 338 Q 462 356 520 352',
  'M 398 358 Q 464 378 532 374',
  'M 406 378 Q 478 398 552 394',
  'M 426 396 Q 502 414 576 410',
  'M 456 412 Q 528 426 594 422',
  'M 284 294 Q 326 308 362 340',
  'M 274 312 Q 318 328 356 364',
  'M 268 334 Q 312 350 350 386',
  'M 274 358 Q 314 374 344 408',
  'M 684 226 Q 714 252 728 298',
  'M 668 242 Q 702 272 714 324',
  'M 656 262 Q 690 296 702 350',
  'M 728 368 Q 748 386 762 376',
  'M 702 384 Q 726 404 744 394',
  'M 678 400 Q 704 422 722 410',
]

const HIGHLIGHT_HATCH = [
  'M 498 164 Q 554 148 618 162',
  'M 482 178 Q 552 162 630 178',
  'M 322 252 Q 378 246 436 254',
  'M 578 326 Q 618 318 656 334',
]

const HORN_RINGS = [
  'M 764 206 Q 778 194 794 200',
  'M 754 194 Q 770 182 786 188',
  'M 744 182 Q 760 172 775 178',
  'M 736 168 Q 752 160 767 166',
  'M 822 204 Q 838 194 854 200',
  'M 832 192 Q 848 182 864 188',
  'M 844 180 Q 860 170 874 176',
  'M 856 168 Q 872 158 886 164',
]

const SPORES = [
  { id: 's1', cx: 162, cy: 184, r: 2.4, delay: 0 },
  { id: 's2', cx: 292, cy: 132, r: 1.9, delay: 1.4 },
  { id: 's3', cx: 440, cy: 96, r: 2.1, delay: 2.8 },
  { id: 's4', cx: 944, cy: 196, r: 2.5, delay: 0.7 },
  { id: 's5', cx: 992, cy: 320, r: 1.8, delay: 2.1 },
  { id: 's6', cx: 138, cy: 344, r: 2.0, delay: 3.3 },
]

export default function Gaur() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <main className="th-ox-imprint-gaur ox-imprint-gaur-root">
      <div className="ox-imprint-gaur-plate">
        <div className="ox-imprint-gaur-plate-inner">
          <header className="ox-imprint-gaur-header">
            <p className="ox-imprint-gaur-folio-num">PLATE I &middot; WESTERN GHATS MONSOON FOLIO</p>
            <div className="ox-imprint-gaur-title-row">
              <span className="ox-imprint-gaur-rule" aria-hidden="true" />
              <h1 className="ox-imprint-gaur-title">GAUR</h1>
              <span className="ox-imprint-gaur-rule" aria-hidden="true" />
            </div>
            <p className="ox-imprint-gaur-latin">
              <span lang="la">Bos gaurus</span> &mdash; The Forest Sovereign
            </p>
          </header>

          <figure className="ox-imprint-gaur-figure">
            <motion.svg
              className="ox-imprint-gaur-svg"
              viewBox="0 0 1100 650"
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <defs>
                <radialGradient id="ox-imprint-gaur-wash-sky" cx="54%" cy="54%" r="48%">
                  <stop offset="0%" stopColor="#DDE4D6" stopOpacity="0.65" />
                  <stop offset="58%" stopColor="#E9E5D5" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#F4EDE1" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ox-imprint-gaur-hide" x1="0%" y1="0%" x2="88%" y2="95%">
                  <stop offset="0%" stopColor="#623B26" />
                  <stop offset="32%" stopColor="#412418" />
                  <stop offset="72%" stopColor="#2A1710" />
                  <stop offset="100%" stopColor="#1D110C" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-ridge" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8D5A3B" stopOpacity="0.72" />
                  <stop offset="48%" stopColor="#563120" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#26150E" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-shoulder" x1="18%" y1="0%" x2="84%" y2="100%">
                  <stop offset="0%" stopColor="#6D412A" stopOpacity="0.58" />
                  <stop offset="52%" stopColor="#3B2116" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#1F120C" stopOpacity="0.68" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-farleg" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22130D" />
                  <stop offset="100%" stopColor="#180D09" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-stocking" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5ECD8" />
                  <stop offset="58%" stopColor="#E5D7BC" />
                  <stop offset="100%" stopColor="#C4B08D" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-stocking-far" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D7C8AC" />
                  <stop offset="100%" stopColor="#A99677" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-horn-near" x1="20%" y1="100%" x2="80%" y2="0%">
                  <stop offset="0%" stopColor="#C9BA94" />
                  <stop offset="55%" stopColor="#E8DCBA" />
                  <stop offset="82%" stopColor="#4F4432" />
                  <stop offset="100%" stopColor="#1E1712" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-horn-far" x1="0%" y1="100%" x2="85%" y2="0%">
                  <stop offset="0%" stopColor="#B8A985" />
                  <stop offset="58%" stopColor="#D6C7A3" />
                  <stop offset="82%" stopColor="#463C2C" />
                  <stop offset="100%" stopColor="#1C1510" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-ground" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7C8E74" stopOpacity="0" />
                  <stop offset="18%" stopColor="#657D60" stopOpacity="0.52" />
                  <stop offset="52%" stopColor="#857B5E" stopOpacity="0.58" />
                  <stop offset="84%" stopColor="#5D7458" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#7C8E74" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="ox-imprint-gaur-fern" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B5440" />
                  <stop offset="100%" stopColor="#658264" />
                </linearGradient>
              </defs>

              <ellipse cx="558" cy="366" rx="455" ry="236" fill="url(#ox-imprint-gaur-wash-sky)" />

              <g className="ox-imprint-gaur-botanical-back" opacity="0.65">
                <path
                  d="M 118 576 Q 134 452 174 334"
                  fill="none"
                  stroke="#5E765F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 156 410 Q 124 384 96 392 Q 128 416 154 422 Z"
                  fill="#6E876D"
                  stroke="#364A3A"
                  strokeWidth="1"
                />
                <path
                  d="M 164 374 Q 196 348 228 354 Q 198 378 166 386 Z"
                  fill="#6E876D"
                  stroke="#364A3A"
                  strokeWidth="1"
                />
                <path
                  d="M 146 462 Q 112 442 82 456 Q 116 474 144 476 Z"
                  fill="#5A745B"
                  stroke="#364A3A"
                  strokeWidth="1"
                />
                <path
                  d="M 936 574 Q 954 468 986 382"
                  fill="none"
                  stroke="#5E765F"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 960 448 Q 928 424 896 432 Q 926 456 958 460 Z"
                  fill="#688267"
                  stroke="#364A3A"
                  strokeWidth="1"
                />
                <path
                  d="M 974 412 Q 1004 388 1034 398 Q 1004 422 972 424 Z"
                  fill="#688267"
                  stroke="#364A3A"
                  strokeWidth="1"
                />
              </g>

              <g className="ox-imprint-gaur-plinth">
                <path
                  d="M 102 580 Q 254 548 456 560 Q 674 574 872 554 Q 964 546 1018 584 Q 828 608 552 606 Q 272 604 102 580 Z"
                  fill="url(#ox-imprint-gaur-ground)"
                />
                <ellipse cx="496" cy="576" rx="284" ry="18" fill="#231A14" opacity="0.22" />
                <path d="M 152 582 H 964" stroke="#3A2D24" strokeWidth="1.2" opacity="0.42" />
                <path d="M 206 592 H 896" stroke="#3A2D24" strokeWidth="0.9" opacity="0.28" />
                <path d="M 280 600 H 790" stroke="#3A2D24" strokeWidth="0.7" opacity="0.22" />
              </g>

              <g className="ox-imprint-gaur-figure-body">
                <g className="ox-imprint-gaur-tail">
                  <path
                    d="M 248 274 C 222 292 204 364 198 446 C 196 472 192 490 186 502"
                    fill="none"
                    stroke="#241610"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 188 492 C 174 510 172 536 184 552 C 198 542 206 516 198 492 Z"
                    fill="#1D120D"
                    stroke="#170E0A"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 186 502 Q 182 526 185 544 M 192 504 Q 194 524 190 540"
                    fill="none"
                    stroke="#63402B"
                    strokeWidth="1.1"
                    opacity="0.65"
                  />
                </g>

                <g className="ox-imprint-gaur-far-legs">
                  <path
                    d="M 250 374 L 228 456 L 246 476 L 278 468 L 298 386 Z"
                    fill="url(#ox-imprint-gaur-farleg)"
                    stroke="#1B120D"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 235 456 Q 238 504 244 544 L 265 544 Q 266 504 271 464 Z"
                    fill="url(#ox-imprint-gaur-stocking-far)"
                    stroke="#221710"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 240 540 L 234 556 L 272 556 L 268 540 Z"
                    fill="#1E1510"
                    stroke="#140D09"
                    strokeWidth="1.6"
                  />

                  <path
                    d="M 656 372 L 680 460 L 716 456 L 722 372 Z"
                    fill="url(#ox-imprint-gaur-farleg)"
                    stroke="#1B120D"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 681 456 Q 686 502 692 544 L 714 542 Q 713 498 716 454 Z"
                    fill="url(#ox-imprint-gaur-stocking-far)"
                    stroke="#221710"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 688 540 L 686 558 L 728 558 L 718 538 Z"
                    fill="#1E1510"
                    stroke="#140D09"
                    strokeWidth="1.6"
                  />
                </g>

                <path
                  d="M 246 270
                     C 254 240 296 230 356 232
                     C 412 234 446 206 492 172
                     C 538 138 602 130 658 152
                     C 702 170 732 192 758 206
                     L 744 374
                     C 734 398 708 424 676 432
                     L 652 470
                     L 596 468
                     C 588 446 580 426 568 418
                     C 506 418 448 416 394 402
                     C 372 434 358 460 348 476
                     L 304 476
                     C 292 448 268 418 258 378
                     C 244 342 238 302 246 270 Z"
                  fill="url(#ox-imprint-gaur-hide)"
                  stroke="#1E140E"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />

                <path
                  d="M 418 228
                     C 456 206 494 176 538 154
                     C 582 138 634 144 676 172
                     C 694 188 706 206 692 224
                     C 648 214 584 206 518 224
                     C 468 238 432 244 418 228 Z"
                  fill="url(#ox-imprint-gaur-ridge)"
                />

                <path
                  d="M 558 342
                     C 596 318 652 324 686 356
                     C 672 394 656 432 648 468
                     L 598 466
                     C 588 418 574 374 558 342 Z"
                  fill="url(#ox-imprint-gaur-shoulder)"
                />

                <path
                  d="M 304 468 Q 312 508 314 544 L 310 560 L 344 560 L 342 542 Q 342 508 348 468 Z"
                  fill="url(#ox-imprint-gaur-stocking)"
                  stroke="#221710"
                  strokeWidth="2.1"
                />
                <path
                  d="M 310 556 L 306 576 L 354 576 L 346 554 Z"
                  fill="#1C130E"
                  stroke="#120C08"
                  strokeWidth="1.8"
                />
                <path d="M 332 558 L 330 576" stroke="#4D3B2E" strokeWidth="1.2" />

                <path
                  d="M 596 462 Q 604 506 608 546 L 605 564 L 638 564 L 636 544 Q 638 506 646 464 Z"
                  fill="url(#ox-imprint-gaur-stocking)"
                  stroke="#221710"
                  strokeWidth="2.1"
                />
                <path
                  d="M 604 560 L 600 580 L 652 580 L 640 558 Z"
                  fill="#1C130E"
                  stroke="#120C08"
                  strokeWidth="1.8"
                />
                <path d="M 628 562 L 626 580" stroke="#4D3B2E" strokeWidth="1.2" />

                <path
                  d="M 678 410
                     C 696 426 720 426 742 406
                     C 764 388 790 374 816 356
                     L 764 334
                     C 734 360 706 384 678 410 Z"
                  fill="#2C1911"
                  stroke="#1E140E"
                  strokeWidth="2"
                />

                <g className="ox-imprint-gaur-hatch" fill="none" stroke="#180F0A" strokeLinecap="round" opacity="0.58">
                  {HATCH_LINES.map((d, index) => (
                    <path key={index} d={d} strokeWidth={index < 12 ? '1.25' : '1.05'} />
                  ))}
                  <path d="M 314 486 L 318 544 M 322 482 L 325 548 M 308 498 L 318 494 M 310 514 L 320 510" stroke="#6B5A47" strokeWidth="0.95" opacity="0.7" />
                  <path d="M 608 480 L 613 548 M 617 476 L 621 550 M 602 496 L 612 492 M 604 514 L 614 510" stroke="#6B5A47" strokeWidth="0.95" opacity="0.7" />
                </g>

                <g fill="none" stroke="#9B6C49" strokeWidth="1.1" strokeLinecap="round" opacity="0.45">
                  {HIGHLIGHT_HATCH.map((d, index) => (
                    <path key={index} d={d} />
                  ))}
                </g>

                <g className="ox-imprint-gaur-head-group">
                  <path
                    d="M 818 220
                       C 846 218 874 202 894 176
                       C 916 148 914 106 870 72
                       C 886 108 878 144 854 168
                       C 838 184 820 192 806 196 Z"
                    fill="url(#ox-imprint-gaur-horn-far)"
                    stroke="#211711"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M 814 234 C 836 220 858 218 870 228 C 858 242 838 248 818 248 Z"
                    fill="#382217"
                    stroke="#1E140E"
                    strokeWidth="1.8"
                  />

                  <path
                    d="M 744 214
                       C 766 194 806 190 832 204
                       C 852 216 864 238 878 264
                       C 892 288 912 302 922 320
                       C 930 336 922 356 904 362
                       C 882 368 852 364 824 356
                       C 790 348 762 332 746 306
                       C 732 282 728 240 744 214 Z"
                    fill="#341E14"
                    stroke="#1E140E"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M 762 204
                       C 786 196 814 198 830 212
                       C 836 226 824 242 802 246
                       C 780 248 762 232 762 204 Z"
                    fill="#D7C8AE"
                    stroke="#4B392C"
                    strokeWidth="1.3"
                  />

                  <path
                    d="M 878 298
                       C 898 302 918 312 924 328
                       C 928 342 918 358 900 362
                       C 886 364 872 356 868 342
                       C 864 324 868 306 878 298 Z"
                    fill="#261913"
                    stroke="#170E0A"
                    strokeWidth="1.8"
                  />
                  <ellipse cx="904" cy="332" rx="7.5" ry="5" transform="rotate(-18 904 332)" fill="#120B08" />
                  <path
                    d="M 884 350 Q 902 356 916 346"
                    fill="none"
                    stroke="#8B735B"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />

                  <path
                    d="M 822 258 Q 842 250 858 262"
                    fill="none"
                    stroke="#5B3927"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <ellipse cx="841" cy="268" rx="9" ry="6.2" fill="#130C09" stroke="#5E3C29" strokeWidth="1.3" />
                  <circle cx="843" cy="266" r="2.2" fill="#F4EDE1" />

                  <g className="ox-imprint-gaur-ear">
                    <path
                      d="M 760 242
                         C 736 236 704 242 686 258
                         C 706 272 738 274 764 264 Z"
                      fill="#3B2318"
                      stroke="#1E140E"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 752 249 C 734 248 714 252 702 259 C 718 264 736 264 754 258 Z"
                      fill="#8E6C54"
                      opacity="0.72"
                    />
                  </g>

                  <path
                    d="M 786 218
                       C 754 212 722 190 704 158
                       C 686 124 704 82 764 56
                       C 736 92 736 128 756 156
                       C 770 176 786 188 802 194 Z"
                    fill="url(#ox-imprint-gaur-horn-near)"
                    stroke="#211711"
                    strokeWidth="2.3"
                    strokeLinejoin="round"
                  />

                  <g fill="none" stroke="#5A4A35" strokeWidth="1.35" strokeLinecap="round" opacity="0.78">
                    {HORN_RINGS.map((d, index) => (
                      <path key={index} d={d} />
                    ))}
                  </g>
                </g>
              </g>

              <g className="ox-imprint-gaur-fern-front">
                <path
                  d="M 168 584 Q 194 544 234 522"
                  fill="none"
                  stroke="#2C4231"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 184 564 Q 166 544 148 552 Q 168 568 182 570 Z"
                  fill="url(#ox-imprint-gaur-fern)"
                  stroke="#263829"
                  strokeWidth="1"
                />
                <path
                  d="M 204 548 Q 222 530 246 538 Q 222 554 202 556 Z"
                  fill="url(#ox-imprint-gaur-fern)"
                  stroke="#263829"
                  strokeWidth="1"
                />
                <path
                  d="M 796 576 Q 828 536 878 516"
                  fill="none"
                  stroke="#2C4231"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 822 554 Q 802 534 780 542 Q 802 560 820 562 Z"
                  fill="url(#ox-imprint-gaur-fern)"
                  stroke="#263829"
                  strokeWidth="1"
                />
                <path
                  d="M 848 536 Q 868 518 894 526 Q 868 544 846 544 Z"
                  fill="url(#ox-imprint-gaur-fern)"
                  stroke="#263829"
                  strokeWidth="1"
                />
              </g>

              {SPORES.map((spore) => (
                <motion.circle
                  key={spore.id}
                  cx={spore.cx}
                  cy={spore.cy}
                  r={spore.r}
                  fill="#B8843B"
                  initial={{ opacity: 0.2, y: 0 }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 0.35, y: 0 }
                      : { opacity: [0.18, 0.58, 0.18], y: [-10, 8, -10] }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 7.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: spore.delay,
                        }
                  }
                />
              ))}
            </motion.svg>
            <figcaption className="ox-imprint-gaur-caption">
              <p className="ox-imprint-gaur-note">
                Towering six feet at the dorsal ridge, the wild gaur moves through monsoon bamboo on white-stockinged
                legs. Its sweeping olive horns and ash-pale brow have anchored South Asian natural history folios since
                the first field engravings.
              </p>
              <p className="ox-imprint-gaur-signature">
                <span className="ox-imprint-gaur-diamond" aria-hidden="true" />
                SET 4 &middot; DESIGNED BY GEMINI 4 NEON
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </main>
  )
}

import { motion } from 'framer-motion'
import './nandi.css'

const IVORY = '#F4E6CA'
const GOLD = '#E7B45E'
const GOLD_LIGHT = '#F8D896'
const GOLD_DEEP = '#A56B2D'
const DARK = '#2B1709'

const BODY =
  'M 286 348 C 322 332 360 320 402 328 C 466 342 540 372 600 412 C 656 446 682 506 668 566 C 656 610 612 630 560 630 L 336 632 C 296 628 262 604 250 562 C 244 540 238 524 228 514 C 214 520 194 522 178 514 C 158 506 146 488 148 466 C 150 444 164 424 182 406 C 202 384 224 364 252 352 C 264 347 276 346 286 348 Z'

const DEWLAP =
  'M 236 508 C 234 548 252 592 288 612 C 298 584 294 548 276 518 C 264 511 250 508 236 508 Z'

const NEAR_HORN =
  'M 222 368 C 186 356 154 322 152 272 C 150 238 168 200 204 170 C 198 208 200 246 210 276 C 222 308 242 330 268 344 Z'
const FAR_HORN =
  'M 296 340 C 336 322 366 292 386 256 C 398 232 400 202 384 170 C 426 198 448 234 440 276 C 430 316 390 346 338 356 Z'

const TAIL_STEM = 'M 660 460 C 698 486 714 534 704 584 C 700 604 694 618 686 626'
const TAIL_TUFT = 'M 682 604 C 708 620 712 650 694 672 C 674 656 668 628 674 606 Z'

const FOLDED_FORE =
  'M 300 566 C 272 574 248 592 244 610 C 240 626 256 634 284 634 L 402 634 C 420 634 428 624 418 614 C 406 604 384 604 366 610 C 350 596 326 586 300 566 Z'
const HOOF_FORE = 'M 394 606 L 432 606 C 446 608 450 624 438 634 L 394 634 Z'
const FAR_FORE =
  'M 330 588 C 362 590 398 602 424 616 L 466 624 C 478 628 476 634 462 634 L 362 634 C 342 626 330 608 330 588 Z'

const HIND_LEG =
  'M 566 462 C 606 462 650 494 666 544 C 678 580 668 618 640 632 L 540 632 C 510 632 498 620 508 604 C 526 592 552 588 574 572 C 588 550 590 512 566 462 Z'
const HOOF_HIND = 'M 532 606 C 512 600 490 606 482 620 C 478 630 490 634 506 634 L 540 634 Z'

const CLOTH =
  'M 452 344 C 506 356 566 384 612 424 L 604 500 C 584 508 560 504 542 490 C 524 506 496 504 478 488 C 464 474 456 456 450 430 Z'

const GARLAND =
  'M 280 354 C 256 406 260 472 294 532 C 318 566 350 578 382 560 C 408 544 426 512 436 476'

const PETAL =
  'M 0 0 L 45 0 C 42 22 32 42 22.5 54 C 13 42 3 22 0 0 Z'

const PETALS = Array.from({ length: 12 }, (_, i) => 148 + i * 45)

const PETAL_LINES = PETALS.map((x) => (
  <path
    key={`l-${x}`}
    d="M 22.5 10 C 22.5 24 22.5 38 22.5 47"
    transform={`translate(${x} 654)`}
    fill="none"
    stroke="#3A1F0D"
    strokeWidth="2"
    opacity="0.4"
  />
))

const PETAL_SHAPES = PETALS.map((x) => (
  <path
    key={`p-${x}`}
    d={PETAL}
    transform={`translate(${x} 654)`}
    fill="url(#ox-reliquary-nandi-petal)"
    stroke="#2E190B"
    strokeWidth="2.4"
    strokeLinejoin="round"
  />
))

function Lamp({ x, delayClass, id }) {
  return (
    <g transform={`translate(${x - 88} 0)`} className="ox-reliquary-nandi-lamp">
      <ellipse cx="88" cy="430" r="74" fill="url(#ox-reliquary-nandi-halo)" className={`ox-reliquary-nandi-halo ${delayClass}`} />
      <path d="M 46 762 L 130 762 L 120 742 L 56 742 Z" fill="url(#ox-reliquary-nandi-gold)" stroke="#3A1F0D" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 58 742 L 118 742 L 108 722 L 68 722 Z" fill="url(#ox-reliquary-nandi-golddeep)" stroke="#3A1F0D" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 82 722 L 94 722 L 92 476 L 84 476 Z" fill="url(#ox-reliquary-nandi-gold)" stroke="#3A1F0D" strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="88" cy="640" rx="19" ry="9" fill="url(#ox-reliquary-nandi-gold)" stroke="#3A1F0D" strokeWidth="2.2" />
      <ellipse cx="88" cy="566" rx="14" ry="7" fill="url(#ox-reliquary-nandi-golddeep)" stroke="#3A1F0D" strokeWidth="2.2" />
      <path d="M 46 462 C 62 486 114 486 130 462 C 120 452 56 452 46 462 Z" fill="url(#ox-reliquary-nandi-gold)" stroke="#3A1F0D" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M 52 462 C 66 474 110 474 124 462" fill="none" stroke={GOLD_LIGHT} strokeWidth="2.4" opacity="0.75" />
      <path d="M 84 456 L 92 456 L 90 448 L 86 448 Z" fill="#3A1F0D" />
      <g className={`ox-reliquary-nandi-flame ${delayClass}`}>
        <path d="M 88 388 C 104 410 106 432 88 452 C 70 432 72 410 88 388 Z" fill="url(#ox-reliquary-nandi-flame)" />
        <path d="M 88 414 C 96 426 96 438 88 448 C 80 438 80 426 88 414 Z" fill="#FFF1BE" />
      </g>
      <path
        className={`ox-reliquary-nandi-smoke ${id}`}
        d="M 88 382 C 76 356 100 334 88 308 C 78 286 96 268 88 246"
        fill="none"
        stroke="#E4D2B0"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.32"
      />
    </g>
  )
}

export default function Nandi() {
  return (
    <main className="th-ox-reliquary-nandi ox-reliquary-nandi">
      <div className="ox-reliquary-nandi-inner">
        <motion.div
          className="ox-reliquary-nandi-meta"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ox-reliquary-nandi-chip">OX RELIQUARY · 04</span>
          <span className="ox-reliquary-nandi-place">THANJAVUR · TAMIL NADU</span>
        </motion.div>

        <motion.div
          className="ox-reliquary-nandi-art"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 0 860 790" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="ox-reliquary-nandi-cavity" cx="50%" cy="56%" r="64%">
                <stop offset="0%" stopColor="#7A4A22" />
                <stop offset="42%" stopColor="#3F2412" />
                <stop offset="100%" stopColor="#130E0A" />
              </radialGradient>
              <linearGradient id="ox-reliquary-nandi-arch" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3E4541" />
                <stop offset="48%" stopColor="#282D2A" />
                <stop offset="100%" stopColor="#171C1A" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-step" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3A3329" />
                <stop offset="100%" stopColor="#1A1915" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-body" x1="0.1" y1="0" x2="0.75" y2="1">
                <stop offset="0%" stopColor="#E8B565" />
                <stop offset="34%" stopColor="#BE833B" />
                <stop offset="68%" stopColor="#845226" />
                <stop offset="100%" stopColor="#4E2E16" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-part" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#D9A253" />
                <stop offset="55%" stopColor="#9A652E" />
                <stop offset="100%" stopColor="#5A361A" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-darkpart" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5A2B" />
                <stop offset="100%" stopColor="#3F2512" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-horn" x1="0" y1="0" x2="0.3" y2="1">
                <stop offset="0%" stopColor="#FADF9F" />
                <stop offset="38%" stopColor="#E2AA55" />
                <stop offset="76%" stopColor="#B07634" />
                <stop offset="100%" stopColor="#75471F" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F7D48C" />
                <stop offset="46%" stopColor="#D0943F" />
                <stop offset="100%" stopColor="#8B5724" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-golddeep" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CA8F41" />
                <stop offset="100%" stopColor="#7A4A1F" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-petal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E5AE5C" />
                <stop offset="55%" stopColor="#A86E31" />
                <stop offset="100%" stopColor="#6B411E" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-plinth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F2C877" />
                <stop offset="42%" stopColor="#C48A3E" />
                <stop offset="100%" stopColor="#7E4E22" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-plinthdark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A56C31" />
                <stop offset="100%" stopColor="#583619" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-cloth" x1="0" y1="0" x2="0.3" y2="1">
                <stop offset="0%" stopColor="#D5432B" />
                <stop offset="55%" stopColor="#B02F1C" />
                <stop offset="100%" stopColor="#7E1F12" />
              </linearGradient>
              <linearGradient id="ox-reliquary-nandi-flame" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#E8552A" />
                <stop offset="45%" stopColor="#F7A934" />
                <stop offset="100%" stopColor="#FFE08A" />
              </linearGradient>
              <radialGradient id="ox-reliquary-nandi-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFD27A" stopOpacity="0.7" />
                <stop offset="45%" stopColor="#F09A3A" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#E8552A" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ox-reliquary-nandi-sheen" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE3A6" stopOpacity="0.75" />
                <stop offset="55%" stopColor="#F0BE6E" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#E0A552" stopOpacity="0" />
              </radialGradient>
              <clipPath id="ox-reliquary-nandi-bodyclip">
                <path d={BODY} />
              </clipPath>
              <clipPath id="ox-reliquary-nandi-clothclip">
                <path d={CLOTH} />
              </clipPath>
            </defs>

            <g transform="translate(30 0)">
              <path
                d="M 120 790 L 120 306 C 120 146 260 44 430 44 C 600 44 740 146 740 306 L 740 790 Z"
                fill="url(#ox-reliquary-nandi-arch)"
              />
              <path
                d="M 154 790 L 154 312 C 154 172 276 80 430 80 C 584 80 706 172 706 312 L 706 790 Z"
                fill="url(#ox-reliquary-nandi-cavity)"
              />
              <path
                d="M 120 790 L 120 306 C 120 146 260 44 430 44 C 600 44 740 146 740 306 L 740 790"
                fill="none"
                stroke="#58605A"
                strokeWidth="3"
                opacity="0.55"
              />
              <path
                d="M 154 790 L 154 312 C 154 172 276 80 430 80 C 584 80 706 172 706 312 L 706 790"
                fill="none"
                stroke="url(#ox-reliquary-nandi-gold)"
                strokeWidth="4.5"
                opacity="0.9"
              />
              <path
                d="M 178 790 L 178 318 C 178 190 290 104 430 104 C 570 104 682 190 682 318 L 682 790"
                fill="none"
                stroke={GOLD}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="1 26"
                opacity="0.5"
              />
              <g>
                <rect x="96" y="430" width="30" height="360" fill="#2E3532" />
                <rect x="90" y="424" width="42" height="14" rx="3" fill="#454D48" />
                <rect x="90" y="612" width="42" height="12" rx="3" fill="#454D48" />
                <rect x="734" y="430" width="30" height="360" fill="#2E3532" />
                <rect x="728" y="424" width="42" height="14" rx="3" fill="#454D48" />
                <rect x="728" y="612" width="42" height="12" rx="3" fill="#454D48" />
              </g>
              <path d="M 404 46 L 456 46 L 450 32 L 410 32 Z" fill="#3B423E" stroke="#58605A" strokeWidth="2" />
              <path d="M 412 32 C 398 22 410 6 430 6 C 450 6 462 22 448 32 Z" fill="url(#ox-reliquary-nandi-gold)" stroke="#3A1F0D" strokeWidth="2.4" />
              <circle cx="430" cy="20" r="4" fill={GOLD_LIGHT} />
            </g>

            <Lamp x={88} delayClass="ox-reliquary-nandi-lamp-a" id="ox-reliquary-nandi-smoke-a" />
            <Lamp x={772} delayClass="ox-reliquary-nandi-lamp-b" id="ox-reliquary-nandi-smoke-b" />

            <g transform="translate(30 0)">
              <path d={FAR_HORN} fill="url(#ox-reliquary-nandi-horn)" stroke="#2E190B" strokeWidth="5" strokeLinejoin="round" />
              <path d="M 424 330 C 436 304 440 274 432 244" fill="none" stroke={GOLD_LIGHT} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
              <path d="M 414 206 C 430 224 436 248 434 272" fill="none" stroke="#FFE9B8" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
              <path d="M 338 330 C 354 304 368 280 382 254" fill="none" stroke="#6B411E" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
              <path d="M 352 336 C 366 312 378 288 388 264" fill="none" stroke="#6B411E" strokeWidth="4" strokeLinecap="round" opacity="0.3" />
              <path d="M 324 342 C 348 330 372 320 396 318" fill="none" stroke={GOLD_LIGHT} strokeWidth="6" strokeLinecap="round" opacity="0.85" />
              <path d="M 338 322 C 356 312 374 306 392 304" fill="none" stroke={GOLD_LIGHT} strokeWidth="4" strokeLinecap="round" opacity="0.7" />

              <path d={NEAR_HORN} fill="url(#ox-reliquary-nandi-horn)" stroke="#2E190B" strokeWidth="5" strokeLinejoin="round" />
              <path d="M 166 332 C 156 304 158 270 170 238" fill="none" stroke={GOLD_LIGHT} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
              <path d="M 178 206 C 162 224 156 248 158 272" fill="none" stroke="#FFE9B8" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
              <path d="M 204 350 C 198 322 198 292 206 264" fill="none" stroke="#6B411E" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
              <path d="M 188 350 C 184 326 186 300 194 278" fill="none" stroke="#6B411E" strokeWidth="4" strokeLinecap="round" opacity="0.3" />
              <path d="M 204 360 C 222 348 242 342 262 342" fill="none" stroke={GOLD_LIGHT} strokeWidth="6" strokeLinecap="round" opacity="0.85" />
              <path d="M 198 344 C 214 334 232 330 250 330" fill="none" stroke={GOLD_LIGHT} strokeWidth="4" strokeLinecap="round" opacity="0.7" />

              <path d={TAIL_STEM} fill="none" stroke="#4F2F16" strokeWidth="14" strokeLinecap="round" />
              <path d={TAIL_STEM} fill="none" stroke="url(#ox-reliquary-nandi-gold)" strokeWidth="5" strokeLinecap="round" opacity="0.65" />

              {PETAL_SHAPES}
              {PETAL_LINES}
              <rect x="140" y="700" width="560" height="24" rx="6" fill="url(#ox-reliquary-nandi-plinthdark)" stroke="#2E190B" strokeWidth="3" />
              <path d="M 152 706 H 688" fill="none" stroke={GOLD_LIGHT} strokeWidth="3" strokeLinecap="round" opacity="0.55" />
              <rect x="126" y="630" width="588" height="26" rx="9" fill="url(#ox-reliquary-nandi-plinth)" stroke="#2E190B" strokeWidth="3" />
              <path d="M 140 637 H 700" fill="none" stroke="#FCE6AE" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
              <path d={TAIL_TUFT} fill="url(#ox-reliquary-nandi-gold)" stroke="#2E190B" strokeWidth="4" strokeLinejoin="round" />
              <path d="M 692 622 C 698 636 696 650 690 658" fill="none" stroke="#FFE9B8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />

              <path d={FAR_FORE} fill="url(#ox-reliquary-nandi-darkpart)" />
              <path d={HIND_LEG} fill="url(#ox-reliquary-nandi-part)" stroke="#3A1F0D" strokeWidth="3" strokeLinejoin="round" />
              <path
                d="M 578 478 C 610 492 638 520 654 556 C 664 584 656 608 634 622"
                fill="none"
                stroke={GOLD_LIGHT}
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path d={HOOF_HIND} fill="url(#ox-reliquary-nandi-golddeep)" stroke="#2E190B" strokeWidth="3" strokeLinejoin="round" />
              <path d="M 500 610 L 494 632" fill="none" stroke="#2E190B" strokeWidth="4" strokeLinecap="round" />
              <path d="M 574 574 C 556 588 532 592 512 602" fill="none" stroke="#3A1F0D" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

              <path d={BODY} fill="url(#ox-reliquary-nandi-body)" />

              <g clipPath="url(#ox-reliquary-nandi-bodyclip)">
                <ellipse cx="378" cy="404" rx="178" ry="112" fill="url(#ox-reliquary-nandi-sheen)" />
                <path
                  d="M 232 560 C 284 596 386 610 500 606 C 570 604 630 596 672 568 L 676 644 L 214 644 Z"
                  fill="#3A2211"
                  opacity="0.55"
                />
                <path
                  d="M 306 380 C 344 404 372 456 380 512 C 384 544 380 574 372 596 C 352 542 330 468 292 418 Z"
                  fill="#4A2A13"
                  opacity="0.5"
                />
                <path
                  d="M 322 386 C 352 358 396 342 436 352 C 420 380 386 398 350 404 Z"
                  fill="#4E9180"
                  opacity="0.5"
                />
                <path
                  d="M 558 470 C 596 486 622 520 632 558 C 606 550 580 522 564 494 Z"
                  fill="#4E9180"
                  opacity="0.38"
                />
                <path
                  d="M 416 592 C 468 586 520 592 568 606 C 520 620 460 620 416 606 Z"
                  fill="#4E9180"
                  opacity="0.34"
                />
                <circle cx="460" cy="388" r="7" fill="#7FBBA8" opacity="0.45" />
                <circle cx="486" cy="404" r="4.5" fill="#7FBBA8" opacity="0.4" />
                <circle cx="606" cy="536" r="6" fill="#7FBBA8" opacity="0.38" />
                <circle cx="590" cy="558" r="3.6" fill="#7FBBA8" opacity="0.34" />
                <path
                  d="M 250 448 C 236 476 238 508 252 536 C 268 564 292 586 318 602 C 280 588 250 560 238 524 C 230 498 234 470 250 448 Z"
                  fill="#2F1A0C"
                  opacity="0.5"
                />
                <g transform="skewX(-18)">
                  <rect className="ox-reliquary-nandi-sheenbar" x="-160" y="240" width="86" height="450" fill="#FBE3AE" opacity="0.24" />
                </g>
              </g>

              <path
                d="M 286 350 C 322 334 360 324 402 330 C 466 344 540 374 600 414 C 640 440 664 478 670 522"
                fill="none"
                stroke={GOLD_LIGHT}
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.75"
              />
              <path
                d="M 182 408 C 202 386 224 366 252 354 C 264 349 276 348 286 350"
                fill="none"
                stroke={GOLD_LIGHT}
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path
                d="M 150 456 C 152 442 160 426 176 410"
                fill="none"
                stroke="#F7DCA0"
                strokeWidth="5.5"
                strokeLinecap="round"
                opacity="0.6"
              />

              <path d={DEWLAP} fill="url(#ox-reliquary-nandi-darkpart)" stroke="#3A1F0D" strokeWidth="3" strokeLinejoin="round" />
              <path d="M 246 522 C 248 552 262 584 286 602" fill="none" stroke={GOLD} strokeWidth="4" strokeLinecap="round" opacity="0.55" />

              <path
                d="M 294 372 C 322 366 352 378 372 404 C 346 414 316 408 294 392 Z"
                fill="url(#ox-reliquary-nandi-part)"
                stroke="#3A1F0D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M 310 381 C 330 380 348 389 360 400 C 342 403 324 399 310 390 Z" fill="#5B3418" />

              <path d="M 210 420 C 222 406 242 406 256 418 C 242 430 222 432 210 420 Z" fill="#24130A" />
              <circle cx="236" cy="416" r="5" fill={GOLD_LIGHT} opacity="0.85" />
              <circle cx="238" cy="416" r="2.4" fill="#24130A" />
              <path d="M 198 406 C 216 392 242 392 262 404" fill="none" stroke="#5E3A1C" strokeWidth="6" strokeLinecap="round" />
              <path d="M 206 402 C 222 391 242 390 260 400" fill="none" stroke={GOLD_LIGHT} strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />

              <path d="M 158 468 C 164 460 176 462 181 472 C 176 480 164 481 158 475 Z" fill="#2A160B" />
              <path d="M 152 492 C 168 500 188 502 206 496" fill="none" stroke="#3A1F0D" strokeWidth="5" strokeLinecap="round" />
              <path d="M 190 500 C 214 508 238 502 256 490 C 250 510 228 520 200 516 Z" fill="#3A1F0D" opacity="0.4" />

              <path d={FOLDED_FORE} fill="url(#ox-reliquary-nandi-part)" stroke="#3A1F0D" strokeWidth="3" strokeLinejoin="round" />
              <path
                d="M 270 608 C 288 592 314 594 334 610"
                fill="none"
                stroke={GOLD_LIGHT}
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path d="M 300 618 C 330 606 356 606 382 616" fill="none" stroke="#3A1F0D" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
              <path d={HOOF_FORE} fill="url(#ox-reliquary-nandi-golddeep)" stroke="#2E190B" strokeWidth="3" strokeLinejoin="round" />
              <path d="M 420 610 L 414 632" fill="none" stroke="#2E190B" strokeWidth="4" strokeLinecap="round" />

              <path d={CLOTH} fill="url(#ox-reliquary-nandi-cloth)" stroke={GOLD} strokeWidth="5" strokeLinejoin="round" />
              <g clipPath="url(#ox-reliquary-nandi-clothclip)">
                <path
                  d="M 462 354 C 512 366 562 392 602 426 L 596 488"
                  fill="none"
                  stroke={GOLD_LIGHT}
                  strokeWidth="2.6"
                  opacity="0.85"
                />
                <g fill={GOLD_LIGHT} opacity="0.9">
                  <circle cx="494" cy="408" r="4" />
                  <circle cx="526" cy="420" r="4" />
                  <circle cx="558" cy="432" r="4" />
                  <circle cx="586" cy="444" r="4" />
                  <circle cx="482" cy="446" r="3.4" />
                  <circle cx="514" cy="458" r="3.4" />
                  <circle cx="546" cy="468" r="3.4" />
                  <circle cx="576" cy="474" r="3.4" />
                </g>
                <path d="M 528 376 V 448 M 514 392 C 502 384 502 374 510 370 C 518 376 522 384 528 388 M 542 398 C 554 388 554 378 546 374 C 538 380 534 390 528 394" fill="none" stroke={GOLD_LIGHT} strokeWidth="3" strokeLinecap="round" />
              </g>

              <path d={GARLAND} transform="translate(3 5)" fill="none" stroke="#4A2812" strokeWidth="24" strokeLinecap="round" opacity="0.55" />
              <path d={GARLAND} fill="none" stroke="#D98528" strokeWidth="19" strokeLinecap="round" />
              <path d={GARLAND} fill="none" stroke="#F4C369" strokeWidth="10" strokeLinecap="round" strokeDasharray="1 13" />
              <path d={GARLAND} fill="none" stroke="#FFE7B0" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 13" />
              <circle cx="281" cy="355" r="12" fill="#E9A23C" stroke="#6B3E16" strokeWidth="2.4" />
              <circle cx="281" cy="355" r="5.5" fill="#FBE3AC" />

              <path d="M 262 534 C 280 546 300 550 320 546" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
              <path d="M 270 556 C 288 566 306 568 322 564" fill="none" stroke={GOLD_DEEP} strokeWidth="5" strokeLinecap="round" />
              <path d="M 346 560 C 340 560 336 566 336 572 L 332 592 C 338 598 354 598 360 592 L 356 572 C 356 566 352 560 346 560 Z" fill="url(#ox-reliquary-nandi-gold)" stroke="#3A1F0D" strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M 336 586 C 342 590 350 590 356 586" fill="none" stroke="#3A1F0D" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="346" cy="598" r="4.5" fill={GOLD_DEEP} stroke="#3A1F0D" strokeWidth="2" />
            </g>
          </svg>
        </motion.div>

        <motion.div
          className="ox-reliquary-nandi-col"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="ox-reliquary-nandi-kicker">
            <span className="ox-reliquary-nandi-kicker-line" aria-hidden="true" />
            THE BULL OF SHIVA · CHOLA BRONZE
          </p>
          <p className="ox-reliquary-nandi-tamil" lang="ta">
            நந்தி
          </p>
          <h1 className="ox-reliquary-nandi-title">NANDI</h1>
          <p className="ox-reliquary-nandi-body">
            Nandi, the bull, is Shiva&apos;s mount and the guardian at his door. Chola bronzes were cast by the
            lost-wax method, then burnished until the god&apos;s rider glowed like firelight. In every sanctum he
            rests garlanded and anointed, facing the shrine within.
          </p>
          <div className="ox-reliquary-nandi-sig">
            <span>SET 6 · DESIGNED BY DEEPSEEK V4.1 FLASH</span>
          </div>
        </motion.div>
      </div>
    </main>
  )
}

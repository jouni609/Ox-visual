import { motion, useReducedMotion } from 'framer-motion'
import './high-yak.css'

export default function HighYak() {
  const reduced = useReducedMotion()

  return (
    <main className="ox-crown-yak-page th-ox-crown-yak">
      <div className="ox-crown-yak-flags" aria-hidden="true">
        <span className="ox-crown-yak-flag ox-crown-yak-flag-blue" />
        <span className="ox-crown-yak-flag ox-crown-yak-flag-white" />
        <span className="ox-crown-yak-flag ox-crown-yak-flag-red" />
        <span className="ox-crown-yak-flag ox-crown-yak-flag-green" />
        <span className="ox-crown-yak-flag ox-crown-yak-flag-gold" />
      </div>

      <svg
        className="ox-crown-yak-backdrop"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ox-crown-yak-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C1730" />
            <stop offset="48%" stopColor="#163059" />
            <stop offset="100%" stopColor="#2A5885" />
          </linearGradient>
          <linearGradient id="ox-crown-yak-sunband" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#F5CA7B" />
            <stop offset="52%" stopColor="#E89B3C" />
            <stop offset="100%" stopColor="#D66A36" />
          </linearGradient>
          <linearGradient id="ox-crown-yak-ridge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4F9FD" />
            <stop offset="55%" stopColor="#DCEBF6" />
            <stop offset="100%" stopColor="#B8D2E8" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#ox-crown-yak-sky)" />

        <circle cx="1110" cy="210" r="96" fill="#F7E4BE" opacity="0.92" />
        <circle cx="1110" cy="210" r="134" fill="#F5CA7B" opacity="0.18" />

        <polygon points="-40,560 270,255 555,540" fill="#1E406B" />
        <polygon points="270,255 375,380 285,395 215,365" fill="#9EC2DF" opacity="0.72" />

        <polygon points="360,575 760,210 1135,565" fill="#18345C" />
        <polygon points="760,210 925,405 790,390 690,328" fill="url(#ox-crown-yak-sunband)" opacity="0.92" />
        <polygon points="760,210 690,328 625,375 725,345" fill="#EDF4FA" opacity="0.88" />

        <polygon points="880,580 1235,270 1510,575" fill="#234A78" />
        <polygon points="1235,270 1350,410 1230,390 1165,350" fill="#F2BE6D" opacity="0.85" />

        <path
          d="M0 530 Q320 455 680 505 T1440 475 L1440 900 L0 900 Z"
          fill="#CFE2F2"
        />
        <path
          d="M0 610 Q420 535 880 588 T1440 562 L1440 900 L0 900 Z"
          fill="url(#ox-crown-yak-ridge)"
        />
        <path
          d="M0 735 Q390 690 830 745 T1440 712 L1440 900 L0 900 Z"
          fill="#E8F2FA"
        />
      </svg>

      <div className="ox-crown-yak-snow" aria-hidden="true">
        <span className="ox-crown-yak-flake ox-crown-yak-f1" />
        <span className="ox-crown-yak-flake ox-crown-yak-f2" />
        <span className="ox-crown-yak-flake ox-crown-yak-f3" />
        <span className="ox-crown-yak-flake ox-crown-yak-f4" />
        <span className="ox-crown-yak-flake ox-crown-yak-f5" />
        <span className="ox-crown-yak-flake ox-crown-yak-f6" />
      </div>

      <div className="ox-crown-yak-shell">
        <header className="ox-crown-yak-header">
          <div className="ox-crown-yak-titleblock">
            <p className="ox-crown-yak-eyebrow">
              <span>PLATE 01 · BOS GRUNNIENS</span>
              <span className="ox-crown-yak-tibetan" lang="bo">
                གཡག
              </span>
            </p>
            <h1 className="ox-crown-yak-title">HIGH YAK</h1>
          </div>

          <p className="ox-crown-yak-copy">
            Above four thousand meters where horses falter, the shaggy yak holds the pass. Its long skirt traps winter heat while wide lyre horns plow buried sedge out of wind-packed snow.
          </p>
        </header>

        <figure
          className="ox-crown-yak-stage"
          aria-label="Silkscreen illustration of a shaggy Tibetan yak with sweeping ivory horns and a vermilion saddle cloth standing on a snow ridge"
        >
          <motion.svg
            className="ox-crown-yak-svg"
            viewBox="0 0 980 620"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <linearGradient id="ox-crown-yak-coat" x1="0.1" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stopColor="#1B2E4E" />
                <stop offset="42%" stopColor="#101C33" />
                <stop offset="100%" stopColor="#09101E" />
              </linearGradient>
              <linearGradient id="ox-crown-yak-horn-near" x1="0" y1="1" x2="0.3" y2="0">
                <stop offset="0%" stopColor="#C8B08A" />
                <stop offset="55%" stopColor="#F4ECD8" />
                <stop offset="86%" stopColor="#5D554B" />
                <stop offset="100%" stopColor="#171E2C" />
              </linearGradient>
              <linearGradient id="ox-crown-yak-horn-far" x1="0" y1="1" x2="0.2" y2="0">
                <stop offset="0%" stopColor="#9FAEC2" />
                <stop offset="60%" stopColor="#DCE6F0" />
                <stop offset="88%" stopColor="#465266" />
                <stop offset="100%" stopColor="#151D2B" />
              </linearGradient>
              <linearGradient id="ox-crown-yak-blanket" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E14D34" />
                <stop offset="100%" stopColor="#A72819" />
              </linearGradient>
              <linearGradient id="ox-crown-yak-steam" x1="1" y1="0.5" x2="0" y2="0.4">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#DCEBF8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#DCEBF8" stopOpacity="0" />
              </linearGradient>
            </defs>

            <ellipse cx="520" cy="566" rx="325" ry="26" fill="#9BB9D6" opacity="0.58" />
            <ellipse cx="348" cy="568" rx="95" ry="12" fill="#7D9EC0" opacity="0.45" />
            <ellipse cx="702" cy="566" rx="102" ry="12" fill="#7D9EC0" opacity="0.45" />

            <g className="ox-crown-yak-breath">
              <path
                d="M150 318 C118 308 92 292 66 296 C44 300 32 280 54 268 C78 256 108 274 134 292 C144 299 152 308 150 318 Z"
                fill="url(#ox-crown-yak-steam)"
              />
              <path
                d="M142 325 C106 332 76 326 42 338 C22 344 16 324 38 314 C68 302 104 312 142 325 Z"
                fill="url(#ox-crown-yak-steam)"
                opacity="0.72"
              />
            </g>

            <path
              d="M236 206 C188 196 144 180 124 146 C110 122 114 92 146 66 C137 98 144 126 164 144 C186 164 218 172 252 178 Z"
              fill="url(#ox-crown-yak-horn-far)"
              stroke="#0C1424"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            <path
              d="M784 252 C846 260 886 318 890 388 C893 438 876 482 848 498 C836 474 834 452 824 468 C812 436 812 380 792 332 Z"
              fill="#0D182C"
            />
            <path
              d="M794 264 C842 276 872 326 872 390 C872 426 862 458 848 476"
              fill="none"
              stroke="#2C4A78"
              strokeWidth="6"
              strokeLinecap="round"
            />

            <path
              d="M308 430 L294 548 L334 552 L348 438 Z"
              fill="#0B1324"
            />
            <path
              d="M288 545 L335 547 L339 566 L282 566 Z"
              fill="#1E2430"
              stroke="#090F1A"
              strokeWidth="2.5"
            />
            <line x1="308" y1="548" x2="306" y2="566" stroke="#6E8299" strokeWidth="2" />

            <path
              d="M640 412 L628 542 L670 546 L690 420 Z"
              fill="#0B1324"
            />
            <path
              d="M622 540 L671 542 L675 561 L618 561 Z"
              fill="#1E2430"
              stroke="#090F1A"
              strokeWidth="2.5"
            />
            <line x1="644" y1="543" x2="642" y2="561" stroke="#6E8299" strokeWidth="2" />

            <path
              d="M258 214 C298 188 346 168 408 142 C454 122 496 130 540 162 C590 198 660 194 726 196 C784 198 818 238 824 300 C830 364 804 426 772 464 L782 554 L734 558 L716 462 L666 446 C610 472 486 476 418 462 L408 562 L356 562 L352 454 C308 450 272 436 250 400 Z"
              fill="url(#ox-crown-yak-coat)"
            />

            <path
              d="M350 554 L411 555 L414 576 L345 576 Z"
              fill="#232B3A"
              stroke="#090F1A"
              strokeWidth="2.5"
            />
            <line x1="376" y1="556" x2="375" y2="576" stroke="#859BB5" strokeWidth="2.2" />

            <path
              d="M726 550 L786 550 L790 572 L722 572 Z"
              fill="#232B3A"
              stroke="#090F1A"
              strokeWidth="2.5"
            />
            <line x1="752" y1="552" x2="751" y2="572" stroke="#859BB5" strokeWidth="2.2" />

            <path
              d="M358 176 C406 146 458 134 508 158 C550 178 602 204 680 202 C730 200 768 212 794 242 C758 230 714 226 656 226 C586 226 534 206 492 184 C450 164 406 172 358 196 Z"
              fill="#2B4B7A"
              opacity="0.88"
            />
            <path
              d="M388 152 C432 132 476 130 518 152 C558 174 608 196 672 197"
              fill="none"
              stroke="#E6F2FC"
              strokeWidth="6"
              strokeLinecap="round"
            />

            <g className="ox-crown-yak-skirt">
              <path
                d="M250 374 C242 426 256 472 280 494 C284 468 294 456 306 488 C322 464 334 458 348 492 C368 470 388 468 408 502 C430 474 454 472 478 506 C504 476 530 474 556 504 C582 474 608 472 634 498 C658 468 684 466 710 492 C734 464 758 462 778 476 C794 434 796 382 780 356 C714 388 574 398 442 392 C356 388 294 378 250 374 Z"
                fill="#0C1527"
              />
              <path
                d="M274 392 C270 434 282 464 298 480 M322 396 C320 438 332 468 348 482 M376 402 C376 446 390 474 408 492 M442 406 C442 450 458 478 476 496 M514 406 C514 450 532 476 550 494 M588 404 C590 446 606 470 626 488 M662 398 C666 438 682 464 702 480 M734 392 C738 428 752 452 770 464"
                fill="none"
                stroke="#25426E"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>

            <path
              d="M466 170 C526 196 594 196 658 196 L678 332 C618 352 536 354 470 336 Z"
              fill="url(#ox-crown-yak-blanket)"
              stroke="#0C1424"
              strokeWidth="3"
            />
            <path
              d="M468 296 C534 314 612 314 674 294 L678 332 C618 352 536 354 470 336 Z"
              fill="#E89B3C"
            />
            <polygon points="512,248 534,226 556,248 534,270" fill="#F6E5C2" />
            <polygon points="574,250 596,228 618,250 596,272" fill="#F6E5C2" />
            <polygon points="524,248 534,238 544,248 534,258" fill="#18345C" />
            <polygon points="586,250 596,240 606,250 596,260" fill="#18345C" />
            <path
              d="M476 340 L474 360 M498 344 L496 365 M520 347 L519 368 M542 349 L542 370 M566 350 L566 371 M590 349 L591 370 M614 347 L616 368 M638 343 L640 364 M662 338 L665 358"
              stroke="#F6E5C2"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <path
              d="M286 244 C312 292 312 344 276 374"
              fill="none"
              stroke="#D6422C"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M264 374 L288 374 L294 402 C282 408 270 408 258 402 Z"
              fill="#E8A93E"
              stroke="#0C1424"
              strokeWidth="3"
            />
            <circle cx="276" cy="404" r="5" fill="#7D4916" />

            <path
              d="M276 196 C306 206 322 232 320 272 C318 320 288 358 242 368 C206 376 174 358 158 338 C144 322 146 296 164 274 C188 244 202 216 232 198 C246 190 262 190 276 196 Z"
              fill="#111E36"
            />
            <path
              d="M216 208 C240 202 272 206 292 224 C272 238 246 244 214 242 C202 230 204 216 216 208 Z"
              fill="#233C63"
            />
            <path
              d="M178 274 C162 288 148 308 152 328 C156 346 180 356 206 348 C222 342 230 326 226 308 C222 288 198 268 178 274 Z"
              fill="#BDCEE0"
            />
            <path
              d="M158 310 C150 322 158 342 178 344 C198 346 216 334 218 318 C218 302 202 292 184 294 C170 296 162 302 158 310 Z"
              fill="#8DA4BC"
            />
            <ellipse cx="170" cy="316" rx="8" ry="11" transform="rotate(-18 170 316)" fill="#0F1829" />
            <ellipse cx="198" cy="322" rx="7" ry="10" transform="rotate(14 198 322)" fill="#0F1829" />
            <path d="M168 336 Q186 344 206 338" fill="none" stroke="#182438" strokeWidth="3.5" strokeLinecap="round" />

            <path
              d="M286 228 C312 222 340 226 352 242 C338 256 314 260 286 250 Z"
              fill="#182B4B"
              stroke="#0A1222"
              strokeWidth="3"
            />
            <path d="M294 238 C312 236 328 238 338 244" fill="none" stroke="#446594" strokeWidth="3" strokeLinecap="round" />

            <ellipse cx="234" cy="264" rx="12" ry="9" fill="#080D18" />
            <circle cx="231" cy="262" r="3.4" fill="#F7E4BE" />
            <path d="M218 254 Q234 246 250 256" fill="none" stroke="#3B5B8C" strokeWidth="4" strokeLinecap="round" />

            <path
              d="M274 206 C238 198 196 184 176 146 C160 118 168 78 206 50 C196 86 202 120 224 142 C246 164 274 172 302 178 C306 192 294 208 274 206 Z"
              fill="url(#ox-crown-yak-horn-near)"
              stroke="#0C1424"
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path
              d="M262 192 C230 184 200 166 188 136 C178 112 182 88 196 68"
              fill="none"
              stroke="#FFFBF0"
              strokeWidth="4.2"
              strokeLinecap="round"
              opacity="0.88"
            />

            <path
              d="M222 204 C244 196 270 202 288 214 M234 224 C252 218 272 222 284 232"
              fill="none"
              stroke="#DCEBF8"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.72"
            />
          </motion.svg>
        </figure>

        <footer className="ox-crown-yak-footer">
          <div className="ox-crown-yak-stamp" role="note">
            <span className="ox-crown-yak-stamp-mark" aria-hidden="true">
              4,800M PASS
            </span>
            <span className="ox-crown-yak-stamp-sig">SET 3 · DESIGNED BY GEMINI 4 NEON</span>
          </div>
        </footer>
      </div>
    </main>
  )
}

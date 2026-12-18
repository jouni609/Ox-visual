import { motion } from 'framer-motion'
import './umimmak.css'

const SNOW_MOTES = [
  { id: 's1', cx: 88, cy: 96, r: 4.2, cls: 'ox-cast-um-mote-a' },
  { id: 's2', cx: 210, cy: 152, r: 3.1, cls: 'ox-cast-um-mote-b' },
  { id: 's3', cx: 344, cy: 76, r: 4.8, cls: 'ox-cast-um-mote-c' },
  { id: 's4', cx: 492, cy: 118, r: 2.9, cls: 'ox-cast-um-mote-a' },
  { id: 's5', cx: 682, cy: 84, r: 4.0, cls: 'ox-cast-um-mote-b' },
  { id: 's6', cx: 814, cy: 132, r: 3.6, cls: 'ox-cast-um-mote-c' },
  { id: 's7', cx: 985, cy: 98, r: 4.5, cls: 'ox-cast-um-mote-a' },
  { id: 's8', cx: 146, cy: 298, r: 3.4, cls: 'ox-cast-um-mote-c' },
  { id: 's9', cx: 1020, cy: 256, r: 3.8, cls: 'ox-cast-um-mote-b' },
  { id: 's10', cx: 58, cy: 404, r: 3.2, cls: 'ox-cast-um-mote-a' },
  { id: 's11', cx: 942, cy: 418, r: 4.1, cls: 'ox-cast-um-mote-c' },
  { id: 's12', cx: 266, cy: 224, r: 2.6, cls: 'ox-cast-um-mote-b' },
  { id: 's13', cx: 560, cy: 52, r: 3.5, cls: 'ox-cast-um-mote-b' },
  { id: 's14', cx: 886, cy: 184, r: 2.8, cls: 'ox-cast-um-mote-a' },
]

export default function Umimmak() {
  return (
    <main className="ox-cast-um-root th-ox-cast-umimmak">
      <div className="ox-cast-um-frame">
        <div className="ox-cast-um-paper-grain" aria-hidden="true" />

        <header className="ox-cast-um-header">
          <div className="ox-cast-um-title-block">
            <motion.p
              className="ox-cast-um-kicker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              PLATE I · ARCTIC STONECUT · <span lang="la">OVIBOS MOSCHATUS</span>
            </motion.p>
            <motion.h1
              className="ox-cast-um-title"
              lang="iu"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              UMIMMAK
            </motion.h1>
          </div>

          <motion.aside
            className="ox-cast-um-copy"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
          >
            <p>
              Inuktitut for the bearded one. Beneath a storm-combed cape of hollow
              qiviut wool, curved horn bosses lock across the brow to turn wolves
              and February gales away in an unbroken ring.
            </p>
            <span className="ox-cast-um-coords">69°07′N · 105°03′W · TUNDRALINE</span>
          </motion.aside>
        </header>

        <figure className="ox-cast-um-stage">
          <svg
            className="ox-cast-um-svg"
            viewBox="0 0 1120 600"
            fill="none"
            aria-hidden="true"
            focusable="false"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <filter id="ox-cast-um-cut" x="-4%" y="-4%" width="108%" height="108%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.022 0.036"
                  numOctaves="2"
                  seed="14"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="3.2"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              <filter id="ox-cast-um-rough" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.045"
                  numOctaves="3"
                  seed="7"
                  result="grain"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="grain"
                  scale="2.1"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>

            <g filter="url(#ox-cast-um-cut)">
              <path
                d="M 28 388 L 198 292 L 352 346 L 520 264 L 728 328 L 892 276 L 1092 356 L 1092 508 L 28 508 Z"
                fill="#C5DCE4"
              />
              <path
                d="M 28 430 L 166 368 L 298 408 L 468 352 L 664 402 L 836 350 L 998 394 L 1092 374 L 1092 512 L 28 512 Z"
                fill="#99B8C5"
              />

              <circle
                className="ox-cast-um-sun-halo"
                cx="426"
                cy="248"
                r="214"
                fill="#E85B3F"
                opacity="0.16"
              />
              <circle
                className="ox-cast-um-sun"
                cx="426"
                cy="248"
                r="176"
                fill="#E85B3F"
              />
              <path
                d="M 280 218 Q 360 205 462 214 M 302 256 Q 388 242 528 250 M 266 296 Q 350 282 448 292"
                stroke="#F2ECE0"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.45"
              />

              <path
                d="M 22 486 Q 190 462 370 478 Q 570 494 764 470 Q 942 448 1098 474 L 1098 564 L 22 564 Z"
                fill="#E6DFCF"
              />
              <path
                d="M 22 512 Q 210 492 418 516 Q 638 538 820 502 Q 974 474 1098 498 L 1098 524 Q 950 506 798 534 Q 608 562 390 538 Q 202 520 22 536 Z"
                fill="#B8924A"
              />
              <path
                d="M 22 536 Q 212 522 410 542 Q 618 564 818 534 Q 970 512 1098 528 L 1098 572 L 22 572 Z"
                fill="#1E3542"
                opacity="0.16"
              />
              <path
                d="M 150 516 Q 370 544 652 538 Q 840 532 956 508 Q 860 494 644 498 Q 378 494 150 516 Z"
                fill="#162A36"
                opacity="0.22"
              />
            </g>

            <g filter="url(#ox-cast-um-rough)" className="ox-cast-um-ox">
              <path
                d="M 886 220 C 924 210 956 222 976 246 C 992 268 990 294 974 312 C 966 320 960 314 962 300 C 966 276 954 252 932 242 C 912 232 892 236 878 244 Z"
                fill="#DDD1B8"
              />
              <path
                d="M 964 236 C 982 250 992 276 980 302 C 974 315 964 318 962 306 C 968 288 966 268 954 254 Z"
                fill="#263844"
              />

              <path
                d="M 274 446 L 266 516 L 318 518 L 326 446 Z"
                fill="#10212B"
              />
              <path
                d="M 268 486 L 320 486 L 318 510 L 266 509 Z"
                fill="#D9D1C0"
              />
              <path
                d="M 262 509 L 320 509 L 326 524 L 258 524 Z"
                fill="#10212B"
              />

              <path
                d="M 656 442 L 664 514 L 716 516 L 710 442 Z"
                fill="#10212B"
              />
              <path
                d="M 661 486 L 713 486 L 716 508 L 663 508 Z"
                fill="#D9D1C0"
              />
              <path
                d="M 658 508 L 718 508 L 724 523 L 656 523 Z"
                fill="#10212B"
              />

              <path
                d="M 334 434 L 328 524 L 386 526 L 392 436 Z"
                fill="#162A36"
              />
              <path
                d="M 330 488 L 388 488 L 386 515 L 328 514 Z"
                fill="#EDE3CD"
              />
              <path
                d="M 324 514 L 388 514 L 396 530 L 320 530 Z"
                fill="#0E1B24"
              />

              <path
                d="M 594 438 L 604 524 L 664 524 L 654 436 Z"
                fill="#162A36"
              />
              <path
                d="M 600 488 L 660 488 L 663 515 L 603 514 Z"
                fill="#EDE3CD"
              />
              <path
                d="M 598 514 L 666 514 L 674 530 L 594 530 Z"
                fill="#0E1B24"
              />

              <path
                d="M 164 316 C 170 256 206 206 270 194 C 330 184 388 184 446 168 C 504 150 554 114 624 112 C 692 110 742 146 792 184 C 824 202 868 206 902 222 C 930 235 942 260 942 288 C 942 316 926 338 898 344 L 856 348 L 832 386 C 814 406 796 426 782 436 C 756 452 720 462 678 468 C 600 478 524 470 448 468 C 366 466 298 476 236 454 C 194 438 172 414 162 378 C 156 356 158 338 164 316 Z"
                fill="#162A36"
              />

              <g className="ox-cast-um-skirt">
                <path
                  d="M 162 362 L 154 416 L 188 408 L 194 454 L 228 430 L 246 474 L 284 446 L 318 478 L 352 448 L 388 476 L 424 448 L 460 480 L 496 446 L 534 478 L 570 448 L 606 478 L 640 444 L 674 472 L 708 438 L 738 462 L 764 422 L 788 442 L 806 388 L 834 398 L 848 344 L 190 342 Z"
                  fill="#162A36"
                />
                <path
                  d="M 188 378 L 182 426 M 214 366 L 208 438 M 248 358 L 244 454 M 286 354 L 282 434 M 322 360 L 318 462 M 360 356 L 356 436 M 396 358 L 392 460 M 434 362 L 430 436 M 470 356 L 464 462 M 508 352 L 502 434 M 546 356 L 540 458 M 582 356 L 578 436 M 618 354 L 614 458 M 652 352 L 648 434 M 686 350 L 682 454 M 720 348 L 716 426 M 752 346 L 748 440"
                  stroke="#365568"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 232 396 L 228 438 M 302 406 L 298 446 M 378 394 L 372 444 M 452 404 L 448 446 M 526 392 L 522 446 M 600 400 L 596 446 M 670 396 L 666 442 M 734 388 L 732 428"
                  stroke="#C5DCE4"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  opacity="0.72"
                />
              </g>

              <path
                d="M 276 212 L 320 202 L 352 210 L 392 194 L 444 198 L 496 184 L 548 190 L 578 214 L 560 246 L 580 264 L 516 286 L 456 274 L 410 284 L 356 268 L 306 270 L 266 244 Z"
                fill="#6F8996"
              />
              <path
                d="M 294 220 C 370 206 446 202 528 206 M 308 238 C 382 228 456 226 544 230 M 328 256 C 394 250 462 248 530 252"
                stroke="#EDE3CD"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.56"
              />

              <path
                d="M 484 156 C 538 128 614 122 668 140 C 712 156 742 192 758 248 L 716 244 L 686 254 L 638 244 L 592 260 L 546 258 L 502 288 L 478 258 L 454 246 L 468 200 Z"
                fill="#294557"
              />

              <path
                d="M 526 144 C 570 128 632 126 672 146 M 508 172 C 562 150 638 150 698 178 M 498 202 C 556 182 642 184 714 216 M 510 230 C 572 212 648 212 718 242 M 532 258 C 588 242 648 242 706 266"
                stroke="#C5DCE4"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.58"
              />

              <path
                d="M 192 244 C 228 228 274 232 308 260 M 182 276 C 222 258 278 264 328 292 M 176 312 C 218 294 274 298 336 322 M 368 294 C 424 282 486 284 542 300 M 356 326 C 418 312 484 316 550 330"
                stroke="#EDE3CD"
                strokeWidth="3.0"
                strokeLinecap="round"
                opacity="0.48"
              />

              <path
                d="M 190 220 L 172 286 L 208 280 L 194 334"
                stroke="#162A36"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M 756 196 C 788 184 824 188 852 214 L 840 248 C 804 238 776 244 748 258 Z"
                fill="#EDE3CD"
              />

              <path
                d="M 886 238 C 920 238 948 256 954 284 C 958 310 944 334 914 340 L 876 340 C 868 302 872 264 886 238 Z"
                fill="#9FB3BD"
              />
              <path
                d="M 924 268 C 938 272 948 282 948 296 C 948 312 934 324 916 322"
                fill="#162A36"
              />
              <ellipse cx="930" cy="288" rx="6.5" ry="4.5" transform="rotate(-18 930 288)" fill="#0D1A22" />
              <path
                d="M 890 322 C 912 328 930 324 942 314"
                stroke="#162A36"
                strokeWidth="4.2"
                strokeLinecap="round"
              />

              <g className="ox-cast-um-breath">
                <path
                  d="M 950 290 C 974 284 1002 270 1030 278 C 1044 282 1052 296 1042 308 C 1030 320 1006 312 990 304 C 976 298 960 300 950 296 Z"
                  fill="#F2ECE0"
                  opacity="0.86"
                />
                <circle cx="1056" cy="284" r="9" fill="#F2ECE0" opacity="0.58" />
                <circle cx="1076" cy="272" r="6" fill="#C5DCE4" opacity="0.52" />
              </g>

              <circle cx="852" cy="252" r="8.2" fill="#EDE3CD" />
              <circle cx="854" cy="252" r="4.8" fill="#0E1B24" />
              <circle cx="856" cy="250" r="1.7" fill="#F2ECE0" />

              <path
                d="M 812 246 C 800 232 784 228 774 238 C 766 246 774 262 794 264 C 804 264 814 258 812 246 Z"
                fill="#10212B"
              />

              <path
                d="M 738 202 C 756 174 800 168 840 184 C 858 190 872 202 868 218 C 864 234 844 234 826 228 C 796 220 778 242 778 274 C 778 308 792 338 820 348 C 850 358 878 344 892 308 C 897 294 906 294 904 312 C 900 354 868 384 822 384 C 768 384 732 342 728 282 C 724 248 724 222 738 202 Z"
                fill="#EDE3CD"
              />
              <path
                d="M 738 202 C 756 174 800 168 840 184 C 858 190 872 202 868 218 C 864 234 844 234 826 228 C 796 220 778 242 778 274 C 778 308 792 338 820 348 C 850 358 878 344 892 308 C 897 294 906 294 904 312 C 900 354 868 384 822 384 C 768 384 732 342 728 282 C 724 248 724 222 738 202 Z"
                stroke="#162A36"
                strokeWidth="4.4"
                strokeLinejoin="round"
              />
              <path
                d="M 736 254 C 760 250 774 260 782 276 M 738 288 C 762 282 776 290 788 308 M 750 322 C 772 316 786 326 796 344 M 776 352 C 794 342 810 348 814 368 M 814 358 C 832 350 840 360 842 376"
                stroke="#B8924A"
                strokeWidth="3.8"
                strokeLinecap="round"
                opacity="0.82"
              />
              <path
                d="M 870 348 C 882 334 890 318 894 302 C 899 288 908 294 904 312 C 900 334 888 354 874 366 Z"
                fill="#2E3F4A"
              />
              <path
                d="M 752 194 C 786 180 824 182 854 198"
                stroke="#6E563B"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.6"
              />

              <path
                d="M 786 376 L 780 426 L 802 414 L 814 446 L 832 406 L 848 430 L 862 372 Z"
                fill="#162A36"
              />
              <path
                d="M 800 382 L 798 412 M 824 384 L 820 424 M 844 378 L 842 408"
                stroke="#C5DCE4"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.68"
              />
            </g>

            <g className="ox-cast-um-snow">
              {SNOW_MOTES.map((m) => (
                <circle
                  key={m.id}
                  className={m.cls}
                  cx={m.cx}
                  cy={m.cy}
                  r={m.r}
                  fill="#F2ECE0"
                />
              ))}
            </g>
          </svg>
        </figure>

        <footer className="ox-cast-um-footer">
          <div className="ox-cast-um-chop" aria-label="Edition mark">
            <span className="ox-cast-um-chop-seal">
              <span>01</span>
              <span className="ox-cast-um-chop-dot" aria-hidden="true" />
              <span>05</span>
            </span>
            <span className="ox-cast-um-sig">SET 4 · DESIGNED BY GEMINI HELIUM</span>
          </div>
          <p className="ox-cast-um-colophon">STONECUT EDITION</p>
        </footer>
      </div>
    </main>
  )
}

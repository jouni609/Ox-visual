import { motion } from 'framer-motion'
import './mbogo.css'

const DUST = [
  { id: 'd1', cx: 148, cy: 374, r: 4.5, cls: 'ox-cast-mb-dust-a' },
  { id: 'd2', cx: 218, cy: 398, r: 3.4, cls: 'ox-cast-mb-dust-b' },
  { id: 'd3', cx: 888, cy: 362, r: 4.2, cls: 'ox-cast-mb-dust-a' },
  { id: 'd4', cx: 958, cy: 394, r: 5.5, cls: 'ox-cast-mb-dust-b' },
  { id: 'd5', cx: 1030, cy: 348, r: 3.6, cls: 'ox-cast-mb-dust-a' },
  { id: 'd6', cx: 86, cy: 406, r: 4.0, cls: 'ox-cast-mb-dust-b' },
]

export default function Mbogo() {
  return (
    <main className="ox-cast-mb-root th-ox-cast-mbogo">
      <div className="ox-cast-mb-grain" aria-hidden="true" />
      <div className="ox-cast-mb-horizon" aria-hidden="true" />
      <div className="ox-cast-mb-turf" aria-hidden="true" />

      <header className="ox-cast-mb-header">
        <div className="ox-cast-mb-title-wrap">
          <motion.p
            className="ox-cast-mb-kicker"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            PLATE IV · SERENGETI SERIGRAPH · <span lang="la">SYNCERUS CAFFER</span>
          </motion.p>
          <motion.h1
            className="ox-cast-mb-title"
            lang="sw"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            MBOGO
          </motion.h1>
        </div>

        <motion.aside
          className="ox-cast-mb-copy"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.16, ease: 'easeOut' }}
        >
          <p>
            Swahili for the fierce one. Across the forehead of an adult Cape
            buffalo bull, both horn bases fuse into a single helmet of solid
            bone-hard keratin before flaring outward and upward like steel hooks.
          </p>
        </motion.aside>
      </header>

      <figure className="ox-cast-mb-stage">
        <svg
          className="ox-cast-mb-svg"
          viewBox="0 0 1160 560"
          fill="none"
          aria-hidden="true"
          focusable="false"
          preserveAspectRatio="xMidYMax meet"
        >
          <circle
            className="ox-cast-mb-sun-ring"
            cx="575"
            cy="332"
            r="268"
            fill="#FBF3DC"
            opacity="0.34"
          />
          <circle cx="575" cy="332" r="230" fill="#FBF3DC" />

          <g fill="#9F3B1A" opacity="0.68">
            <path d="M 104 426 L 116 322 L 128 426 Z" />
            <path d="M 58 326 Q 116 294 180 324 L 154 334 Q 116 318 82 334 Z" />
            <path d="M 1016 426 L 1026 346 L 1034 426 Z" />
            <path d="M 982 352 Q 1026 330 1074 350 L 1054 358 Q 1026 346 1000 358 Z" />
          </g>

          <g className="ox-cast-mb-dust">
            {DUST.map((d) => (
              <circle
                key={d.id}
                className={d.cls}
                cx={d.cx}
                cy={d.cy}
                r={d.r}
                fill="#FBF3DC"
                opacity="0.78"
              />
            ))}
          </g>

          <g className="ox-cast-mb-buffalo">
            <path d="M 852 246 L 884 316 L 882 396 L 866 382 L 868 318 L 838 258 Z" fill="#1E1918" />

            <polygon points="752,326 818,322 838,408 826,506 780,506 784,412 756,374" fill="#14100F" />
            <polygon points="776,496 832,496 838,518 770,518" fill="#0E0B0A" />

            <polygon points="694,328 762,328 756,418 738,520 694,520 704,420 684,368" fill="#1E1918" />
            <polygon points="694,328 724,328 720,420 708,520 694,520 704,420" fill="#322825" />
            <polygon points="688,510 744,510 748,530 682,530" fill="#0E0B0A" />

            <path d="M 526 206 L 640 186 L 762 194 L 844 226 L 870 296 L 838 378 L 748 402 L 568 394 Z" fill="#1E1918" />
            <polygon points="562,202 640,186 762,194 844,226 822,262 642,256" fill="#A65E2E" />
            <polygon points="642,256 822,262 848,314 684,326" fill="#312724" />
            <polygon points="586,324 756,320 806,368 608,388" fill="#161211" />

            <g className="ox-cast-mb-bird">
              <polygon points="702,192 722,172 744,176 734,192" fill="#E89D24" />
              <polygon points="744,176 758,174 742,184" fill="#C93F2B" />
              <polygon points="702,192 682,202 692,188" fill="#3B2B22" />
            </g>
            <g className="ox-cast-mb-bird-b">
              <polygon points="764,196 782,180 802,186 790,200" fill="#E89D24" />
              <polygon points="802,186 814,186 798,194" fill="#C93F2B" />
              <polygon points="764,196 746,206 756,192" fill="#3B2B22" />
            </g>

            <polygon points="512,338 588,334 584,424 576,522 526,522 522,424 504,368" fill="#14100F" />
            <polygon points="520,512 582,512 586,532 516,532" fill="#0E0B0A" />

            <polygon points="396,336 482,336 468,426 458,522 406,522 406,424 388,364" fill="#1E1918" />
            <polygon points="396,336 432,336 426,424 420,522 406,522 406,424" fill="#A65E2E" />
            <polygon points="400,512 464,512 468,532 396,532" fill="#0E0B0A" />

            <polygon points="366,204 510,152 634,204 648,320 568,412 424,412 346,320" fill="#1E1918" />
            <polygon points="510,152 634,204 648,320 568,412 522,392 548,258" fill="#312724" />
            <polygon points="434,198 510,152 544,234 466,282 406,254" fill="#A65E2E" />

            <polygon points="364,234 264,248 286,284 374,272" fill="#1E1918" />
            <polygon points="364,244 282,256 296,274 370,264" fill="#6F4428" />

            <polygon points="622,234 722,248 700,284 612,272" fill="#14100F" />
            <polygon points="622,244 704,256 690,274 616,264" fill="#4A3428" />

            <polygon points="384,186 602,186 588,286 544,386 442,386 398,286" fill="#1E1918" />
            <polygon points="494,186 602,186 588,286 544,386 494,386" fill="#2A2220" />
            <polygon points="402,216 494,216 488,316 436,304" fill="#A65E2E" opacity="0.52" />

            <polygon points="406,236 476,248 470,264 416,258" fill="#120E0D" />
            <polygon points="430,254 462,258 456,268 426,264" fill="#F2B824" />
            <polygon points="442,256 454,258 452,266 440,265" fill="#14100F" />

            <polygon points="580,236 510,248 516,264 570,258" fill="#120E0D" />
            <polygon points="556,254 524,258 530,268 560,264" fill="#F2B824" />
            <polygon points="544,256 532,258 534,266 546,265" fill="#14100F" />

            <polygon points="432,318 554,318 572,360 536,396 450,396 414,360" fill="#3B3E42" />
            <polygon points="442,324 544,324 554,352 432,352" fill="#636B73" />
            <polygon points="444,352 472,356 466,374 438,366" fill="#14100F" />
            <polygon points="542,352 514,356 520,374 548,366" fill="#14100F" />
            <polygon points="462,382 524,382 516,390 470,390" fill="#1E1918" />

            <path
              d="M 493 114 C 452 94 388 94 328 128 C 268 160 222 178 184 134 C 164 108 174 70 202 52 C 198 86 212 114 248 120 C 294 126 336 106 392 92 C 440 80 472 88 493 114 Z"
              fill="#262527"
            />
            <path
              d="M 493 114 C 534 94 598 94 658 128 C 718 160 764 178 802 134 C 822 108 812 70 784 52 C 788 86 774 114 738 120 C 692 126 650 106 594 92 C 546 80 514 88 493 114 Z"
              fill="#1E1D1F"
            />

            <path
              d="M 493 112 C 444 92 384 96 332 134 L 316 184 C 338 206 378 214 426 206 C 456 200 478 188 493 176 C 508 188 530 200 560 206 C 608 214 648 206 670 184 L 654 134 C 602 96 542 92 493 112 Z"
              fill="#2E3236"
            />
            <path
              d="M 493 112 C 444 92 384 96 332 134 L 328 152 C 378 122 436 118 493 136 C 550 118 608 122 658 152 L 654 134 C 602 96 542 92 493 112 Z"
              fill="#5A636B"
            />
            <path
              d="M 332 162 C 382 140 438 138 493 156 C 548 138 604 140 654 162 L 650 176 C 604 156 548 156 493 172 C 438 156 382 156 336 176 Z"
              fill="#464E54"
            />
            <path
              d="M 336 184 C 384 168 438 168 493 184 C 548 168 602 168 650 184 L 642 198 C 598 186 546 186 493 198 C 440 186 388 186 344 198 Z"
              fill="#1E1D1F"
            />

            <path
              d="M 484 114 C 446 98 388 100 330 132 C 266 164 222 176 196 140 C 218 156 254 152 316 122 C 374 92 436 86 484 114 Z"
              fill="#6C7780"
            />
            <path
              d="M 502 114 C 540 98 598 100 656 132 C 720 164 764 176 790 140 C 768 156 732 152 670 122 C 612 92 550 86 502 114 Z"
              fill="#555F67"
            />

            <path
              d="M 184 134 C 164 108 174 70 202 52 C 199 78 208 102 226 112 C 210 124 198 136 184 134 Z"
              fill="#FBF3DC"
            />
            <path
              d="M 802 134 C 822 108 812 70 784 52 C 787 78 778 102 760 112 C 776 124 788 136 802 134 Z"
              fill="#EDE2C4"
            />

            <polygon points="487,108 499,108 496,204 490,204" fill="#181515" />
          </g>

          <g className="ox-cast-mb-grass-back">
            <polygon points="0,560 18,438 42,560" fill="#3B4D25" />
            <polygon points="58,560 86,418 112,560" fill="#4E6330" />
            <polygon points="122,560 144,452 168,560" fill="#364622" />
            <polygon points="210,560 242,420 268,560" fill="#4E6330" />
            <polygon points="292,560 318,450 342,560" fill="#364622" />
            <polygon points="348,560 378,412 406,560" fill="#6B803F" />
            <polygon points="622,560 652,428 678,560" fill="#4E6330" />
            <polygon points="828,560 858,410 888,560" fill="#6B803F" />
            <polygon points="904,560 932,442 960,560" fill="#3B4D25" />
            <polygon points="984,560 1014,418 1044,560" fill="#4E6330" />
            <polygon points="1076,560 1106,434 1138,560" fill="#364622" />
          </g>

          <g className="ox-cast-mb-grass-front">
            <polygon points="164,560 190,450 218,560" fill="#6B803F" />
            <polygon points="468,560 492,448 518,560" fill="#6B803F" />
            <polygon points="586,560 612,458 636,560" fill="#3B4D25" />
            <polygon points="736,560 762,450 788,560" fill="#6B803F" />
            <polygon points="944,560 976,456 1002,560" fill="#6B803F" />
          </g>
        </svg>
      </figure>

      <footer className="ox-cast-mb-stamp">
        <span className="ox-cast-mb-stamp-top">SERENGETI SECTOR IV</span>
        <span className="ox-cast-mb-sig">SET 4 · DESIGNED BY GEMINI HELIUM</span>
      </footer>
    </main>
  )
}

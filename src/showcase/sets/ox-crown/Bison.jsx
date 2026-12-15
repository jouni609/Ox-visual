import { motion, useReducedMotion } from 'framer-motion'
import './bison.css'

export default function Bison() {
  const reduced = useReducedMotion()

  return (
    <main className="ox-crown-bison-page th-ox-crown-bison">
      <div className="ox-crown-bison-grain" aria-hidden="true" />

      <div className="ox-crown-bison-shell">
        <header className="ox-crown-bison-topbar">
          <div className="ox-crown-bison-headwrap">
            <p className="ox-crown-bison-eyebrow">PLATE 04 · BISON BISON · TALLGRASS PRAIRIE</p>
            <h1 className="ox-crown-bison-title">BISON</h1>
          </div>

          <div className="ox-crown-bison-chop" role="note">
            <span className="ox-crown-bison-chop-reg" aria-hidden="true">
              RISO 04 · 3-INK
            </span>
            <span className="ox-crown-bison-chop-sig">SET 3 · DESIGNED BY GEMINI 4 NEON</span>
          </div>
        </header>

        <figure
          className="ox-crown-bison-stage"
          aria-label="Woodcut and Risograph broadside of a shaggy American Plains bison striding across a chartreuse tallgrass prairie"
        >
          <motion.svg
            className="ox-crown-bison-svg"
            viewBox="0 0 1240 580"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle cx="480" cy="240" r="176" fill="#E44A2E" opacity="0.2" />

            <g className="ox-crown-bison-dust">
              <path
                d="M412 522 C486 490 572 498 626 526 C562 544 476 544 412 522 Z"
                fill="#E44A2E"
                opacity="0.86"
              />
              <path
                d="M826 508 C902 470 1002 478 1068 510 C1000 538 896 538 826 508 Z"
                fill="#E44A2E"
                opacity="0.82"
              />
              <path
                d="M652 516 C712 498 778 504 820 526 C766 538 702 538 652 516 Z"
                fill="#22456B"
                opacity="0.72"
              />
            </g>

            <path d="M52 536 L1196 536" stroke="#141F16" strokeWidth="6" strokeLinecap="round" />
            <path
              d="M96 552 L1144 552"
              stroke="#22456B"
              strokeWidth="3"
              strokeDasharray="18 14"
              strokeLinecap="round"
            />

            <g className="ox-crown-bison-grass">
              <path
                d="M112 536 Q102 484 84 448 M136 536 Q132 478 120 434 M160 536 Q168 492 178 458 M584 536 Q576 480 558 440 M612 536 Q616 486 632 452 M1064 536 Q1074 476 1094 432 M1098 536 Q1112 488 1132 456 M1142 536 Q1156 478 1178 446"
                fill="none"
                stroke="#22456B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="84" cy="444" r="5" fill="#E44A2E" />
              <circle cx="120" cy="430" r="4.5" fill="#E44A2E" />
              <circle cx="558" cy="436" r="5" fill="#E44A2E" />
              <circle cx="1094" cy="428" r="5" fill="#E44A2E" />
            </g>

            <g className="ox-crown-bison-body">
              <path
                d="M196 244 C156 232 134 202 152 154 C162 184 182 204 218 214 Z"
                fill="#22456B"
                stroke="#141F16"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              <path
                d="M428 386 C452 418 468 454 476 508 L508 504 C500 456 492 422 480 384 Z"
                fill="#1E3957"
              />
              <path d="M472 504 L512 498 L518 524 L468 526 Z" fill="#141F16" />

              <path
                d="M846 346 C878 394 904 422 938 486 L972 472 C944 416 922 380 902 332 Z"
                fill="#1E3957"
              />
              <path d="M934 484 L976 468 L988 492 L942 508 Z" fill="#141F16" />

              <path
                d="M1018 228 C1068 222 1108 248 1128 296 C1096 286 1072 266 1044 252 L1012 254 Z"
                fill="#141F16"
              />
              <ellipse cx="1128" cy="298" rx="18" ry="11" transform="rotate(34 1128 298)" fill="#141F16" />

              <path
                d="M256 196 C298 140 364 80 448 66 C532 52 598 114 662 162 C738 182 852 170 942 190 C1006 204 1042 246 1034 308 C1026 356 992 388 946 396 C922 430 894 468 874 514 L832 516 C842 468 852 434 858 392 C784 392 710 374 644 368 C592 406 528 424 456 418 C430 434 400 462 368 518 L324 514 C346 464 364 432 374 396 C328 394 290 382 264 358 Z"
                fill="#141F16"
              />

              <path
                d="M366 376 C352 404 342 426 334 452 C356 446 374 446 394 456 C406 430 416 408 426 382 Z"
                fill="#1C2B1E"
              />
              <path d="M318 510 L370 516 L366 538 L312 534 Z" fill="#141F16" />
              <line x1="342" y1="514" x2="338" y2="536" stroke="#CFE070" strokeWidth="2.8" />

              <path d="M826 512 L878 510 L882 536 L822 536 Z" fill="#141F16" />
              <line x1="852" y1="512" x2="852" y2="536" stroke="#CFE070" strokeWidth="2.8" />

              <path
                d="M364 114 C424 82 492 84 552 126 C600 162 636 206 654 274 C638 318 606 356 570 378 C550 356 530 356 512 384 C488 362 466 362 444 392 C420 364 394 366 370 396 C348 368 324 364 306 340 C304 252 322 154 364 114 Z"
                fill="#1C2D20"
              />

              <path
                d="M396 104 C432 88 474 92 512 114 M368 144 C416 124 472 128 528 160 M352 192 C406 168 476 174 544 212 M348 244 C408 220 480 226 558 262 M360 296 C422 272 492 278 568 308 M384 344 C440 326 498 330 564 348"
                fill="none"
                stroke="#CFE070"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M446 126 C498 140 548 176 590 228 M414 176 C472 192 528 230 578 282 M398 232 C460 248 520 280 570 326"
                fill="none"
                stroke="#22456B"
                strokeWidth="5.5"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M844 232 C906 238 958 264 982 308 M834 328 C884 326 930 334 966 354"
                fill="none"
                stroke="#CFE070"
                strokeWidth="4.2"
                strokeLinecap="round"
                opacity="0.72"
              />

              <path
                d="M276 204 C318 212 346 254 344 314 C342 368 302 404 254 412 L236 456 L216 426 L194 454 L180 416 C148 406 122 382 118 354 C114 326 130 298 156 276 C174 232 222 194 276 204 Z"
                fill="#141F16"
              />

              <path
                d="M214 226 C246 218 282 226 306 248 M194 258 C230 248 272 256 302 278 M182 290 C216 282 254 288 282 306 M192 406 L204 434 M224 406 L232 438 M252 396 L256 424"
                fill="none"
                stroke="#CFE070"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              <path
                d="M148 306 C126 318 114 344 122 368 C132 388 160 394 186 382 C200 372 202 348 192 328 C182 310 164 298 148 306 Z"
                fill="#22456B"
                stroke="#141F16"
                strokeWidth="3.5"
              />
              <ellipse cx="142" cy="348" rx="8" ry="12" transform="rotate(-16 142 348)" fill="#CFE070" />
              <ellipse cx="144" cy="349" rx="4.5" ry="7.5" transform="rotate(-16 144 349)" fill="#141F16" />

              <circle cx="222" cy="316" r="10" fill="#CFE070" />
              <circle cx="220" cy="316" r="5.5" fill="#141F16" />
              <circle cx="218" cy="314" r="2.2" fill="#E44A2E" />

              <path
                d="M278 262 C234 252 202 220 208 170 C212 146 226 134 246 130 C236 154 238 180 254 200 C268 218 288 226 310 232 C314 250 298 266 278 262 Z"
                fill="#2B352D"
                stroke="#141F16"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M282 246 C248 234 226 208 226 174 C226 160 230 150 238 142"
                fill="none"
                stroke="#E7F3A0"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </g>
          </motion.svg>
        </figure>

        <footer className="ox-crown-bison-footer">
          <p className="ox-crown-bison-copy">
            Thirty million once shaped the tallgrass horizon. Every wallow holds rainwater for amphibians; every hoofprint presses native bluestem seed back into living sod.
          </p>
        </footer>
      </div>
    </main>
  )
}

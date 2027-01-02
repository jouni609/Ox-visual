import { useState } from 'react'
import './still-bell.css'

export default function StillBell() {
  const [ringing, setRinging] = useState(false)

  return (
    <main className={`th-ox-claim-stillbell${ringing ? ' ox-claim-sb-ringing' : ''}`}>
      <div className="ox-claim-sb-frame">
        <header className="ox-claim-sb-header">
          <p className="ox-claim-sb-kicker" lang="de">BERNER OBERLAND · SCHERENSCHNITT 1905</p>
          <h1 className="ox-claim-sb-title">Still Bell</h1>
        </header>

        <figure className="ox-claim-sb-stage">
          <div className="ox-claim-sb-canvas-box">
          <svg className="ox-claim-sb-svg" viewBox="0 0 1120 660" aria-hidden="true">
            <defs>
              <linearGradient id="ox-claim-sb-brass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f2dc90" />
                <stop offset="48%" stopColor="#c89636" />
                <stop offset="100%" stopColor="#7a5315" />
              </linearGradient>
              <linearGradient id="ox-claim-sb-brass-dark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#694511" />
                <stop offset="100%" stopColor="#3b2408" />
              </linearGradient>
            </defs>

            <g id="ox-claim-sb-alpine-backdrop" fill="#171514">
              <path d="M 32 582 L 32 254 L 106 162 L 154 218 L 234 92 L 314 198 L 382 140 L 456 226 L 548 82 L 642 204 L 732 132 L 828 214 L 916 106 L 1004 202 L 1088 150 L 1088 582 Z" fill="#e8dec9" />
              <path d="M 234 92 L 266 156 L 240 144 L 222 162 L 204 142 Z M 548 82 L 584 152 L 556 138 L 538 158 L 516 136 Z M 916 106 L 948 164 L 924 152 L 906 168 L 888 148 Z" fill="#fbf6ea" />

              <g id="ox-claim-sb-spruce-right">
                <path d="M 974 562 L 974 174 L 934 252 L 958 252 L 918 334 L 948 334 L 904 426 L 944 426 L 896 520 L 964 520 L 964 562 Z" />
                <path d="M 974 174 L 1014 252 L 990 252 L 1030 334 L 1000 334 L 1044 426 L 1004 426 L 1052 520 L 984 520 L 984 562 Z" />
                <path d="M 1054 562 L 1054 270 L 1026 334 L 1044 334 L 1016 408 L 1038 408 L 1010 492 L 1046 492 L 1046 562 Z" />
                <path d="M 1054 270 L 1082 334 L 1064 334 L 1090 408 L 1068 408 L 1094 492 L 1062 492 L 1062 562 Z" />
              </g>

              <g id="ox-claim-sb-spruce-left">
                <path d="M 76 562 L 76 196 L 44 268 L 64 268 L 32 346 L 56 346 L 26 434 L 62 434 L 22 522 L 68 522 L 68 562 Z" />
                <path d="M 76 196 L 108 268 L 88 268 L 120 346 L 96 346 L 126 434 L 90 434 L 130 522 L 84 522 L 84 562 Z" />
              </g>

              <g id="ox-claim-sb-open-gate">
                <rect x="134" y="388" width="16" height="176" rx="2" />
                <rect x="218" y="370" width="14" height="176" rx="2" transform="skewY(-14)" />
                <path d="M 142 422 L 236 392 L 236 406 L 142 436 Z" />
                <path d="M 142 468 L 236 438 L 236 452 L 142 482 Z" />
                <path d="M 142 514 L 236 484 L 236 498 L 142 528 Z" />
                <path d="M 142 428 L 230 492 L 220 500 L 142 442 Z" />
              </g>

              <path d="M 22 558 C 196 544, 384 548, 568 554 C 760 560, 932 548, 1098 558 L 1098 616 L 22 616 Z" />

              <g fill="#f6efe0">
                <circle cx="152" cy="588" r="5" />
                <circle cx="242" cy="586" r="6" />
                <circle cx="336" cy="588" r="5" />
                <circle cx="432" cy="586" r="6" />
                <circle cx="560" cy="588" r="7" />
                <circle cx="688" cy="586" r="6" />
                <circle cx="784" cy="588" r="5" />
                <circle cx="878" cy="586" r="6" />
                <circle cx="968" cy="588" r="5" />
                <path d="M 480 588 C 504 574, 530 574, 548 588 C 530 602, 504 602, 480 588 Z M 640 588 C 616 574, 590 574, 572 588 C 590 602, 616 602, 640 588 Z" />
              </g>
            </g>

            <g id="ox-claim-sb-cow" transform="translate(244 106) scale(1.12)">
              <g id="ox-claim-sb-far-legs" fill="#171514">
                <path d="M 314 256 C 320 290, 322 316, 318 338 C 314 362, 312 384, 310 400 L 292 414 L 324 416 L 330 398 C 334 378, 338 356, 340 336 C 340 310, 338 286, 336 264 Z" />
                <path d="M 454 272 C 464 298, 470 320, 468 340 C 464 362, 462 382, 460 400 L 444 416 L 476 416 L 482 396 C 486 376, 492 356, 494 336 C 490 312, 486 290, 482 272 Z" />
              </g>

              <g id="ox-claim-sb-tail">
                <path d="M 552 182 C 574 198, 582 264, 586 328" fill="none" stroke="#171514" strokeWidth="7" strokeLinecap="round" />
                <path d="M 586 320 C 602 338, 604 364, 586 382 C 570 368, 570 340, 584 320 Z" fill="#171514" />
                <path d="M 586 334 C 590 348, 590 360, 586 372" fill="none" stroke="#f6efe0" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              <g id="ox-claim-sb-body" fill="#171514">
                <path d="M 222 168 C 246 138, 278 128, 318 134 C 374 140, 448 136, 500 142 C 538 146, 562 176, 558 218 C 554 256, 532 282, 500 292 L 494 296 C 486 322, 468 334, 444 332 C 428 330, 416 318, 412 300 C 358 304, 298 298, 254 282 C 222 268, 204 232, 222 168 Z" />
                <path d="M 436 326 L 432 342 M 454 329 L 452 344 M 472 326 L 474 340" stroke="#171514" strokeWidth="5.2" strokeLinecap="round" />
                <path className="ox-claim-sb-tiptoe" d="M 264 252 C 234 264, 206 286, 188 314 C 178 328, 182 342, 196 352 L 214 366 L 204 388 L 234 378 L 234 358 L 212 328 C 232 308, 256 290, 290 274 Z" />
                <path d="M 496 246 C 522 248, 540 270, 538 302 L 546 346 L 532 402 L 508 418 L 544 418 L 552 400 L 566 344 C 558 308, 548 274, 536 246 Z" />

                <path d="M 124 120 C 150 106, 194 106, 220 122 C 234 140, 236 164, 228 190 C 220 216, 210 238, 200 254 C 190 270, 174 274, 158 272 C 142 270, 130 260, 124 244 C 116 222, 108 196, 104 170 C 102 148, 110 130, 124 120 Z" />
                <path d="M 128 130 C 98 124, 78 106, 68 68 C 84 92, 104 104, 132 110 Z" />
                <path d="M 212 130 C 242 124, 262 104, 272 66 C 256 92, 236 104, 208 110 Z" />
                <path className="ox-claim-sb-ear-left" d="M 112 150 C 84 142, 62 150, 52 164 C 70 174, 94 174, 114 162 Z" />
                <path className="ox-claim-sb-ear-right" d="M 224 150 C 252 142, 274 150, 284 164 C 266 174, 242 174, 222 162 Z" />
              </g>

              <g id="ox-claim-sb-cutouts" fill="#f6efe0">
                <path d="M 128 170 C 136 164, 146 166, 152 172 C 144 178, 134 178, 128 170 Z" />
                <circle cx={ringing ? 140 : 144} cy="171" r={ringing ? 3.8 : 3.4} fill="#171514" />
                <path d="M 186 170 C 194 164, 204 164, 212 170 C 204 176, 194 176, 186 170 Z" />
                <circle cx={ringing ? 198 : 202} cy="170" r={ringing ? 3.8 : 3.4} fill="#171514" />

                <ellipse cx="150" cy="244" rx="6.5" ry="4" transform="rotate(-18 150 244)" />
                <ellipse cx="182" cy="244" rx="6.5" ry="4" transform="rotate(18 182 244)" />
                <path d="M 154 258 C 162 262, 172 262, 180 258" fill="none" stroke="#f6efe0" strokeWidth="2" strokeLinecap="round" />

                <path d="M 156 126 C 164 136, 174 136, 182 126 C 172 130, 164 130, 156 126 Z" />
                <path d="M 102 158 C 86 154, 72 158, 64 164 C 78 166, 90 164, 102 158 Z" />
                <path d="M 234 158 C 250 154, 264 158, 272 164 C 258 166, 246 164, 234 158 Z" />

                <path d="M 216 374 L 220 384" stroke="#f6efe0" strokeWidth="1.8" />

                <g fill="none" stroke="#f6efe0" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M 320 218 C 346 186, 384 174, 412 174 C 440 174, 478 186, 504 218" strokeWidth="2.4" />
                  <path d="M 332 238 C 356 260, 384 268, 412 268 C 440 268, 468 260, 492 238" strokeWidth="2.2" />
                  <path d="M 412 184 L 412 256" strokeWidth="2" />
                  <path d="M 412 220 C 394 202, 376 196, 362 204 C 378 214, 394 218, 412 220 Z" fill="#f6efe0" />
                  <path d="M 412 220 C 430 202, 448 196, 462 204 C 446 214, 430 218, 412 220 Z" fill="#f6efe0" />
                  <path d="M 412 222 C 396 238, 378 244, 366 236 C 380 228, 396 224, 412 222 Z" fill="#f6efe0" />
                  <path d="M 412 222 C 428 238, 446 244, 458 236 C 444 228, 428 224, 412 222 Z" fill="#f6efe0" />
                  <circle cx="412" cy="174" r="5" fill="#f6efe0" />
                  <circle cx="384" cy="182" r="3" fill="#f6efe0" />
                  <circle cx="440" cy="182" r="3" fill="#f6efe0" />
                  <circle cx="352" cy="220" r="3.5" fill="#f6efe0" />
                  <circle cx="472" cy="220" r="3.5" fill="#f6efe0" />
                  <path d="M 304 166 C 316 158, 330 162, 336 172 M 488 172 C 494 162, 508 158, 520 166" strokeWidth="2" />
                  <path d="M 378 256 C 390 250, 400 252, 412 258 C 424 252, 434 250, 446 256" strokeWidth="1.8" />
                </g>
              </g>

              <g id="ox-claim-sb-strap">
                <path d="M 226 172 C 246 198, 266 220, 290 238 L 270 256 C 246 238, 226 214, 210 188 Z" fill="#8f2d22" stroke="#171514" strokeWidth="2.4" />
                <path d="M 226 194 L 236 204 M 242 212 L 252 222 M 258 230 L 268 240" stroke="#f2dc90" strokeWidth="2.8" strokeLinecap="round" />
              </g>

              <g className="ox-claim-sb-bell-assembly">
                {ringing && (
                  <g className="ox-claim-sb-chimes" fill="none" stroke="#b37f1c" strokeWidth="2.6" strokeLinecap="round">
                    <path d="M 196 292 C 184 304, 184 322, 196 336" />
                    <path d="M 180 282 C 164 302, 164 328, 180 348" opacity="0.65" />
                    <path d="M 314 292 C 326 304, 326 322, 314 336" />
                    <path d="M 330 282 C 346 302, 346 328, 330 348" opacity="0.65" />
                  </g>
                )}

                <rect x="240" y="242" width="30" height="14" rx="4" fill="#c89636" stroke="#171514" strokeWidth="2.2" />
                <path d="M 226 256 L 284 256 L 296 324 C 272 332, 238 332, 214 324 Z" fill="url(#ox-claim-sb-brass)" stroke="#171514" strokeWidth="2.6" strokeLinejoin="round" />
                <path d="M 234 268 L 276 268 M 226 308 C 246 314, 264 314, 284 308" fill="none" stroke="#694511" strokeWidth="2" strokeLinecap="round" />
                <path d="M 255 274 L 255 302 M 244 288 L 266 288" stroke="#fff3c4" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
                <ellipse cx="255" cy="324" rx="40" ry="8" fill="url(#ox-claim-sb-brass-dark)" stroke="#171514" strokeWidth="2.2" />

                {ringing && (
                  <g className="ox-claim-sb-clapper">
                    <line x1="255" y1="316" x2="270" y2="350" stroke="#42290a" strokeWidth="4.5" strokeLinecap="round" />
                    <circle cx="272" cy="354" r="9.5" fill="#c89636" stroke="#171514" strokeWidth="2.2" />
                  </g>
                )}

                <g className="ox-claim-sb-bouquet">
                  <path d="M 232 322 C 222 336, 216 348, 210 354 M 246 324 C 242 340, 240 352, 238 360 M 262 324 C 266 342, 270 354, 276 362 M 276 322 C 286 334, 294 344, 302 348" stroke="#366335" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                  <path d="M 228 332 C 218 330, 210 336, 212 342 C 220 342, 228 338, 228 332 Z" fill="#467a42" />
                  <path d="M 282 330 C 292 328, 300 334, 298 340 C 290 340, 282 336, 282 330 Z" fill="#467a42" />

                  <g transform="translate(236 344)">
                    <circle cx="0" cy="-6" r="4" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="6" cy="-2" r="4" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="3.6" cy="5.2" r="4" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="-3.6" cy="5.2" r="4" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="-6" cy="-2" r="4" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="0" cy="0" r="3.6" fill="#e5a929" />
                  </g>
                  <g transform="translate(258 350)">
                    <circle cx="0" cy="-6.4" r="4.2" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="6.2" cy="-2" r="4.2" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="3.8" cy="5.4" r="4.2" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="-3.8" cy="5.4" r="4.2" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="-6.2" cy="-2" r="4.2" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="0" cy="0" r="3.8" fill="#e5a929" />
                  </g>
                  <g transform="translate(280 342)">
                    <circle cx="0" cy="-5.6" r="3.8" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="5.4" cy="-1.8" r="3.8" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="3.4" cy="4.8" r="3.8" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="-3.4" cy="4.8" r="3.8" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="-5.4" cy="-1.8" r="3.8" fill="#fffdf7" stroke="#171514" strokeWidth="0.9" />
                    <circle cx="0" cy="0" r="3.4" fill="#e5a929" />
                  </g>
                </g>
              </g>
            </g>
          </svg>

          <button
            type="button"
            className="ox-claim-sb-bell-btn"
            aria-pressed={ringing}
            aria-label={ringing ? 'Tuck wildflowers back into the brass cowbell' : 'Pull wildflowers from the brass cowbell'}
            onClick={() => setRinging((prev) => !prev)}
          />
          </div>
        </figure>

        <footer className="ox-claim-sb-footer">
          <p className="ox-claim-sb-place" lang="de">SIMMENTAL · ALPWEIDE NO. 12</p>
          <p className="ox-claim-sb-sig">SET 17 · DESIGNED BY GEMINI NEON</p>
        </footer>
      </div>
    </main>
  )
}

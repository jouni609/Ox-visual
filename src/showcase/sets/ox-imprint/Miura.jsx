import { motion, useReducedMotion } from 'framer-motion'
import './miura.css'

const DUST_CLOUDS = [
  { id: 'd1', cx: 344, cy: 562, r: 22, dx: 26, dy: -16, delay: 0 },
  { id: 'd2', cx: 408, cy: 582, r: 16, dx: 34, dy: -22, delay: 0.9 },
  { id: 'd3', cx: 472, cy: 576, r: 13, dx: 28, dy: -18, delay: 1.7 },
  { id: 'd4', cx: 882, cy: 548, r: 18, dx: 36, dy: -20, delay: 0.5 },
  { id: 'd5', cx: 938, cy: 526, r: 12, dx: 26, dy: -14, delay: 1.4 },
]

export default function Miura() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <main className="th-ox-imprint-miura ox-imprint-miura-root">
      <div className="ox-imprint-miura-backdrop" aria-hidden="true">
        <div className="ox-imprint-miura-canopy" />
        <div className="ox-imprint-miura-sand-ring" />
        <div className="ox-imprint-miura-shadow-band" />
      </div>

      <div className="ox-imprint-miura-stage">
        <header className="ox-imprint-miura-topbar">
          <div className="ox-imprint-miura-title-block">
            <p className="ox-imprint-miura-kicker">
              <span lang="es">TORO DE LIDIA</span> &middot; ANDALUSIA
            </p>
            <h1 className="ox-imprint-miura-title">MIURA</h1>
          </div>

          <aside className="ox-imprint-miura-stamp" aria-label="Edition imprint">
            <span className="ox-imprint-miura-stamp-top">LITOGRAF&Iacute;A &middot; NO. 02</span>
            <span className="ox-imprint-miura-stamp-main">SET 4 &middot; DESIGNED BY GEMINI 4 NEON</span>
          </aside>
        </header>

        <figure className="ox-imprint-miura-arena">
          <motion.svg
            className="ox-imprint-miura-svg"
            viewBox="0 0 1080 640"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: [0.16, 1, 0.3, 1] }}
          >
            <defs>
              <filter id="ox-imprint-miura-grain" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
              </filter>
            </defs>

            <circle cx="308" cy="272" r="206" fill="#C92D1E" />
            <circle cx="308" cy="272" r="186" fill="none" stroke="#FAF2E4" strokeWidth="4" opacity="0.52" />

            <ellipse cx="566" cy="586" rx="390" ry="38" fill="#E09B26" opacity="0.52" />
            <polygon
              points="182,572 462,550 924,562 794,610 254,606"
              fill="#1F3361"
              opacity="0.94"
            />

            <g className="ox-imprint-miura-bull">
              <g className="ox-imprint-miura-tail">
                <path
                  d="M 836 258
                     C 898 250 944 268 972 308
                     C 988 330 980 356 960 364
                     C 954 342 946 318 922 296
                     C 898 274 868 276 832 280 Z"
                  fill="#16141A"
                />
                <path
                  d="M 964 316 C 988 334 996 364 984 388 C 964 374 950 350 956 322 Z"
                  fill="#23396B"
                />
                <path
                  d="M 968 326 C 982 344 984 366 974 382 C 960 370 954 348 962 328 Z"
                  fill="#16141A"
                />
              </g>

              <path
                d="M 792 332 L 870 436 L 930 538 L 892 552 L 826 446 L 758 372 Z"
                fill="#23396B"
              />
              <polygon points="892,538 932,534 944,558 896,558" fill="#16141A" />

              <path
                d="M 358 394 L 306 474 L 348 534 L 318 548 L 266 478 L 314 386 Z"
                fill="#23396B"
              />
              <polygon points="314,536 348,528 340,554 300,552" fill="#16141A" />

              <path
                d="M 304 238
                   C 348 188 412 146 488 148
                   C 552 150 616 196 688 206
                   C 754 214 824 222 854 268
                   C 876 302 868 362 842 406
                   L 794 468
                   L 788 578
                   L 752 578
                   L 744 452
                   L 712 396
                   C 656 410 572 426 482 434
                   L 462 508
                   L 440 582
                   L 402 582
                   L 408 494
                   L 382 426
                   C 340 416 306 392 290 364
                   Z"
                fill="#16141A"
              />

              <path
                d="M 314 234
                   C 360 184 422 146 492 148
                   C 548 150 606 188 666 204
                   C 608 214 548 196 492 192
                   C 424 188 366 220 326 256 Z"
                fill="#F2B84B"
              />

              <path
                d="M 650 206
                   C 716 210 784 218 828 248
                   C 782 246 724 234 654 226 Z"
                fill="#E87C38"
              />

              <path
                d="M 382 262
                   C 432 214 504 204 568 232
                   C 602 252 608 318 574 368
                   C 526 394 446 398 394 366
                   C 364 338 360 288 382 262 Z"
                fill="#292634"
              />

              <path
                d="M 678 258
                   C 740 248 808 268 838 316
                   C 844 358 818 408 776 446
                   L 746 394
                   C 712 372 678 326 678 258 Z"
                fill="#2A2736"
              />

              <path
                d="M 488 378
                   C 556 382 642 366 712 346
                   L 718 396
                   C 654 416 566 430 482 434 Z"
                fill="#23396B"
              />

              <path
                d="M 402 494 L 444 484 L 438 566 L 404 566 Z"
                fill="#2B2938"
              />
              <polygon points="396,564 442,564 448,588 388,588" fill="#16141A" />
              <polygon points="748,562 790,562 796,584 742,584" fill="#16141A" />

              <path
                d="M 332 374
                   C 356 410 386 436 422 444
                   L 446 404
                   C 406 394 374 374 348 348 Z"
                fill="#23396B"
              />

              <path
                d="M 254 274
                   C 192 262 134 228 96 168
                   C 134 202 186 226 266 238 Z"
                fill="#E8D8B8"
              />
              <path
                d="M 96 168 C 114 192 130 206 146 216 L 130 232 C 110 212 100 190 96 168 Z"
                fill="#16141A"
              />

              <path
                d="M 262 246
                   C 296 232 332 238 352 262
                   C 366 296 354 344 326 376
                   C 298 402 254 414 216 420
                   C 188 422 174 402 180 376
                   C 192 344 222 292 262 246 Z"
                fill="#16141A"
              />

              <path
                d="M 266 250
                   C 296 240 326 248 338 272
                   C 320 296 294 316 266 326
                   C 242 308 244 272 266 250 Z"
                fill="#2F2C3B"
              />

              <path
                d="M 184 374
                   C 198 362 222 364 236 382
                   C 242 398 232 416 212 420
                   C 188 422 174 402 184 374 Z"
                fill="#23396B"
              />
              <ellipse cx="204" cy="394" rx="8" ry="5.5" transform="rotate(-24 204 394)" fill="#16141A" />
              <path d="M 192 406 C 204 414 220 412 230 404 L 226 410 C 214 418 198 418 190 410 Z" fill="#FAF2E4" />

              <polygon points="248,318 276,308 270,326 244,328" fill="#FAF2E4" />
              <circle cx="258" cy="319" r="5" fill="#16141A" />
              <polygon points="240,308 282,296 278,308 244,316" fill="#F2B84B" />

              <path
                d="M 334 268 C 368 254 402 258 424 274 C 398 294 364 298 336 288 Z"
                fill="#16141A"
              />
              <path
                d="M 346 274 C 370 266 392 268 406 276 C 388 286 364 286 346 282 Z"
                fill="#F2B84B"
                opacity="0.82"
              />

              <path
                d="M 326 270
                   C 266 268 214 236 180 182
                   C 168 160 174 136 198 118
                   C 192 152 212 186 246 208
                   C 276 226 306 232 332 238 Z"
                fill="#FAF2E4"
              />
              <path
                d="M 326 270
                   C 278 268 234 246 200 206
                   C 228 224 260 238 296 246
                   L 328 252 Z"
                fill="#D6C098"
              />
              <path
                d="M 198 118
                   C 174 136 168 160 180 182
                   L 202 172
                   C 192 154 192 134 198 118 Z"
                fill="#16141A"
              />
            </g>

            {DUST_CLOUDS.map((cloud) => (
              <motion.circle
                key={cloud.id}
                cx={cloud.cx}
                cy={cloud.cy}
                r={cloud.r}
                fill="#FAF2E4"
                initial={{ opacity: 0.14, x: 0, y: 0, scale: 0.7 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.34, x: 0, y: 0, scale: 1 }
                    : {
                        opacity: [0.12, 0.56, 0],
                        x: [0, cloud.dx],
                        y: [0, cloud.dy],
                        scale: [0.75, 1.35],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 2.8,
                        repeat: Infinity,
                        ease: 'easeOut',
                        delay: cloud.delay,
                      }
                }
              />
            ))}

            <rect
              x="0"
              y="0"
              width="1080"
              height="640"
              filter="url(#ox-imprint-miura-grain)"
              opacity="0.05"
              pointerEvents="none"
            />
          </motion.svg>
        </figure>

        <footer className="ox-imprint-miura-footer">
          <p className="ox-imprint-miura-copy">
            Born on the sunlit plains of Lora del R&iacute;o, the Miura bull carries all its thunder in the
            <span lang="es"> morrillo</span> &mdash; a coiled ridge of neck and shoulder built to wheel on a single
            hoofprint of sand.
          </p>
        </footer>
      </div>
    </main>
  )
}

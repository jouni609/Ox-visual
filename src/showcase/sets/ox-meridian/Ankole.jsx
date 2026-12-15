import { useState } from 'react'
import { motion } from 'framer-motion'
import './ankole.css'

const MODES = [
  { id: 'portrait', label: 'Regal Portrait' },
  { id: 'cutaway', label: 'Vascular Cutaway' },
  { id: 'thermal', label: 'Thermal Flow' },
]

export default function Ankole() {
  const [mode, setMode] = useState('portrait')
  const [ambientTemp, setAmbientTemp] = useState(36)

  const tempNorm = (ambientTemp - 24) / (42 - 24)
  const hornSurfaceTemp = (ambientTemp - 2.4 - tempNorm * 1.8).toFixed(1)
  const dissipationWatts = Math.round(48 + tempNorm * 96)
  const flowSpeed = (3.4 - tempNorm * 1.7).toFixed(2)

  return (
    <main className="th-ox-meridian-ankole ox-meridian-ankole-root">
      <div className="ox-meridian-ankole-grid">
        <section className="ox-meridian-ankole-editorial">
          <div className="ox-meridian-ankole-imigongo" aria-hidden="true" />
          <p className="ox-meridian-ankole-eyebrow">
            EAST AFRICAN ROYAL HERD · <span lang="la">Bos taurus africanus</span>
          </p>
          <motion.h1
            className="ox-meridian-ankole-title"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            ANKOLE
          </motion.h1>
          <p className="ox-meridian-ankole-lead">
            Known as the Cattle of Kings across Rwanda, Uganda, and Burundi, the Ankole-Watusi
            carries horns spanning over two meters tip to tip. Far from dead weight, their porous
            honeycomb core circulates blood near the keratin shell to radiate equatorial heat before
            returning cooled blood to the head.
          </p>

          <div className="ox-meridian-ankole-controls">
            <div className="ox-meridian-ankole-modes" role="group" aria-label="Horn inspection mode">
              {MODES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ox-meridian-ankole-mode-btn ${mode === item.id ? 'is-active' : ''}`}
                  aria-pressed={mode === item.id}
                  onClick={() => setMode(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="ox-meridian-ankole-slider">
              <label htmlFor="ox-meridian-ankole-temp" className="ox-meridian-ankole-slider-label">
                <span>Equatorial Sun Load</span>
                <strong>{ambientTemp} °C</strong>
              </label>
              <input
                id="ox-meridian-ankole-temp"
                type="range"
                min="24"
                max="42"
                step="1"
                value={ambientTemp}
                onChange={(e) => setAmbientTemp(Number(e.target.value))}
                className="ox-meridian-ankole-range"
              />
            </div>
          </div>

          <dl className="ox-meridian-ankole-stats">
            <div>
              <dt>Horn Span</dt>
              <dd>2.14 m</dd>
            </div>
            <div>
              <dt>Return Blood Drop</dt>
              <dd>{hornSurfaceTemp} °C</dd>
            </div>
            <div>
              <dt>Heat Shed</dt>
              <dd>{dissipationWatts} W</dd>
            </div>
          </dl>

          <div className="ox-meridian-ankole-seal">
            <span className="ox-meridian-ankole-seal-diamond" aria-hidden="true" />
            <span>SET 3 · DESIGNED BY GEMINI 4 NEON</span>
          </div>
        </section>

        <section className="ox-meridian-ankole-stage" aria-label="Ankole-Watusi horn anatomy illustration">
          <div className="ox-meridian-ankole-frame">
            <svg
              className="ox-meridian-ankole-svg"
              viewBox="0 0 820 680"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ox-meridian-ankole-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#171C2B" />
                  <stop offset="68%" stopColor="#232B40" />
                  <stop offset="100%" stopColor="#2F374E" />
                </linearGradient>
                <linearGradient id="ox-meridian-ankole-horn-l" x1="1" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#E6D5B4" />
                  <stop offset="48%" stopColor="#FAF4E6" />
                  <stop offset="86%" stopColor="#EFE4CC" />
                  <stop offset="100%" stopColor="#5C4938" />
                </linearGradient>
                <linearGradient id="ox-meridian-ankole-horn-r" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#E6D5B4" />
                  <stop offset="48%" stopColor="#FAF4E6" />
                  <stop offset="86%" stopColor="#EFE4CC" />
                  <stop offset="100%" stopColor="#5C4938" />
                </linearGradient>
                <linearGradient id="ox-meridian-ankole-coat" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8C2B22" />
                  <stop offset="55%" stopColor="#6E1F1A" />
                  <stop offset="100%" stopColor="#461210" />
                </linearGradient>
                <pattern
                  id="ox-meridian-ankole-honeycomb"
                  width="14"
                  height="14"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M7 1 L13 4.5 L13 9.5 L7 13 L1 9.5 L1 4.5 Z"
                    fill="none"
                    stroke="#B78A5B"
                    strokeWidth="1.2"
                    opacity="0.72"
                  />
                </pattern>
                <clipPath id="ox-meridian-ankole-clip-l">
                  <path d="M294 272 C226 266, 152 222, 118 148 C98 102, 102 64, 128 42 C136 36, 144 42, 140 52 C132 76, 140 112, 166 148 C198 190, 250 218, 306 232 Z" />
                </clipPath>
                <clipPath id="ox-meridian-ankole-clip-r">
                  <path d="M372 272 C448 264, 544 222, 608 148 C646 102, 660 60, 646 36 C640 26, 628 30, 626 42 C622 72, 600 114, 560 152 C510 198, 444 222, 366 234 Z" />
                </clipPath>
              </defs>

              <rect x="0" y="0" width="820" height="472" fill="url(#ox-meridian-ankole-sky)" />
              <rect x="0" y="472" width="820" height="208" fill="#DFBE71" />
              <line x1="0" y1="472" x2="820" y2="472" stroke="#1D2333" strokeWidth="4" />

              <circle
                cx="640"
                cy="118"
                r={46 + tempNorm * 18}
                fill="#E8A942"
                opacity={0.18 + tempNorm * 0.2}
              />
              <circle cx="640" cy="118" r="34" fill="#F2C864" opacity="0.92" />

              <ellipse cx="456" cy="596" rx="228" ry="22" fill="#1D2333" opacity="0.18" />

              <path
                d="M652 384 C682 400, 696 446, 690 510 C688 524, 676 534, 670 522 C666 510, 676 472, 666 428 Z"
                fill="#3E110F"
              />
              <path
                d="M680 508 C692 522, 692 544, 676 554 C664 544, 666 522, 680 508 Z"
                fill="#1D1211"
              />

              <path
                d="M402 456 L426 456 L418 576 L402 576 Z"
                fill="#4D1512"
              />
              <path
                d="M578 446 L608 446 L620 574 L598 574 Z"
                fill="#4D1512"
              />

              <path
                d="M352 328 C392 288, 434 274, 466 286 C498 298, 538 318, 594 316 C640 314, 668 336, 670 378 C672 426, 650 470, 610 478 C554 488, 456 490, 392 478 C354 470, 336 436, 338 394 Z"
                fill="url(#ox-meridian-ankole-coat)"
                stroke="#23100E"
                strokeWidth="3"
              />
              <path
                d="M356 326 C394 288, 434 276, 466 288 C498 300, 538 320, 594 318 C634 316, 660 334, 666 368"
                fill="none"
                stroke="#F2C864"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.88"
              />

              <path
                d="M362 448 L398 448 L392 590 L366 590 Z"
                fill="#631B17"
                stroke="#23100E"
                strokeWidth="2.5"
              />
              <path
                d="M614 432 L648 432 L654 588 L628 588 Z"
                fill="#631B17"
                stroke="#23100E"
                strokeWidth="2.5"
              />

              <rect x="364" y="582" width="30" height="12" rx="3" fill="#1D1412" />
              <rect x="400" y="570" width="22" height="10" rx="2" fill="#1D1412" />
              <rect x="596" y="568" width="24" height="10" rx="2" fill="#1D1412" />
              <rect x="626" y="580" width="30" height="12" rx="3" fill="#1D1412" />

              <path
                d="M322 396 C322 446, 336 496, 362 508 C382 516, 396 494, 392 464 C388 432, 376 410, 366 392 Z"
                fill="#7D231D"
                stroke="#23100E"
                strokeWidth="2.5"
              />

              <path
                d="M294 272 C226 266, 152 222, 118 148 C98 102, 102 64, 128 42 C136 36, 144 42, 140 52 C132 76, 140 112, 166 148 C198 190, 250 218, 306 232 Z"
                fill="url(#ox-meridian-ankole-horn-l)"
                stroke="#23100E"
                strokeWidth="3.5"
              />
              <path
                d="M372 272 C448 264, 544 222, 608 148 C646 102, 660 60, 646 36 C640 26, 628 30, 626 42 C622 72, 600 114, 560 152 C510 198, 444 222, 366 234 Z"
                fill="url(#ox-meridian-ankole-horn-r)"
                stroke="#23100E"
                strokeWidth="3.5"
              />

              {mode === 'portrait' && (
                <g stroke="#B8A382" strokeWidth="2.2" fill="none" opacity="0.72">
                  <path d="M274 266 C272 248, 276 236, 286 228" />
                  <path d="M250 258 C248 240, 254 226, 266 218" />
                  <path d="M226 244 C226 226, 234 214, 246 206" />
                  <path d="M394 266 C396 248, 392 236, 382 228" />
                  <path d="M420 258 C422 240, 416 226, 404 218" />
                  <path d="M448 246 C448 228, 440 216, 428 208" />
                </g>
              )}

              {(mode === 'cutaway' || mode === 'thermal') && (
                <g>
                  <g clipPath="url(#ox-meridian-ankole-clip-l)">
                    <rect
                      x="92"
                      y="32"
                      width="225"
                      height="250"
                      fill={mode === 'thermal' ? '#331A22' : '#4E2A22'}
                      opacity="0.88"
                    />
                    <rect
                      x="92"
                      y="32"
                      width="225"
                      height="250"
                      fill="url(#ox-meridian-ankole-honeycomb)"
                    />
                    <path
                      d="M300 256 C236 242, 174 198, 140 132 C126 102, 122 76, 132 54"
                      fill="none"
                      stroke="#E05328"
                      strokeWidth="5"
                      strokeDasharray={mode === 'thermal' ? '12 10' : 'none'}
                      className={mode === 'thermal' ? 'ox-meridian-ankole-flow-up' : ''}
                      style={{ animationDuration: `${flowSpeed}s` }}
                    />
                    <path
                      d="M138 64 C132 96, 144 134, 172 170 C206 212, 254 234, 304 242"
                      fill="none"
                      stroke="#4AA3DF"
                      strokeWidth="4"
                      strokeDasharray={mode === 'thermal' ? '10 10' : 'none'}
                      className={mode === 'thermal' ? 'ox-meridian-ankole-flow-down' : ''}
                      style={{ animationDuration: `${flowSpeed}s` }}
                    />
                  </g>

                  <g clipPath="url(#ox-meridian-ankole-clip-r)">
                    <rect
                      x="360"
                      y="24"
                      width="304"
                      height="256"
                      fill={mode === 'thermal' ? '#331A22' : '#4E2A22'}
                      opacity="0.88"
                    />
                    <rect
                      x="360"
                      y="24"
                      width="304"
                      height="256"
                      fill="url(#ox-meridian-ankole-honeycomb)"
                    />
                    <path
                      d="M372 256 C446 242, 534 202, 590 134 C622 96, 636 66, 636 44"
                      fill="none"
                      stroke="#E05328"
                      strokeWidth="5"
                      strokeDasharray={mode === 'thermal' ? '12 10' : 'none'}
                      className={mode === 'thermal' ? 'ox-meridian-ankole-flow-up' : ''}
                      style={{ animationDuration: `${flowSpeed}s` }}
                    />
                    <path
                      d="M626 56 C618 90, 594 130, 554 168 C506 210, 444 234, 370 242"
                      fill="none"
                      stroke="#4AA3DF"
                      strokeWidth="4"
                      strokeDasharray={mode === 'thermal' ? '10 10' : 'none'}
                      className={mode === 'thermal' ? 'ox-meridian-ankole-flow-down' : ''}
                      style={{ animationDuration: `${flowSpeed}s` }}
                    />
                  </g>
                </g>
              )}

              <path
                d="M276 284 C248 282, 224 294, 222 310 C222 322, 246 324, 274 314 Z"
                fill="#6E1F1A"
                stroke="#23100E"
                strokeWidth="2.5"
              />
              <path
                d="M390 284 C418 282, 442 294, 444 310 C444 322, 420 324, 392 314 Z"
                fill="#6E1F1A"
                stroke="#23100E"
                strokeWidth="2.5"
              />

              <path
                d="M294 242 C314 230, 354 230, 374 242 C392 258, 396 296, 386 336 C378 368, 368 400, 354 416 C342 426, 318 426, 306 416 C292 400, 282 368, 274 336 C268 296, 276 258, 294 242 Z"
                fill="#7D231D"
                stroke="#23100E"
                strokeWidth="3"
              />

              <path
                d="M296 382 C314 374, 348 374, 364 382 C368 402, 360 422, 346 426 C334 430, 326 430, 314 426 C300 422, 292 402, 296 382 Z"
                fill="#2F1918"
              />
              <ellipse cx="314" cy="402" rx="7" ry="4.5" transform="rotate(-18 314 402)" fill="#120909" />
              <ellipse cx="346" cy="402" rx="7" ry="4.5" transform="rotate(18 346 402)" fill="#120909" />

              <ellipse cx="294" cy="316" rx="9" ry="6" fill="#FAF4E6" />
              <circle cx="294" cy="316" r="4.2" fill="#180D0C" />
              <ellipse cx="366" cy="316" rx="9" ry="6" fill="#FAF4E6" />
              <circle cx="366" cy="316" r="4.2" fill="#180D0C" />

              <path
                d="M318 248 L330 274 L342 248"
                fill="none"
                stroke="#A53A2F"
                strokeWidth="3"
                opacity="0.7"
              />
            </svg>

            <div className="ox-meridian-ankole-legend">
              {mode === 'portrait' && <span>Keratin sheath · 1.1 m average horn length per side</span>}
              {mode === 'cutaway' && <span>Porous trabecular bone reduces skull load while housing dense capillaries</span>}
              {mode === 'thermal' && (
                <span>
                  <strong className="ox-meridian-ankole-hot">Warm arterial</strong> ascends ·{' '}
                  <strong className="ox-meridian-ankole-cool">Cooled venous</strong> returns to head
                </span>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

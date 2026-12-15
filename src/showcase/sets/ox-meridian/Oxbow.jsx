import { useState } from 'react'
import { motion } from 'framer-motion'
import './oxbow.css'

const IMPLEMENTS = [
  {
    id: 'plough',
    name: 'Moldboard Plough',
    baseKgf: 125,
    hitchAngle: 18,
    note: 'Single-furrow iron share cutting 22 cm heavy loam.',
  },
  {
    id: 'sled',
    name: 'Timber Sled',
    baseKgf: 215,
    hitchAngle: 13,
    note: 'Skid-runner haulage across damp woodland grade.',
  },
  {
    id: 'wain',
    name: 'Stone Wain',
    baseKgf: 330,
    hitchAngle: 9,
    note: 'Iron-rimmed two-axle quarry cart under full ballast.',
  },
]

export default function Oxbow() {
  const [implementId, setImplementId] = useState('plough')
  const [gradeDeg, setGradeDeg] = useState(4)

  const current = IMPLEMENTS.find((item) => item.id === implementId) || IMPLEMENTS[0]
  const totalKgf = Math.round(current.baseKgf + gradeDeg * 14.5)
  const rad = ((current.hitchAngle + gradeDeg * 0.5) * Math.PI) / 180
  const horizontalKgf = Math.round(totalKgf * Math.cos(rad))
  const collarLoadKgf = Math.round(totalKgf * Math.sin(rad))
  const leanDeg = -(1.5 + (totalKgf / 550) * 4.2)

  return (
    <main className="th-ox-meridian-oxbow ox-meridian-oxbow-root">
      <div className="ox-meridian-oxbow-sheet">
        <header className="ox-meridian-oxbow-header">
          <div className="ox-meridian-oxbow-title-block">
            <p className="ox-meridian-oxbow-code">
              PLATE IV · DRAFT TRACTION MECHANICS · <span lang="la">Bos taurus</span>
            </p>
            <motion.h1
              className="ox-meridian-oxbow-title"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              OXBOW
            </motion.h1>
            <p className="ox-meridian-oxbow-sub">
              Unlike a horse collar, the wooden bow-yoke anchors ahead of the ox’s high withers,
              converting spinal mass and lowered-neck leverage into steady low-speed traction.
            </p>
          </div>

          <div className="ox-meridian-oxbow-stamp">
            <div className="ox-meridian-oxbow-stamp-row">
              <span>DWG NO. 04-B</span>
              <span>SCALE 1:20</span>
            </div>
            <div className="ox-meridian-oxbow-stamp-sig">SET 3 · DESIGNED BY GEMINI 4 NEON</div>
          </div>
        </header>

        <section className="ox-meridian-oxbow-diagram-wrap" aria-label="Interactive draft ox blueprint">
          <svg
            className="ox-meridian-oxbow-svg"
            viewBox="0 0 960 470"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="ox-meridian-oxbow-grid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="#215B88"
                  strokeWidth="0.9"
                />
              </pattern>
              <pattern
                id="ox-meridian-oxbow-hatch"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(35)"
              >
                <line x1="0" y1="0" x2="0" y2="8" stroke="#0F3554" strokeWidth="1.4" opacity="0.22" />
              </pattern>
              <marker
                id="ox-meridian-oxbow-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#F25C43" />
              </marker>
            </defs>

            <rect x="0" y="0" width="960" height="470" fill="#0F3554" />
            <rect x="0" y="0" width="960" height="470" fill="url(#ox-meridian-oxbow-grid)" />

            <g transform={`rotate(${-gradeDeg * 0.45} 480 390)`}>
              <line x1="36" y1="396" x2="924" y2="396" stroke="#F4F8FC" strokeWidth="2.5" />
              <line x1="36" y1="406" x2="924" y2="406" stroke="#5A92BF" strokeWidth="1" strokeDasharray="6 6" />

              <g transform={`rotate(${leanDeg} 360 390)`}>
                <path
                  d="M276 286 L300 286 L292 356 L278 394 L256 394 L268 352 Z"
                  fill="#B8D4EA"
                  stroke="#0F3554"
                  strokeWidth="2"
                />
                <path
                  d="M492 276 L520 276 L544 352 L560 394 L536 394 L518 350 Z"
                  fill="#B8D4EA"
                  stroke="#0F3554"
                  strokeWidth="2"
                />

                <path
                  d="M558 178 C588 190, 606 232, 598 296 C596 312, 582 320, 578 306 C576 290, 586 244, 566 202 Z"
                  fill="#DCEBF7"
                  stroke="#0F3554"
                  strokeWidth="2"
                />
                <path
                  d="M588 296 C600 310, 598 332, 584 342 C572 330, 574 310, 588 296 Z"
                  fill="#F4F8FC"
                  stroke="#0F3554"
                  strokeWidth="2"
                />

                <path
                  d="M214 166 C252 142, 294 120, 342 122 C386 124, 424 144, 476 146 C524 148, 558 158, 568 192 C576 220, 562 266, 536 284 C506 304, 456 306, 404 300 C350 294, 294 302, 250 286 C216 274, 198 242, 200 204 C202 184, 206 172, 214 166 Z"
                  fill="#F4F8FC"
                  stroke="#0F3554"
                  strokeWidth="2.5"
                />
                <path
                  d="M214 166 C252 142, 294 120, 342 122 C386 124, 424 144, 476 146 C524 148, 558 158, 568 192 C576 220, 562 266, 536 284 C506 304, 456 306, 404 300 C350 294, 294 302, 250 286 C216 274, 198 242, 200 204 C202 184, 206 172, 214 166 Z"
                  fill="url(#ox-meridian-oxbow-hatch)"
                />

                <path
                  d="M220 264 C230 296, 256 312, 286 306 C272 292, 264 276, 256 262 Z"
                  fill="#E4F0FA"
                  stroke="#0F3554"
                  strokeWidth="2"
                />

                <path
                  d="M238 278 L272 278 L254 352 L242 396 L216 396 L228 348 Z"
                  fill="#F4F8FC"
                  stroke="#0F3554"
                  strokeWidth="2.5"
                />
                <path
                  d="M454 274 L492 274 L506 346 L520 396 L494 396 L478 348 Z"
                  fill="#F4F8FC"
                  stroke="#0F3554"
                  strokeWidth="2.5"
                />

                <rect x="214" y="388" width="28" height="9" fill="#0F3554" />
                <rect x="255" y="386" width="24" height="8" fill="#0F3554" />
                <rect x="492" y="388" width="29" height="9" fill="#0F3554" />
                <rect x="535" y="386" width="25" height="8" fill="#0F3554" />

                <path
                  d="M226 164 C194 156, 158 168, 134 196 C118 214, 108 238, 114 256 C120 270, 140 272, 162 266 C188 260, 210 248, 226 226 Z"
                  fill="#F4F8FC"
                  stroke="#0F3554"
                  strokeWidth="2.5"
                />
                <path
                  d="M114 240 C110 254, 118 268, 136 268 C148 268, 154 258, 152 244 Z"
                  fill="#DCEBF7"
                  stroke="#0F3554"
                  strokeWidth="2"
                />
                <ellipse cx="126" cy="252" rx="5" ry="3.2" fill="#0F3554" />
                <circle cx="164" cy="208" r="4.5" fill="#0F3554" />

                <path
                  d="M196 184 C212 178, 224 184, 222 196 C220 204, 206 204, 196 196 Z"
                  fill="#DCEBF7"
                  stroke="#0F3554"
                  strokeWidth="2"
                />

                <path
                  d="M164 170 C130 156, 98 124, 102 82 C104 72, 114 74, 116 84 C118 114, 144 138, 178 152 Z"
                  fill="#C7DFF2"
                  stroke="#0F3554"
                  strokeWidth="2.2"
                />
                <path
                  d="M194 168 C156 156, 118 122, 132 68 C135 58, 148 60, 148 72 C148 112, 176 138, 214 152 Z"
                  fill="#F4F8FC"
                  stroke="#0F3554"
                  strokeWidth="2.5"
                />

                <path
                  d="M272 134 C284 128, 304 128, 316 136 L312 158 C298 154, 282 154, 270 158 Z"
                  fill="#F0B43C"
                  stroke="#0F3554"
                  strokeWidth="2.2"
                />
                <path
                  d="M280 156 C272 206, 266 254, 282 266 C298 278, 312 240, 308 156"
                  fill="none"
                  stroke="#F0B43C"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <circle cx="294" cy="264" r="7" fill="#F25C43" stroke="#F4F8FC" strokeWidth="2" />
              </g>

              <line
                x1="296"
                y1="264"
                x2="684"
                y2={304 + current.hitchAngle * 2}
                stroke="#F0B43C"
                strokeWidth="4.5"
                strokeDasharray="10 5"
                className="ox-meridian-oxbow-chain"
              />

              {implementId === 'plough' && (
                <g transform="translate(684, 316)" stroke="#F4F8FC" strokeWidth="2.5" fill="none">
                  <path d="M0 24 L132 24 L170 -20" stroke="#F0B43C" strokeWidth="4" />
                  <path d="M98 24 L138 -24" stroke="#F0B43C" strokeWidth="3.5" />
                  <path d="M44 24 L44 76 L112 76 C92 52, 84 36, 70 24 Z" fill="#1D4F78" />
                  <circle cx="20" cy="64" r="14" fill="#0F3554" />
                </g>
              )}

              {implementId === 'sled' && (
                <g transform="translate(684, 316)" stroke="#F4F8FC" strokeWidth="2.5" fill="none">
                  <path d="M0 14 L22 76 L186 76 C198 76, 204 68, 204 58" stroke="#F0B43C" strokeWidth="5" />
                  <rect x="34" y="28" width="142" height="24" rx="12" fill="#1D4F78" />
                  <rect x="44" y="6" width="122" height="22" rx="11" fill="#1D4F78" />
                </g>
              )}

              {implementId === 'wain' && (
                <g transform="translate(684, 294)" stroke="#F4F8FC" strokeWidth="2.5" fill="none">
                  <rect x="18" y="16" width="166" height="48" fill="#1D4F78" />
                  <path d="M36 16 L66 -12 L138 -12 L166 16 Z" fill="#2A6594" />
                  <circle cx="52" cy="76" r="24" fill="#0F3554" stroke="#F0B43C" strokeWidth="3.5" />
                  <circle cx="154" cy="76" r="24" fill="#0F3554" stroke="#F0B43C" strokeWidth="3.5" />
                </g>
              )}

              <g>
                <line
                  x1="296"
                  y1="264"
                  x2={296 - Math.min(180, horizontalKgf * 0.42)}
                  y2="264"
                  stroke="#F25C43"
                  strokeWidth="3.5"
                  markerEnd="url(#ox-meridian-oxbow-arrow)"
                />
                <line
                  x1="296"
                  y1="264"
                  x2="296"
                  y2={264 + Math.min(92, collarLoadKgf * 0.72)}
                  stroke="#F0B43C"
                  strokeWidth="3"
                  markerEnd="url(#ox-meridian-oxbow-arrow)"
                />
                <circle cx="296" cy="264" r="18" fill="none" stroke="#F4F8FC" strokeWidth="1.2" strokeDasharray="3 3" />
              </g>
            </g>
          </svg>
        </section>

        <section className="ox-meridian-oxbow-panel" aria-label="Draft load controls and telemetry">
          <div className="ox-meridian-oxbow-controls">
            <div className="ox-meridian-oxbow-implements" role="group" aria-label="Draft implement">
              {IMPLEMENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ox-meridian-oxbow-btn ${implementId === item.id ? 'is-active' : ''}`}
                  aria-pressed={implementId === item.id}
                  onClick={() => setImplementId(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="ox-meridian-oxbow-grade">
              <label htmlFor="ox-meridian-oxbow-slope">
                <span>Grade Incline</span>
                <strong>{gradeDeg}°</strong>
              </label>
              <input
                id="ox-meridian-oxbow-slope"
                type="range"
                min="0"
                max="15"
                step="1"
                value={gradeDeg}
                onChange={(e) => setGradeDeg(Number(e.target.value))}
                className="ox-meridian-oxbow-range"
              />
            </div>
            <p className="ox-meridian-oxbow-note">{current.note}</p>
          </div>

          <dl className="ox-meridian-oxbow-specs">
            <div>
              <dt>Tractive Effort</dt>
              <dd>{totalKgf} kgf</dd>
            </div>
            <div>
              <dt>Horizontal Pull</dt>
              <dd>{horizontalKgf} kgf</dd>
            </div>
            <div>
              <dt>Yoke Downforce</dt>
              <dd>{collarLoadKgf} kgf</dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  )
}

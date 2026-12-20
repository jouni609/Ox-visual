import { useEffect, useRef, useState } from 'react'
import { catmullClosed } from './curve.js'
import './hornbook.css'

const PORTRAIT_PTS = [
  [364, 166, 0.14], [414, 152, 0.14], [472, 162, 0.14],
  [526, 194, 0.12], [568, 246, 0.12], [608, 304, 0.12],
  [642, 344, 0.10], [666, 376, 0.08], [670, 412, 0.08],
  [650, 444, 0.08], [610, 456, 0.08], [566, 446, 0.10],
  [514, 434, 0.12], [462, 418, 0.12], [440, 454, 0.12],
  [448, 502, 0.14], [462, 558, 0.14], [452, 608, 0.12],
  [412, 636, 0.14], [336, 624, 0.14], [256, 594, 0.14],
  [184, 542, 0.14], [156, 474, 0.14], [166, 386, 0.14],
  [198, 294, 0.14], [250, 212, 0.14], [308, 174, 0.14],
]

const NEAR_HORN_PTS = [
  [384, 198, 0.10], [332, 206, 0.14], [268, 202, 0.14],
  [208, 176, 0.14], [168, 130, 0.14], [156, 80, 0.10],
  [174, 46, 0.02], [186, 84, 0.10], [206, 128, 0.14],
  [254, 162, 0.14], [318, 174, 0.14], [392, 166, 0.10],
]

const FAR_HORN_PTS = [
  [474, 186, 0.10], [534, 172, 0.14], [598, 144, 0.14],
  [648, 102, 0.14], [668, 56, 0.10], [660, 26, 0.02],
  [642, 60, 0.10], [614, 102, 0.14], [564, 136, 0.14],
  [478, 162, 0.10],
]

const NEAR_EAR_PTS = [
  [376, 224, 0.10], [326, 216, 0.12], [270, 226, 0.12],
  [234, 248, 0.04], [268, 276, 0.12], [326, 274, 0.12],
  [374, 256, 0.10],
]

const FAR_EAR_PTS = [
  [502, 206, 0.10], [546, 194, 0.12], [586, 202, 0.04],
  [564, 226, 0.12], [516, 226, 0.10],
]

const POLL_CROWN_PTS = [
  [358, 168, 0.14], [412, 150, 0.14], [472, 158, 0.14],
  [504, 186, 0.12], [476, 226, 0.14], [418, 236, 0.14],
  [364, 216, 0.14],
]

const PORTRAIT_PATH = catmullClosed(PORTRAIT_PTS)
const NEAR_HORN_PATH = catmullClosed(NEAR_HORN_PTS)
const FAR_HORN_PATH = catmullClosed(FAR_HORN_PTS)
const NEAR_EAR_PATH = catmullClosed(NEAR_EAR_PTS)
const FAR_EAR_PATH = catmullClosed(FAR_EAR_PTS)
const POLL_CROWN_PATH = catmullClosed(POLL_CROWN_PTS)

const NECK_ENGRAVE = Array.from({ length: 18 }, (_, i) => {
  const t = i / 17
  const xTop = 214 + t * 144
  const yTop = 286 - Math.sin(t * Math.PI) * 56 + t * 48
  const xBot = 166 + t * 238
  const yBot = 532 + Math.sin(t * Math.PI) * 84
  return `M${xTop.toFixed(1)} ${yTop.toFixed(1)} Q${((xTop + xBot) * 0.5 - 24).toFixed(1)} ${((yTop + yBot) * 0.5 + 16).toFixed(1)} ${xBot.toFixed(1)} ${yBot.toFixed(1)}`
})

const CHEEK_ENGRAVE = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12
  const x1 = 408 + t * 102
  const y1 = 294 + t * 72
  const x2 = 460 + t * 124
  const y2 = 368 + t * 62
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${((x1 + x2) * 0.5 - 12).toFixed(1)} ${((y1 + y2) * 0.5 + 14).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
})

const DEWLAP_ENGRAVE = Array.from({ length: 8 }, (_, i) => {
  const t = i / 7
  const xTop = 432 + t * 28
  const yTop = 436 + t * 12
  const xBot = 404 + t * 52
  const yBot = 626 - Math.abs(t - 0.5) * 32
  return `M${xTop.toFixed(1)} ${yTop.toFixed(1)} Q${(xTop + 14 - t * 16).toFixed(1)} ${((yTop + yBot) * 0.5).toFixed(1)} ${xBot.toFixed(1)} ${yBot.toFixed(1)}`
})

const POLL_CURLS = (() => {
  const out = []
  const cx = 428
  const cy = 194
  for (let r = 8; r <= 38; r += 8) {
    for (let a = 0; a < Math.PI * 2; a += 0.62) {
      const a2 = a + 0.38
      const x1 = cx + Math.cos(a) * r * 1.4
      const y1 = cy + Math.sin(a) * r * 0.72
      const x2 = cx + Math.cos(a2) * (r + 3.4) * 1.4
      const y2 = cy + Math.sin(a2) * (r + 3.4) * 0.72
      out.push(`M${x1.toFixed(1)} ${y1.toFixed(1)} Q${((x1 + x2) * 0.5 + Math.cos(a + 1.1) * 4).toFixed(1)} ${((y1 + y2) * 0.5 + Math.sin(a + 1.1) * 3).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`)
    }
  }
  return out
})()

const NEAR_RINGS = [
  [356, 172, 352, 206], [330, 174, 324, 206], [302, 172, 294, 204],
  [276, 166, 264, 198], [250, 158, 236, 188], [226, 146, 210, 174],
  [206, 128, 188, 154], [190, 108, 170, 128],
]

const FAR_RINGS = [
  [512, 154, 518, 180], [538, 146, 546, 170], [564, 134, 574, 156],
  [590, 120, 600, 140], [614, 102, 626, 120], [634, 82, 646, 98],
]

const MUZZLE_STIPPLE = Array.from({ length: 48 }, (_, i) => {
  const angle = i * 2.39996
  const rad = Math.sqrt(i / 48)
  return {
    x: 626 + Math.cos(angle) * rad * 44,
    y: 400 + Math.sin(angle) * rad * 42,
    r: 0.9 + (i % 3) * 0.32,
  }
})

function drawOakAndHorn(canvas, phase) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = canvas.width
  const h = canvas.height

  const desk = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.08, w * 0.5, h * 0.5, w * 0.72)
  desk.addColorStop(0, '#273028')
  desk.addColorStop(0.55, '#19201a')
  desk.addColorStop(1, '#0e130f')
  ctx.fillStyle = desk
  ctx.fillRect(0, 0, w, h)

  for (let i = 0; i < 42; i++) {
    const y = (i / 41) * h
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(10, 14, 10, 0.34)' : 'rgba(92, 106, 86, 0.06)'
    ctx.lineWidth = 1.5 + (i % 3)
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.bezierCurveTo(w * 0.32, y + Math.sin(i * 0.7) * 9, w * 0.68, y - Math.cos(i * 0.5) * 9, w, y)
    ctx.stroke()
  }

  const warmCandle = ctx.createRadialGradient(
    w * (0.34 + Math.sin(phase) * 0.09),
    h * (0.28 + Math.cos(phase) * 0.04),
    w * 0.02,
    w * 0.48,
    h * 0.46,
    w * 0.58,
  )
  warmCandle.addColorStop(0, 'rgba(235, 179, 96, 0.22)')
  warmCandle.addColorStop(0.45, 'rgba(182, 122, 52, 0.08)')
  warmCandle.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = warmCandle
  ctx.fillRect(0, 0, w, h)
}

export default function Hornbook() {
  const deskCanvasRef = useRef(null)
  const [inverted, setInverted] = useState(false)

  useEffect(() => {
    const canvas = deskCanvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      drawOakAndHorn(canvas, 0)
    }
    render()
    window.addEventListener('resize', render)
    if (reduced) return () => window.removeEventListener('resize', render)

    let rafId = 0
    const start = performance.now()
    const tick = (now) => {
      const phase = ((now - start) / 7600) * Math.PI * 2
      drawOakAndHorn(canvas, phase)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', render)
    }
  }, [])

  const tacksTop = [14, 32, 50, 68, 86]
  const tacksSide = [18, 40, 62, 84]

  return (
    <main className="th-ox-proof-hornbook">
      <canvas ref={deskCanvasRef} className="ox-proof-hb-desk" aria-hidden="true" />

      <div className="ox-proof-hb-layout">
        <article className="ox-proof-hb-paddle">
          <div className="ox-proof-hb-brass-frame">
            {tacksTop.map((p) => (
              <span key={`t-${p}`} className="ox-proof-hb-tack" style={{ left: `${p}%`, top: '7px' }} aria-hidden="true" />
            ))}
            {tacksTop.map((p) => (
              <span key={`b-${p}`} className="ox-proof-hb-tack" style={{ left: `${p}%`, bottom: '7px' }} aria-hidden="true" />
            ))}
            {tacksSide.map((p) => (
              <span key={`l-${p}`} className="ox-proof-hb-tack" style={{ top: `${p}%`, left: '7px' }} aria-hidden="true" />
            ))}
            {tacksSide.map((p) => (
              <span key={`r-${p}`} className="ox-proof-hb-tack" style={{ top: `${p}%`, right: '7px' }} aria-hidden="true" />
            ))}

            <div className="ox-proof-hb-parchment">
              <div className="ox-proof-hb-horn-glaze" aria-hidden="true" />

              <header className="ox-proof-hb-primer-top">
                <div className="ox-proof-hb-cross-row">
                  <svg className="ox-proof-hb-cross" viewBox="0 0 28 28" aria-hidden="true">
                    <path d="M11 2 L17 2 L16 11 L26 11 L26 17 L16 16 L17 26 L11 26 L12 16 L2 17 L2 11 L12 12 Z" fill="#a62d1e" />
                  </svg>
                  <h1 className="ox-proof-hb-title">Hornbook</h1>
                  <svg className="ox-proof-hb-cross" viewBox="0 0 28 28" aria-hidden="true">
                    <path d="M11 2 L17 2 L16 11 L26 11 L26 17 L16 16 L17 26 L11 26 L12 16 L2 17 L2 11 L12 12 Z" fill="#a62d1e" />
                  </svg>
                </div>
                <div className="ox-proof-hb-alpha">
                  <span className="ox-proof-hb-alpha-a">A a</span>
                  <span>B b</span>
                  <span>C c</span>
                  <span>D d</span>
                  <span>E e</span>
                  <span>F f</span>
                  <span>G g</span>
                </div>
              </header>

              <div className="ox-proof-hb-plate">
                <svg className="ox-proof-hb-bull" viewBox="80 12 680 650" aria-hidden="true">
                  <defs>
                    <clipPath id="ox-proof-hb-port"><path d={PORTRAIT_PATH} /></clipPath>
                    <clipPath id="ox-proof-hb-nh"><path d={NEAR_HORN_PATH} /></clipPath>
                    <clipPath id="ox-proof-hb-fh"><path d={FAR_HORN_PATH} /></clipPath>
                    <linearGradient id="ox-proof-hb-g-coat" x1="0.2" y1="0.06" x2="0.72" y2="0.96">
                      <stop offset="0%" stopColor="#ead6b2" />
                      <stop offset="44%" stopColor="#d7b686" />
                      <stop offset="82%" stopColor="#b28656" />
                      <stop offset="100%" stopColor="#8c6137" />
                    </linearGradient>
                    <linearGradient id="ox-proof-hb-g-hl" x1="0.9" y1="0.8" x2="0.1" y2="0.05">
                      <stop offset="0%" stopColor="#c6ab81" />
                      <stop offset="42%" stopColor="#f6ecda" />
                      <stop offset="76%" stopColor="#6b5138" />
                      <stop offset="100%" stopColor="#22160e" />
                    </linearGradient>
                    <linearGradient id="ox-proof-hb-g-hr" x1="0.1" y1="0.9" x2="0.9" y2="0.05">
                      <stop offset="0%" stopColor="#b59a72" />
                      <stop offset="44%" stopColor="#ebdcb8" />
                      <stop offset="76%" stopColor="#5e4630" />
                      <stop offset="100%" stopColor="#1d120b" />
                    </linearGradient>
                    <linearGradient id="ox-proof-hb-g-muz" x1="0.2" y1="0" x2="0.85" y2="1">
                      <stop offset="0%" stopColor="#775540" />
                      <stop offset="48%" stopColor="#493124" />
                      <stop offset="100%" stopColor="#24160f" />
                    </linearGradient>
                    <linearGradient id="ox-proof-hb-g-vignette" x1="0.5" y1="0.65" x2="0.5" y2="1">
                      <stop offset="0%" stopColor="#edddbe" stopOpacity="0" />
                      <stop offset="70%" stopColor="#edddbe" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#e6d3b0" stopOpacity="0.45" />
                    </linearGradient>
                  </defs>

                  <path d={FAR_EAR_PATH} fill="#a87c4d" stroke="#21140d" strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M518 210 Q548 202 574 206 Q550 220 520 218 Z" fill="#593521" />

                  <path d={FAR_HORN_PATH} fill="url(#ox-proof-hb-g-hr)" stroke="#21140d" strokeWidth="2.8" strokeLinejoin="round" />
                  <g clipPath="url(#ox-proof-hb-fh)">
                    <path d="M484 166 C548 154 610 116 652 56 L642 48 C600 106 542 142 480 156 Z" fill="#fffaf0" opacity="0.68" />
                    {FAR_RINGS.map(([x1, y1, x2, y2], i) => (
                      <path key={i} d={`M${x1} ${y1} Q${(x1 + x2) * 0.5 - 6} ${(y1 + y2) * 0.5} ${x2} ${y2}`} fill="none" stroke="#3d2b1d" strokeWidth="1.6" strokeOpacity="0.52" strokeLinecap="round" />
                    ))}
                  </g>
                  <path d={FAR_HORN_PATH} fill="none" stroke="#21140d" strokeWidth="2.8" strokeLinejoin="round" />

                  <g>
                    <path d={PORTRAIT_PATH} fill="url(#ox-proof-hb-g-coat)" />
                    <g clipPath="url(#ox-proof-hb-port)">
                      <path d="M234 226 C294 180 356 172 396 208 C356 268 312 356 278 468 C236 488 188 470 162 430 C176 344 198 268 234 226 Z" fill="#f2e2c2" opacity="0.46" />
                      <path d="M168 424 C232 456 322 468 410 444 L446 636 L154 636 Z" fill="#7c522d" opacity="0.34" />

                      <path d="M372 372 C416 410 474 426 522 426 C500 456 468 474 434 472 C398 466 368 428 372 372 Z" fill="#3a2214" opacity="0.54" />
                      <path d="M412 164 C464 162 522 194 568 258 C606 312 638 352 652 384 C612 414 556 428 504 422 C448 412 410 368 398 308 C392 252 394 200 412 164 Z" fill="#eddab7" opacity="0.72" />
                      <path d="M454 176 C498 190 546 238 588 300 C612 334 628 358 634 374 C606 366 574 338 538 292 C500 242 468 206 454 176 Z" fill="#fbf2df" opacity="0.68" />

                      <path d="M398 300 C432 292 478 312 508 354 C526 382 518 416 484 424 C446 420 410 388 396 346 Z" fill="#b78b5c" opacity="0.48" />
                      <path d="M428 438 C450 476 462 532 458 594 C436 618 408 626 386 606 C398 552 406 488 428 438 Z" fill="#e6cfa4" opacity="0.52" />

                      {NECK_ENGRAVE.map((d, i) => (
                        <path key={i} d={d} fill="none" stroke="#24160e" strokeWidth="1.25" strokeOpacity="0.46" strokeLinecap="round" />
                      ))}
                      {CHEEK_ENGRAVE.map((d, i) => (
                        <path key={i} d={d} fill="none" stroke="#24160e" strokeWidth="1.1" strokeOpacity="0.44" strokeLinecap="round" />
                      ))}
                      {DEWLAP_ENGRAVE.map((d, i) => (
                        <path key={i} d={d} fill="none" stroke="#24160e" strokeWidth={i === 3 ? 2 : 1.3} strokeOpacity="0.58" strokeLinecap="round" />
                      ))}

                      <path d="M582 356 C614 334 654 344 672 376 C682 406 664 446 626 458 C590 462 562 436 566 398 C568 380 574 366 582 356 Z" fill="url(#ox-proof-hb-g-muz)" />
                      <path d="M602 356 C628 346 654 356 662 374 C644 370 618 368 602 368 Z" fill="#c79e7f" opacity="0.62" />
                      {MUZZLE_STIPPLE.map((d, i) => (
                        <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.r.toFixed(2)} fill="#180e09" opacity="0.45" />
                      ))}
                      <path d="M598 394 C606 376 628 378 634 396 C634 410 616 418 602 410 C596 406 595 400 598 394 Z" fill="#110906" stroke="#24150d" strokeWidth="2" />
                      <path d="M652 388 C658 374 670 378 670 392 C669 404 658 408 652 400 Z" fill="#110906" stroke="#24150d" strokeWidth="1.8" />
                      <path d="M584 426 Q620 440 660 422" fill="none" stroke="#110906" strokeWidth="3" strokeLinecap="round" />
                      <path d="M598 440 Q626 448 648 438 Q638 456 614 456 Q602 454 598 440 Z" fill="#d9be95" opacity="0.80" />

                      <rect x="140" y="540" width="380" height="110" fill="url(#ox-proof-hb-g-vignette)" />
                    </g>
                    <path d={PORTRAIT_PATH} fill="none" stroke="#21140d" strokeWidth="3" strokeLinejoin="round" />
                  </g>

                  <path d="M402 360 C432 400 478 424 532 422 C548 420 562 414 574 404" fill="none" stroke="#21140d" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M440 426 C446 462 456 502 458 552" fill="none" stroke="#21140d" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />

                  <path d={NEAR_HORN_PATH} fill="url(#ox-proof-hb-g-hl)" stroke="#21140d" strokeWidth="3" strokeLinejoin="round" />
                  <g clipPath="url(#ox-proof-hb-nh)">
                    <path d="M388 172 C304 180 222 154 176 82 L188 76 C234 142 308 166 390 160 Z" fill="#fffaf0" opacity="0.72" />
                    <path d="M386 196 C300 206 214 178 164 114 L154 126 C206 192 298 220 390 212 Z" fill="#4f3825" opacity="0.45" />
                    {NEAR_RINGS.map(([x1, y1, x2, y2], i) => (
                      <path key={i} d={`M${x1} ${y1} Q${(x1 + x2) * 0.5 + 7} ${(y1 + y2) * 0.5} ${x2} ${y2}`} fill="none" stroke="#3d2b1d" strokeWidth="1.6" strokeOpacity="0.52" strokeLinecap="round" />
                    ))}
                  </g>
                  <path d={NEAR_HORN_PATH} fill="none" stroke="#21140d" strokeWidth="3" strokeLinejoin="round" />

                  <path d={POLL_CROWN_PATH} fill="url(#ox-proof-hb-g-coat)" />
                  <path d="M360 168 Q414 148 472 158 Q492 168 504 186" fill="none" stroke="#21140d" strokeWidth="2.8" strokeLinecap="round" />
                  {POLL_CURLS.map((d, i) => (
                    <path key={i} d={d} fill="none" stroke="#23160e" strokeWidth="1.5" strokeOpacity="0.60" strokeLinecap="round" />
                  ))}

                  <path d={NEAR_EAR_PATH} fill="#b58858" stroke="#21140d" strokeWidth="2.8" strokeLinejoin="round" />
                  <path d="M250 248 Q298 232 362 238 Q318 266 258 258 Z" fill="#593521" />
                  <path d="M268 248 Q308 242 350 244 M284 255 Q316 252 346 252" fill="none" stroke="#ead4ae" strokeWidth="1.8" strokeLinecap="round" opacity="0.72" />

                  <path d="M454 268 Q484 248 518 264" fill="none" stroke="#21140d" strokeWidth="3" strokeLinecap="round" />
                  <path d="M460 282 Q488 266 516 282 Q488 298 460 282 Z" fill="#f7efde" stroke="#21140d" strokeWidth="2.4" strokeLinejoin="round" />
                  <ellipse cx="490" cy="282" rx="12" ry="10.2" fill="#2d1a11" />
                  <ellipse cx="491" cy="282" rx="7.2" ry="5.8" fill="#0d0705" />
                  <circle cx="486.5" cy="278.5" r="3.1" fill="#fffdf8" />
                  <path d="M462 293 Q488 302 514 292" fill="none" stroke="#472c1a" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>

              <div className="ox-proof-hb-glyph-bar">
                <svg className="ox-proof-hb-glyph-seq" viewBox="0 0 360 66" aria-hidden="true">
                  <g transform="translate(52, 33)">
                    <path d="M-24 -22 L-16 0 L0 24 L16 0 L24 -22 M-18 -2 L18 -2" fill="none" stroke="#21140d" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                  <path d="M104 33 L132 33 M126 27 L132 33 L126 39" fill="none" stroke="#a62d1e" strokeWidth="2" strokeLinecap="round" />
                  <g transform="translate(180, 33)">
                    <path d="M22 -24 L0 -16 L-24 0 L0 16 L22 24 M2 -18 L2 18" fill="none" stroke="#21140d" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                  <path d="M228 33 L256 33 M250 27 L256 33 L250 39" fill="none" stroke="#a62d1e" strokeWidth="2" strokeLinecap="round" />
                  <g transform="translate(308, 33)">
                    <g className={`ox-proof-hb-flip-glyph ${inverted ? 'ox-proof-hb-flipped' : ''}`}>
                      <path d="M-22 22 L0 -24 L22 22 M-14 4 L14 4" fill="none" stroke="#a62d1e" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>
                </svg>

                <button
                  type="button"
                  className="ox-proof-hb-clasp"
                  onClick={() => setInverted((v) => !v)}
                  aria-pressed={inverted}
                >
                  {inverted ? 'RESTORE A' : 'INVERT A'}
                </button>
              </div>
            </div>
          </div>

          <div className="ox-proof-hb-handle" aria-hidden="true">
            <span className="ox-proof-hb-eyelet" />
          </div>
        </article>
      </div>

      <footer className="ox-proof-hb-footer">
        <span className="ox-proof-hb-imprint">
          LONDON · <span lang="la">ANNO MDCXLII</span> · SET 11 · DESIGNED BY GEMINI NEON
        </span>
      </footer>
    </main>
  )
}

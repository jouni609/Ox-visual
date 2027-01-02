import { useEffect, useRef } from 'react'
import './cowcatcher.css'

export default function Cowcatcher() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const draw = () => {
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const wash = ctx.createRadialGradient(w * 0.5, h * 0.48, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.74)
      wash.addColorStop(0, '#164d86')
      wash.addColorStop(0.58, '#0f3b6c')
      wash.addColorStop(1, '#082548')
      ctx.fillStyle = wash
      ctx.fillRect(0, 0, w, h)

      ctx.strokeStyle = 'rgba(218, 238, 255, 0.065)'
      ctx.lineWidth = 1
      const step = 36
      for (let x = step; x < w; x += step) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = step; y < h; y += step) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      let seed = 18761014
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0
        return seed / 4294967296
      }

      for (let i = 0; i < 18; i++) {
        const cx = rand() * w
        const cy = rand() * h
        const r = 90 + rand() * 220
        const patch = ctx.createRadialGradient(cx, cy, 4, cx, cy, r)
        patch.addColorStop(0, rand() > 0.5 ? 'rgba(42, 114, 178, 0.09)' : 'rgba(5, 22, 46, 0.12)')
        patch.addColorStop(1, 'rgba(15, 59, 108, 0)')
        ctx.fillStyle = patch
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2)
      }

      const fold = ctx.createLinearGradient(w * 0.5 - 12, 0, w * 0.5 + 12, 0)
      fold.addColorStop(0, 'rgba(6, 22, 44, 0)')
      fold.addColorStop(0.48, 'rgba(6, 22, 44, 0.22)')
      fold.addColorStop(0.52, 'rgba(220, 240, 255, 0.12)')
      fold.addColorStop(1, 'rgba(6, 22, 44, 0)')
      ctx.fillStyle = fold
      ctx.fillRect(w * 0.5 - 12, 0, 24, h)
    }

    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [])

  return (
    <main className="th-ox-claim-cowcatcher">
      <canvas ref={canvasRef} className="ox-claim-cc-canvas" aria-hidden="true" />

      <div className="ox-claim-cc-sheet">
        <header className="ox-claim-cc-header">
          <div className="ox-claim-cc-titleblock">
            <p className="ox-claim-cc-patent">U.S. PATENT OFFICE · NO. 184,902</p>
            <h1 className="ox-claim-cc-title">COWCATCHER</h1>
            <p className="ox-claim-cc-meta">FIG. 1 — FRONT ELEVATION · CHISHOLM &amp; PACIFIC R.R.</p>
          </div>
          <div className="ox-claim-cc-stamp" data-blind-text="true">
            <span>FILED OCT. 14</span>
            <strong>1876</strong>
          </div>
        </header>

        <figure className="ox-claim-cc-stage" aria-hidden="true">
          <svg className="ox-claim-cc-svg" viewBox="0 0 1120 680" role="presentation">
            <defs>
              <linearGradient id="ox-claim-cc-body" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#144578" />
                <stop offset="60%" stopColor="#0b2f57" />
                <stop offset="100%" stopColor="#071f3d" />
              </linearGradient>
              <linearGradient id="ox-claim-cc-horn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e5e9c" />
                <stop offset="100%" stopColor="#0a294d" />
              </linearGradient>
            </defs>

            <g id="ox-claim-cc-tracks" fill="none" stroke="#dceeff" strokeLinecap="round">
              <line x1="60" y1="534" x2="1060" y2="534" strokeWidth="1.2" strokeDasharray="8 6" opacity="0.55" />
              <line x1="560" y1="290" x2="188" y2="660" strokeWidth="3.2" opacity="0.88" />
              <line x1="560" y1="290" x2="210" y2="660" strokeWidth="1.2" opacity="0.55" />
              <line x1="560" y1="290" x2="932" y2="660" strokeWidth="3.2" opacity="0.88" />
              <line x1="560" y1="290" x2="910" y2="660" strokeWidth="1.2" opacity="0.55" />
              <line x1="258" y1="588" x2="862" y2="588" strokeWidth="2.4" opacity="0.72" />
              <line x1="214" y1="628" x2="906" y2="628" strokeWidth="2.8" opacity="0.78" />
              <line x1="306" y1="552" x2="814" y2="552" strokeWidth="1.8" opacity="0.6" />
              <line x1="354" y1="518" x2="766" y2="518" strokeWidth="1.4" opacity="0.48" />
              <line x1="406" y1="484" x2="714" y2="484" strokeWidth="1.2" opacity="0.38" />
            </g>

            <g id="ox-claim-cc-construction" fill="none" stroke="#9ec8ed" strokeWidth="1" opacity="0.5">
              <line x1="120" y1="128" x2="988" y2="128" strokeDasharray="5 5" />
              <line x1="120" y1="112" x2="120" y2="212" />
              <line x1="988" y1="112" x2="988" y2="212" />
              <path d="M 120 128 L 134 123 M 120 128 L 134 133 M 988 128 L 974 123 M 988 128 L 974 133" strokeWidth="1.3" />
              <line x1="548" y1="56" x2="548" y2="646" strokeDasharray="10 6 2 6" opacity="0.42" />
            </g>

            <g id="ox-claim-cc-longhorn" transform="translate(154 150) scale(1.14)">
              <g id="ox-claim-cc-tail">
                <path d="M 548 176 C 566 202, 570 264, 574 328" fill="none" stroke="#ebf5ff" strokeWidth="7" strokeLinecap="round" opacity="0.22" />
                <path d="M 548 176 C 566 202, 570 264, 574 328" fill="none" stroke="#0c2f57" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M 548 176 C 566 202, 570 264, 574 328" fill="none" stroke="#ebf5ff" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M 574 320 C 588 338, 592 364, 576 382 C 562 368, 560 342, 572 320 Z" fill="#092547" stroke="#ebf5ff" strokeWidth="1.8" />
                <path d="M 574 328 L 576 372 M 569 340 L 570 366 M 579 340 L 580 364" stroke="#ebf5ff" strokeWidth="1.1" strokeLinecap="round" />
              </g>

              <g id="ox-claim-cc-hind">
                <path d="M 426 112 C 468 112, 514 120, 542 150 C 562 172, 564 218, 550 260 C 538 294, 520 310, 488 310 L 424 304 Z" fill="#0b2b50" stroke="#ebf5ff" strokeWidth="1.9" />
                <path d="M 538 238 C 546 276, 550 300, 544 322 C 540 348, 540 374, 542 396 L 558 412 L 528 416 L 518 398 C 516 372, 518 346, 516 324 C 510 300, 504 280, 498 264 Z" fill="#08203d" stroke="#ebf5ff" strokeWidth="1.7" />
                <path d="M 484 268 C 492 296, 494 316, 490 336 C 486 358, 486 378, 486 398 L 502 414 L 472 416 L 462 398 C 462 374, 464 352, 462 336 C 456 312, 450 296, 446 284 Z" fill="#0b2d54" stroke="#ebf5ff" strokeWidth="1.7" />
                <path d="M 540 400 L 542 416 M 486 400 L 488 416" stroke="#ebf5ff" strokeWidth="1.6" />
                <path d="M 518 286 L 524 342 M 528 288 L 534 342 M 464 304 L 468 352 M 474 306 L 478 352 M 522 332 L 540 332 M 466 336 L 486 336" fill="none" stroke="#ebf5ff" strokeWidth="0.95" opacity="0.52" />
              </g>

              <g id="ox-claim-cc-shoulders">
                <path d="M 270 122 C 296 90, 336 84, 386 90 C 424 96, 456 122, 464 166 C 470 214, 456 270, 434 300 C 402 326, 368 344, 344 344 C 314 344, 276 320, 254 286 C 240 252, 244 158, 270 122 Z" fill="url(#ox-claim-cc-body)" stroke="#ebf5ff" strokeWidth="2.1" />
                <path d="M 254 256 C 250 294, 248 326, 252 346 C 248 368, 246 392, 244 414 L 226 434 L 266 436 L 274 416 C 276 392, 278 368, 282 346 C 288 322, 294 298, 304 274 Z" fill="#0e3763" stroke="#ebf5ff" strokeWidth="1.9" />
                <path d="M 248 418 L 246 436" stroke="#ebf5ff" strokeWidth="1.8" />
                <path d="M 404 260 C 410 294, 412 326, 408 348 C 412 370, 414 394, 416 416 L 434 434 L 394 436 L 386 416 C 384 392, 382 370, 378 348 C 374 322, 370 298, 366 276 Z" fill="#0e3763" stroke="#ebf5ff" strokeWidth="1.9" />
                <path d="M 412 418 L 414 436" stroke="#ebf5ff" strokeWidth="1.8" />
                <path d="M 326 278 C 332 308, 342 332, 352 344 C 364 334, 372 308, 374 278 Z" fill="#0b2d54" stroke="#ebf5ff" strokeWidth="1.5" />
              </g>

              <g id="ox-claim-cc-ears">
                <path d="M 294 162 C 266 154, 242 162, 230 176 C 248 188, 276 188, 298 176 Z" fill="#0b2d54" stroke="#ebf5ff" strokeWidth="1.8" />
                <path d="M 402 158 C 430 150, 456 158, 468 172 C 450 184, 422 184, 400 172 Z" fill="#0b2d54" stroke="#ebf5ff" strokeWidth="1.8" />
              </g>

              <g id="ox-claim-cc-horns">
                <path d="M 304 140 C 264 144, 224 166, 174 168 C 120 170, 76 138, 40 72 C 62 114, 108 140, 166 138 C 216 136, 260 116, 304 114 Z" fill="url(#ox-claim-cc-horn)" stroke="#ebf5ff" strokeWidth="2.3" />
                <path d="M 392 138 C 434 142, 478 162, 530 162 C 588 162, 636 130, 678 66 C 652 108, 602 134, 540 132 C 488 130, 440 112, 392 112 Z" fill="url(#ox-claim-cc-horn)" stroke="#ebf5ff" strokeWidth="2.3" />
              </g>

              <g id="ox-claim-cc-locomotive" transform="translate(132 -84) scale(1.08)">
                <g className="ox-claim-cc-steam" fill="none" stroke="#ebf5ff" strokeWidth="1.8" opacity="0.82">
                  <path d="M 88 46 C 74 30, 86 10, 106 14 C 118 4, 140 8, 146 22 C 160 16, 176 26, 172 40" strokeLinecap="round" />
                  <circle cx="192" cy="24" r="10" strokeDasharray="4 3" />
                  <circle cx="216" cy="14" r="7" strokeDasharray="3 3" opacity="0.7" />
                </g>

                <path d="M 48 162 L 8 184 L 54 184 Z" fill="#0d3560" stroke="#ebf5ff" strokeWidth="1.9" strokeLinejoin="round" />
                <line x1="20" y1="184" x2="48" y2="167" stroke="#ebf5ff" strokeWidth="1.2" />
                <line x1="32" y1="184" x2="50" y2="171" stroke="#ebf5ff" strokeWidth="1.2" />
                <line x1="44" y1="184" x2="52" y2="176" stroke="#ebf5ff" strokeWidth="1.2" />

                <rect x="48" y="106" width="182" height="60" rx="4" fill="#134578" stroke="#ebf5ff" strokeWidth="2.1" />
                <line x1="88" y1="106" x2="88" y2="166" stroke="#ebf5ff" strokeWidth="1.3" />
                <line x1="132" y1="106" x2="132" y2="166" stroke="#ebf5ff" strokeWidth="1.3" />
                <line x1="176" y1="106" x2="176" y2="166" stroke="#ebf5ff" strokeWidth="1.3" />

                <path d="M 74 106 L 64 52 L 112 52 L 102 106 Z" fill="#0b2d54" stroke="#ebf5ff" strokeWidth="2" strokeLinejoin="round" />
                <rect x="60" y="46" width="56" height="8" rx="2" fill="#154d84" stroke="#ebf5ff" strokeWidth="1.6" />
                <path d="M 136 106 C 136 82, 168 82, 168 106 Z" fill="#154d84" stroke="#ebf5ff" strokeWidth="1.9" />
                <path d="M 184 106 C 184 88, 210 88, 210 106 Z" fill="#0f3b6b" stroke="#ebf5ff" strokeWidth="1.8" />
                <rect x="44" y="88" width="16" height="20" rx="2" fill="#154d84" stroke="#ebf5ff" strokeWidth="1.6" />
                <line x1="44" y1="98" x2="18" y2="90" stroke="#ebf5ff" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                <line x1="44" y1="98" x2="18" y2="106" stroke="#ebf5ff" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />

                <rect x="228" y="78" width="76" height="88" fill="#103d6e" stroke="#ebf5ff" strokeWidth="2.1" />
                <path d="M 220 78 L 314 78 L 308 70 L 226 70 Z" fill="#154d84" stroke="#ebf5ff" strokeWidth="1.8" />
                <rect x="242" y="92" width="48" height="34" rx="3" fill="#08203d" stroke="#ebf5ff" strokeWidth="1.6" />

                <rect x="310" y="108" width="96" height="58" fill="#0e3764" stroke="#ebf5ff" strokeWidth="2" />
                <path d="M 314 108 C 328 92, 354 90, 368 98 C 382 92, 396 96, 402 108 Z" fill="#092444" stroke="#ebf5ff" strokeWidth="1.6" />

                <rect x="48" y="166" width="358" height="10" fill="#092444" stroke="#ebf5ff" strokeWidth="1.8" />

                <g transform="translate(88 184)">
                  <g className="ox-claim-cc-wheel">
                    <circle cx="0" cy="0" r="14" fill="#092444" stroke="#ebf5ff" strokeWidth="2" />
                    <path d="M -12 0 L 12 0 M 0 -12 L 0 12 M -8 -8 L 8 8 M -8 8 L 8 -8" stroke="#ebf5ff" strokeWidth="1.2" />
                  </g>
                </g>
                <g transform="translate(154 182)">
                  <g className="ox-claim-cc-wheel">
                    <circle cx="0" cy="0" r="20" fill="#092444" stroke="#ebf5ff" strokeWidth="2.2" />
                    <path d="M -18 0 L 18 0 M 0 -18 L 0 18 M -13 -13 L 13 13 M -13 13 L 13 -13" stroke="#ebf5ff" strokeWidth="1.3" />
                  </g>
                </g>
                <g transform="translate(208 182)">
                  <g className="ox-claim-cc-wheel">
                    <circle cx="0" cy="0" r="20" fill="#092444" stroke="#ebf5ff" strokeWidth="2.2" />
                    <path d="M -18 0 L 18 0 M 0 -18 L 0 18 M -13 -13 L 13 13 M -13 13 L 13 -13" stroke="#ebf5ff" strokeWidth="1.3" />
                  </g>
                </g>
                <g transform="translate(268 184)">
                  <g className="ox-claim-cc-wheel">
                    <circle cx="0" cy="0" r="14" fill="#092444" stroke="#ebf5ff" strokeWidth="2" />
                    <path d="M -12 0 L 12 0 M 0 -12 L 0 12 M -8 -8 L 8 8 M -8 8 L 8 -8" stroke="#ebf5ff" strokeWidth="1.2" />
                  </g>
                </g>
                <g transform="translate(336 184)">
                  <g className="ox-claim-cc-wheel">
                    <circle cx="0" cy="0" r="13" fill="#092444" stroke="#ebf5ff" strokeWidth="1.8" />
                    <path d="M -11 0 L 11 0 M 0 -11 L 0 11" stroke="#ebf5ff" strokeWidth="1.2" />
                  </g>
                </g>
                <g transform="translate(380 184)">
                  <g className="ox-claim-cc-wheel">
                    <circle cx="0" cy="0" r="13" fill="#092444" stroke="#ebf5ff" strokeWidth="1.8" />
                    <path d="M -11 0 L 11 0 M 0 -11 L 0 11" stroke="#ebf5ff" strokeWidth="1.2" />
                  </g>
                </g>
                <line x1="154" y1="186" x2="208" y2="186" stroke="#ebf5ff" strokeWidth="3" strokeLinecap="round" />
              </g>

              <g id="ox-claim-cc-head">
                <path d="M 296 122 C 324 108, 374 108, 402 122 C 414 140, 414 166, 406 188 C 398 214, 390 238, 384 262 C 376 282, 360 288, 344 288 C 328 288, 312 280, 306 262 C 300 238, 292 214, 286 186 C 280 164, 284 140, 296 122 Z" fill="#134578" stroke="#ebf5ff" strokeWidth="2.3" />
                <path d="M 308 248 C 324 238, 368 238, 384 248 C 390 266, 378 286, 346 288 C 314 286, 302 266, 308 248 Z" fill="#1b5996" stroke="#ebf5ff" strokeWidth="1.8" />
              </g>

              <g id="ox-claim-cc-hatching" fill="none" stroke="#ebf5ff" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 314 122 C 328 130, 338 122, 348 132 C 360 122, 370 130, 384 122" strokeWidth="1.6" />
                <path d="M 322 136 C 336 144, 358 144, 374 136" strokeWidth="1.3" />
                <path d="M 288 176 C 298 168, 314 168, 324 176" strokeWidth="2" />
                <path d="M 370 176 C 380 168, 396 168, 406 176" strokeWidth="2" />
                <path d="M 294 182 C 302 178, 314 178, 320 184 C 312 189, 300 189, 294 182 Z" fill="#071f3d" stroke="#ebf5ff" strokeWidth="1.5" />
                <circle cx="308" cy="183" r="2.3" fill="#ebf5ff" stroke="none" />
                <path d="M 374 184 C 380 178, 392 178, 400 182 C 394 189, 382 189, 374 184 Z" fill="#071f3d" stroke="#ebf5ff" strokeWidth="1.5" />
                <circle cx="386" cy="183" r="2.3" fill="#ebf5ff" stroke="none" />

                <ellipse cx="325" cy="264" rx="7.5" ry="4.5" transform="rotate(-22 325 264)" fill="#071f3d" stroke="#ebf5ff" strokeWidth="1.6" />
                <ellipse cx="367" cy="264" rx="7.5" ry="4.5" transform="rotate(22 367 264)" fill="#071f3d" stroke="#ebf5ff" strokeWidth="1.6" />
                <path d="M 332 278 C 342 282, 352 282, 362 278" strokeWidth="1.6" />

                <path d="M 284 116 L 280 142 M 268 118 L 264 146 M 252 122 L 248 152 M 234 128 L 232 158 M 216 134 L 214 164 M 198 137 L 196 167" strokeWidth="1.1" opacity="0.82" />
                <path d="M 412 114 L 416 140 M 430 116 L 434 144 M 448 120 L 452 150 M 466 126 L 470 156 M 484 130 L 486 160 M 502 133 L 504 162" strokeWidth="1.1" opacity="0.82" />

                <path d="M 304 196 L 320 242 M 316 194 L 328 240 M 332 154 L 332 238 M 360 154 L 360 238 M 388 196 L 372 242 M 376 194 L 364 240" strokeWidth="0.95" opacity="0.62" />
                <path d="M 262 172 C 270 202, 276 234, 286 262 M 272 162 C 280 198, 286 230, 296 260 M 440 168 C 444 206, 434 244, 418 272 M 450 174 C 452 212, 444 248, 428 278" strokeWidth="1" opacity="0.65" />
                <path d="M 474 146 C 482 184, 480 228, 468 268 M 492 150 C 500 188, 498 232, 484 274 M 512 158 C 520 194, 518 234, 504 276 M 530 168 C 538 202, 536 238, 524 276" strokeWidth="1" opacity="0.55" />
                <path d="M 340 294 C 344 316, 348 330, 352 340 M 356 294 C 354 314, 352 328, 352 340" strokeWidth="1.1" opacity="0.75" />
                <path d="M 258 346 L 274 346 M 386 348 L 404 348 M 260 284 L 258 342 M 270 286 L 266 342 M 398 286 L 402 344 M 388 286 L 392 344" strokeWidth="1" opacity="0.62" />
              </g>
            </g>
          </svg>
        </figure>

        <footer className="ox-claim-cc-footer">
          <div className="ox-claim-cc-specs">
            <span>SPAN 8&prime;-4&Prime;</span>
            <span>GAUGE 4&prime;-8&frac12;&Prime;</span>
            <span>SCALE 1/16&Prime; = 1&prime;-0&Prime;</span>
          </div>
          <p className="ox-claim-cc-sig">SET 17 · DESIGNED BY GEMINI NEON</p>
        </footer>
      </div>
    </main>
  )
}

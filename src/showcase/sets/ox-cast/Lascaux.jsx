import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './lascaux.css'

function createRng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export default function Lascaux() {
  const canvasRef = useRef(null)
  const targetRef = useRef({ x: 0.46, y: 0.44 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const baseCanvas = document.createElement('canvas')
    const baseCtx = baseCanvas.getContext('2d')
    const dust = []
    const rng = createRng(17000)
    for (let i = 0; i < 42; i++) {
      dust.push({
        x: rng(),
        y: rng(),
        r: 0.8 + rng() * 2.1,
        vx: (rng() - 0.5) * 0.012,
        vy: -0.008 - rng() * 0.014,
        alpha: 0.14 + rng() * 0.32,
        phase: rng() * Math.PI * 2,
      })
    }

    let w = 0
    let h = 0
    let dpr = 1

    const paintLimestone = () => {
      baseCanvas.width = Math.max(1, Math.floor(w * dpr))
      baseCanvas.height = Math.max(1, Math.floor(h * dpr))
      if (!baseCtx) return
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const grad = baseCtx.createRadialGradient(
        w * 0.48,
        h * 0.44,
        Math.min(w, h) * 0.08,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.78
      )
      grad.addColorStop(0, '#f4e5c8')
      grad.addColorStop(0.46, '#e2c598')
      grad.addColorStop(0.78, '#bd9565')
      grad.addColorStop(1, '#7a5738')
      baseCtx.fillStyle = grad
      baseCtx.fillRect(0, 0, w, h)

      const stoneRng = createRng(4092)
      for (let i = 0; i < 24; i++) {
        const px = stoneRng() * w
        const py = stoneRng() * h
        const rad = Math.max(w, h) * (0.06 + stoneRng() * 0.16)
        const patch = baseCtx.createRadialGradient(px, py, rad * 0.1, px, py, rad)
        const warm = stoneRng() > 0.45
        patch.addColorStop(0, warm ? 'rgba(202, 132, 68, 0.12)' : 'rgba(92, 60, 38, 0.12)')
        patch.addColorStop(1, 'rgba(0, 0, 0, 0)')
        baseCtx.fillStyle = patch
        baseCtx.fillRect(px - rad, py - rad, rad * 2, rad * 2)
      }

      baseCtx.lineCap = 'round'
      for (let i = 0; i < 14; i++) {
        let fx = stoneRng() * w
        let fy = stoneRng() * h
        baseCtx.beginPath()
        baseCtx.moveTo(fx, fy)
        const segs = 4 + Math.floor(stoneRng() * 5)
        for (let s = 0; s < segs; s++) {
          fx += (stoneRng() - 0.18) * (w * 0.08)
          fy += (stoneRng() - 0.46) * (h * 0.06)
          baseCtx.lineTo(fx, fy)
        }
        baseCtx.strokeStyle =
          stoneRng() > 0.5 ? 'rgba(72, 46, 28, 0.16)' : 'rgba(248, 236, 212, 0.22)'
        baseCtx.lineWidth = 0.8 + stoneRng() * 1.4
        baseCtx.stroke()
      }

      for (let i = 0; i < 1800; i++) {
        const gx = stoneRng() * w
        const gy = stoneRng() * h
        const gs = 0.6 + stoneRng() * 1.8
        const tone = stoneRng()
        if (tone < 0.42) {
          baseCtx.fillStyle = `rgba(60, 38, 22, ${0.06 + stoneRng() * 0.09})`
        } else if (tone < 0.85) {
          baseCtx.fillStyle = `rgba(162, 108, 62, ${0.05 + stoneRng() * 0.08})`
        } else {
          baseCtx.fillStyle = `rgba(255, 246, 228, ${0.12 + stoneRng() * 0.16})`
        }
        baseCtx.fillRect(gx, gy, gs, gs)
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      paintLimestone()
    }

    const drawFrame = (tSec) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.drawImage(baseCanvas, 0, 0, w, h)

      const driftX = reduced ? 0 : Math.sin(tSec * 0.95) * 0.09 + Math.cos(tSec * 0.52) * 0.04
      const driftY = reduced ? 0 : Math.cos(tSec * 0.78) * 0.06
      const flicker = reduced ? 1 : 0.94 + Math.sin(tSec * 3.1) * 0.05 + Math.sin(tSec * 7.3) * 0.02

      const lx = (targetRef.current.x + driftX) * w
      const ly = (targetRef.current.y + driftY) * h
      const radius = Math.max(w, h) * 0.54 * flicker

      const torch = ctx.createRadialGradient(lx, ly, radius * 0.05, lx, ly, radius)
      torch.addColorStop(0, 'rgba(255, 232, 182, 0.34)')
      torch.addColorStop(0.45, 'rgba(222, 146, 72, 0.12)')
      torch.addColorStop(1, 'rgba(34, 18, 10, 0.28)')
      ctx.fillStyle = torch
      ctx.fillRect(0, 0, w, h)

      const rim = ctx.createRadialGradient(
        w * 0.5,
        h * 0.5,
        Math.min(w, h) * 0.32,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.78
      )
      rim.addColorStop(0, 'rgba(0,0,0,0)')
      rim.addColorStop(1, 'rgba(42, 24, 14, 0.36)')
      ctx.fillStyle = rim
      ctx.fillRect(0, 0, w, h)

      for (let i = 0; i < dust.length; i++) {
        const p = dust[i]
        const px = (((p.x + tSec * p.vx) % 1) + 1) % 1
        const py = (((p.y + tSec * p.vy) % 1) + 1) % 1
        const twinkle = reduced ? 1 : 0.55 + 0.45 * Math.sin(tSec * 2.2 + p.phase)
        ctx.beginPath()
        ctx.arc(px * w, py * h, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 232, 178, ${p.alpha * twinkle})`
        ctx.fill()
      }
    }

    resize()
    drawFrame(0)

    let rafId = 0
    const startTime = performance.now()
    if (!reduced) {
      const tick = (now) => {
        drawFrame((now - startTime) * 0.001)
        rafId = window.requestAnimationFrame(tick)
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const handleResize = () => {
      resize()
      drawFrame((performance.now() - startTime) * 0.001)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleWallClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    targetRef.current = {
      x: Math.min(0.82, Math.max(0.18, (event.clientX - rect.left) / rect.width)),
      y: Math.min(0.76, Math.max(0.2, (event.clientY - rect.top) / rect.height)),
    }
  }

  return (
    <main className="ox-cast-la-root th-ox-cast-lascaux" onClick={handleWallClick}>
      <canvas ref={canvasRef} className="ox-cast-la-canvas" aria-hidden="true" />

      <div className="ox-cast-la-layout">
        <figure className="ox-cast-la-figure">
          <svg
            className="ox-cast-la-svg"
            viewBox="0 0 1120 600"
            fill="none"
            aria-hidden="true"
            focusable="false"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <filter id="ox-cast-la-pigment" x="-6%" y="-6%" width="112%" height="112%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.032"
                  numOctaves="3"
                  seed="21"
                  result="tex"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="tex"
                  scale="4.2"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              <filter id="ox-cast-la-soft" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="ox-cast-la-hide" x1="22%" y1="15%" x2="86%" y2="85%">
                <stop offset="0%" stopColor="#1D1410" />
                <stop offset="38%" stopColor="#5C2314" />
                <stop offset="68%" stopColor="#9A361B" />
                <stop offset="100%" stopColor="#6D2614" />
              </linearGradient>
              <linearGradient id="ox-cast-la-belly" x1="35%" y1="0%" x2="65%" y2="100%">
                <stop offset="0%" stopColor="#B86B2B" />
                <stop offset="100%" stopColor="#8F2D15" />
              </linearGradient>
            </defs>

            <g filter="url(#ox-cast-la-pigment)" opacity="0.52">
              <path
                d="M 88 532 Q 300 508 560 524 Q 820 538 1038 514"
                stroke="#6E2814"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="148" cy="496" r="5" fill="#8F2D15" />
              <circle cx="176" cy="492" r="4" fill="#8F2D15" />
              <circle cx="204" cy="496" r="4.5" fill="#8F2D15" />
              <circle cx="964" cy="144" r="5" fill="#8F2D15" />
              <circle cx="994" cy="148" r="4" fill="#8F2D15" />
            </g>

            <g filter="url(#ox-cast-la-pigment)" className="ox-cast-la-bull">
              <path
                d="M 880 206 C 928 192 982 208 1008 256 C 1026 288 1028 326 1018 352 C 1012 362 1002 358 1002 342 C 1002 300 982 256 944 234 C 922 222 900 222 880 228 Z"
                fill="#1D1410"
              />
              <path
                d="M 1012 332 C 1034 348 1044 380 1030 404 C 1014 390 1002 370 998 342 Z"
                fill="#1D1410"
              />

              <path
                d="M 822 336 C 858 342 880 374 888 416 C 892 436 908 468 926 504 L 950 518 L 946 530 L 906 524 L 892 496 C 874 468 854 440 834 422 C 814 404 798 378 796 346 Z"
                fill="#3E1E12"
              />
              <path
                d="M 442 354 C 464 366 472 396 470 434 L 468 470 L 486 516 L 508 526 L 504 538 L 468 532 L 452 508 L 434 448 C 420 422 414 392 418 364 Z"
                fill="#3E1E12"
              />

              <path
                d="M 214 268 C 232 232 272 204 322 192 C 378 178 424 138 486 112 C 550 86 628 96 680 134 C 724 166 782 174 836 178 C 884 182 918 212 922 268 C 926 320 902 368 858 386 C 824 400 792 384 764 388 C 684 418 576 426 490 404 C 446 392 406 410 370 398 C 344 390 326 364 320 338 C 288 334 262 350 232 352 C 198 354 176 334 180 308 C 184 288 202 280 214 268 Z"
                fill="url(#ox-cast-la-hide)"
              />

              <path
                d="M 434 352 C 520 384 654 392 752 360 C 726 402 622 424 510 406 C 464 398 438 382 434 352 Z"
                fill="url(#ox-cast-la-belly)"
                opacity="0.9"
              />

              <path
                d="M 328 190 C 396 170 456 122 528 106 C 594 92 650 118 684 162 C 660 218 620 264 574 294 C 514 334 446 350 384 336 C 348 328 328 286 322 246 Z"
                fill="#1D1410"
                opacity="0.78"
              />

              <path
                d="M 756 368 C 788 370 818 364 844 352 C 858 376 844 404 818 424 L 784 452 L 758 510 L 722 528 L 730 542 L 772 534 L 792 496 C 804 466 824 438 852 414 C 882 388 892 356 878 328 Z"
                fill="#1D1410"
              />
              <path
                d="M 382 368 C 402 386 406 410 388 430 L 314 494 L 278 508 L 284 522 L 332 514 L 404 452 C 436 424 464 394 468 356 L 418 344 Z"
                fill="#1D1410"
              />

              <path
                d="M 294 198 C 334 176 376 142 434 120 C 498 94 568 92 630 114"
                stroke="#F4E5C8"
                strokeWidth="4.2"
                strokeLinecap="round"
                opacity="0.54"
              />
              <path
                d="M 672 138 C 728 168 790 178 858 186 C 888 190 906 212 914 240"
                stroke="#F4E5C8"
                strokeWidth="3.6"
                strokeLinecap="round"
                opacity="0.48"
              />
              <path
                d="M 488 228 C 542 214 596 224 646 250 M 534 280 C 594 268 660 278 714 304 M 598 332 C 648 320 710 322 762 336"
                stroke="#1D1410"
                strokeWidth="3.6"
                strokeLinecap="round"
                opacity="0.5"
              />

              <path
                d="M 186 288 C 214 276 246 260 272 238 L 342 212 C 354 252 346 298 322 330 C 294 342 256 350 222 352 C 190 354 174 334 176 312 C 178 298 182 292 186 288 Z"
                fill="#1D1410"
              />
              <path
                d="M 212 326 C 238 334 264 332 288 322"
                stroke="#C4792F"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.72"
              />
              <ellipse cx="206" cy="306" rx="7" ry="4.5" transform="rotate(24 206 306)" fill="#F4E5C8" opacity="0.64" />

              <circle cx="272" cy="248" r="10.5" fill="#C4792F" />
              <circle cx="271" cy="248" r="5.6" fill="#1D1410" />
              <circle cx="268" cy="246" r="1.9" fill="#F4E5C8" />

              <path
                d="M 334 206 C 358 194 384 198 396 214 C 388 232 362 236 338 228 Z"
                fill="#1D1410"
              />

              <path
                d="M 294 210 C 282 152 246 102 206 78 C 178 62 158 58 144 68 C 166 72 188 86 206 112 C 234 150 264 186 304 206 Z"
                fill="#1D1410"
              />
              <path
                d="M 294 206 C 280 150 246 102 206 78 C 184 64 166 60 152 66"
                stroke="#C4792F"
                strokeWidth="3.6"
                strokeLinecap="round"
                opacity="0.78"
              />

              <path
                d="M 308 202 C 276 154 226 122 174 114 C 134 108 106 122 98 150 C 118 136 144 134 176 144 C 222 158 268 182 318 208 Z"
                fill="#1D1410"
              />
              <path
                d="M 300 198 C 266 154 220 128 172 120 C 140 116 116 124 104 142"
                stroke="#F4E5C8"
                strokeWidth="3.6"
                strokeLinecap="round"
                opacity="0.68"
              />

              <path
                d="M 218 264 C 246 220 296 192 354 188 C 422 182 486 118 564 102 C 638 86 686 142 742 162 C 798 182 864 172 900 208 C 928 236 930 286 908 338"
                stroke="#1D1410"
                strokeWidth="8.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.58"
              />

              <path
                d="M 398 308 C 426 318 438 352 420 388 L 368 436 L 310 490"
                stroke="#C4792F"
                strokeWidth="3.4"
                strokeLinecap="round"
                opacity="0.46"
              />
            </g>
          </svg>
        </figure>

        <header className="ox-cast-la-editorial">
          <div className="ox-cast-la-heading-group">
            <motion.p
              className="ox-cast-la-kicker"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              PLATE II · MAGDALENIAN POLYCHROME · 17,000 BP
            </motion.p>
            <motion.h1
              className="ox-cast-la-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Lascaux
            </motion.h1>
            <p className="ox-cast-la-latin" lang="la">
              Bos primigenius · Great Hall of the Bulls
            </p>
          </div>

          <motion.div
            className="ox-cast-la-note"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: 'easeOut' }}
          >
            <p>
              Blown manganese charcoal and iron-oxide ochre bound to damp
              Dordogne limestone. Both great horns twist forward in a single
              glance so nothing of the bull&apos;s silhouette is lost in the dark.
            </p>
            <span className="ox-cast-la-hint">Click the limestone wall to move the lamp.</span>
          </motion.div>

          <footer className="ox-cast-la-plaque">
            <span className="ox-cast-la-plaque-bar" aria-hidden="true" />
            <span className="ox-cast-la-sig">SET 4 · DESIGNED BY GEMINI HELIUM</span>
          </footer>
        </header>
      </div>
    </main>
  )
}

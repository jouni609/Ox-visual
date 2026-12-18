import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './tenOxen.css'

const WILLOW_LEAVES = [
  { x: 966, y: 92, r: 22 },
  { x: 944, y: 128, r: 18 },
  { x: 974, y: 158, r: -14 },
  { x: 938, y: 188, r: 24 },
  { x: 960, y: 224, r: -10 },
  { x: 1020, y: 112, r: 14 },
  { x: 1002, y: 154, r: 26 },
  { x: 1024, y: 196, r: -18 },
  { x: 996, y: 238, r: 16 },
]

export default function TenOxen() {
  const prefersReducedMotion = useReducedMotion()
  const canvasRef = useRef(null)
  const ripplesRef = useRef([])
  const [pulseCount, setPulseCount] = useState(0)

  const triggerInkRipple = useCallback(() => {
    const canvas = canvasRef.current
    if (canvas) {
      const rect = canvas.getBoundingClientRect()
      ripplesRef.current.push({
        x: rect.width * 0.62,
        y: rect.height * 0.44,
        radius: 18,
        maxRadius: Math.max(rect.width, rect.height) * 0.44,
        alpha: 0.46,
      })
    }
    setPulseCount((count) => count + 1)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0
    let width = 0
    let height = 0

    const fibers = Array.from({ length: 68 }, (_, index) => ({
      x: ((index * 137.5) % 100) / 100,
      y: ((index * 71.3) % 100) / 100,
      len: 14 + (index % 7) * 6,
      angle: ((index * 47) % 180) * (Math.PI / 180),
      alpha: 0.035 + (index % 4) * 0.014,
    }))

    const petals = Array.from({ length: 12 }, (_, index) => ({
      x: 0.35 + ((index * 0.083) % 0.62),
      y: (index * 0.17) % 0.85,
      speedY: 0.00018 + (index % 4) * 0.00005,
      swayAmp: 0.012 + (index % 3) * 0.005,
      phase: index * 1.15,
      size: 4 + (index % 3) * 2,
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width || window.innerWidth
      height = rect.height || window.innerHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawScene = (timeMs) => {
      const t = timeMs * 0.001
      ctx.clearRect(0, 0, width, height)

      const paperGrad = ctx.createRadialGradient(
        width * 0.62,
        height * 0.42,
        width * 0.06,
        width * 0.54,
        height * 0.5,
        width * 0.85,
      )
      paperGrad.addColorStop(0, '#F7F3E9')
      paperGrad.addColorStop(0.65, '#F2EDE0')
      paperGrad.addColorStop(1, '#E7E0CE')
      ctx.fillStyle = paperGrad
      ctx.fillRect(0, 0, width, height)

      ctx.save()
      ctx.lineWidth = 0.8
      for (const fiber of fibers) {
        const fx = fiber.x * width
        const fy = fiber.y * height
        ctx.strokeStyle = `rgba(116, 102, 82, ${fiber.alpha})`
        ctx.beginPath()
        ctx.moveTo(fx, fy)
        ctx.lineTo(fx + Math.cos(fiber.angle) * fiber.len, fy + Math.sin(fiber.angle) * fiber.len)
        ctx.stroke()
      }
      ctx.restore()

      const driftA = reduced ? 0 : Math.sin(t * 0.24) * 22
      const driftB = reduced ? 0 : Math.cos(t * 0.19) * 18

      ctx.save()
      const ridgeGrad = ctx.createLinearGradient(0, height * 0.5, 0, height * 0.92)
      ridgeGrad.addColorStop(0, 'rgba(62, 68, 63, 0.12)')
      ridgeGrad.addColorStop(0.55, 'rgba(92, 98, 92, 0.06)')
      ridgeGrad.addColorStop(1, 'rgba(243, 239, 228, 0)')
      ctx.fillStyle = ridgeGrad
      ctx.beginPath()
      ctx.moveTo(0, height * 0.72)
      ctx.bezierCurveTo(
        width * 0.22 + driftA,
        height * 0.56,
        width * 0.48 + driftA,
        height * 0.68,
        width * 0.74 + driftB,
        height * 0.52,
      )
      ctx.bezierCurveTo(
        width * 0.88 + driftB,
        height * 0.45,
        width * 0.96,
        height * 0.54,
        width,
        height * 0.62,
      )
      ctx.lineTo(width, height)
      ctx.lineTo(0, height)
      ctx.closePath()
      ctx.fill()

      const mistA = ctx.createRadialGradient(
        width * 0.34 + driftA * 1.4,
        height * 0.76,
        12,
        width * 0.34 + driftA * 1.4,
        height * 0.76,
        width * 0.36,
      )
      mistA.addColorStop(0, 'rgba(250, 247, 239, 0.68)')
      mistA.addColorStop(1, 'rgba(250, 247, 239, 0)')
      ctx.fillStyle = mistA
      ctx.fillRect(0, height * 0.36, width, height * 0.64)

      const mistB = ctx.createRadialGradient(
        width * 0.78 - driftB * 1.3,
        height * 0.7,
        16,
        width * 0.78 - driftB * 1.3,
        height * 0.7,
        width * 0.34,
      )
      mistB.addColorStop(0, 'rgba(118, 128, 118, 0.12)')
      mistB.addColorStop(1, 'rgba(118, 128, 118, 0)')
      ctx.fillStyle = mistB
      ctx.fillRect(0, height * 0.32, width, height * 0.68)
      ctx.restore()

      const ripples = ripplesRef.current
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i]
        if (!reduced) {
          ripple.radius += 2.2
          ripple.alpha *= 0.982
        } else {
          ripple.radius = Math.min(ripple.maxRadius * 0.52, ripple.radius + 46)
          ripple.alpha = 0.24
        }
        ctx.save()
        ctx.strokeStyle = `rgba(28, 28, 26, ${ripple.alpha})`
        ctx.lineWidth = 2.2
        ctx.beginPath()
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2)
        ctx.stroke()

        ctx.strokeStyle = `rgba(188, 52, 40, ${ripple.alpha * 0.45})`
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(ripple.x, ripple.y, Math.max(4, ripple.radius * 0.72), 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()

        if (!reduced && (ripple.alpha < 0.015 || ripple.radius > ripple.maxRadius)) {
          ripples.splice(i, 1)
        }
      }

      ctx.save()
      for (const petal of petals) {
        const progressY = reduced ? petal.y : (petal.y + t * petal.speedY * 220) % 0.94
        const px = (petal.x + (reduced ? 0 : Math.sin(t * 0.8 + petal.phase) * petal.swayAmp)) * width
        const py = progressY * height
        ctx.save()
        ctx.translate(px, py)
        ctx.rotate((reduced ? 0 : Math.sin(t * 0.9 + petal.phase) * 0.55) + 0.4)
        ctx.fillStyle = 'rgba(114, 130, 108, 0.34)'
        ctx.beginPath()
        ctx.ellipse(0, 0, petal.size * 1.9, petal.size * 0.55, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      ctx.restore()
    }

    resize()
    drawScene(0)

    const onResize = () => {
      resize()
      drawScene(reduced ? 0 : performance.now())
    }
    window.addEventListener('resize', onResize)

    if (!reduced) {
      const tick = (now) => {
        drawScene(now)
        frameId = window.requestAnimationFrame(tick)
      }
      frameId = window.requestAnimationFrame(tick)
    }

    return () => {
      window.removeEventListener('resize', onResize)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [pulseCount])

  return (
    <main className="th-ox-imprint-ten-oxen ox-imprint-ten-root">
      <canvas ref={canvasRef} className="ox-imprint-ten-canvas" aria-hidden="true" />
      <div className="ox-imprint-ten-brocade ox-imprint-ten-brocade-left" aria-hidden="true" />
      <div className="ox-imprint-ten-brocade ox-imprint-ten-brocade-right" aria-hidden="true" />

      <div className="ox-imprint-ten-scroll">
        <header className="ox-imprint-ten-editorial">
          <p className="ox-imprint-ten-jp">
            <span lang="ja">十牛図</span> &middot; SCROLL IV
          </p>
          <h1 className="ox-imprint-ten-title">TEN OXEN</h1>
          <p className="ox-imprint-ten-verse">
            Along the damp mountain path the black ox walks unhurried, its curved horns parting mist where thought
            settles into ink. Nothing is chased; nothing is left behind.
          </p>

          <div className="ox-imprint-ten-seal-row">
            <button
              type="button"
              className="ox-imprint-ten-hanko"
              onClick={triggerInkRipple}
              aria-label="Press ink seal to ripple the mist"
            >
              <span className="ox-imprint-ten-hanko-glyph" lang="ja" aria-hidden="true">
                牛印
              </span>
            </button>
            <div className="ox-imprint-ten-colophon">
              <span className="ox-imprint-ten-seal-hint">PRESS SEAL &middot; RIPPLE MIST</span>
              <span className="ox-imprint-ten-signature">SET 4 &middot; DESIGNED BY GEMINI 4 NEON</span>
            </div>
          </div>
        </header>

        <figure className="ox-imprint-ten-artwork">
          <motion.svg
            className="ox-imprint-ten-svg"
            viewBox="0 0 1100 660"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: 'easeOut' }}
          >
            <defs>
              <linearGradient id="ox-imprint-ten-sumi" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D1D1B" />
                <stop offset="56%" stopColor="#121210" />
                <stop offset="100%" stopColor="#262724" />
              </linearGradient>
              <linearGradient id="ox-imprint-ten-wash" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#383B37" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#171715" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id="ox-imprint-ten-path" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#262825" stopOpacity="0" />
                <stop offset="20%" stopColor="#262825" stopOpacity="0.58" />
                <stop offset="76%" stopColor="#1D1E1C" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#262825" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M 622 146
                 C 686 92 798 88 868 148
                 C 938 208 948 314 892 388
                 C 838 456 730 472 652 432
                 C 618 414 592 384 584 352
                 C 610 388 654 416 710 424
                 C 790 436 872 396 894 316
                 C 914 242 874 166 806 138
                 C 738 112 666 128 622 146 Z"
              fill="#9AA096"
              opacity="0.44"
            />
            <path
              d="M 656 126 A 164 164 0 0 1 904 344"
              fill="none"
              stroke="#7A8177"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="96 14 48 16 140 22"
              opacity="0.38"
            />

            <g className="ox-imprint-ten-willow">
              <path
                d="M 1068 18 C 1018 56 974 126 942 252"
                fill="none"
                stroke="#3C443B"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.72"
              />
              <path
                d="M 1076 42 C 1038 92 1012 164 992 274"
                fill="none"
                stroke="#4C564A"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.62"
              />
              {WILLOW_LEAVES.map((leaf, index) => (
                <ellipse
                  key={index}
                  cx={leaf.x}
                  cy={leaf.y}
                  rx="16"
                  ry="4"
                  transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
                  fill="#4B5849"
                  opacity="0.68"
                />
              ))}
            </g>

            <path
              d="M 104 562 Q 328 538 568 558 Q 786 574 1012 536 Q 814 590 546 582 Q 290 572 104 562 Z"
              fill="url(#ox-imprint-ten-path)"
            />
            <path
              d="M 178 572 Q 460 554 888 558"
              fill="none"
              stroke="#1C1D1A"
              strokeWidth="2.6"
              strokeDasharray="96 14 220 18 140 24"
              opacity="0.42"
            />

            <motion.g
              key={pulseCount}
              className="ox-imprint-ten-ox"
              initial={pulseCount > 0 && !prefersReducedMotion ? { scale: 1 } : false}
              animate={pulseCount > 0 && !prefersReducedMotion ? { scale: [1, 1.012, 1] } : undefined}
              transition={{ duration: 0.75, ease: 'easeInOut' }}
            >
              <g className="ox-imprint-ten-tail">
                <path
                  d="M 294 282
                     C 258 312 238 386 226 462
                     C 222 486 212 508 198 524"
                  fill="none"
                  stroke="#171715"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <path
                  d="M 206 502 C 186 518 176 544 190 562 C 208 552 222 528 214 504 Z"
                  fill="#171715"
                />
                <path
                  d="M 202 518 Q 194 536 196 552"
                  fill="none"
                  stroke="#F3EFE4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.72"
                />
              </g>

              <path
                d="M 304 374 C 288 414 274 446 276 468 C 282 498 294 522 300 544 L 326 544 C 322 516 320 490 326 464 C 336 432 348 408 356 386 Z"
                fill="#363834"
              />
              <path d="M 296 540 L 290 556 L 336 556 L 330 538 Z" fill="#141412" />

              <path
                d="M 652 384 C 662 422 670 452 676 476 L 682 544 L 708 544 L 710 470 C 714 438 714 408 710 384 Z"
                fill="#363834"
              />
              <path d="M 676 538 L 672 554 L 718 554 L 710 536 Z" fill="#141412" />

              <path
                d="M 292 284
                   C 306 244 364 232 434 236
                   C 498 240 544 206 604 198
                   C 658 192 710 212 756 238
                   L 744 398
                   C 722 432 678 448 628 444
                   C 562 440 486 438 418 418
                   C 402 446 392 472 390 498
                   L 394 556
                   L 364 556
                   C 360 526 358 498 348 472
                   C 332 434 304 402 294 362
                   C 286 332 284 306 292 284 Z"
                fill="url(#ox-imprint-ten-sumi)"
              />

              <path
                d="M 552 356
                   C 562 402 574 446 584 494
                   L 584 558
                   L 616 558
                   C 618 524 624 488 634 454
                   C 650 422 668 386 676 352 Z"
                fill="#151513"
              />
              <path d="M 358 552 L 350 568 L 402 568 L 396 550 Z" fill="#10100E" />
              <path d="M 578 554 L 574 570 L 626 570 L 618 552 Z" fill="#10100E" />

              <path
                d="M 326 266 C 396 248 486 246 566 222 C 622 206 674 214 714 236"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="68 12 34 9 92 16 42"
                opacity="0.24"
              />
              <path
                d="M 340 278 C 406 264 492 260 572 238"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="44 18 76 14 38"
                opacity="0.2"
              />
              <path
                d="M 554 252 C 594 272 624 308 638 352"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="36 10 54 14"
                opacity="0.16"
              />
              <path
                d="M 366 364 C 446 392 544 398 636 378"
                fill="none"
                stroke="#4A4E48"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.34"
              />

              <path
                d="M 678 410
                   C 706 432 738 426 766 400
                   C 788 382 812 364 832 350
                   L 764 342
                   C 732 366 704 388 678 410 Z"
                fill="url(#ox-imprint-ten-wash)"
              />

              <path
                d="M 804 244
                   C 844 238 880 218 902 184
                   C 922 152 912 114 868 88
                   C 886 124 880 158 854 184
                   C 834 202 810 214 792 218 Z"
                fill="#1D1D1B"
              />
              <path
                d="M 808 228 C 844 218 876 192 890 156"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.46"
              />

              <path
                d="M 806 258 C 832 246 860 248 876 260 C 860 274 834 278 810 274 Z"
                fill="#262825"
              />

              <path
                d="M 730 236
                   C 756 218 796 218 824 234
                   C 846 250 864 276 882 304
                   C 896 326 910 342 904 364
                   C 898 382 874 390 848 386
                   C 812 380 778 366 752 342
                   C 726 318 716 268 730 236 Z"
                fill="#151513"
              />

              <path
                d="M 862 324
                   C 884 328 902 340 904 358
                   C 902 376 880 388 854 384
                   C 842 374 846 342 862 324 Z"
                fill="#2C2E2B"
              />
              <path
                d="M 870 330 C 888 334 898 344 900 356"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.52"
              />
              <ellipse cx="882" cy="356" rx="8" ry="5.5" transform="rotate(-16 882 356)" fill="#0E0E0D" />
              <path
                d="M 858 372 Q 878 378 894 370"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.56"
              />

              <ellipse cx="826" cy="296" rx="9" ry="5.5" fill="#F3EFE4" opacity="0.88" />
              <circle cx="828" cy="296" r="4.6" fill="#121210" />
              <path
                d="M 808 284 Q 828 278 844 288"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.32"
              />

              <g className="ox-imprint-ten-ear">
                <path
                  d="M 744 268
                     C 716 260 682 266 664 284
                     C 686 298 720 300 748 290 Z"
                  fill="#191917"
                />
                <path
                  d="M 736 276 C 716 274 696 278 682 284"
                  fill="none"
                  stroke="#F3EFE4"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  opacity="0.42"
                />
              </g>

              <path
                d="M 768 242
                   C 728 236 692 214 672 178
                   C 656 144 672 104 734 78
                   C 708 114 708 152 728 182
                   C 744 202 764 214 784 220 Z"
                fill="#141412"
              />
              <path
                d="M 762 228 C 722 214 692 184 690 136"
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="3.6"
                strokeLinecap="round"
                opacity="0.58"
              />
            </motion.g>
          </motion.svg>
        </figure>
      </div>
    </main>
  )
}

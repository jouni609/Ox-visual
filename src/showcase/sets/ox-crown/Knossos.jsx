import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './knossos.css'

export default function Knossos() {
  const reduced = useReducedMotion()
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0
    let startTime = 0

    const grains = Array.from({ length: 140 }, (_, i) => ({
      x: ((i * 197.3) % 100) / 100,
      y: ((i * 313.7) % 100) / 100,
      r: 0.9 + (i % 4) * 0.65,
      a: 0.04 + (i % 5) * 0.018,
    }))

    const paint = (time) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr)
        canvas.height = Math.floor(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const drift = prefersReduced ? 0 : Math.sin(time * 0.00045) * 28

      const base = ctx.createLinearGradient(0, 0, w, h)
      base.addColorStop(0, '#0B3E6D')
      base.addColorStop(0.52, '#11558F')
      base.addColorStop(1, '#093259')
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)

      const wash = ctx.createRadialGradient(
        w * 0.58 + drift,
        h * 0.36,
        24,
        w * 0.56 + drift,
        h * 0.42,
        Math.max(w, h) * 0.62
      )
      wash.addColorStop(0, 'rgba(245, 224, 174, 0.22)')
      wash.addColorStop(0.55, 'rgba(54, 134, 194, 0.14)')
      wash.addColorStop(1, 'rgba(7, 30, 56, 0)')
      ctx.fillStyle = wash
      ctx.fillRect(0, 0, w, h)

      ctx.strokeStyle = 'rgba(244, 236, 224, 0.09)'
      ctx.lineWidth = 1.1
      ctx.beginPath()
      ctx.moveTo(w * 0.08, h * 0.26)
      ctx.lineTo(w * 0.24, h * 0.34)
      ctx.lineTo(w * 0.38, h * 0.31)
      ctx.moveTo(w * 0.66, h * 0.18)
      ctx.lineTo(w * 0.78, h * 0.29)
      ctx.lineTo(w * 0.91, h * 0.24)
      ctx.stroke()

      for (let i = 0; i < grains.length; i += 1) {
        const g = grains[i]
        ctx.fillStyle = i % 3 === 0 ? `rgba(244, 236, 224, ${g.a})` : `rgba(8, 28, 52, ${g.a * 1.4})`
        ctx.beginPath()
        ctx.arc(g.x * w, g.y * h, g.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    paint(0)

    if (!prefersReduced) {
      const tick = (now) => {
        if (!startTime) startTime = now
        paint(now - startTime)
        frameId = window.requestAnimationFrame(tick)
      }
      frameId = window.requestAnimationFrame(tick)
    }

    const onResize = () => paint(0)
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <main className="ox-crown-knossos-page th-ox-crown-knossos">
      <canvas ref={canvasRef} className="ox-crown-knossos-canvas" aria-hidden="true" />

      <div className="ox-crown-knossos-frieze ox-crown-knossos-frieze-top" aria-hidden="true" />

      <div className="ox-crown-knossos-shell">
        <header className="ox-crown-knossos-top">
          <div className="ox-crown-knossos-plate" role="note">
            <span className="ox-crown-knossos-plate-cat" aria-hidden="true">
              HERAKLION FRAG. V · c. 1450 BCE
            </span>
            <span className="ox-crown-knossos-plate-sig">SET 3 · DESIGNED BY GEMINI 4 NEON</span>
          </div>
        </header>

        <figure
          className="ox-crown-knossos-stage"
          aria-label="Minoan Aegean fresco illustration of a dappled white and terracotta aurochs bull in a flying-gallop leap with sweeping forward horns"
        >
          <motion.svg
            className="ox-crown-knossos-svg"
            viewBox="0 0 1240 580"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, x: -24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <linearGradient id="ox-crown-knossos-hide" x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#FAF4E8" />
                <stop offset="68%" stopColor="#EFE3CC" />
                <stop offset="100%" stopColor="#D9C39D" />
              </linearGradient>
              <linearGradient id="ox-crown-knossos-horn" x1="0" y1="0.85" x2="1" y2="0.05">
                <stop offset="0%" stopColor="#C98E2F" />
                <stop offset="56%" stopColor="#FAF2DE" />
                <stop offset="100%" stopColor="#26211F" />
              </linearGradient>
              <linearGradient id="ox-crown-knossos-horn-far" x1="0" y1="0.85" x2="1" y2="0.05">
                <stop offset="0%" stopColor="#A67427" />
                <stop offset="62%" stopColor="#E6D5B6" />
                <stop offset="100%" stopColor="#201C1A" />
              </linearGradient>
              <clipPath id="ox-crown-knossos-body-clip">
                <path d="M244 356 C272 288 358 248 476 238 C584 228 656 172 764 152 C836 138 898 158 940 202 C978 242 1018 272 1014 304 C1008 334 974 344 934 334 C896 324 858 308 824 316 C792 356 734 374 662 368 C586 362 514 372 444 402 C376 430 306 434 264 416 C238 404 232 384 244 356 Z" />
              </clipPath>
            </defs>

            <path
              d="M92 468 Q380 368 710 334 T1186 226"
              fill="none"
              stroke="#E5A93B"
              strokeWidth="2.5"
              strokeDasharray="10 12"
              opacity="0.45"
            />

            <g className="ox-crown-knossos-leap">
              <path
                d="M922 158 C994 146 1068 118 1118 54 C1106 104 1062 152 998 176 C968 186 940 186 916 182 Z"
                fill="url(#ox-crown-knossos-horn-far)"
                stroke="#141923"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />

              <path
                d="M254 342 C192 318 144 340 94 308 C126 360 182 370 250 368 Z"
                fill="#141923"
              />
              <path
                d="M102 312 C82 300 62 300 50 316 C70 330 88 332 104 322 Z"
                fill="#C83E2B"
                stroke="#141923"
                strokeWidth="3"
              />

              <path
                d="M774 308 C816 336 854 370 886 392 C912 410 944 422 972 434 L956 458 C918 446 882 430 848 408 C812 384 776 356 740 328 Z"
                fill="#D7BF97"
                stroke="#141923"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              <path d="M956 426 L992 442 L974 468 L942 454 Z" fill="#141923" />

              <path
                d="M320 392 C272 426 226 462 174 492 C148 506 122 516 98 524 L112 548 C144 536 178 522 212 504 C264 476 312 442 358 414 Z"
                fill="#D7BF97"
                stroke="#141923"
                strokeWidth="4.2"
                strokeLinejoin="round"
              />
              <path d="M110 516 L76 532 L92 558 L124 544 Z" fill="#141923" />

              <path
                d="M244 356 C272 288 358 248 476 238 C584 228 656 172 764 152 C836 138 898 158 940 202 C978 242 1018 272 1014 304 C1008 334 974 344 934 334 C896 324 858 308 824 316 C792 356 734 374 662 368 C586 362 514 372 444 402 C376 430 306 434 264 416 C238 404 232 384 244 356 Z"
                fill="url(#ox-crown-knossos-hide)"
                stroke="#141923"
                strokeWidth="4.8"
                strokeLinejoin="round"
              />

              <g clipPath="url(#ox-crown-knossos-body-clip)">
                <path
                  d="M286 306 C322 276 364 282 386 312 C416 298 446 320 434 354 C418 394 368 408 334 390 C296 400 264 352 286 306 Z"
                  fill="#C83E2B"
                />
                <path
                  d="M492 246 C534 220 594 230 612 268 C646 266 664 308 634 336 C600 364 540 362 518 332 C478 326 462 274 492 246 Z"
                  fill="#E5A93B"
                />
                <path
                  d="M686 168 C734 148 796 162 820 202 C844 236 812 282 764 276 C734 294 686 276 680 238 C662 214 662 182 686 168 Z"
                  fill="#C83E2B"
                />
                <path
                  d="M462 352 C536 334 624 334 714 344 C758 348 790 332 818 308 L826 376 L450 404 Z"
                  fill="#C8AE86"
                  opacity="0.52"
                />
              </g>

              <path
                d="M244 356 C272 288 358 248 476 238 C584 228 656 172 764 152 C836 138 898 158 940 202 C978 242 1018 272 1014 304 C1008 334 974 344 934 334 C896 324 858 308 824 316 C792 356 734 374 662 368 C586 362 514 372 444 402 C376 430 306 434 264 416 C238 404 232 384 244 356 Z"
                fill="none"
                stroke="#141923"
                strokeWidth="4.8"
                strokeLinejoin="round"
              />

              <path
                d="M686 318 C722 300 762 308 792 332 C824 358 854 374 888 380 C916 386 944 388 972 392 L962 420 C922 418 884 412 848 402 C806 390 764 376 720 356"
                fill="url(#ox-crown-knossos-hide)"
                stroke="#141923"
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M960 388 L998 396 L988 426 L952 420 Z" fill="#141923" />

              <path
                d="M404 376 C376 418 334 446 286 468 C246 486 208 496 174 504 L184 530 C226 518 270 504 312 486 C362 464 404 436 438 400"
                fill="url(#ox-crown-knossos-hide)"
                stroke="#141923"
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M184 498 L146 510 L158 538 L196 526 Z" fill="#141923" />

              <path
                d="M842 204 C810 192 782 198 764 214 C786 230 818 230 846 218 Z"
                fill="#F5EDE0"
                stroke="#141923"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path d="M832 212 C812 208 794 210 780 216" fill="none" stroke="#C83E2B" strokeWidth="3" strokeLinecap="round" />

              <path
                d="M956 254 C982 252 1012 270 1016 296 C1018 322 994 340 964 336 C942 332 934 310 938 286 C942 268 948 256 956 254 Z"
                fill="#2E3642"
                stroke="#141923"
                strokeWidth="3.8"
              />
              <ellipse cx="988" cy="294" rx="9" ry="12" transform="rotate(22 988 294)" fill="#10151E" />
              <path d="M950 320 Q978 330 1004 318" fill="none" stroke="#10151E" strokeWidth="3.2" strokeLinecap="round" />

              <path
                d="M894 228 Q918 212 942 228 Q918 244 894 228 Z"
                fill="#FAF4E8"
                stroke="#141923"
                strokeWidth="3.5"
              />
              <circle cx="920" cy="228" r="7.5" fill="#141923" />
              <circle cx="922" cy="226" r="2.6" fill="#FAF4E8" />

              <path
                d="M896 178 C988 164 1084 140 1146 76 C1130 138 1076 190 996 214 C962 224 928 222 900 214 C888 204 888 186 896 178 Z"
                fill="url(#ox-crown-knossos-horn)"
                stroke="#141923"
                strokeWidth="4.8"
                strokeLinejoin="round"
              />
              <path
                d="M914 192 C994 178 1068 156 1120 108"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4.8"
                strokeLinecap="round"
                opacity="0.88"
              />
            </g>
          </motion.svg>
        </figure>

        <footer className="ox-crown-knossos-bottom">
          <div className="ox-crown-knossos-titlewrap">
            <p className="ox-crown-knossos-eyebrow">
              <span>PLATE 05 · BOS PRIMIGENIUS</span>
              <span className="ox-crown-knossos-greek" lang="el">
                Κνωσός
              </span>
            </p>
            <h1 className="ox-crown-knossos-title">KNOSSOS</h1>
          </div>

          <p className="ox-crown-knossos-copy">
            Painted wet into Cretan lime plaster, the dappled aurochs stretches into full flying gallop. Acrobats vaulted its sweeping horns across palace courtyards while Aegean cobalt dried behind them.
          </p>
        </footer>
      </div>

      <div className="ox-crown-knossos-frieze ox-crown-knossos-frieze-bottom" aria-hidden="true" />
    </main>
  )
}

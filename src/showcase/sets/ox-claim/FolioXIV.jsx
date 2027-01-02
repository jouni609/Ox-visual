import { useEffect, useRef } from 'react'
import './folio-xiv.css'

export default function FolioXIV() {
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

      const wood = ctx.createLinearGradient(0, 0, w, h)
      wood.addColorStop(0, '#2a1c14')
      wood.addColorStop(0.5, '#352319')
      wood.addColorStop(1, '#20140e')
      ctx.fillStyle = wood
      ctx.fillRect(0, 0, w, h)

      const padX = Math.max(14, Math.min(48, w * 0.036))
      const padY = Math.max(12, Math.min(28, h * 0.028))
      const pw = w - padX * 2
      const ph = h - padY * 2

      ctx.save()
      ctx.shadowColor = 'rgba(10, 5, 2, 0.55)'
      ctx.shadowBlur = 28
      ctx.shadowOffsetY = 8

      const vellum = ctx.createRadialGradient(w * 0.48, h * 0.46, 40, w * 0.5, h * 0.5, Math.max(pw, ph) * 0.72)
      vellum.addColorStop(0, '#f7f0de')
      vellum.addColorStop(0.66, '#efe2c5')
      vellum.addColorStop(1, '#dcc79f')
      ctx.fillStyle = vellum
      ctx.fillRect(padX, padY, pw, ph)
      ctx.restore()

      let seed = 13720509
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0
        return seed / 4294967296
      }

      ctx.save()
      ctx.beginPath()
      ctx.rect(padX, padY, pw, ph)
      ctx.clip()

      for (let i = 0; i < 24; i++) {
        const cx = padX + rand() * pw
        const cy = padY + rand() * ph
        const r = 60 + rand() * 190
        const stain = ctx.createRadialGradient(cx, cy, 4, cx, cy, r)
        stain.addColorStop(0, rand() > 0.5 ? 'rgba(176, 134, 78, 0.065)' : 'rgba(255, 250, 236, 0.08)')
        stain.addColorStop(1, 'rgba(239, 226, 197, 0)')
        ctx.fillStyle = stain
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2)
      }

      const pores = Math.min(4800, Math.floor((pw * ph) / 280))
      for (let i = 0; i < pores; i++) {
        const x = padX + rand() * pw
        const y = padY + rand() * ph
        const a = 0.03 + rand() * 0.055
        ctx.fillStyle = `rgba(116, 82, 46, ${a})`
        ctx.fillRect(x, y, 1.2, 1.2)
      }

      ctx.strokeStyle = 'rgba(154, 48, 36, 0.14)'
      ctx.lineWidth = 1
      for (let y = padY + 46; y < padY + ph - 36; y += 30) {
        ctx.beginPath()
        ctx.moveTo(padX + 26, y)
        ctx.lineTo(padX + pw - 26, y)
        ctx.stroke()
      }

      ctx.strokeStyle = 'rgba(154, 48, 36, 0.2)'
      ctx.beginPath()
      ctx.moveTo(padX + 38, padY + 24)
      ctx.lineTo(padX + 38, padY + ph - 24)
      ctx.moveTo(padX + pw - 38, padY + 24)
      ctx.lineTo(padX + pw - 38, padY + ph - 24)
      ctx.stroke()

      ctx.fillStyle = 'rgba(72, 46, 26, 0.36)'
      for (let y = padY + 46; y < padY + ph - 36; y += 30) {
        ctx.beginPath()
        ctx.arc(padX + pw - 16, y, 1.4, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }

    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [])

  return (
    <main className="th-ox-claim-folio">
      <canvas ref={canvasRef} className="ox-claim-fx-canvas" aria-hidden="true" />

      <div className="ox-claim-fx-page">
        <header className="ox-claim-fx-header">
          <div className="ox-claim-fx-heading-group">
            <p className="ox-claim-fx-rubric" lang="la">INCIPIT LIBER QUARTUS · DE MEMBRANA</p>
            <h1 className="ox-claim-fx-title" lang="la">Folio XIV</h1>
          </div>
          <p className="ox-claim-fx-marginal" lang="la">VITULUS · ANNO MCCCLXXII</p>
        </header>

        <figure className="ox-claim-fx-stage" aria-hidden="true">
          <svg className="ox-claim-fx-svg" viewBox="0 0 1040 640" role="presentation">
            <defs>
              <linearGradient id="ox-claim-fx-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f8e08e" />
                <stop offset="45%" stopColor="#d4a43f" />
                <stop offset="100%" stopColor="#94681c" />
              </linearGradient>
              <linearGradient id="ox-claim-fx-lapis" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#264b8c" />
                <stop offset="65%" stopColor="#1b376b" />
                <stop offset="100%" stopColor="#12264d" />
              </linearGradient>
              <linearGradient id="ox-claim-fx-hide" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9f1de" />
                <stop offset="68%" stopColor="#ecddc0" />
                <stop offset="100%" stopColor="#d4be96" />
              </linearGradient>
              <linearGradient id="ox-claim-fx-spot" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#b96d32" />
                <stop offset="55%" stopColor="#8f491c" />
                <stop offset="100%" stopColor="#663010" />
              </linearGradient>
              <linearGradient id="ox-claim-fx-curl" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f8efd9" />
                <stop offset="55%" stopColor="#e8d6b2" />
                <stop offset="100%" stopColor="#bfa478" />
              </linearGradient>
              <pattern id="ox-claim-fx-diaper" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 14 0 L 28 14 L 14 28 L 0 14 Z" fill="none" stroke="#d4a43f" strokeWidth="0.9" opacity="0.34" />
                <circle cx="14" cy="14" r="2.2" fill="#e6c467" opacity="0.45" />
              </pattern>
              <clipPath id="ox-claim-fx-arch-clip">
                <path d="M 178 584 L 178 198 C 178 96, 308 38, 496 38 C 684 38, 814 96, 814 198 L 814 584 Z" />
              </clipPath>
              <clipPath id="ox-claim-fx-calf-clip">
                <path d="M 182 204 C 194 166, 224 148, 266 150 C 314 152, 366 162, 412 158 C 446 154, 480 156, 498 184 C 508 202, 508 232, 502 262 C 498 282, 498 302, 504 322 L 512 348 L 498 406 L 490 426 L 458 422 L 478 406 L 486 348 C 476 322, 462 302, 444 290 C 392 302, 326 304, 274 294 L 266 350 L 260 406 L 252 426 L 218 422 L 238 406 L 242 350 L 234 292 C 202 288, 178 268, 178 234 C 178 222, 179 212, 182 204 Z" />
              </clipPath>
            </defs>

            <g id="ox-claim-fx-marginalia" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 148 564 C 96 514, 82 436, 108 352 C 132 276, 84 214, 114 134 C 132 88, 176 58, 224 44" stroke="#5c4223" strokeWidth="2.2" />
              <path d="M 102 384 C 74 368, 66 342, 82 324 C 96 336, 108 356, 102 384 Z" fill="#3a6139" stroke="#362213" strokeWidth="1.4" />
              <path d="M 118 262 C 88 254, 72 232, 82 212 C 102 222, 116 240, 118 262 Z" fill="#9c2920" stroke="#362213" strokeWidth="1.4" />
              <circle cx="106" cy="148" r="10" fill="url(#ox-claim-fx-gold)" stroke="#472d1b" strokeWidth="1.5" />
              <circle cx="94" cy="466" r="7.5" fill="url(#ox-claim-fx-gold)" stroke="#472d1b" strokeWidth="1.4" />

              <path d="M 848 118 C 886 154, 906 218, 886 286 C 870 338, 910 388, 888 456" stroke="#5c4223" strokeWidth="2.2" />
              <path d="M 896 226 C 926 212, 944 226, 938 248 C 918 252, 902 244, 896 226 Z" fill="#3a6139" stroke="#362213" strokeWidth="1.4" />
              <circle cx="892" cy="158" r="8.5" fill="url(#ox-claim-fx-gold)" stroke="#472d1b" strokeWidth="1.4" />

              <g id="ox-claim-fx-quill" transform="translate(866 472) rotate(-22)">
                <path d="M 0 88 L 12 10 C 30 22, 42 46, 36 74 C 24 72, 12 78, 0 88 Z" fill="#f7f1e0" stroke="#472d1b" strokeWidth="1.8" />
                <path d="M 12 10 L -10 116" stroke="#472d1b" strokeWidth="2.4" />
                <path d="M 8 36 L 24 44 M 6 52 L 28 58 M 4 68 L 22 72" stroke="#9b8162" strokeWidth="1.1" />
              </g>
            </g>

            <g id="ox-claim-fx-arch-frame">
              <path d="M 164 598 L 164 196 C 164 86, 302 24, 496 24 C 690 24, 828 86, 828 196 L 828 598 Z" fill="url(#ox-claim-fx-gold)" stroke="#472d1b" strokeWidth="3.2" />
              <path d="M 178 584 L 178 198 C 178 96, 308 38, 496 38 C 684 38, 814 96, 814 198 L 814 584 Z" fill="url(#ox-claim-fx-lapis)" stroke="#472d1b" strokeWidth="2.4" />

              <g clipPath="url(#ox-claim-fx-arch-clip)">
                <rect x="178" y="38" width="636" height="546" fill="url(#ox-claim-fx-diaper)" />
                <path d="M 178 486 C 310 470, 520 468, 814 484 L 814 584 L 178 584 Z" fill="#3b5e36" />
                <path d="M 178 504 C 330 492, 540 492, 814 508 L 814 584 L 178 584 Z" fill="#2e4c2b" />
                <g stroke="#e8cf7a" strokeWidth="1.6" strokeLinecap="round" opacity="0.72">
                  <path d="M 224 522 L 220 502 M 234 524 L 238 504 M 278 532 L 274 510 M 722 528 L 728 504 M 756 534 L 750 512" />
                </g>
              </g>
            </g>

            <g id="ox-claim-fx-calf" transform="translate(154 114) scale(1.12)">
              <ellipse cx="338" cy="422" rx="188" ry="15" fill="#182b17" opacity="0.45" />

              <g id="ox-claim-fx-far-legs">
                <path d="M 206 270 C 198 298, 192 322, 188 342 C 184 364, 180 384, 178 400 L 158 412 L 188 416 L 198 398 C 202 378, 208 358, 214 340 C 220 318, 228 298, 236 284 Z" fill="#d4bf9a" stroke="#472d1b" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M 158 412 L 178 398 L 196 402 L 188 416 Z" fill="#472d1b" />
                <path d="M 424 274 C 434 300, 442 320, 444 340 C 440 362, 436 382, 434 398 L 416 412 L 446 416 L 456 398 C 460 378, 466 356, 468 336 C 464 312, 460 292, 454 274 Z" fill="#d4bf9a" stroke="#472d1b" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M 416 412 L 434 398 L 454 402 L 446 416 Z" fill="#472d1b" />
              </g>

              <g id="ox-claim-fx-tail">
                <path d="M 496 196 C 512 216, 516 276, 514 332" fill="none" stroke="#472d1b" strokeWidth="7" strokeLinecap="round" />
                <path d="M 496 196 C 512 216, 516 276, 514 332" fill="none" stroke="#ecddc0" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M 514 324 C 530 340, 532 364, 514 378 C 500 364, 500 342, 512 324 Z" fill="#733916" stroke="#472d1b" strokeWidth="2.2" />
              </g>

              <g id="ox-claim-fx-body">
                <path d="M 182 204 C 194 166, 224 148, 266 150 C 314 152, 366 162, 412 158 C 446 154, 480 156, 498 184 C 508 202, 508 232, 502 262 C 498 282, 498 302, 504 322 L 512 348 L 498 406 L 490 426 L 458 422 L 478 406 L 486 348 C 476 322, 462 302, 444 290 C 392 302, 326 304, 274 294 L 266 350 L 260 406 L 252 426 L 218 422 L 238 406 L 242 350 L 234 292 C 202 288, 178 268, 178 234 C 178 222, 179 212, 182 204 Z" fill="url(#ox-claim-fx-hide)" />
                <g clipPath="url(#ox-claim-fx-calf-clip)">
                  <path d="M 358 152 C 406 148, 456 152, 484 182 C 492 212, 470 248, 434 252 C 394 256, 358 236, 350 202 C 344 180, 348 162, 358 152 Z" fill="url(#ox-claim-fx-spot)" />
                  <path d="M 196 154 C 232 146, 272 166, 286 198 C 294 224, 278 256, 246 260 C 214 264, 186 242, 184 206 Z" fill="url(#ox-claim-fx-spot)" />
                  <path d="M 176 262 C 244 292, 372 294, 492 264 L 516 322 L 176 322 Z" fill="#526074" opacity="0.18" />
                  <path d="M 186 196 L 498 196 M 182 222 L 502 222 M 184 248 L 498 248 M 204 274 L 486 274" stroke="#9e2a20" strokeWidth="1.2" opacity="0.46" />
                  <path d="M 318 214 C 334 210, 348 224, 342 242 C 336 254, 316 256, 308 242 C 302 230, 306 218, 318 214 Z" fill="url(#ox-claim-fx-spot)" opacity="0.88" />
                </g>
                <path d="M 182 204 C 194 166, 224 148, 266 150 C 314 152, 366 162, 412 158 C 446 154, 480 156, 498 184 C 508 202, 508 232, 502 262 C 498 282, 498 302, 504 322 L 512 348 L 498 406 L 490 426 L 458 422 L 478 406 L 486 348 C 476 322, 462 302, 444 290 C 392 302, 326 304, 274 294 L 266 350 L 260 406 L 252 426 L 218 422 L 238 406 L 242 350 L 234 292 C 202 288, 178 268, 178 234 C 178 222, 179 212, 182 204 Z" fill="none" stroke="#472d1b" strokeWidth="2.6" strokeLinejoin="round" />
                <path d="M 218 422 L 238 406 L 260 408 L 252 426 Z" fill="#472d1b" />
                <path d="M 237 412 L 235 424" stroke="#f1e4c9" strokeWidth="1.6" />
                <path d="M 458 422 L 478 406 L 498 408 L 490 426 Z" fill="#472d1b" />
                <path d="M 477 412 L 475 424" stroke="#f1e4c9" strokeWidth="1.6" />
              </g>

              <g className="ox-claim-fx-vellum-peel">
                <path d="M 326 244 C 374 276, 434 306, 492 302 C 538 300, 582 284, 620 264 C 594 326, 544 360, 476 368 C 414 374, 356 332, 326 244 Z" fill="#1b120b" opacity="0.26" />
                <path d="M 324 238 C 362 258, 404 268, 446 264 C 496 260, 554 240, 616 218 L 616 408 C 548 410, 474 384, 420 338 C 370 298, 340 272, 324 238 Z" fill="url(#ox-claim-fx-curl)" stroke="#5b3c22" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M 358 262 C 420 282, 502 280, 608 250 M 384 288 C 444 308, 520 308, 608 282 M 418 316 C 474 334, 536 336, 608 316 M 456 346 C 504 360, 556 364, 608 350" fill="none" stroke="#9e2a20" strokeWidth="1.35" opacity="0.62" />
                <path d="M 564 236 L 564 402" fill="none" stroke="#d4a43f" strokeWidth="4" opacity="0.78" />
                <path d="M 462 260 C 486 254, 508 262, 512 282 C 514 300, 490 314, 466 306 C 448 300, 444 268, 462 260 Z" fill="url(#ox-claim-fx-spot)" opacity="0.52" />
              </g>

              <g className="ox-claim-fx-head-group">
                <path d="M 186 218 C 180 182, 190 144, 214 124 C 236 108, 272 114, 286 138 C 292 162, 282 194, 266 218 C 244 242, 202 246, 186 218 Z" fill="url(#ox-claim-fx-hide)" />
                <path d="M 186 218 C 180 182, 190 144, 214 124" fill="none" stroke="#472d1b" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M 190 226 C 184 252, 194 276, 212 288" fill="none" stroke="#472d1b" strokeWidth="2.2" strokeLinecap="round" />

                <path d="M 224 128 C 204 114, 192 94, 196 76 C 208 88, 222 100, 238 112 Z" fill="url(#ox-claim-fx-gold)" stroke="#472d1b" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M 284 122 C 304 106, 318 88, 318 70 C 304 82, 288 94, 272 108 Z" fill="url(#ox-claim-fx-gold)" stroke="#472d1b" strokeWidth="2.4" strokeLinejoin="round" />

                <path d="M 218 144 C 190 134, 160 140, 146 156 C 166 168, 194 170, 220 158 Z" fill="#9c5524" stroke="#472d1b" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M 208 150 C 188 146, 170 150, 160 156 C 176 162, 194 162, 210 156 Z" fill="#dfb09f" />

                <path d="M 294 138 C 322 130, 350 136, 362 152 C 342 164, 316 166, 292 154 Z" fill="#9c5524" stroke="#472d1b" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M 302 144 C 322 140, 338 144, 348 150 C 334 156, 316 156, 300 150 Z" fill="#dfb09f" />

                <path d="M 222 124 C 242 110, 276 110, 294 126 C 312 144, 328 174, 344 202 C 354 220, 350 242, 332 252 C 312 262, 286 254, 272 234 C 254 210, 232 184, 218 158 C 212 144, 214 132, 222 124 Z" fill="url(#ox-claim-fx-hide)" stroke="#472d1b" strokeWidth="2.6" />

                <path d="M 224 128 C 240 120, 258 128, 260 148 C 262 166, 246 182, 230 176 C 216 170, 214 142, 224 128 Z" fill="url(#ox-claim-fx-spot)" opacity="0.9" />
                <path d="M 298 198 C 318 194, 340 204, 348 220 C 352 236, 342 252, 324 256 C 304 260, 286 248, 284 230 C 280 214, 286 202, 298 198 Z" fill="#e2b4a2" stroke="#472d1b" strokeWidth="2.2" />

                <ellipse cx="308" cy="232" rx="6.5" ry="4" transform="rotate(24 308 232)" fill="#472d1b" />
                <ellipse cx="336" cy="222" rx="6.5" ry="4" transform="rotate(-18 336 222)" fill="#472d1b" />
                <path d="M 316 246 C 326 248, 336 244, 342 238" fill="none" stroke="#472d1b" strokeWidth="2.2" strokeLinecap="round" />

                <path d="M 238 176 C 248 168, 262 170, 268 180 C 258 188, 244 186, 238 176 Z" fill="#ffffff" stroke="#472d1b" strokeWidth="1.9" />
                <circle cx="255" cy="179" r="4.4" fill="#2c1a0e" />
                <circle cx="256.5" cy="177.5" r="1.3" fill="#ffffff" />
                <path d="M 236 168 C 246 162, 260 162, 270 170" fill="none" stroke="#472d1b" strokeWidth="2" strokeLinecap="round" />

                <path d="M 294 156 C 302 152, 312 154, 316 162 C 308 168, 298 166, 294 156 Z" fill="#ffffff" stroke="#472d1b" strokeWidth="1.7" />
                <circle cx="306" cy="160" r="3.6" fill="#2c1a0e" />
                <circle cx="307.2" cy="158.8" r="1.1" fill="#ffffff" />
                <path d="M 292 149 C 300 144, 310 146, 318 153" fill="none" stroke="#472d1b" strokeWidth="1.8" strokeLinecap="round" />

                <path d="M 250 132 C 260 138, 272 136, 280 128" fill="none" stroke="#8f5d32" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </figure>

        <footer className="ox-claim-fx-footer">
          <p className="ox-claim-fx-colophon" lang="la">EXPLICIT FOLIO XIV · SCRIPTORIUM MONASTERII</p>
          <p className="ox-claim-fx-sig">SET 17 · DESIGNED BY GEMINI NEON</p>
        </footer>
      </div>
    </main>
  )
}

import { useEffect, useRef } from 'react'
import './sang-de-boeuf.css'

export default function SangDeBoeuf() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0

    const crackleSegments = (() => {
      let seed = 17400918
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0
        return seed / 4294967296
      }

      const cols = 10
      const rows = 10
      const pts = []
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = ((c + 0.18 + rand() * 0.64) / cols) * 2 - 1
          const y = ((r + 0.18 + rand() * 0.64) / rows) * 2 - 1
          pts.push([x, y])
        }
      }

      const segs = []
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const [x2, y2] = pts[j]
          const d = Math.hypot(x2 - x1, y2 - y1)
          if (d < 0.34 && rand() > 0.32) {
            const mx = (x1 + x2) * 0.5 + (rand() - 0.5) * 0.05
            const my = (y1 + y2) * 0.5 + (rand() - 0.5) * 0.05
            segs.push([x1, y1, mx, my, x2, y2, rand() > 0.5 ? 1 : 0.45])
          }
        }
      }
      return segs
    })()

    const render = (timeMs) => {
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.max(1, Math.floor(w * dpr)) || canvas.height !== Math.max(1, Math.floor(h * dpr))) {
        canvas.width = Math.max(1, Math.floor(w * dpr))
        canvas.height = Math.max(1, Math.floor(h * dpr))
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const phase = reducedMotion ? 0 : timeMs * 0.00028
      const lightShiftX = Math.cos(phase) * 18
      const lightShiftY = Math.sin(phase * 0.7) * 12

      const bg = ctx.createRadialGradient(w * 0.54, h * 0.46, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.78)
      bg.addColorStop(0, '#2a181a')
      bg.addColorStop(0.55, '#1b1012')
      bg.addColorStop(1, '#10090a')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      const isMobile = w <= 720
      const cx = isMobile ? w * 0.5 : w * 0.57
      const cy = isMobile ? h * 0.46 : h * 0.465
      const radius = isMobile
        ? Math.min(w * 0.45, h * 0.27)
        : Math.min(w * 0.34, h * 0.405)

      ctx.save()
      ctx.shadowColor = 'rgba(0, 0, 0, 0.72)'
      ctx.shadowBlur = radius * 0.24
      ctx.shadowOffsetY = radius * 0.08
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.fillStyle = '#e7eae0'
      ctx.fill()
      ctx.restore()

      const rim = ctx.createRadialGradient(
        cx - radius * 0.22 + lightShiftX * 0.3,
        cy - radius * 0.24 + lightShiftY * 0.3,
        radius * 0.2,
        cx,
        cy,
        radius
      )
      rim.addColorStop(0, '#f3f4ec')
      rim.addColorStop(0.84, '#d9ded0')
      rim.addColorStop(0.94, '#b8a89f')
      rim.addColorStop(1, '#683034')
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.fillStyle = rim
      ctx.fill()

      const glazeR = radius * 0.945
      const glaze = ctx.createRadialGradient(
        cx - glazeR * 0.16 + lightShiftX * 0.4,
        cy - glazeR * 0.2 + lightShiftY * 0.4,
        glazeR * 0.06,
        cx,
        cy,
        glazeR
      )
      glaze.addColorStop(0, '#c82d37')
      glaze.addColorStop(0.36, '#961522')
      glaze.addColorStop(0.72, '#620915')
      glaze.addColorStop(0.9, '#3e040c')
      glaze.addColorStop(0.97, '#b94d50')
      glaze.addColorStop(1, '#e7eae0')
      ctx.beginPath()
      ctx.arc(cx, cy, glazeR, 0, Math.PI * 2)
      ctx.fillStyle = glaze
      ctx.fill()

      const wellR = radius * 0.78
      const wellRing = ctx.createRadialGradient(cx, cy, wellR * 0.86, cx, cy, wellR * 1.06)
      wellRing.addColorStop(0, 'rgba(32, 3, 8, 0)')
      wellRing.addColorStop(0.55, 'rgba(26, 2, 7, 0.36)')
      wellRing.addColorStop(0.78, 'rgba(235, 238, 228, 0.22)')
      wellRing.addColorStop(1, 'rgba(235, 238, 228, 0)')
      ctx.beginPath()
      ctx.arc(cx, cy, wellR * 1.06, 0, Math.PI * 2)
      ctx.fillStyle = wellRing
      ctx.fill()

      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, glazeR * 0.985, 0, Math.PI * 2)
      ctx.clip()

      for (const [x1, y1, mx, my, x2, y2, weight] of crackleSegments) {
        ctx.beginPath()
        ctx.moveTo(cx + x1 * glazeR, cy + y1 * glazeR)
        ctx.quadraticCurveTo(cx + mx * glazeR, cy + my * glazeR, cx + x2 * glazeR, cy + y2 * glazeR)
        ctx.strokeStyle = weight > 0.7 ? 'rgba(38, 4, 10, 0.24)' : 'rgba(238, 234, 224, 0.12)'
        ctx.lineWidth = weight > 0.7 ? 1 : 0.65
        ctx.stroke()
      }

      const oxScale = (radius * 1.54) / 680
      ctx.save()
      ctx.translate(cx - 338 * oxScale, cy - 242 * oxScale)
      ctx.scale(oxScale, oxScale)

      const strokeCeladon = (pathStr, width, alpha) => {
        ctx.save()
        ctx.strokeStyle = `rgba(240, 242, 232, ${alpha})`
        ctx.lineWidth = width
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.stroke(new Path2D(pathStr))
        ctx.restore()
      }

      const fillPath = (pathStr, fillStyle, shadow = false) => {
        ctx.save()
        if (shadow) {
          ctx.shadowColor = 'rgba(28, 2, 6, 0.56)'
          ctx.shadowBlur = 16
          ctx.shadowOffsetY = 8
        }
        ctx.fillStyle = fillStyle
        ctx.fill(new Path2D(pathStr))
        ctx.restore()
      }

      const farHornGrad = ctx.createLinearGradient(232, 62, 396, 214)
      farHornGrad.addColorStop(0, '#eef0e6')
      farHornGrad.addColorStop(0.38, '#cc6a6b')
      farHornGrad.addColorStop(0.78, '#6e0e1b')
      farHornGrad.addColorStop(1, '#34040b')
      fillPath(
        'M 232 214 C 304 196, 376 154, 398 90 C 406 68, 380 54, 344 58 C 320 60, 298 70, 284 78 C 316 76, 348 80, 354 102 C 360 128, 314 162, 238 188 Z',
        farHornGrad,
        true
      )
      strokeCeladon('M 244 202 C 308 182, 366 144, 384 92 C 390 74, 370 64, 340 66', 5, 0.85)
      ctx.strokeStyle = 'rgba(42, 4, 10, 0.62)'
      ctx.lineWidth = 2.6
      ctx.lineCap = 'round'
      ctx.stroke(new Path2D('M 264 180 L 274 198 M 286 170 L 298 188 M 308 158 L 320 174 M 328 144 L 340 158 M 346 128 L 358 140'))

      const bodyGrad = ctx.createRadialGradient(340, 212, 24, 392, 276, 250)
      bodyGrad.addColorStop(0, '#e36468')
      bodyGrad.addColorStop(0.32, '#9e1926')
      bodyGrad.addColorStop(0.74, '#560813')
      bodyGrad.addColorStop(1, '#2b0309')
      fillPath(
        'M 236 226 C 254 182, 286 144, 336 140 C 370 138, 398 154, 434 162 C 474 170, 514 168, 548 192 C 584 218, 602 276, 586 334 C 574 374, 524 392, 444 392 C 356 392, 266 388, 210 374 C 186 368, 182 344, 198 320 C 216 294, 224 256, 236 226 Z',
        bodyGrad,
        true
      )

      const ridgeGrad = ctx.createLinearGradient(266, 140, 566, 230)
      ridgeGrad.addColorStop(0, 'rgba(244, 245, 236, 0.88)')
      ridgeGrad.addColorStop(0.55, 'rgba(218, 224, 212, 0.62)')
      ridgeGrad.addColorStop(1, 'rgba(180, 90, 92, 0.1)')
      fillPath(
        'M 266 184 C 292 152, 326 142, 366 148 C 402 154, 434 168, 474 172 C 510 176, 542 192, 566 226 C 534 202, 496 188, 456 186 C 414 184, 384 170, 348 168 C 314 166, 286 174, 266 184 Z',
        ridgeGrad
      )

      ctx.strokeStyle = 'rgba(46, 5, 12, 0.56)'
      ctx.lineWidth = 5.5
      ctx.stroke(new Path2D('M 294 172 C 282 204, 276 244, 286 286 C 296 312, 324 326, 356 322'))

      fillPath(
        'M 412 312 C 454 288, 516 286, 558 310 C 578 322, 578 356, 550 372 C 516 388, 456 386, 412 378 C 396 374, 394 326, 412 312 Z',
        '#6a0d19',
        true
      )
      strokeCeladon('M 424 316 C 460 298, 512 298, 548 318', 5.5, 0.78)
      fillPath(
        'M 416 364 C 400 364, 386 368, 382 378 C 380 384, 388 388, 404 388 C 414 388, 420 382, 418 372 Z',
        '#38050d'
      )
      strokeCeladon('M 386 376 C 394 372, 404 372, 412 374', 2, 0.72)

      fillPath(
        'M 218 308 C 242 298, 282 314, 306 340 C 326 362, 352 370, 374 366 L 372 388 C 334 394, 282 388, 244 374 C 216 364, 202 322, 218 308 Z',
        '#75101d',
        true
      )
      strokeCeladon('M 232 314 C 258 316, 284 334, 308 354 C 326 368, 348 374, 366 372', 5, 0.82)
      fillPath(
        'M 358 366 C 372 365, 384 370, 386 380 C 388 387, 378 390, 364 389 C 356 388, 354 376, 358 366 Z',
        '#38050d'
      )
      strokeCeladon('M 364 374 C 372 373, 378 375, 382 378', 2, 0.72)

      ctx.strokeStyle = '#38050d'
      ctx.lineWidth = 8
      ctx.stroke(new Path2D('M 584 324 C 600 346, 592 376, 558 394 C 538 404, 518 406, 502 400'))
      fillPath('M 510 398 C 492 392, 474 396, 462 408 C 478 414, 498 412, 512 402 Z', '#2c0309')

      fillPath('M 220 242 C 246 238, 268 246, 278 262 C 258 270, 234 268, 216 254 Z', '#630c18')
      strokeCeladon('M 226 248 C 244 246, 260 250, 268 258', 2.8, 0.65)
      fillPath('M 164 228 C 140 222, 120 228, 112 242 C 130 248, 150 246, 166 236 Z', '#520913')

      const headGrad = ctx.createLinearGradient(110, 210, 240, 348)
      headGrad.addColorStop(0, '#cf3c44')
      headGrad.addColorStop(0.5, '#821320')
      headGrad.addColorStop(1, '#38050c')
      fillPath(
        'M 176 212 C 206 202, 238 214, 248 242 C 256 266, 242 292, 214 314 C 186 336, 154 350, 126 348 C 98 346, 84 328, 86 302 C 88 282, 110 262, 134 244 C 150 230, 160 218, 176 212 Z',
        headGrad,
        true
      )
      strokeCeladon('M 176 222 C 158 240, 134 266, 108 294', 6.5, 0.78)
      fillPath('M 90 294 C 108 286, 136 296, 148 314 C 156 330, 144 348, 120 348 C 98 346, 84 328, 86 308 Z', '#5c0a15')

      ctx.fillStyle = '#240207'
      ctx.save()
      ctx.translate(104, 316)
      ctx.rotate(-0.42)
      ctx.beginPath()
      ctx.ellipse(0, 0, 8, 4.8, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      ctx.save()
      ctx.translate(132, 326)
      ctx.rotate(0.32)
      ctx.beginPath()
      ctx.ellipse(0, 0, 8, 4.8, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      ctx.strokeStyle = '#240207'
      ctx.lineWidth = 2.6
      ctx.stroke(new Path2D('M 104 336 C 116 342, 128 342, 138 336'))

      fillPath('M 170 264 C 182 256, 196 258, 204 266 C 194 272, 180 272, 170 264 Z', '#240207')
      strokeCeladon('M 174 262 C 184 258, 194 258, 200 263', 2.4, 0.85)

      const nearHornGrad = ctx.createLinearGradient(72, 54, 212, 226)
      nearHornGrad.addColorStop(0, '#f3f5ec')
      nearHornGrad.addColorStop(0.36, '#cf6b6d')
      nearHornGrad.addColorStop(0.76, '#6e0e1b')
      nearHornGrad.addColorStop(1, '#32040a')
      fillPath(
        'M 206 226 C 144 222, 84 196, 68 138 C 56 92, 92 56, 152 54 C 174 54, 194 60, 208 66 C 174 68, 134 78, 122 108 C 110 140, 150 176, 212 192 Z',
        nearHornGrad,
        true
      )
      strokeCeladon('M 196 212 C 136 200, 90 172, 82 132 C 74 96, 104 68, 156 62', 5.5, 0.92)
      ctx.strokeStyle = 'rgba(42, 4, 10, 0.68)'
      ctx.lineWidth = 2.8
      ctx.stroke(new Path2D('M 184 188 L 178 216 M 164 180 L 154 206 M 142 170 L 130 192 M 122 156 L 108 174 M 106 140 L 90 152 M 96 120 L 80 128'))

      ctx.restore()

      const gloss = ctx.createRadialGradient(
        cx - glazeR * 0.34 + lightShiftX,
        cy - glazeR * 0.36 + lightShiftY,
        glazeR * 0.02,
        cx - glazeR * 0.24 + lightShiftX,
        cy - glazeR * 0.26 + lightShiftY,
        glazeR * 0.62
      )
      gloss.addColorStop(0, 'rgba(255, 252, 246, 0.26)')
      gloss.addColorStop(0.32, 'rgba(255, 248, 240, 0.08)')
      gloss.addColorStop(1, 'rgba(255, 248, 240, 0)')
      ctx.fillStyle = gloss
      ctx.fillRect(cx - glazeR, cy - glazeR, glazeR * 2, glazeR * 2)

      ctx.restore()

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render)
      }
    }

    render(0)
    const onResize = () => render(performance.now())
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <main className="th-ox-claim-sangdeboeuf">
      <canvas ref={canvasRef} className="ox-claim-sdb-canvas" aria-hidden="true" />

      <div className="ox-claim-sdb-vitrine">
        <header className="ox-claim-sdb-header">
          <p className="ox-claim-sdb-zh" lang="zh">郎窯紅 · 景德鎮</p>
          <h1 className="ox-claim-sdb-title" lang="fr">Sang-de-Boeuf</h1>
          <p className="ox-claim-sdb-meta">COPPER-RED PORCELAIN CHARGER · c. 1740</p>
        </header>

        <footer className="ox-claim-sdb-footer">
          <p className="ox-claim-sdb-provenance">QIANLONG KILN · DIAMETER 42.5 CM</p>
          <p className="ox-claim-sdb-sig">SET 17 · DESIGNED BY GEMINI NEON</p>
        </footer>
      </div>
    </main>
  )
}

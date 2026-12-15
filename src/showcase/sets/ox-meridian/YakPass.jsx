import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './yak-pass.css'

function drawYakScene(ctx, width, height, altitude, blizzard, time) {
  const altNorm = (altitude - 3200) / (5600 - 3200)
  const windSpeed = (blizzard ? 2.6 : 0.75) + altNorm * 0.85

  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.72)
  if (blizzard) {
    skyGrad.addColorStop(0, '#2C4763')
    skyGrad.addColorStop(0.5, '#7898B4')
    skyGrad.addColorStop(1, '#DCE7F0')
  } else {
    skyGrad.addColorStop(0, '#162E4D')
    skyGrad.addColorStop(0.42, '#4A749E')
    skyGrad.addColorStop(0.78, '#BBD4E8')
    skyGrad.addColorStop(1, '#E6EFF6')
  }
  ctx.fillStyle = skyGrad
  ctx.fillRect(0, 0, width, height)

  const sunX = width * 0.22
  const sunY = height * (0.22 + (1 - altNorm) * 0.06)
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, width * 0.24)
  sunGrad.addColorStop(0, blizzard ? 'rgba(246, 240, 224, 0.55)' : 'rgba(255, 245, 214, 0.92)')
  sunGrad.addColorStop(0.28, 'rgba(246, 218, 152, 0.28)')
  sunGrad.addColorStop(1, 'rgba(246, 218, 152, 0)')
  ctx.fillStyle = sunGrad
  ctx.fillRect(0, 0, width, height * 0.75)

  ctx.beginPath()
  ctx.moveTo(0, height * 0.68)
  const farPeaks = [
    [0.0, 0.56],
    [0.11, 0.34],
    [0.21, 0.44],
    [0.34, 0.24],
    [0.46, 0.39],
    [0.58, 0.21],
    [0.7, 0.36],
    [0.83, 0.26],
    [0.94, 0.41],
    [1.0, 0.35],
  ]
  farPeaks.forEach(([px, py]) => {
    ctx.lineTo(width * px, height * (py + (1 - altNorm) * 0.06))
  })
  ctx.lineTo(width, height * 0.78)
  ctx.lineTo(0, height * 0.78)
  ctx.closePath()
  ctx.fillStyle = blizzard ? '#8BA6BC' : '#6A8CAB'
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(0, height * 0.72)
  const midPeaks = [
    [0.0, 0.62],
    [0.16, 0.45],
    [0.29, 0.54],
    [0.45, 0.39],
    [0.62, 0.51],
    [0.78, 0.37],
    [0.92, 0.49],
    [1.0, 0.45],
  ]
  midPeaks.forEach(([px, py]) => {
    ctx.lineTo(width * px, height * (py + (1 - altNorm) * 0.04))
  })
  ctx.lineTo(width, height * 0.85)
  ctx.lineTo(0, height * 0.85)
  ctx.closePath()
  ctx.fillStyle = blizzard ? '#B9CDDD' : '#A9C3D8'
  ctx.fill()

  const poleLeftX = width * 0.07
  const poleLeftY = height * 0.23
  const poleRightX = width * 0.93
  const poleRightY = height * 0.16
  ctx.strokeStyle = '#332A24'
  ctx.lineWidth = Math.max(2, width * 0.0022)
  ctx.beginPath()
  ctx.moveTo(poleLeftX, height * 0.74)
  ctx.lineTo(poleLeftX, poleLeftY)
  ctx.moveTo(poleRightX, height * 0.74)
  ctx.lineTo(poleRightX, poleRightY)
  ctx.stroke()

  const flagColors = ['#1D5B9E', '#F4F7FA', '#C83E2B', '#27774B', '#E5A93C']
  const numFlags = 15
  ctx.beginPath()
  ctx.moveTo(poleLeftX, poleLeftY + 8)
  ctx.quadraticCurveTo(width * 0.5, height * 0.3, poleRightX, poleRightY + 8)
  ctx.strokeStyle = 'rgba(28, 25, 23, 0.55)'
  ctx.lineWidth = 1.4
  ctx.stroke()

  for (let i = 0; i < numFlags; i++) {
    const t = (i + 0.5) / numFlags
    const mt = 1 - t
    const fx = mt * mt * poleLeftX + 2 * mt * t * (width * 0.5) + t * t * poleRightX
    const fy = mt * mt * (poleLeftY + 8) + 2 * mt * t * (height * 0.3) + t * t * (poleRightY + 8)
    const fw = Math.max(14, width * 0.025)
    const fh = Math.max(18, height * 0.048)
    const flutter = Math.sin(time * windSpeed * 3.4 + i * 0.85) * (blizzard ? 9 : 4)
    ctx.fillStyle = flagColors[i % flagColors.length]
    ctx.beginPath()
    ctx.moveTo(fx - fw * 0.45, fy)
    ctx.lineTo(fx + fw * 0.45, fy)
    ctx.quadraticCurveTo(fx + fw * 0.5 + flutter, fy + fh * 0.55, fx + fw * 0.4 + flutter * 1.15, fy + fh)
    ctx.lineTo(fx - fw * 0.42 + flutter * 0.85, fy + fh * 0.96)
    ctx.closePath()
    ctx.fill()
  }

  const ridgeGrad = ctx.createLinearGradient(0, height * 0.62, 0, height)
  ridgeGrad.addColorStop(0, '#F5F9FC')
  ridgeGrad.addColorStop(0.45, '#E4EEF6')
  ridgeGrad.addColorStop(1, '#C5D8E8')
  ctx.beginPath()
  ctx.moveTo(0, height * 0.72)
  ctx.bezierCurveTo(width * 0.24, height * 0.65, width * 0.54, height * 0.66, width * 0.76, height * 0.7)
  ctx.bezierCurveTo(width * 0.88, height * 0.72, width * 0.96, height * 0.69, width, height * 0.67)
  ctx.lineTo(width, height)
  ctx.lineTo(0, height)
  ctx.closePath()
  ctx.fillStyle = ridgeGrad
  ctx.fill()

  const yakScale = Math.min(width / 1180, height / 560) * 1.08
  const yakX = width * 0.5
  const yakY = height * 0.57
  const skirtSway = Math.sin(time * windSpeed * 2.1) * (blizzard ? 6 : 2.2)

  ctx.save()
  ctx.translate(yakX, yakY)
  ctx.scale(yakScale, yakScale)

  ctx.fillStyle = 'rgba(22, 46, 77, 0.16)'
  ctx.beginPath()
  ctx.ellipse(12, 138, 228, 22, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#2B2523'
  ctx.beginPath()
  ctx.moveTo(-104, 24)
  ctx.lineTo(-82, 24)
  ctx.lineTo(-92, 92)
  ctx.lineTo(-100, 126)
  ctx.lineTo(-124, 126)
  ctx.lineTo(-116, 90)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(96, 16)
  ctx.lineTo(128, 16)
  ctx.lineTo(140, 82)
  ctx.lineTo(150, 124)
  ctx.lineTo(126, 124)
  ctx.lineTo(114, 86)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#181514'
  ctx.beginPath()
  ctx.moveTo(164, -46)
  ctx.bezierCurveTo(212, -36, 240, 6, 232, 74)
  ctx.bezierCurveTo(228, 98, 208, 114, 192, 106)
  ctx.bezierCurveTo(182, 82, 196, 34, 174, -12)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#191615'
  ctx.beginPath()
  ctx.moveTo(-162, -62)
  ctx.bezierCurveTo(-130, -96, -96, -138, -50, -142)
  ctx.bezierCurveTo(-6, -146, 22, -112, 76, -104)
  ctx.bezierCurveTo(128, -96, 168, -86, 182, -52)
  ctx.bezierCurveTo(192, -24, 182, 18, 162, 46)
  ctx.bezierCurveTo(148, 66, 118, 78, 86, 72)
  ctx.bezierCurveTo(42, 66, -18, 72, -74, 68)
  ctx.bezierCurveTo(-124, 64, -158, 36, -172, -4)
  ctx.bezierCurveTo(-178, -28, -174, -48, -162, -62)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#161312'
  ctx.beginPath()
  ctx.moveTo(-152, 14)
  ctx.bezierCurveTo(-142, 62, -134, 96, -120, 108 + skirtSway * 0.4)
  ctx.lineTo(-102, 86)
  ctx.lineTo(-86, 112 + skirtSway * 0.7)
  ctx.lineTo(-66, 88)
  ctx.lineTo(-44, 118 + skirtSway)
  ctx.lineTo(-20, 92)
  ctx.lineTo(6, 120 + skirtSway * 0.9)
  ctx.lineTo(32, 92)
  ctx.lineTo(58, 116 + skirtSway * 0.8)
  ctx.lineTo(84, 88)
  ctx.lineTo(110, 110 + skirtSway * 0.6)
  ctx.lineTo(132, 84)
  ctx.lineTo(154, 102 + skirtSway * 0.5)
  ctx.lineTo(168, 42)
  ctx.lineTo(-146, 34)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#141211'
  ctx.beginPath()
  ctx.moveTo(-132, 34)
  ctx.lineTo(-96, 34)
  ctx.lineTo(-106, 98)
  ctx.lineTo(-114, 134)
  ctx.lineTo(-144, 134)
  ctx.lineTo(-136, 96)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(64, 28)
  ctx.lineTo(104, 28)
  ctx.lineTo(108, 92)
  ctx.lineTo(116, 134)
  ctx.lineTo(86, 134)
  ctx.lineTo(78, 92)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#332C28'
  ctx.fillRect(-145, 126, 30, 9)
  ctx.fillRect(85, 126, 30, 9)
  ctx.fillRect(-124, 119, 24, 8)
  ctx.fillRect(126, 117, 24, 8)

  ctx.fillStyle = '#1B1817'
  ctx.beginPath()
  ctx.moveTo(-144, -76)
  ctx.bezierCurveTo(-176, -86, -214, -74, -234, -48)
  ctx.bezierCurveTo(-252, -26, -264, 0, -258, 18)
  ctx.bezierCurveTo(-252, 32, -234, 34, -214, 28)
  ctx.bezierCurveTo(-188, 22, -168, 14, -150, -6)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#2E2825'
  ctx.beginPath()
  ctx.moveTo(-256, 4)
  ctx.bezierCurveTo(-262, 16, -254, 28, -238, 28)
  ctx.bezierCurveTo(-226, 28, -220, 18, -222, 6)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#0D0B0A'
  ctx.beginPath()
  ctx.ellipse(-246, 14, 5.5, 3.6, -0.35, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#D9C8B2'
  ctx.beginPath()
  ctx.arc(-206, -34, 4.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#110E0D'
  ctx.beginPath()
  ctx.arc(-207, -34, 2.5, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#1F1B19'
  ctx.beginPath()
  ctx.moveTo(-162, -52)
  ctx.bezierCurveTo(-146, -60, -132, -52, -134, -40)
  ctx.bezierCurveTo(-136, -30, -152, -32, -162, -40)
  ctx.closePath()
  ctx.fill()

  const farHornGrad = ctx.createLinearGradient(-220, -76, -268, -168)
  farHornGrad.addColorStop(0, '#8A8177')
  farHornGrad.addColorStop(0.55, '#4A433D')
  farHornGrad.addColorStop(1, '#1A1716')
  ctx.fillStyle = farHornGrad
  ctx.beginPath()
  ctx.moveTo(-206, -70)
  ctx.bezierCurveTo(-244, -84, -278, -118, -270, -166)
  ctx.bezierCurveTo(-268, -174, -260, -172, -258, -162)
  ctx.bezierCurveTo(-256, -126, -226, -100, -192, -84)
  ctx.closePath()
  ctx.fill()

  const nearHornGrad = ctx.createLinearGradient(-174, -68, -234, -184)
  nearHornGrad.addColorStop(0, '#B8AEA2')
  nearHornGrad.addColorStop(0.45, '#685F56')
  nearHornGrad.addColorStop(0.85, '#25211E')
  nearHornGrad.addColorStop(1, '#141110')
  ctx.fillStyle = nearHornGrad
  ctx.beginPath()
  ctx.moveTo(-176, -68)
  ctx.bezierCurveTo(-218, -80, -258, -118, -238, -184)
  ctx.bezierCurveTo(-235, -194, -222, -192, -220, -178)
  ctx.bezierCurveTo(-222, -132, -190, -104, -152, -88)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = 'rgba(246, 210, 139, 0.72)'
  ctx.lineWidth = 3.2
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(-152, -70)
  ctx.bezierCurveTo(-118, -108, -84, -142, -46, -142)
  ctx.bezierCurveTo(-4, -142, 24, -112, 76, -104)
  ctx.bezierCurveTo(124, -96, 162, -86, 178, -56)
  ctx.stroke()

  if (altNorm > 0.35 || blizzard) {
    const frostAlpha = Math.min(0.65, (altNorm - 0.2) * 0.65 + (blizzard ? 0.25 : 0))
    ctx.strokeStyle = `rgba(240, 247, 252, ${frostAlpha})`
    ctx.lineWidth = 2.4
    ctx.beginPath()
    ctx.moveTo(-110, -124)
    ctx.bezierCurveTo(-74, -144, -36, -142, 0, -126)
    ctx.stroke()
  }

  const breathPhase = (time * 0.9) % 1
  const breathAlpha = (1 - breathPhase) * (0.28 + altNorm * 0.34)
  ctx.fillStyle = `rgba(244, 250, 255, ${breathAlpha})`
  ctx.beginPath()
  ctx.ellipse(-268 - breathPhase * 34, 12 - breathPhase * 18, 12 + breathPhase * 18, 7 + breathPhase * 10, -0.25, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(-282 - breathPhase * 48, 2 - breathPhase * 28, 8 + breathPhase * 16, 6 + breathPhase * 10, -0.2, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()

  const snowCount = blizzard ? 140 : 38
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)'
  for (let i = 0; i < snowCount; i++) {
    const seed = i * 97.31
    const sx = (((seed * 13.7 + time * (blizzard ? 260 : 52) * windSpeed) % (width + 60)) + width + 60) % (width + 60) - 30
    const sy = (((seed * 7.1 + time * (blizzard ? 95 : 32)) % (height + 40)) + height + 40) % (height + 40) - 20
    const r = (i % 3) * 0.9 + 1.1
    ctx.beginPath()
    if (blizzard) {
      ctx.ellipse(sx, sy, r * 3.4, r * 0.7, 0.28, 0, Math.PI * 2)
    } else {
      ctx.arc(sx, sy, r, 0, Math.PI * 2)
    }
    ctx.fill()
  }
}

export default function YakPass() {
  const canvasRef = useRef(null)
  const [altitude, setAltitude] = useState(4820)
  const [blizzard, setBlizzard] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0
    let startTime = performance.now()

    const renderFrame = (elapsedSeconds) => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(320, Math.round(rect.width))
      const h = Math.max(260, Math.round(rect.height))
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawYakScene(ctx, w, h, altitude, blizzard, elapsedSeconds)
    }

    renderFrame(0)

    if (!reducedMotion) {
      const tick = (now) => {
        const elapsed = (now - startTime) / 1000
        renderFrame(elapsed)
        frameId = requestAnimationFrame(tick)
      }
      frameId = requestAnimationFrame(tick)
    }

    const onResize = () => renderFrame((performance.now() - startTime) / 1000)
    window.addEventListener('resize', onResize)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
    }
  }, [altitude, blizzard])

  const o2Percent = Math.round(100 * Math.exp(-altitude / 8400))
  const tempC = Math.round(8 - (altitude - 3200) * 0.0085 - (blizzard ? 7 : 0))
  const hemoglobin = (14.2 + ((altitude - 3200) / 2400) * 3.1).toFixed(1)

  return (
    <main className="th-ox-meridian-yak ox-meridian-yak-root">
      <section className="ox-meridian-yak-stage">
        <canvas
          ref={canvasRef}
          className="ox-meridian-yak-canvas"
          aria-hidden="true"
        />

        <header className="ox-meridian-yak-header">
          <div className="ox-meridian-yak-plate">
            <span>PASS MARKER · {altitude.toLocaleString()} M</span>
            <span className="ox-meridian-yak-sig">SET 3 · DESIGNED BY GEMINI 4 NEON</span>
          </div>
          <motion.h1
            className="ox-meridian-yak-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            YAK PASS
          </motion.h1>
          <p className="ox-meridian-yak-sub">
            <span lang="la">Bos grunniens</span> — Tibetan Plateau high-altitude survey. Built for
            thin air, sub-zero gales, and stony ridges where lowland cattle cannot breathe.
          </p>
        </header>
      </section>

      <section className="ox-meridian-yak-deck" aria-label="Altitude survey controls and physiology">
        <div className="ox-meridian-yak-controls">
          <div className="ox-meridian-yak-slider-group">
            <label htmlFor="ox-meridian-yak-alt" className="ox-meridian-yak-label">
              Elevation Scrubber
              <strong>{altitude.toLocaleString()} m</strong>
            </label>
            <input
              id="ox-meridian-yak-alt"
              type="range"
              min="3200"
              max="5600"
              step="20"
              value={altitude}
              onChange={(e) => setAltitude(Number(e.target.value))}
              className="ox-meridian-yak-range"
            />
            <div className="ox-meridian-yak-ticks">
              <span>3,200 m Valley</span>
              <span>4,820 m La Pass</span>
              <span>5,600 m Snowline</span>
            </div>
          </div>

          <div className="ox-meridian-yak-toggle-group" role="group" aria-label="Weather condition">
            <button
              type="button"
              className={`ox-meridian-yak-btn ${!blizzard ? 'is-active' : ''}`}
              aria-pressed={!blizzard}
              onClick={() => setBlizzard(false)}
            >
              Clear Pass
            </button>
            <button
              type="button"
              className={`ox-meridian-yak-btn ${blizzard ? 'is-active' : ''}`}
              aria-pressed={blizzard}
              onClick={() => setBlizzard(true)}
            >
              Whiteout Gust
            </button>
          </div>
        </div>

        <dl className="ox-meridian-yak-ledger">
          <div className="ox-meridian-yak-metric">
            <dt>Effective O₂</dt>
            <dd>{o2Percent}%</dd>
            <span className="ox-meridian-yak-note">vs. sea level · {tempC} °C ambient</span>
          </div>
          <div className="ox-meridian-yak-metric">
            <dt>Hemoglobin</dt>
            <dd>{hemoglobin} g/dL</dd>
            <span className="ox-meridian-yak-note">High-affinity fetal-type variant</span>
          </div>
          <div className="ox-meridian-yak-metric">
            <dt>Thermal Skirt</dt>
            <dd>55 cm</dd>
            <span className="ox-meridian-yak-note">Coarse outer guard hair over fine down</span>
          </div>
        </dl>
      </section>
    </main>
  )
}

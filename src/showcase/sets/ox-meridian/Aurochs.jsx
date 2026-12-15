import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './aurochs.css'

const EPOCHS = [
  {
    id: 'lascaux',
    era: '17,000 BP',
    title: 'Hall of the Bulls, Lascaux',
    detail: 'Upper Paleolithic painters ground manganese dioxide and red iron ochre onto pale calcite walls.',
    pigment: 'Manganese Black + Iron Ochre',
  },
  {
    id: 'domestication',
    era: '8,500 BP',
    title: 'Fertile Crescent & Indus',
    detail: 'Two independent taming lineages diverge from wild Bos primigenius into taurine and indicine cattle.',
    pigment: 'Ochre Stratigraphy + Tally Marks',
  },
  {
    id: 'jaktorow',
    era: '1627 AD',
    title: 'Jaktorów Forest, Poland',
    detail: 'The last recorded wild Aurochs cow dies of natural causes in the royal Polish game reserve.',
    pigment: 'Weathered Charcoal Contour',
  },
  {
    id: 'descendants',
    era: 'PRESENT',
    title: '1.5 Billion Descendants',
    detail: 'Though the wild ancestor vanished, its genome survives across every domestic ox, zebu, and bull alive today.',
    pigment: 'Composite Mineral Survey',
  },
]

const LIGHT_MODES = [
  { id: 'daylight', label: 'Gallery Daylight' },
  { id: 'torch', label: 'Pine Torch' },
  { id: 'uv', label: 'UV Pigment' },
]

function drawAurochsWall(ctx, width, height, epochIdx, lightMode, pointer, time) {
  const isUv = lightMode === 'uv'
  const isTorch = lightMode === 'torch'

  ctx.fillStyle = isUv ? '#151926' : isTorch ? '#261D15' : '#ECE1CC'
  ctx.fillRect(0, 0, width, height)

  for (let i = 0; i < 48; i++) {
    const x = ((i * 197.3) % 1) * width
    const y = ((i * 83.7) % 1) * height
    const r = 36 + (i % 6) * 28
    const g = ctx.createRadialGradient(x, y, 4, x, y, r)
    if (isUv) {
      g.addColorStop(0, 'rgba(62, 76, 122, 0.16)')
      g.addColorStop(1, 'rgba(21, 25, 38, 0)')
    } else if (isTorch) {
      g.addColorStop(0, 'rgba(138, 102, 68, 0.14)')
      g.addColorStop(1, 'rgba(38, 29, 21, 0)')
    } else {
      g.addColorStop(0, i % 2 === 0 ? 'rgba(189, 166, 128, 0.24)' : 'rgba(255, 249, 236, 0.36)')
      g.addColorStop(1, 'rgba(236, 225, 204, 0)')
    }
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }

  ctx.strokeStyle = isUv ? 'rgba(128, 152, 224, 0.16)' : 'rgba(104, 82, 56, 0.16)'
  ctx.lineWidth = 1.4
  for (let i = 0; i < 7; i++) {
    ctx.beginPath()
    const sy = height * (0.12 + i * 0.13)
    ctx.moveTo(0, sy)
    ctx.bezierCurveTo(width * 0.3, sy - 16, width * 0.65, sy + 20, width, sy - 8)
    ctx.stroke()
  }

  const scale = Math.min(width / 1120, height / 520) * 1.06
  const cx = width * 0.5
  const cy = height * 0.54

  ctx.save()
  ctx.translate(cx, cy)
  ctx.scale(scale, scale)

  const bodyFill = isUv ? '#48C9B0' : epochIdx === 2 ? '#3A312A' : '#1B1613'
  const ochreFill = isUv ? '#FF7043' : '#A63A24'
  const goethiteFill = isUv ? '#F7DC6F' : '#C98A2E'
  const contourStroke = isUv ? '#E8F8F5' : '#120E0C'

  ctx.fillStyle = goethiteFill
  ctx.globalAlpha = epochIdx === 2 ? 0.22 : 0.34
  ctx.beginPath()
  ctx.ellipse(26, 24, 248, 118, -0.04, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1

  ctx.fillStyle = ochreFill
  ctx.globalAlpha = epochIdx === 2 ? 0.45 : 0.85
  ctx.beginPath()
  ctx.moveTo(-124, 38)
  ctx.lineTo(-94, 38)
  ctx.lineTo(-104, 116)
  ctx.lineTo(-116, 154)
  ctx.lineTo(-140, 154)
  ctx.lineTo(-132, 112)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(136, 24)
  ctx.lineTo(168, 24)
  ctx.lineTo(192, 108)
  ctx.lineTo(206, 152)
  ctx.lineTo(182, 152)
  ctx.lineTo(162, 112)
  ctx.closePath()
  ctx.fill()
  ctx.globalAlpha = 1

  ctx.fillStyle = bodyFill
  ctx.beginPath()
  ctx.moveTo(202, -56)
  ctx.bezierCurveTo(256, -42, 286, 8, 272, 86)
  ctx.bezierCurveTo(266, 108, 248, 118, 240, 104)
  ctx.bezierCurveTo(234, 82, 250, 26, 218, -22)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = bodyFill
  ctx.beginPath()
  ctx.moveTo(-186, -68)
  ctx.bezierCurveTo(-144, -120, -96, -158, -42, -156)
  ctx.bezierCurveTo(10, -154, 48, -110, 112, -104)
  ctx.bezierCurveTo(168, -98, 206, -84, 216, -46)
  ctx.bezierCurveTo(226, -10, 206, 36, 174, 58)
  ctx.bezierCurveTo(138, 82, 74, 78, 12, 72)
  ctx.bezierCurveTo(-56, 66, -124, 76, -168, 52)
  ctx.bezierCurveTo(-198, 34, -206, -8, -198, -42)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = ochreFill
  ctx.globalAlpha = 0.58
  ctx.beginPath()
  ctx.moveTo(-142, -58)
  ctx.bezierCurveTo(-94, -108, -36, -112, 22, -74)
  ctx.bezierCurveTo(78, -36, 126, -24, 168, -38)
  ctx.bezierCurveTo(156, 16, 108, 48, 38, 46)
  ctx.bezierCurveTo(-36, 44, -104, 42, -150, 14)
  ctx.closePath()
  ctx.fill()
  ctx.globalAlpha = 1

  ctx.fillStyle = bodyFill
  ctx.beginPath()
  ctx.moveTo(-162, 34)
  ctx.lineTo(-122, 34)
  ctx.lineTo(-144, 116)
  ctx.lineTo(-158, 160)
  ctx.lineTo(-188, 160)
  ctx.lineTo(-174, 112)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(96, 28)
  ctx.lineTo(138, 28)
  ctx.lineTo(154, 112)
  ctx.lineTo(166, 160)
  ctx.lineTo(136, 160)
  ctx.lineTo(118, 114)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = bodyFill
  ctx.beginPath()
  ctx.moveTo(-172, -78)
  ctx.bezierCurveTo(-212, -90, -256, -72, -284, -36)
  ctx.bezierCurveTo(-304, -10, -314, 16, -304, 34)
  ctx.bezierCurveTo(-294, 48, -270, 50, -244, 42)
  ctx.bezierCurveTo(-212, 32, -186, 16, -166, -12)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = isUv ? '#151926' : '#ECE1CC'
  ctx.beginPath()
  ctx.arc(-248, -28, 5.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = bodyFill
  ctx.beginPath()
  ctx.arc(-249, -28, 2.8, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = ochreFill
  ctx.beginPath()
  ctx.moveTo(-194, -52)
  ctx.bezierCurveTo(-176, -60, -160, -52, -162, -38)
  ctx.bezierCurveTo(-164, -26, -180, -28, -194, -38)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = bodyFill
  ctx.beginPath()
  ctx.moveTo(-244, -74)
  ctx.bezierCurveTo(-294, -92, -338, -134, -326, -194)
  ctx.bezierCurveTo(-322, -206, -308, -204, -306, -190)
  ctx.bezierCurveTo(-304, -148, -266, -114, -222, -94)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = bodyFill
  ctx.beginPath()
  ctx.moveTo(-206, -74)
  ctx.bezierCurveTo(-258, -90, -306, -138, -282, -214)
  ctx.bezierCurveTo(-278, -226, -260, -224, -258, -208)
  ctx.bezierCurveTo(-262, -154, -222, -116, -178, -96)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = contourStroke
  ctx.lineWidth = 5.5
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(-184, -72)
  ctx.bezierCurveTo(-142, -122, -94, -158, -42, -156)
  ctx.bezierCurveTo(10, -154, 48, -110, 112, -104)
  ctx.bezierCurveTo(166, -98, 204, -84, 214, -48)
  ctx.stroke()

  if (epochIdx === 0 || epochIdx === 1) {
    ctx.strokeStyle = ochreFill
    ctx.lineWidth = 4
    for (let i = 0; i < 6; i++) {
      const tx = -360 + i * 16
      ctx.beginPath()
      ctx.moveTo(tx, 92)
      ctx.lineTo(tx + 4, 134)
      ctx.stroke()
    }
  }

  if (epochIdx === 1 || epochIdx === 3) {
    ctx.strokeStyle = goethiteFill
    ctx.lineWidth = 3
    ctx.setLineDash([8, 6])
    ctx.beginPath()
    ctx.moveTo(226, -68)
    ctx.quadraticCurveTo(286, -112, 344, -118)
    ctx.moveTo(226, -68)
    ctx.quadraticCurveTo(286, -42, 344, -26)
    ctx.stroke()
    ctx.setLineDash([])
  }

  ctx.restore()

  if (isTorch) {
    const tx = (pointer ? pointer.x : 0.42) * width
    const ty = (pointer ? pointer.y : 0.46) * height
    const flicker = 1 + Math.sin(time * 7.5) * 0.045
    const torchGrad = ctx.createRadialGradient(tx, ty, 30, tx, ty, width * 0.56 * flicker)
    torchGrad.addColorStop(0, 'rgba(255, 210, 132, 0.36)')
    torchGrad.addColorStop(0.45, 'rgba(224, 134, 52, 0.14)')
    torchGrad.addColorStop(0.82, 'rgba(18, 12, 8, 0.52)')
    torchGrad.addColorStop(1, 'rgba(10, 7, 5, 0.84)')
    ctx.fillStyle = torchGrad
    ctx.fillRect(0, 0, width, height)
  }
}

export default function Aurochs() {
  const canvasRef = useRef(null)
  const [epochIdx, setEpochIdx] = useState(0)
  const [lightMode, setLightMode] = useState('daylight')
  const pointerRef = useRef(null)

  const currentEpoch = EPOCHS[epochIdx]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0
    const start = performance.now()

    const renderFrame = (elapsed) => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(320, Math.round(rect.width))
      const h = Math.max(260, Math.round(rect.height))
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawAurochsWall(ctx, w, h, epochIdx, lightMode, pointerRef.current, elapsed)
    }

    renderFrame(0)

    if (!reducedMotion && lightMode === 'torch') {
      const tick = (now) => {
        renderFrame((now - start) / 1000)
        frameId = requestAnimationFrame(tick)
      }
      frameId = requestAnimationFrame(tick)
    }

    const onResize = () => renderFrame((performance.now() - start) / 1000)
    window.addEventListener('resize', onResize)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
    }
  }, [epochIdx, lightMode])

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    }
    if (lightMode === 'torch') {
      const canvas = canvasRef.current
      if (canvas) {
        const ctx = canvas.getContext('2d')
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        drawAurochsWall(ctx, rect.width, rect.height, epochIdx, lightMode, pointerRef.current, 0)
      }
    }
  }

  return (
    <main className="th-ox-meridian-aurochs ox-meridian-aurochs-root">
      <header className="ox-meridian-aurochs-header">
        <div className="ox-meridian-aurochs-heading">
          <span className="ox-meridian-aurochs-pill">
            {currentEpoch.era} · <span lang="la">Bos primigenius</span>
          </span>
          <motion.h1
            className="ox-meridian-aurochs-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            AUROCHS
          </motion.h1>
        </div>

        <div className="ox-meridian-aurochs-plaque">
          <span className="ox-meridian-aurochs-rivet" aria-hidden="true" />
          <div className="ox-meridian-aurochs-plaque-body">
            <span className="ox-meridian-aurochs-cat">CAT. BP-17000 · PARIETAL PLATE</span>
            <strong>SET 3 · DESIGNED BY GEMINI 4 NEON</strong>
          </div>
          <span className="ox-meridian-aurochs-rivet" aria-hidden="true" />
        </div>
      </header>

      <section
        className="ox-meridian-aurochs-wall-wrap"
        onPointerMove={handlePointerMove}
        aria-label="Paleolithic Aurochs limestone wall painting"
      >
        <canvas
          ref={canvasRef}
          className="ox-meridian-aurochs-canvas"
          aria-hidden="true"
        />
      </section>

      <section className="ox-meridian-aurochs-footer" aria-label="Epoch timeline and lighting controls">
        <div className="ox-meridian-aurochs-timeline" role="group" aria-label="Historical epoch">
          {EPOCHS.map((ep, idx) => (
            <button
              key={ep.id}
              type="button"
              className={`ox-meridian-aurochs-epoch-btn ${epochIdx === idx ? 'is-active' : ''}`}
              aria-pressed={epochIdx === idx}
              onClick={() => setEpochIdx(idx)}
            >
              <span className="ox-meridian-aurochs-era">{ep.era}</span>
              <span className="ox-meridian-aurochs-ep-title">{ep.title}</span>
            </button>
          ))}
        </div>

        <div className="ox-meridian-aurochs-meta">
          <div className="ox-meridian-aurochs-copy">
            <p className="ox-meridian-aurochs-detail">{currentEpoch.detail}</p>
            <p className="ox-meridian-aurochs-pigment">
              Pigment analysis: <strong>{currentEpoch.pigment}</strong>
            </p>
          </div>

          <div className="ox-meridian-aurochs-lights" role="group" aria-label="Gallery lighting mode">
            {LIGHT_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`ox-meridian-aurochs-light-btn ${lightMode === m.id ? 'is-active' : ''}`}
                aria-pressed={lightMode === m.id}
                onClick={() => setLightMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

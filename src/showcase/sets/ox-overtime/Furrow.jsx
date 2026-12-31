import { useEffect, useRef } from 'react'
import { canvas, rng } from './relief.js'
import { steppe } from './steppe.js'
import './furrow.css'

const INK = '#2a2350'
const HOLD = 9, FEED = 20
const ROWS = [417, 418, 419, 420]

const picture = (w, h, dpr) => {
  const small = w < 760
  const pitch = small ? 2 : 3
  const nx = Math.floor(w / pitch), ny = Math.floor(h / pitch), r = rng(6)
  const src = canvas(nx, ny), c = src.getContext('2d', { willReadFrequently: true })
  const rowsTop = h - (small ? 92 : 116)
  const s = small ? w * 1.06 / 1100 : Math.min((rowsTop - 34) / 862, w * 0.62 / 1000)
  const ox = small ? w * 0.03 : w * 0.965 - 960 * s, oy = rowsTop - 858 * s
  const hz = oy + 470 * s
  const edge = small ? 14 : 58
  const img = c.createImageData(nx, ny)
  const waves = Array.from({ length: 7 }, () => [r() * 7, 0.004 + r() * 0.02])
  for (let y = 0; y < ny; y++) {
    for (let x = 0; x < nx; x++) {
      const px = x * pitch, py = y * pitch, i = (y * nx + x) * 4
      if (px < edge || px > w - edge) continue
      const hill = hz - (small ? 14 : 34) - Math.sin(px * 0.004 + 1) * (small ? 8 : 24) - Math.sin(px * 0.011) * (small ? 3 : 8)
      let v = -1
      if (py > hz && py < rowsTop - 6) {
        const z = (h * 0.9) / (py - hz + h * 0.028)
        const wob = waves.reduce((a, [f, q]) => a + Math.sin(px * q + f + z * 0.3), 0) * 0.05
        const band = Math.sin((z + wob) * 5.4)
        v = 0.3 + band * 0.3 + (r() - 0.5) * 0.34
        v *= Math.min(1, (rowsTop - 6 - py) / 60 + 0.25)
      } else if (py > hill && py <= hz) v = 0.13 + (py - hill) / (hz - hill) * 0.16 + (r() - 0.5) * 0.1
      if (v < 0) continue
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255 * (1 - Math.max(0, Math.min(1, v)))
      img.data[i + 3] = 255
    }
  }
  c.putImageData(img, 0, 0)
  const trees = [[0.09, 1], [0.115, 1.35], [0.14, 0.85], [0.3, 0.7], [0.32, 1.05]]
  c.save(); c.scale(1 / pitch, 1 / pitch)
  c.fillStyle = '#2a2a2a'
  for (const [x, q] of trees) { const u = (small ? 26 : 74) * q; c.beginPath(); c.ellipse(w * x, hz - u * 0.62, u * 0.12, u * 0.62, 0, 0, 7); c.fill() }
  const beast = steppe(small ? 0.42 : 0.7)
  c.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 16; i++) c.drawImage(beast, ox + Math.cos(i / 8 * Math.PI) * pitch * 3, oy + Math.sin(i / 8 * Math.PI) * pitch * 3, 1100 * s, 880 * s)
  c.globalCompositeOperation = 'source-over'
  c.imageSmoothingQuality = 'high'
  c.drawImage(beast, ox, oy, 1100 * s, 880 * s)
  c.restore()

  const d = c.getImageData(0, 0, nx, ny).data
  const out = canvas(w * dpr, h * dpr), g = out.getContext('2d')
  g.scale(dpr, dpr)
  g.fillStyle = INK
  const W = nx + 4, e = new Float32Array(W * (ny + 2))
  for (let y = 0; y < ny; y++) {
    const dir = y % 2 ? -1 : 1
    g.globalAlpha = 0.86 + Math.sin(y * 0.9) * 0.05 + r() * 0.09
    g.beginPath()
    for (let i = 0; i < nx; i++) {
      const x = dir < 0 ? nx - 1 - i : i, p = (y * nx + x) * 4, q = y * W + x + 2
      if (d[p + 3] < 110) continue
      const v = (1 - d[p] / 255) ** 1.15 * 1.05 + e[q]
      const on = v > 0.5, f = v - (on ? 1 : 0)
      e[q + dir] += f * 0.4375; e[q + W - dir] += f * 0.1875; e[q + W] += f * 0.3125; e[q + W + dir] += f * 0.0625
      if (on) { const X = (x + 0.5) * pitch + dir * pitch * 0.09, Y = (y + 0.5) * pitch; g.moveTo(X + pitch * 0.56, Y); g.arc(X, Y, pitch * 0.56, 0, 7) }
    }
    g.fill()
  }
  return out
}

const Rows = ({ as: Row = 'p' }) => (
  <div className="ox-overtime-furrow-rows">
    {ROWS.map((n, i) => (
      <Row key={n} className={i % 2 ? 'ox-overtime-furrow-row ox-overtime-furrow-back' : 'ox-overtime-furrow-row'}>
        <span>ROW {n}</span><i aria-hidden="true" /><span>TURN</span>
      </Row>
    ))}
  </div>
)

export default function Furrow() {
  const root = useRef(null), one = useRef(null), two = useRef(null), strip = useRef(null), paper = useRef(null), head = useRef(null)
  useEffect(() => {
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0, start = 0, size = ''
    const paint = () => {
      const w = one.current.clientWidth, h = one.current.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1)
      if (!w || !h || size === `${w}|${h}|${dpr}`) return
      size = `${w}|${h}|${dpr}`
      const art = picture(w, h, dpr)
      for (const { current: el } of [one, two]) { el.width = art.width; el.height = art.height; el.getContext('2d').drawImage(art, 0, 0) }
    }
    const place = (y, x) => {
      strip.current.style.transform = `translate3d(0,${-y}px,0)`
      paper.current.style.transform = `translate3d(0,${-y}px,0)`
      head.current.style.transform = `translate3d(${x}px,0,0)`
    }
    const tick = (now) => {
      if (!start) start = now
      const t = ((now - start) / 1000) % (HOLD + FEED), h = one.current.clientHeight, run = root.current.clientWidth - head.current.clientWidth - 40
      const f = Math.max(0, t - HOLD)
      const lap = (f / 0.8) % 2
      place(f / FEED * h, 20 + (lap < 1 ? lap : 2 - lap) * run)
      raf = requestAnimationFrame(tick)
    }
    const go = () => {
      cancelAnimationFrame(raf)
      start = 0
      place(0, 20)
      if (!quiet.matches) raf = requestAnimationFrame(tick)
    }
    const ro = new ResizeObserver(paint)
    ro.observe(one.current)
    paint()
    go()
    quiet.addEventListener('change', go)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); quiet.removeEventListener('change', go) }
  }, [])
  return (
    <main ref={root} className="th-ox-overtime-furrow">
      <div className="ox-overtime-furrow-window">
        <div ref={paper} className="ox-overtime-furrow-paper" aria-hidden="true" />
        <div ref={strip} className="ox-overtime-furrow-strip">
          <section className="ox-overtime-furrow-sheet">
            <canvas ref={one} aria-hidden="true" />
            <h1 className="ox-overtime-furrow-title" aria-label="Boustrophedon"><span>BOUSTRO</span><span className="ox-overtime-furrow-back">PHEDON</span></h1>
            <Rows />
          </section>
          <div className="ox-overtime-furrow-sheet" aria-hidden="true">
            <canvas ref={two} />
            <div className="ox-overtime-furrow-title"><span>BOUSTRO</span><span className="ox-overtime-furrow-back">PHEDON</span></div>
            <Rows as="div" />
          </div>
        </div>
      </div>
      <div className="ox-overtime-furrow-machine">
        <div className="ox-overtime-furrow-rail" aria-hidden="true"><div ref={head} className="ox-overtime-furrow-head" /></div>
        <p className="ox-overtime-furrow-sign">SET 16 · DESIGNED BY CLAUDE OPUS 5.6</p>
      </div>
    </main>
  )
}

import { useEffect, useRef } from 'react'
import * as y from './art-yak.js'
import { marble, paint, seeded } from './art-marble.js'
import './ebru.css'

const INKS = ['#14233f', '#14233f', '#7d2b23', '#b8492f', '#c9902f', '#1f5a5c', '#e8dcc0', '#2b1a2e']
const BOX = { x: 76, y: 90, w: 930, h: 640 }

const coat = () =>
  marble({
    seed: 7,
    width: 1000,
    height: 760,
    drops: 150,
    min: 24,
    max: 74,
    colors: INKS,
    combs: [
      { vertical: true, at: 0, spacing: 118, strength: 130, reach: 14 },
      { vertical: true, at: 59, spacing: 118, strength: -70, reach: 12 },
    ],
    waves: [{ amp: 20, len: 260 }],
  })

const water = () =>
  marble({
    seed: 23,
    width: 1600,
    height: 1200,
    drops: 130,
    min: 40,
    max: 130,
    colors: ['#efe4c9', '#e6d6b4', '#d9e0d8', '#f4ecd8', '#ead0bc', '#cfd9d6'],
    combs: [
      { vertical: false, at: 0, spacing: 210, strength: 150, reach: 26 },
      { vertical: true, at: 60, spacing: 260, strength: -120, reach: 30 },
    ],
    waves: [{ amp: 34, len: 420 }],
  })

const path = (d) => new Path2D(d)

function creature(g, shapes, t) {
  const flowing = shapes.map((s) => ({
    color: s.color,
    points: s.points.map(([px, py]) => [
      px + 13 * Math.sin(py / 58 - t * 1.1) + 7 * Math.sin((px + py) / 97 + t * 0.7),
      py + 8 * Math.sin(px / 66 + t * 0.8),
    ]),
  }))
  const fill = (d, color, edge, width) => {
    const p = path(d)
    g.fillStyle = color
    g.fill(p)
    if (edge) {
      g.strokeStyle = edge
      g.lineWidth = width
      g.stroke(p)
    }
  }
  const stroke = (d, color, width) => {
    g.strokeStyle = color
    g.lineWidth = width
    g.stroke(path(d))
  }
  g.lineJoin = 'round'
  g.lineCap = 'round'

  fill(y.hornFar, '#9a7f52', '#14101a', 4)
  y.legs.forEach((d) => fill(d, '#14101a'))
  y.hooves.forEach((d) => fill(d, '#d9b879', '#14101a', 4))

  for (const d of [y.tail, y.body]) {
    g.save()
    g.clip(path(d))
    g.fillStyle = '#14233f'
    g.fillRect(BOX.x, BOX.y, BOX.w, BOX.h)
    paint(g, flowing)
    g.restore()
    stroke(d, '#14101a', 7)
  }

  g.save()
  g.clip(path(y.body))
  fill('M60 560L60 250L262 270L292 360L262 440L190 540Z', '#14101a')
  g.restore()
  fill(y.forelock, '#14101a', '#c9902f', 3)
  fill(y.muzzle, '#b9ab98')
  fill(y.nostril, '#14101a')
  stroke(y.mouth, '#14101a', 5)
  fill(y.ear, '#14101a', '#e8dcc0', 4)
  fill(y.earInner, '#7d2b23')
  stroke(y.brow, '#e8dcc0', 4)
  stroke(y.jawline, '#e8dcc0', 4)
  g.fillStyle = '#e8dcc0'
  g.beginPath()
  g.ellipse(y.eye.x, y.eye.y, 12, 9, 0, 0, 7)
  g.fill()
  g.fillStyle = '#0b0a09'
  g.beginPath()
  g.arc(y.eye.x - 2, y.eye.y, 6.5, 0, 7)
  g.fill()
  fill(y.hornNear, '#e0c084', '#14101a', 5)
}

export default function Ebru() {
  const canvas = useRef(null)

  useEffect(() => {
    const node = canvas.current
    const g = node.getContext('2d')
    const shapes = coat()
    const bath = water()
    const paper = document.createElement('canvas')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let view = null
    let frame = 0

    const render = (t) => {
      const { ratio, scale, left, top } = view
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.drawImage(paper, 0, 0)
      g.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * left, ratio * top)
      creature(g, shapes, t)
    }

    const fit = () => {
      const w = node.clientWidth
      const h = node.clientHeight
      if (!w || !h) return
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      node.width = paper.width = Math.round(w * ratio)
      node.height = paper.height = Math.round(h * ratio)
      const portrait = h > w
      const scale = portrait ? (w * 1.02) / 940 : Math.min((w * 0.82) / 940, (h * 0.78) / 630)
      const left = portrait ? w / 2 - 540 * scale : w * 0.47 - 540 * scale
      const top = portrait ? h * 0.52 - 405 * scale : h - 805 * scale
      view = { ratio, scale, left, top }

      const p = paper.getContext('2d')
      p.fillStyle = '#f3ead3'
      p.fillRect(0, 0, paper.width, paper.height)
      const cover = Math.max(paper.width / 1600, paper.height / 1200)
      p.setTransform(cover, 0, 0, cover, (paper.width - 1600 * cover) / 2, (paper.height - 1200 * cover) / 2)
      p.globalAlpha = 0.72
      paint(p, bath)
      p.globalAlpha = 1
      p.setTransform(1, 0, 0, 1, 0, 0)
      const fibre = seeded(4)
      for (let i = 0; i < 2600; i++) {
        p.fillStyle = fibre() > 0.5 ? 'rgba(120,90,50,.16)' : 'rgba(255,252,240,.6)'
        p.fillRect(fibre() * paper.width, fibre() * paper.height, 1 + fibre() * 7 * ratio, ratio)
      }
      render(0)
    }

    const tick = (now) => {
      if (view && !still.matches) render(now / 1000)
      frame = requestAnimationFrame(tick)
    }

    const watch = new ResizeObserver(fit)
    watch.observe(node)
    fit()
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
    }
  }, [])

  return (
    <section className="th-ox-sightings-ebru">
      <canvas ref={canvas} role="img" aria-label="A yak whose long coat is made of marbled ink, moving slowly" />
      <header className="ox-sightings-eb-title">
        <h1 lang="tr">Ebru</h1>
        <p>Yak on water</p>
      </header>
      <p className="ox-sightings-eb-sign">SET 10 · DESIGNED BY CLAUDE SONNET 5.5</p>
    </section>
  )
}

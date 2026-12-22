import { useEffect, useRef } from 'react'
import * as B from './bison.js'
import { random } from './smooth.js'
import './evensong.css'

const BOUNDS = [82, 96, 852, 546]
const CYCLE = 17.3

const bump = (t) => {
  if (t < 10.4 || t > 15.4) return 0
  const u = (t - 10.4) / 5
  return Math.sin(u * Math.PI) ** 2
}

function place(w, h) {
  const narrow = w < 700
  const scale = narrow ? (w * 0.98) / BOUNDS[2] : Math.min((w * 0.7) / BOUNDS[2], (h * 0.7) / BOUNDS[3])
  const x = (narrow ? w * 0.5 : w * 0.54) - (BOUNDS[2] * scale) / 2 - BOUNDS[0] * scale
  const floor = narrow ? h * 0.7 : h * 0.84
  const y = floor - 642 * scale
  return { scale, x, y, floor }
}

function flock(w, h) {
  const at = place(w, h)
  const mask = document.createElement('canvas')
  mask.width = 1000
  mask.height = 700
  const m = mask.getContext('2d', { willReadFrequently: true })
  B.PARTS.forEach((d) => m.fill(new Path2D(d)))
  m.globalCompositeOperation = 'destination-out'
  m.lineWidth = 8
  m.stroke(new Path2D(B.JAWLINE))
  m.globalCompositeOperation = 'source-over'
  const data = m.getImageData(0, 0, 1000, 700).data
  const solid = (x, y) => x >= 0 && y >= 0 && x < 1000 && y < 700 && data[(Math.floor(y) * 1000 + Math.floor(x)) * 4 + 3] > 128
  const rnd = random(41)
  const birds = []
  const eye = (x, y) => Math.hypot(x - B.EYE[0], y - B.EYE[1]) < 15
  const size = Math.max(1.5, at.scale * 4.1)
  const total = w < 700 ? 4600 : 9400
  const edges = total * 0.34
  let guard = 0
  while (birds.length < total && guard < 900000) {
    guard += 1
    const x = BOUNDS[0] + rnd() * BOUNDS[2]
    const y = BOUNDS[1] + rnd() * BOUNDS[3]
    if (!solid(x, y) || eye(x, y)) continue
    const rim = !solid(x - 6, y) || !solid(x + 6, y) || !solid(x, y - 6) || !solid(x, y + 6)
    if (birds.length < edges && !rim) continue
    birds.push({
      x: at.x + x * at.scale,
      y: at.y + y * at.scale,
      u: (x - BOUNDS[0]) / BOUNDS[2],
      phase: rnd() * Math.PI * 2,
      reach: rnd() ** 2,
      size: size * (0.7 + rnd() * 0.7) * (birds.length < edges ? 0.82 : 1),
    })
  }
  const strays = []
  for (let i = 0; i < (w < 700 ? 140 : 320); i += 1) {
    strays.push({ x: rnd(), y: rnd(), phase: rnd() * Math.PI * 2, size: size * (0.45 + rnd() * 0.75), speed: 0.006 + rnd() * 0.02 })
  }
  return { at, birds, strays }
}

function sky(ctx, w, h, at) {
  const g = ctx.createLinearGradient(0, 0, 0, at.floor)
  g.addColorStop(0, '#46437a')
  g.addColorStop(0.28, '#8e73a0')
  g.addColorStop(0.55, '#de9790')
  g.addColorStop(0.8, '#f8bd7f')
  g.addColorStop(1, '#fde0a2')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  const rnd = random(77)
  for (let i = 0; i < 34; i += 1) {
    const y = at.floor * (0.1 + rnd() * 0.82)
    const x = rnd() * w
    const len = w * (0.06 + rnd() * 0.22)
    ctx.fillStyle = y > at.floor * 0.6 ? 'rgba(255,236,196,0.28)' : 'rgba(255,196,176,0.14)'
    ctx.beginPath()
    ctx.ellipse(x, y, len, 1.5 + rnd() * 6, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  ;[[0, '#8d5f86', 30], [1, '#5b3d67', 16]].forEach(([seed, color, rise]) => {
    const r = random(91 + seed)
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w + 60; x += 60) ctx.lineTo(x, at.floor - rise - r() * rise + seed * 14)
    ctx.lineTo(w, h)
    ctx.fill()
  })
  const ground = ctx.createLinearGradient(0, at.floor, 0, h)
  ground.addColorStop(0, '#372443')
  ground.addColorStop(1, '#120b1c')
  ctx.fillStyle = ground
  ctx.fillRect(0, at.floor, w, h - at.floor)
  ctx.strokeStyle = '#241530'
  ctx.lineCap = 'round'
  for (let i = 0; i < w * 1.1; i += 1) {
    const x = rnd() * w
    const y = at.floor + rnd() * rnd() * 26
    const tall = 4 + rnd() * rnd() * 30
    ctx.lineWidth = 0.6 + rnd() * 1.6
    ctx.beginPath()
    ctx.moveTo(x, y + 8)
    ctx.quadraticCurveTo(x + 2, y - tall * 0.5, x + (rnd() - 0.3) * 14, y - tall)
    ctx.stroke()
  }
}

function wing(ctx, x, y, s, flap, tilt) {
  const lift = flap * s * 0.8
  ctx.moveTo(x - s, y - lift - tilt)
  ctx.lineTo(x, y + s * 0.18)
  ctx.lineTo(x + s, y - lift + tilt)
  ctx.lineTo(x, y + s * 0.72)
  ctx.closePath()
}

export default function Evensong() {
  const back = useRef(null)
  const front = useRef(null)
  const root = useRef(null)

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let scene = null
    let w = 0
    let h = 0
    let ratio = 1
    let start = performance.now()

    const draw = (t) => {
      const ctx = front.current.getContext('2d')
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const { at, birds, strays } = scene
      ctx.fillStyle = '#1b1029'
      ctx.beginPath()
      for (const b of birds) {
        const local = (t - b.u * 1.5 + CYCLE) % CYCLE
        const d = bump(local) * b.reach
        const swirl = b.u * 9 + b.y * 0.014 + t * 0.9
        const x = b.x + Math.sin(t * 2.3 + b.phase) * 1.8 + d * at.scale * (Math.cos(swirl) * 84 + 48)
        const y = b.y + Math.cos(t * 1.9 + b.phase * 1.7) * 1.8 + d * at.scale * (Math.sin(swirl * 1.3) * 76 - 54)
        wing(ctx, x, y, b.size, Math.sin(t * 11 + b.phase), Math.sin(b.phase) * b.size * 0.3)
      }
      for (const s of strays) {
        const u = (s.x + t * s.speed) % 1
        const x = u * (w + 60) - 30
        const y = at.floor * (0.08 + s.y * 0.7) + Math.sin(u * 9 + s.phase) * 26
        wing(ctx, x, y, s.size, Math.sin(t * 9 + s.phase), 0)
      }
      ctx.fill()
      ctx.fillStyle = '#ffd27a'
      ctx.beginPath()
      ctx.arc(at.x + B.EYE[0] * at.scale, at.y + B.EYE[1] * at.scale, Math.max(1.5, at.scale * 6), 0, Math.PI * 2)
      ctx.fill()
    }

    const loop = (now) => {
      draw((now - start) / 1000)
      frame = requestAnimationFrame(loop)
    }

    const setup = () => {
      cancelAnimationFrame(frame)
      const box = root.current.getBoundingClientRect()
      w = Math.max(1, Math.round(box.width))
      h = Math.max(1, Math.round(box.height))
      ratio = Math.min(2, window.devicePixelRatio || 1)
      for (const canvas of [back.current, front.current]) {
        canvas.width = w * ratio
        canvas.height = h * ratio
      }
      scene = flock(w, h)
      const b = back.current.getContext('2d')
      b.setTransform(ratio, 0, 0, ratio, 0, 0)
      sky(b, w, h, scene.at)
      b.save()
      b.translate(scene.at.x, scene.at.y)
      b.scale(scene.at.scale, scene.at.scale)
      b.fillStyle = 'rgba(40,22,58,0.3)'
      b.filter = 'blur(3px)'
      B.PARTS.forEach((d) => b.fill(new Path2D(d)))
      b.fill(new Path2D(B.FACE))
      b.strokeStyle = 'rgba(255,206,170,0.2)'
      b.lineWidth = 5
      b.stroke(new Path2D(B.JAWLINE))
      b.restore()
      start = performance.now()
      draw(0)
      if (!still.matches) frame = requestAnimationFrame(loop)
    }

    setup()
    const observer = new ResizeObserver(() => {
      const box = root.current.getBoundingClientRect()
      if (Math.round(box.width) !== w || Math.round(box.height) !== h) setup()
    })
    observer.observe(root.current)
    still.addEventListener('change', setup)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      still.removeEventListener('change', setup)
    }
  }, [])

  return (
    <div className="th-ox-alibi-evensong" ref={root}>
      <canvas ref={back} aria-hidden="true" />
      <canvas ref={front} aria-hidden="true" />
      <header>
        <h1>Evensong</h1>
        <p>SET 14 · DESIGNED BY CLAUDE SONNET 5.6</p>
      </header>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import * as b from './art-bull.js'
import { seeded } from './art-marble.js'
import './plate.css'

const CENTRE = [522, 368]
const RADIUS = 548
const EYE_GREY = ['#a59a62', '#b7ab72', '#8f8655', '#c3b684', '#9d9360']
const PALETTE = [
  { you: ['#8d9c4c', '#a9ae62', '#738a45', '#bcbb7a', '#90a256'], him: EYE_GREY },
  { you: ['#e0512f', '#ee6f3d', '#c93a2c', '#f08a52', '#d8462e'], him: EYE_GREY },
  { you: ['#2e1a1c', '#432422', '#1f1217', '#522c22', '#381f20'], him: ['#232019', '#34301f', '#161510', '#403a22', '#2b2819'] },
  { you: ['#f3e3b4', '#e9d295', '#fbf0cf'], him: ['#e8e1b6', '#dcd39a', '#f4efd2'] },
  { you: ['#dd9a7c', '#cf8466', '#e9b091'], him: ['#c0b184', '#ab9d6c', '#d1c296'] },
  { you: ['#fffaf0'], him: ['#fffaf0'] },
  { you: ['#8a5c2c', '#6f4722'], him: ['#6d6132', '#584f29'] },
  { you: ['#8c4f37', '#a2603f', '#75402f'], him: ['#655a33', '#776b3d', '#52492b'] },
]

function labels() {
  const size = Math.round(RADIUS * 2)
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const g = canvas.getContext('2d', { willReadFrequently: true })
  g.translate(RADIUS - CENTRE[0], RADIUS - CENTRE[1])
  const ink = (i) => `rgb(${i * 30},0,0)`
  const fill = (d, i) => {
    g.fillStyle = ink(i)
    g.fill(new Path2D(d))
  }
  const stroke = (d, i, width) => {
    g.strokeStyle = ink(i)
    g.lineWidth = width
    g.lineCap = 'round'
    g.lineJoin = 'round'
    g.stroke(new Path2D(d))
  }
  fill(b.cape, 1)
  stroke(b.stick, 6, 15)
  fill(b.farFront, 7)
  fill(b.farHind, 7)
  b.farHooves.forEach((d) => fill(d, 6))
  stroke(b.hornFar, 2, 28)
  fill(b.hornFar, 3)
  stroke(b.tail, 2, 22)
  fill(b.tuft, 2)
  fill(b.nearHind, 2)
  fill(b.nearFront, 2)
  fill(b.body, 2)
  b.hooves.forEach((d) => fill(d, 6))
  b.clefts.forEach((d) => stroke(d, 2, 6))
  b.creases.slice(1, 3).forEach((d) => stroke(d, 7, 14))
  fill(b.muzzle, 4)
  fill(b.nostril, 2)
  stroke(b.mouth, 2, 8)
  stroke(b.ear, 7, 16)
  fill(b.ear, 2)
  fill(b.earInner, 4)
  g.fillStyle = ink(5)
  g.beginPath()
  g.ellipse(b.eye.x, b.eye.y, 24, 18, 0, 0, 7)
  g.fill()
  g.fillStyle = ink(2)
  g.beginPath()
  g.arc(b.eye.x - 4, b.eye.y + 1, 10, 0, 7)
  g.fill()
  stroke(b.brow, 4, 12)
  stroke(b.hornNear, 2, 30)
  fill(b.hornNear, 3)
  const data = g.getImageData(0, 0, size, size).data
  return (x, y) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return 0
    return Math.round(data[((y | 0) * size + (x | 0)) * 4] / 30)
  }
}

function pack() {
  const at = labels()
  const rand = seeded(1917)
  const cell = 32
  const grid = new Map()
  const dots = []
  const free = (x, y, radius) => {
    const cx = Math.floor(x / cell)
    const cy = Math.floor(y / cell)
    for (let i = cx - 1; i <= cx + 1; i++) {
      for (let j = cy - 1; j <= cy + 1; j++) {
        for (const d of grid.get(i * 1000 + j) || []) {
          if (Math.hypot(d.x - x, d.y - y) < d.r + radius + 1.1) return false
        }
      }
    }
    return true
  }
  const pure = (x, y, radius, kind) => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      if (at(x + Math.cos(a) * radius * 0.74, y + Math.sin(a) * radius * 0.74) !== kind) return false
    }
    return true
  }
  for (const [radius, tries] of [[10.5, 6000], [8, 12000], [6, 24000], [4.4, 46000], [3.1, 70000]]) {
    for (let i = 0; i < tries; i++) {
      const x = rand() * RADIUS * 2
      const y = rand() * RADIUS * 2
      const r = radius * (0.88 + rand() * 0.24)
      if (Math.hypot(x - RADIUS, y - RADIUS) > RADIUS - r) continue
      const kind = at(x, y)
      if (!free(x, y, r) || !pure(x, y, r, kind)) continue
      const dot = { x, y, r, you: 0, him: 0 }
      const pick = Math.floor(rand() * 60)
      dot.you = PALETTE[kind].you[pick % PALETTE[kind].you.length]
      dot.him = PALETTE[kind].him[pick % PALETTE[kind].him.length]
      dot.far = Math.hypot(x - (b.eye.x + RADIUS - CENTRE[0]), y - (b.eye.y + RADIUS - CENTRE[1]))
      dots.push(dot)
      const key = Math.floor(x / cell) * 1000 + Math.floor(y / cell)
      if (!grid.has(key)) grid.set(key, [])
      grid.get(key).push(dot)
    }
  }
  return dots
}

const ease = (t) => t * t * (3 - 2 * t)

export default function Plate() {
  const canvas = useRef(null)
  const held = useRef(false)
  const redraw = useRef(() => {})
  const [his, setHis] = useState(false)

  useEffect(() => {
    const node = canvas.current
    const g = node.getContext('2d')
    const dots = pack()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let start = 0
    let last = ''
    let side = 0

    const paint = (front, from, to) => {
      const key = `${front.toFixed(0)}${from}${to}${node.width}`
      if (key === last) return
      last = key
      const scale = node.width / (RADIUS * 2)
      g.setTransform(scale, 0, 0, scale, 0, 0)
      g.clearRect(0, 0, RADIUS * 2, RADIUS * 2)
      for (const d of dots) {
        const edge = front - d.far
        const swell = edge > 0 && edge < 110 ? 1 + 0.24 * Math.sin((edge / 110) * Math.PI) : 1
        g.fillStyle = edge >= 0 ? d[to] : d[from]
        g.beginPath()
        g.arc(d.x, d.y, d.r * swell, 0, Math.PI * 2)
        g.fill()
      }
    }

    const show = (next) => {
      if (next !== side) {
        side = next
        setHis(Boolean(next))
      }
    }

    const tick = (now) => {
      start ||= now
      const reach = RADIUS * 2 + 120
      if (held.current) {
        paint(reach, 'you', 'him')
        show(1)
      } else if (still.matches) {
        paint(reach, 'him', 'you')
        show(0)
      } else {
        const t = ((now - start) / 1000) % 9
        if (t < 3.6) {
          paint(reach, 'him', 'you')
          show(0)
        } else if (t < 5) {
          paint(ease((t - 3.6) / 1.4) * reach, 'you', 'him')
          show(t > 4.1 ? 1 : 0)
        } else if (t < 7.6) {
          paint(reach, 'you', 'him')
          show(1)
        } else {
          paint(ease((t - 7.6) / 1.4) * reach, 'him', 'you')
          show(t > 8.1 ? 0 : 1)
        }
      }
      frame = requestAnimationFrame(tick)
    }

    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.round(node.clientWidth * ratio)
      if (width && node.width !== width) {
        node.width = width
        node.height = width
        last = ''
        paint(RADIUS * 2 + 120, 'him', 'you')
      }
    }

    redraw.current = () => {
      last = ''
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

  const hold = (value) => () => {
    held.current = value
    redraw.current()
  }

  const key = (value) => (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      hold(value)()
    }
  }

  return (
    <section className="th-ox-sightings-plate">
      <div className="ox-sightings-cv-sheet">
        <p className="ox-sightings-cv-kicker">Colour vision · Plate 1</p>
        <h1>What do you see?</h1>
        <dl>
          <div><dt>Subject</dt><dd><i lang="la">Bos taurus</i>, fighting bull</dd></div>
          <div><dt>Age</dt><dd>4 years</dd></div>
          <div><dt>Cone types</dt><dd>2</dd></div>
        </dl>
        <p className="ox-sightings-cv-eyes">
          <span className={his ? '' : 'ox-sightings-cv-on'}>Your eyes</span>
          <span className={his ? 'ox-sightings-cv-on' : ''}>His eyes</span>
        </p>
        <p className="ox-sightings-cv-hint">Hold the plate to look as he does.</p>
      </div>

      <button
        type="button"
        className="ox-sightings-cv-plate"
        aria-label="Hold to see the plate as the bull does"
        onPointerDown={hold(true)}
        onPointerUp={hold(false)}
        onPointerLeave={hold(false)}
        onPointerCancel={hold(false)}
        onKeyDown={key(true)}
        onKeyUp={key(false)}
        onBlur={hold(false)}
        onContextMenu={(event) => event.preventDefault()}
      >
        <canvas ref={canvas} aria-hidden="true" />
      </button>

      <p className="ox-sightings-cv-sign">SET 10 · DESIGNED BY CLAUDE SONNET 5.5</p>
    </section>
  )
}

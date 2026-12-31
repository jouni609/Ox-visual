import useStage from './useStage.js'
import { canvas } from './relief.js'
import { zebuParts, legSprite, foreleg, hindleg, tail, PHASE, GROUND, MID } from './zebu.js'
import { wheel, wheat, space, grain } from './station.js'
import './deck-zero.css'

const FRAMES = 32
const CYCLE = 2.6
const OX = 0.548

const setup = (el, w, h, dpr) => {
  const c = el.getContext('2d')
  const small = w < 760
  const u = small ? w / 700 : Math.min(h / 900, w / 1300)
  const cx = small ? w / 2 : w * 0.632, cy = small ? h * 0.255 : h * 0.5
  const s = u * OX * dpr
  const sky = space(w, h, dpr), hub = wheel(u * dpr), back = wheat(u * dpr, false), front = wheat(u * dpr, true), dust = grain(420, 420, 22)
  const parts = zebuParts(s)
  const body = canvas(1000 * s, 900 * s)
  const bc = body.getContext('2d')
  bc.drawImage(parts.farHorn, 0, 0)
  bc.drawImage(parts.body, 0, 0)
  const speckle = (img) => {
    const g = img.getContext('2d')
    g.save()
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.globalCompositeOperation = 'source-atop'
    g.fillStyle = g.createPattern(dust, 'repeat')
    g.fillRect(0, 0, img.width, img.height)
    g.restore()
  }
  const still = (paint, q = dpr) => {
    const o = canvas(w * q, h * q), g = o.getContext('2d')
    g.scale(q, q)
    paint(g, q)
    return o
  }
  const TAU = Math.PI * 2
  const base = still((g) => {
    g.drawImage(sky, 0, 0, w, h)
    const f = g.createRadialGradient(cx, cy - 60 * u, 10 * u, cx, cy, 345 * u)
    f.addColorStop(0, '#7fd3cb'); f.addColorStop(0.35, '#2b8792'); f.addColorStop(0.75, '#11394f'); f.addColorStop(1, '#0a1a2c')
    g.fillStyle = f; g.beginPath(); g.arc(cx, cy, 340 * u, 0, TAU); g.fill()
  })
  const glow = still((g) => {
    g.save()
    g.beginPath(); g.arc(cx, cy, 551 * u, 0, TAU); g.moveTo(cx + 392 * u, cy); g.arc(cx, cy, 392 * u, 0, TAU, true); g.clip()
    const l = g.createLinearGradient(cx - 420 * u, cy - 420 * u, cx + 420 * u, cy + 420 * u)
    l.addColorStop(0, 'rgba(190,240,255,.2)'); l.addColorStop(0.4, 'rgba(10,16,40,0)'); l.addColorStop(1, 'rgba(4,4,20,.72)')
    g.fillStyle = l; g.fillRect(0, 0, w, h)
    g.restore()
  })
  const lamp = still((g, q) => {
    g.beginPath(); g.moveTo(cx - 34 * u, cy - 330 * u); g.lineTo(cx + 34 * u, cy - 330 * u); g.lineTo(cx + 250 * u, cy + 230 * u); g.quadraticCurveTo(cx, cy + 420 * u, cx - 250 * u, cy + 230 * u); g.closePath()
    const beam = g.createLinearGradient(0, cy - 330 * u, 0, cy + 330 * u)
    beam.addColorStop(0, 'rgba(255,226,160,.42)'); beam.addColorStop(1, 'rgba(255,190,110,.08)')
    g.filter = `blur(${10 * u * q}px)`
    g.fillStyle = beam; g.fill()
    g.fillStyle = 'rgba(3,8,18,.5)'
    g.beginPath(); g.ellipse(cx, cy + 320 * u, 170 * u, 12 * u, 0, 0, TAU); g.fill()
  }, 0.75)
  for (const img of [base, hub, body]) speckle(img)
  const warped = canvas(body.width, body.height), wc = warped.getContext('2d')
  const store = {}
  const sprite = (kind, i, far) => {
    const key = `${kind}${far}${i}`
    if (!store[key]) store[key] = legSprite((kind === 'fore' ? foreleg : hindleg)(i / FRAMES), s, far ? 0.42 : 1)
    return store[key]
  }
  const queue = []
  for (let i = 0; i < FRAMES; i++) for (const k of ['fore', 'hind']) for (const f of [0, 1]) queue.push([k, i, f])
  let alive = true, begun = -1
  const fill = () => {
    if (!alive) return
    const t = performance.now()
    while (queue.length && performance.now() - t < 14) sprite(...queue.shift())
    if (queue.length) setTimeout(fill, 4)
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(fill, 60)

  const spin = (img, size, a) => {
    c.save(); c.translate(cx, cy); c.rotate(a)
    c.drawImage(img, -size * u, -size * u, size * 2 * u, size * 2 * u)
    c.restore()
  }

  const draw = (now) => {
    if (begun < 0 && !queue.length) begun = now
    const t = begun < 0 ? 0 : now - begun
    const p = (0.14 + t / CYCLE) % 1
    const a = t * (176 * OX / (0.64 * CYCLE)) / 338
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.drawImage(base, 0, 0, w, h)
    spin(hub, 560, a)
    c.drawImage(glow, 0, 0, w, h)
    spin(back, 350, a)
    c.drawImage(lamp, 0, 0, w, h)
    const ox = cx - MID * u * OX, oy = cy + 334 * u - GROUND * u * OX
    const k = u * OX
    const bob = Math.sin(p * Math.PI * 4) * 4
    const nod = Math.sin(p * Math.PI * 4 + 0.9) * 9
    const leg = (kind, ph, far) => {
      const q = sprite(kind, begun < 0 ? Math.round(((0.14 + ph) % 1) * FRAMES) % FRAMES : Math.floor(((p + ph) % 1) * FRAMES), far)
      c.drawImage(q.c, ox + q.x * k, oy + q.y * k, q.w * k, q.h * k)
    }
    leg('hind', PHASE.farHind, 1)
    leg('fore', PHASE.farFore, 1)
    c.save(); c.translate(ox, oy + bob * k); c.scale(k, k); tail(c, Math.sin(t * 1.35 + 0.4)); c.restore()
    wc.clearRect(0, 0, warped.width, warped.height)
    const x0 = Math.floor(660 * s)
    wc.drawImage(body, 0, 0, x0, body.height, 0, 0, x0, body.height)
    for (let x = x0; x < body.width; x += 2) {
      const q = (x - x0) / (300 * s), e = Math.min(1, q) ** 2
      wc.drawImage(body, x, 0, 2, body.height, x, nod * e * s, 2, body.height)
    }
    c.drawImage(warped, ox, oy + bob * k, 1000 * k, 900 * k)
    leg('hind', PHASE.nearHind, 0)
    leg('fore', PHASE.nearFore, 0)
    spin(front, 350, a)

    c.fillStyle = '#ffe3a1'
    for (let i = 0; i < 70; i++) {
      const f = (i * 0.618) % 1, q = (f + t * (0.012 + (i % 5) * 0.004)) % 1
      const x = cx + Math.sin(i * 12.9 + t * 0.2) * 230 * u, y = cy + (290 - q * 420) * u
      c.globalAlpha = Math.sin(q * Math.PI) * (0.25 + (i % 4) * 0.17)
      c.beginPath(); c.arc(x, y, (0.8 + (i % 3) * 0.6) * u, 0, 7); c.fill()
    }
    c.globalAlpha = 1
  }
  return { draw, dispose: () => { alive = false } }
}

export default function DeckZero() {
  const ref = useStage(setup, 1.5)
  return (
    <main className="th-ox-overtime-deck">
      <canvas ref={ref} className="ox-overtime-deck-art" aria-hidden="true" />
      <p className="ox-overtime-deck-line">Four hundred people live aboard. None of them has asked what that sound is.</p>
      <div className="ox-overtime-deck-foot">
        <h1 className="ox-overtime-deck-title">Deck<br />Zero</h1>
        <p className="ox-overtime-deck-bill">A Harrow Road picture in colour, 1974</p>
        <p className="ox-overtime-deck-sign">SET 16 · DESIGNED BY CLAUDE OPUS 5.6</p>
      </div>
    </main>
  )
}

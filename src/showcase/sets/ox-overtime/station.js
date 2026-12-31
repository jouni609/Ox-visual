import { canvas, rng } from './relief.js'

const TAU = Math.PI * 2
const ROOMS = 20

const ring = (c, a, b, fill) => {
  c.beginPath()
  c.arc(0, 0, b, 0, TAU)
  c.arc(0, 0, a, 0, TAU, true)
  c.fillStyle = fill
  c.fill()
}

const limb = (c, pts, w) => {
  c.lineWidth = w
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, -y) : c.moveTo(x, -y)))
  c.stroke()
}

const person = (c, x, pose, flip = 1) => {
  c.save()
  c.translate(x, 0)
  c.scale(flip, 1)
  const head = (hx, hy) => { c.beginPath(); c.ellipse(hx, -hy, 5.6, 6.8, 0, 0, TAU); c.fill() }
  if (pose === 'stand') {
    limb(c, [[-3, 2], [-2, 28]], 6); limb(c, [[5, 2], [3, 28]], 6); limb(c, [[0, 30], [0, 48]], 13); limb(c, [[-5, 48], [-9, 28]], 4.5); limb(c, [[5, 48], [14, 38], [20, 46]], 4.5); head(1, 62)
  } else if (pose === 'sit') {
    limb(c, [[14, 2], [14, 20], [0, 22]], 6.5); limb(c, [[0, 24], [-1, 42]], 13); limb(c, [[2, 42], [12, 32], [22, 34]], 4.5); head(2, 56)
  } else if (pose === 'run') {
    limb(c, [[-18, 10], [-7, 14], [0, 30]], 6); limb(c, [[14, 2], [13, 20], [2, 30]], 6); limb(c, [[1, 32], [6, 48]], 12); limb(c, [[6, 47], [-6, 40], [-9, 48]], 4.5); limb(c, [[6, 47], [16, 38], [22, 46]], 4.5); head(11, 61)
  } else if (pose === 'lie') {
    limb(c, [[-34, 26], [20, 26]], 10); head(32, 30)
  } else if (pose === 'dance') {
    limb(c, [[-7, 2], [-2, 28]], 6); limb(c, [[12, 8], [2, 28]], 6); limb(c, [[0, 30], [2, 48]], 12); limb(c, [[4, 48], [16, 52]], 4.5); limb(c, [[-2, 48], [-14, 58]], 4.5); head(3, 62)
  }
  c.restore()
}

const box = (c, x, y, w, h) => c.fillRect(x, -y - h, w, h)

const SCENES = [
  (c) => { box(c, -28, 0, 5, 26); box(c, 24, 0, 5, 26); box(c, -36, 26, 72, 5); person(c, -48, 'sit'); person(c, 48, 'sit', -1); box(c, -4, 31, 6, 12) },
  (c) => { box(c, -48, 12, 92, 8); box(c, -48, 0, 5, 40); box(c, 40, 0, 5, 28); person(c, 0, 'lie') },
  (c) => { box(c, 4, 0, 44, 40); box(c, -2, 24, 10, 5); person(c, -20, 'sit'); box(c, 8, 40, 36, 14) },
  (c) => { for (const x of [-46, -20, 34]) { box(c, x - 8, 0, 16, 12); limb(c, [[x, 10], [x, 44]], 3); for (let i = 0; i < 5; i++) { limb(c, [[x, 20 + i * 6], [x - 13, 28 + i * 7]], 4); limb(c, [[x, 20 + i * 6], [x + 13, 28 + i * 7]], 4) } } person(c, 6, 'stand') },
  (c) => { person(c, 0, 'run'); person(c, -44, 'run') },
  (c) => { box(c, 6, 0, 46, 28); box(c, 22, 32, 28, 24); person(c, -14, 'sit') },
  (c) => { person(c, -13, 'dance'); person(c, 17, 'dance', -1); box(c, 44, 0, 14, 30) },
  (c) => { box(c, -52, 0, 26, 74); box(c, -20, 0, 26, 52); person(c, 30, 'stand', -1) },
  (c) => { person(c, -30, 'stand'); person(c, 0, 'sit'); person(c, 38, 'stand', -1) },
  (c) => { box(c, -40, 0, 74, 24); person(c, 0, 'lie'); box(c, 40, 0, 4, 62) },
]

const LIGHT = [['#ffcf74', '#c8641e'], ['#2c4a66', '#132238'], ['#ffb25c', '#a8431c'], ['#c9e08a', '#3d7a4a'], ['#ffe0a0', '#d2782a'], ['#7fd0d2', '#1d5a72'], ['#ff9c72', '#a03038'], ['#ffcf74', '#b9571c'], ['#ffe7b4', '#cf8232'], ['#33506e', '#16263e']]

export const wheel = (k) => {
  const R = 560, o = canvas(R * 2 * k, R * 2 * k), c = o.getContext('2d'), r = rng(12)
  c.scale(k, k)
  c.translate(R, R)
  c.lineCap = c.lineJoin = 'round'
  const steel = c.createRadialGradient(0, 0, 505, 0, 0, 552)
  steel.addColorStop(0, '#1c3548'); steel.addColorStop(0.35, '#8fb4bf'); steel.addColorStop(0.62, '#4b7284'); steel.addColorStop(1, '#0d1c2b')
  ring(c, 504, 550, steel)
  for (let i = 0; i < 80; i++) {
    c.save(); c.rotate(i / 80 * TAU)
    c.fillStyle = i % 4 ? 'rgba(8,18,30,.45)' : 'rgba(8,18,30,.8)'
    c.fillRect(512, -0.8, 38, 1.6)
    if (r() < 0.4) { c.fillStyle = r() < 0.5 ? 'rgba(210,235,238,.3)' : 'rgba(10,20,34,.35)'; c.fillRect(518, 3, 20, 26 * r() + 8) }
    c.restore()
  }
  ring(c, 392, 506, '#0c1725')
  const step = TAU / ROOMS
  for (let i = 0; i < ROOMS; i++) {
    const a = i * step, pad = 0.017
    const [hi, lo] = LIGHT[i % 10]
    c.save()
    c.beginPath(); c.arc(0, 0, 501, a + pad, a + step - pad); c.arc(0, 0, 399, a + step - pad * 1.25, a + pad * 1.25, true); c.closePath()
    c.save(); c.clip()
    c.rotate(a + step / 2 - Math.PI / 2)
    c.translate(0, 501)
    const g = c.createRadialGradient(0, -98, 4, 0, -70, 118)
    g.addColorStop(0, hi); g.addColorStop(1, lo)
    c.fillStyle = g; c.fillRect(-100, -120, 200, 130)
    c.fillStyle = 'rgba(12,16,30,.2)'
    for (let j = -3; j <= 3; j++) c.fillRect(j * 26 - 0.6, -120, 1.2, 130)
    c.fillStyle = c.strokeStyle = '#0b1220'
    c.fillRect(-100, -4, 200, 12)
    c.translate(0, -5)
    SCENES[i % 10](c)
    c.restore(); c.restore()
  }
  const inner = c.createRadialGradient(0, 0, 334, 0, 0, 394)
  inner.addColorStop(0, '#0b1623'); inner.addColorStop(0.3, '#2f5265'); inner.addColorStop(0.55, '#6d95a3'); inner.addColorStop(0.75, '#294a5d'); inner.addColorStop(1, '#0a1420')
  ring(c, 336, 394, inner)
  for (let i = 0; i < 60; i++) {
    c.save(); c.rotate(i / 60 * TAU)
    c.fillStyle = i % 6 ? 'rgba(6,14,24,.4)' : '#0a1420'
    c.fillRect(346, -(i % 6 ? 1 : 5), 48, i % 6 ? 2 : 10)
    if (i % 6 === 3) { c.fillStyle = '#ff9d3c'; c.beginPath(); c.arc(372, 0, 3.4, 0, TAU); c.fill() }
    c.restore()
  }
  c.save()
  c.beginPath(); c.arc(0, 0, 337, 0, TAU); c.clip()
  for (let i = 0; i < 24; i++) {
    c.save(); c.rotate(i / 24 * TAU)
    c.fillStyle = 'rgba(4,16,28,.34)'; c.fillRect(60, -1.4, 280, 2.8)
    c.fillStyle = 'rgba(160,224,220,.1)'; c.fillRect(60, 1.6, 280, 1.6)
    c.restore()
  }
  for (const q of [120, 205, 285]) { c.strokeStyle = 'rgba(4,16,28,.34)'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, q, 0, TAU); c.stroke() }
  c.restore()
  ring(c, 328, 338, '#3b2212')
  return o
}

export const wheat = (k, front) => {
  const R = 350, o = canvas(R * 2 * k, R * 2 * k), c = o.getContext('2d'), r = rng(front ? 5 : 9)
  c.scale(k, k); c.translate(R, R); c.lineCap = 'round'
  const tones = front ? ['#ffe08a', '#f3bb4c', '#d58a28', '#fff0b4', '#a9601c'] : ['#a9601c', '#c87f26', '#e2a33c', '#7a4014']
  const n = front ? 900 : 1700
  for (let i = 0; i < n; i++) {
    c.save()
    c.rotate(r() * TAU)
    c.translate(0, 331 - r() * r() * (front ? 9 : 20))
    c.rotate((r() - 0.5) * (front ? 0.9 : 1.2) + (r() < 0.5 ? 0 : Math.PI))
    c.strokeStyle = tones[Math.floor(r() * tones.length)]
    c.lineWidth = 0.8 + r() * 1.3
    const l = 14 + r() * 26
    c.beginPath(); c.moveTo(-l / 2, 0); c.quadraticCurveTo(0, -r() * 8, l / 2, 0); c.stroke()
    if (r() < 0.3) { c.fillStyle = c.strokeStyle; for (let j = 0; j < 5; j++) { c.beginPath(); c.ellipse(l / 2 + j * 3, (j % 2 ? 1.6 : -1.6), 2.6, 1.5, 0.4 * (j % 2 ? 1 : -1), 0, TAU); c.fill() } }
    c.restore()
  }
  return o
}

export const space = (w, h, k) => {
  const o = canvas(w * k, h * k), c = o.getContext('2d'), r = rng(31)
  c.scale(k, k)
  const g = c.createLinearGradient(0, 0, w * 0.4, h)
  g.addColorStop(0, '#060713'); g.addColorStop(0.6, '#0d1230'); g.addColorStop(1, '#2a1440')
  c.fillStyle = g; c.fillRect(0, 0, w, h)
  const m = Math.max(w, h)
  for (let i = 0; i < 46; i++) {
    const t = r(), x = -0.1 * w + t * w * 0.8, y = h * 0.62 - t * h * 0.7 + (r() - 0.5) * h * 0.2, q = m * (0.06 + r() * 0.12)
    const f = c.createRadialGradient(x, y, 0, x, y, q)
    const v = ['120,60,150', '40,110,150', '200,90,80'][i % 3]
    f.addColorStop(0, `rgba(${v},.09)`); f.addColorStop(1, `rgba(${v},0)`)
    c.fillStyle = f; c.fillRect(x - q, y - q, q * 2, q * 2)
  }
  for (let i = 0; i < w * h / 1500; i++) {
    c.globalAlpha = 0.25 + r() * 0.75
    c.fillStyle = ['#fff', '#cfe8ff', '#ffe2bd'][i % 3]
    c.beginPath(); c.arc(r() * w, r() * h, 0.35 + r() ** 5 * 1.7, 0, TAU); c.fill()
  }
  c.globalAlpha = 1
  const px = w * 0.02, py = h * 0.88 + m * 0.62, pr = m * 0.62
  const halo = c.createRadialGradient(px, py, pr * 0.98, px, py, pr * 1.09)
  halo.addColorStop(0, 'rgba(120,214,226,.75)'); halo.addColorStop(0.25, 'rgba(60,140,190,.3)'); halo.addColorStop(1, 'rgba(40,90,160,0)')
  c.fillStyle = halo; c.beginPath(); c.arc(px, py, pr * 1.09, 0, TAU); c.fill()
  const p = c.createRadialGradient(px, py, pr * 0.86, px, py, pr)
  p.addColorStop(0, '#070b1a'); p.addColorStop(0.72, '#0c1a30'); p.addColorStop(0.94, '#1b5068'); p.addColorStop(1, '#b7f0ec')
  c.fillStyle = p; c.beginPath(); c.arc(px, py, pr, 0, TAU); c.fill()
  return o
}

export const grain = (w, h, a) => {
  const o = canvas(w, h), c = o.getContext('2d'), d = c.createImageData(o.width, o.height), r = rng(3)
  for (let i = 0; i < d.data.length; i += 4) {
    const v = r() < 0.5 ? 0 : 255
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v
    d.data[i + 3] = r() * a
  }
  c.putImageData(d, 0, 0)
  return o
}

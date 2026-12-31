import { canvas, smooth, rng } from './relief.js'
import { cika } from './cika.js'

export const bee = (c, x, y, a, s, flap = 0) => {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s)
  c.fillStyle = 'rgba(244,248,250,.78)'; c.strokeStyle = 'rgba(60,40,24,.55)'; c.lineWidth = 0.7
  for (const m of [-1, 1]) { c.beginPath(); c.ellipse(-1, m * 6.5, 4, 8 - flap * 2.4, m * 0.5, 0, 7); c.fill(); c.stroke() }
  c.fillStyle = '#e29a1c'; c.beginPath(); c.ellipse(-3, 0, 9, 4.6, 0, 0, 7); c.fill()
  c.save(); c.clip(); c.fillStyle = '#32190c'; for (const q of [-10, -5.6, -1.2]) c.fillRect(q, -6, 2.3, 12); c.restore()
  c.fillStyle = '#6b3f17'; c.beginPath(); c.arc(6, 0, 4, 0, 7); c.fill()
  c.fillStyle = '#26130a'; c.beginPath(); c.arc(10, 0, 2.7, 0, 7); c.fill()
  c.restore()
}

const plank = (c, x, y, w, h, base, r, dark = 'rgba(40,20,8,') => {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip()
  c.fillStyle = base; c.fillRect(x, y, w, h)
  const knots = Array.from({ length: Math.ceil(w / 420) }, () => [x + r() * w, y + r() * h, 6 + r() * 10])
  for (let j = 0; j < h / 3.2; j++) {
    c.strokeStyle = dark + (0.05 + r() * 0.2) + ')'; c.lineWidth = 0.5 + r() * 1.6
    c.beginPath()
    const y0 = y + j * 3.2 + r() * 2, f = r() * 9
    for (let i = x - 10; i <= x + w + 10; i += 14) {
      let yy = y0 + Math.sin(i * 0.006 + f) * 2.4
      for (const [kx, ky, kr] of knots) { const dx = (i - kx) / (kr * 3), dy = y0 - ky; yy += Math.sign(dy || 1) * kr * Math.exp(-dx * dx) * Math.exp(-Math.abs(dy) / (kr * 1.6)) }
      c.lineTo(i, yy)
    }
    c.stroke()
  }
  for (const [kx, ky, kr] of knots) { c.fillStyle = dark + '.5)'; c.beginPath(); c.ellipse(kx, ky, kr, kr * 0.6, 0, 0, 7); c.fill() }
  c.restore()
}

const slot = (c, x, y, w) => {
  c.fillStyle = '#150b06'; c.beginPath(); c.roundRect(x - w / 2, y - 13, w, 15, 6); c.fill()
  c.fillStyle = '#b48450'; c.fillRect(x - w / 2 - 16, y + 1, w + 32, 7)
  c.fillStyle = 'rgba(20,8,2,.45)'; c.fillRect(x - w / 2 - 16, y + 8, w + 32, 4)
}

const scenery = (c, w, h, r, hz) => {
  const dab = (n, f) => { for (let i = 0; i < n; i++) f(r(), r()) }
  const sky = c.createLinearGradient(0, 0, 0, hz)
  sky.addColorStop(0, '#5f9fb4'); sky.addColorStop(0.65, '#b9d3c6'); sky.addColorStop(1, '#f3ddb0')
  c.fillStyle = sky; c.fillRect(0, 0, w, h)
  c.lineCap = 'round'
  dab(w * 0.7, (a, b) => { const y = b * hz; c.strokeStyle = r() < 0.5 ? 'rgba(255,250,228,.14)' : 'rgba(54,110,134,.13)'; c.lineWidth = 3 + r() * 8; c.beginPath(); c.moveTo(a * w, y); c.lineTo(a * w + 40 + r() * 70, y + (r() - 0.5) * 8); c.stroke() })
  const ridge = (pts, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); pts.forEach(([x, y]) => c.lineTo(x * w, hz - y * hz)); c.lineTo(w, h); c.fill() }
  const alps = [[0, 0.2], [0.07, 0.42], [0.12, 0.3], [0.19, 0.5], [0.235, 0.42], [0.27, 0.66], [0.3, 0.6], [0.325, 0.78], [0.35, 0.6], [0.385, 0.64], [0.44, 0.36], [0.52, 0.5], [0.58, 0.32], [0.66, 0.46], [0.74, 0.28], [0.84, 0.52], [0.9, 0.38], [1, 0.5]]
  ridge(alps, '#6c8a9c')
  c.save(); c.beginPath(); c.moveTo(0, h); alps.forEach(([x, y]) => c.lineTo(x * w, hz - y * hz)); c.lineTo(w, h); c.clip()
  for (const [x, y] of alps.filter((p, i) => i % 2 || p[1] > 0.6)) {
    c.fillStyle = '#f1efdf'; c.beginPath(); c.moveTo(x * w, hz - y * hz - 3)
    for (let i = 0; i <= 6; i++) c.lineTo(x * w - 44 + i * 15, hz - y * hz + 30 + (i % 2) * 22 + Math.abs(i - 3) * 5)
    c.fill()
  }
  dab(w * 0.35, (a, b) => { c.strokeStyle = r() < 0.5 ? 'rgba(44,66,88,.25)' : 'rgba(230,226,208,.16)'; c.lineWidth = 2 + r() * 3; const y = hz * (0.3 + b * 0.7); c.beginPath(); c.moveTo(a * w, y); c.lineTo(a * w + 12, y + 26); c.stroke() })
  c.restore()
  ridge([[0, 0.2], [0.14, 0.28], [0.3, 0.14], [0.48, 0.24], [0.66, 0.12], [0.82, 0.26], [1, 0.16]], '#4a6c4e')
  dab(w * 0.5, (a, b) => { const x = a * w, y = hz - 6 - b * hz * 0.13; c.fillStyle = ['#2f5138', '#3c6242', '#587a4c'][Math.floor(r() * 3)]; c.beginPath(); c.moveTo(x, y - 16 - r() * 10); c.lineTo(x + 6, y + 4); c.lineTo(x - 6, y + 4); c.fill() })
  const m = c.createLinearGradient(0, hz, 0, h)
  m.addColorStop(0, '#93ab58'); m.addColorStop(0.5, '#6f9445'); m.addColorStop(1, '#476c31')
  c.fillStyle = m; c.beginPath(); c.moveTo(0, hz); c.quadraticCurveTo(w * 0.3, hz - 16, w * 0.55, hz); c.quadraticCurveTo(w * 0.8, hz + 14, w, hz - 6); c.lineTo(w, h); c.lineTo(0, h); c.fill()
  dab(w * 3.4, (a, b) => { const y = hz + 4 + b * (h - hz), q = 0.5 + b; c.strokeStyle = ['rgba(62,98,40,.55)', 'rgba(170,192,96,.5)', 'rgba(96,134,54,.6)'][Math.floor(r() * 3)]; c.lineWidth = 1 + q; c.beginPath(); c.moveTo(a * w, y); c.lineTo(a * w + (r() - 0.5) * 8, y - 9 * q); c.stroke() })
}

const church = (c, x, y, s) => {
  c.save(); c.translate(x, y); c.scale(s, s)
  c.fillStyle = '#f4ead0'; c.fillRect(0, -40, 74, 40); c.fillRect(-22, -84, 26, 84)
  c.fillStyle = 'rgba(120,110,120,.3)'; c.fillRect(-6, -84, 10, 84); c.fillRect(0, -10, 74, 10)
  c.fillStyle = '#a63c24'; c.beginPath(); c.moveTo(-2, -38); c.lineTo(12, -66); c.lineTo(68, -66); c.lineTo(80, -38); c.fill()
  c.fillStyle = '#7c2f22'; c.fill(new Path2D('M-24 -84C-28 -98 -14 -100 -11 -110C-10 -116 -10 -120 -9 -128C-8 -120 -8 -116 -7 -110C-4 -100 10 -98 6 -84Z'))
  c.fillStyle = '#43342e'; c.fillRect(-14, -74, 9, 13); for (const q of [16, 34, 52]) c.fillRect(q, -30, 7, 15)
  c.restore()
}

const kozolec = (c, x, y, s) => {
  c.save(); c.translate(x, y); c.scale(s, s)
  c.strokeStyle = '#5a3a20'; c.lineWidth = 4
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(i * 36, 0); c.lineTo(i * 36, -62); c.stroke() }
  for (let j = 0; j < 5; j++) { c.lineWidth = 7; c.strokeStyle = j % 2 ? '#d9ae4e' : '#c4933a'; c.beginPath(); c.moveTo(2, -10 - j * 11); c.lineTo(106, -10 - j * 11); c.stroke() }
  c.fillStyle = '#6e4327'; c.beginPath(); c.moveTo(-12, -58); c.lineTo(4, -76); c.lineTo(104, -76); c.lineTo(120, -58); c.fill()
  c.restore()
}

const flower = (c, x, y, s, col) => {
  c.strokeStyle = '#3f6128'; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 3 * s, y - 14 * s, x, y - 26 * s); c.stroke()
  c.fillStyle = '#4e7430'; c.beginPath(); c.ellipse(x + 5 * s, y - 9 * s, 6 * s, 2.4 * s, -0.6, 0, 7); c.fill()
  c.fillStyle = col; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x + Math.cos(i * 1.047) * 5 * s, y - 28 * s + Math.sin(i * 1.047) * 5 * s, 4 * s, 3 * s, i * 1.047, 0, 7); c.fill() }
  c.fillStyle = '#f0c040'; c.beginPath(); c.arc(x, y - 28 * s, 3 * s, 0, 7); c.fill()
}

export const layout = (w, h) => {
  const small = w < 760
  const b = small ? { x: 10, y: 74, w: w - 20, h: h * 0.52 } : { x: w * 0.035, y: h * 0.13, w: w * 0.93, h: h * 0.7 }
  const s = small ? b.w / 1010 : Math.min(b.h / 800, b.w / 1500)
  const ox = small ? b.x + 4 : b.x + b.w * 0.95 - 920 * s
  const oy = b.y + b.h - (small ? 58 : 38) - 704 * s
  return { small, b, s, ox, oy, mouth: [ox + 104 * s, oy + 224 * s], door: [small ? w / 2 : b.x + b.w * 0.2, b.y + b.h - 12] }
}

export const paintHive = (w, h, k) => {
  const o = canvas(w * k, h * k), c = o.getContext('2d'), r = rng(17), L = layout(w, h), { b, small, s } = L
  c.scale(k, k)
  c.fillStyle = '#1d110a'; c.fillRect(0, 0, w, h)
  const gap = small ? 12 : 22
  const bottoms = b.y + b.h + gap
  const side = (y, hh, base, motif) => {
    plank(c, b.x, y, b.w, hh, base, r, 'rgba(20,14,10,')
    c.save(); c.beginPath(); c.rect(b.x, y, b.w, hh); c.clip(); motif(y, hh); c.restore()
  }
  const hearts = (col, leaf) => (y, hh) => {
    const n = small ? 5 : 11
    for (let i = 0; i < n; i++) {
      const x = b.x + (i + 0.5) * b.w / n, q = Math.min(1, hh / 110)
      c.save(); c.translate(x, y + hh * 0.46); c.scale(q, q)
      c.strokeStyle = leaf; c.lineWidth = 5; c.stroke(new Path2D('M-52 6C-36 -26 -22 26 0 8C22 26 36 -26 52 6'))
      c.fillStyle = col; if (i % 2) c.fill(new Path2D('M0 24C-34 0 -22 -26 0 -10C22 -26 34 0 0 24Z')); else for (let j = 0; j < 6; j++) { c.beginPath(); c.ellipse(Math.cos(j * 1.047) * 13, Math.sin(j * 1.047) * 13, 10, 7, j * 1.047, 0, 7); c.fill() }
      c.fillStyle = '#f0d79a'; c.beginPath(); c.arc(0, 0, 5, 0, 7); c.fill()
      c.restore()
    }
  }
  side(b.y - gap - (small ? 90 : 150), small ? 90 : 150, '#2f5f63', hearts('#d9583a', '#d8c47c'))
  slot(c, small ? w * 0.62 : w * 0.66, b.y - gap - 12, small ? 90 : 170)
  side(bottoms, small ? 110 : 190, '#8c3a22', hearts('#e9d6a4', '#3f6e5a'))
  if (small) side(bottoms + 122, 200, '#355a78', hearts('#d8a03a', '#d9cda4'))

  c.save()
  c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip(); c.translate(b.x, b.y)
  const hz = b.h * (small ? 0.6 : 0.62)
  scenery(c, b.w, b.h, r, hz)
  if (small) { church(c, b.w * 0.76, hz + 4, 0.5) } else { church(c, b.w * 0.33, hz + 8, 0.78); kozolec(c, b.w * 0.06, hz + 26, 0.86) }
  c.restore()
  c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip()
  c.save(); c.filter = 'blur(6px)'; c.fillStyle = 'rgba(30,48,16,.5)'; c.beginPath(); c.ellipse(L.ox + 610 * s, L.oy + 700 * s, 340 * s, 16 * s, 0, 0, 7); c.fill(); c.restore()
  c.save(); c.translate(L.ox, L.oy); c.scale(s, s); cika(c); c.restore()
  const cols = ['#d8402c', '#f6efe0', '#e2a326', '#7d5aa6']
  const n = small ? 11 : 30
  for (let i = 0; i < n; i++) flower(c, b.x + (i + r() * 0.8) * b.w / n, b.y + b.h - 4 - r() * 14, small ? 0.55 : 0.75 + r() * 0.35, cols[i % 4])
  c.globalCompositeOperation = 'multiply'
  const v = c.createRadialGradient(b.x + b.w * 0.55, b.y + b.h * 0.45, b.h * 0.3, b.x + b.w / 2, b.y + b.h / 2, b.w * 0.62)
  v.addColorStop(0, 'rgba(255,232,176,.55)'); v.addColorStop(1, 'rgba(170,116,60,.85)')
  c.fillStyle = v; c.fillRect(b.x, b.y, b.w, b.h)
  c.globalCompositeOperation = 'source-over'
  for (let j = 0; j < b.h / 5; j++) {
    c.strokeStyle = `rgba(48,24,8,${0.03 + r() * 0.09})`; c.lineWidth = 0.6 + r()
    c.beginPath(); const y = b.y + j * 5 + r() * 4, f = r() * 7; for (let x = 0; x <= b.w; x += 24) c.lineTo(b.x + x, y + Math.sin(x * 0.005 + f) * 3); c.stroke()
  }
  for (let i = 0; i < (small ? 26 : 90); i++) {
    const edge = r() < 0.7, x = b.x + (edge ? (r() < 0.5 ? r() * 0.05 : 1 - r() * 0.05) : r()) * b.w, y = b.y + (edge ? r() : (r() < 0.5 ? r() * 0.05 : 1 - r() * 0.04)) * b.h
    c.fillStyle = ['#a9835a', '#8d6841', '#c09a6c'][i % 3]
    c.fill(new Path2D(smooth(Array.from({ length: 7 }, (_, q) => [x + Math.cos(q * 0.9) * (3 + r() * 13), y + Math.sin(q * 0.9) * (1.5 + r() * 4.5)]))))
  }
  c.restore()
  c.strokeStyle = 'rgba(16,8,3,.7)'; c.lineWidth = 3; c.strokeRect(b.x, b.y, b.w, b.h)
  slot(c, L.door[0], L.door[1], small ? 110 : 210)
  for (const [x, y] of [[b.x + 14, b.y + 14], [b.x + b.w - 14, b.y + 14], [b.x + 14, b.y + b.h - 14], [b.x + b.w - 14, b.y + b.h - 14]]) { c.fillStyle = '#2a201a'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); c.fillStyle = '#a49a8a'; c.beginPath(); c.arc(x - 1.4, y - 1.4, 1.7, 0, 7); c.fill() }
  return o
}

import { canvas, rng } from './relief.js'

const DYE = {
  gold: [[238, 184, 88], 0.42], pale: [[255, 226, 148], 0.42], honey: [[236, 150, 58], 0.28], brown: [[186, 98, 50], 0.2],
  umber: [[132, 72, 50], 0.16], dark: [[104, 56, 48], 0.13], slate: [[150, 160, 188], 0.1], black: [[40, 34, 42], 0.3],
  green: [[44, 128, 108], 0.24], deep: [[24, 84, 84], 0.24],
}

const outline = (p) => { const q = new Path2D(); p.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); return q }

const horn = () => {
  const s = [[54, 262, 40], [120, 250, 42], [190, 244, 41], [262, 232, 39], [330, 206, 36], [388, 162, 31], [424, 106, 24], [436, 50, 15], [426, 0, 2]]
  const n = s.map((p, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, Math.atan2(b[1] - a[1], b[0] - a[0])] })
  const out = []
  for (let i = 0; i < s.length - 1; i++) {
    const u = (j, k) => [s[j][0] + n[j][0] * s[j][2] * k, s[j][1] + n[j][1] * s[j][2] * k]
    out.push([[u(i, -1), u(i + 1, -1), u(i + 1, -0.1), u(i, -0.1)], n[i][2] + (i % 2 ? 0.95 : 0.6), 'slate'])
    out.push([[u(i, -0.1), u(i + 1, -0.1), u(i + 1, 1), u(i, 1)], n[i][2] - (i % 2 ? 0.95 : 0.6), i > 5 ? 'black' : 'slate'])
  }
  return out
}

const along = (p, t) => { const q = t * (p.length - 1), i = Math.min(p.length - 2, Math.floor(q)), f = q - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f] }

const half = () => {
  const P = []
  const O = [[0, 118], [84, 120], [164, 136], [236, 172], [292, 226], [336, 298], [378, 380], [416, 470], [446, 566], [462, 690]]
  const I = [[0, 238], [56, 250], [84, 280], [94, 326], [90, 390], [80, 450], [70, 516], [100, 590], [80, 660], [70, 720]]
  const N = 17
  for (let i = 0; i < N; i++) {
    const a = along(I, i / N), b = along(I, (i + 1) / N), c = along(O, i / N), d = along(O, (i + 1) / N)
    const m = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]
    const k0 = i % 2 ? 0.44 : 0.62, k1 = i % 2 ? 0.62 : 0.44
    const g = Math.atan2(c[1] + d[1] - a[1] - b[1], c[0] + d[0] - a[0] - b[0])
    P.push([[m(a, c, k0), c, d, m(b, d, k1)], g + (i % 2 ? 0.5 : -0.1), 'umber'])
    P.push([[a, m(a, c, k0), m(b, d, k1), b], g - (i % 2 ? 0.75 : 0.3), 'dark'])
  }
  P.push([[[0, 600], [96, 600], [126, 680], [96, 752], [0, 760]], 1.2, 'umber'])
  P.push([[[112, 650], [168, 612], [250, 604], [250, 676], [196, 694]], 0.75, 'brown'], [[[250, 604], [330, 632], [372, 696], [250, 676]], 0.1, 'honey'], [[[250, 676], [372, 696], [346, 756], [226, 760], [196, 694]], -0.5, 'brown'])
  P.push([[[112, 650], [196, 694], [226, 760], [120, 760], [70, 720]], -0.9, 'umber'])
  P.push(...horn())
  P.push([[[90, 298], [166, 300], [240, 342], [166, 330]], 0.5, 'honey'], [[[90, 298], [166, 330], [240, 342], [190, 374], [124, 364], [96, 338]], 0.1, 'umber'])
  P.push([[[0, 226], [40, 228], [66, 246], [0, 330]], 0.9, 'honey'], [[[66, 246], [92, 290], [62, 352], [0, 330]], 0.2, 'gold'], [[[0, 330], [62, 352], [44, 420], [0, 440]], 1.25, 'pale'])
  P.push([[[92, 290], [104, 330], [96, 384], [62, 352]], 1.9, 'brown'], [[[62, 352], [96, 384], [84, 446], [44, 420]], 0.75, 'honey'], [[[44, 420], [84, 446], [74, 516], [42, 520], [36, 470]], 1.35, 'brown'])
  P.push([[[0, 440], [44, 420], [36, 470], [42, 520], [0, 522]], 0.35, 'gold'])
  P.push([[[0, 522], [42, 520], [74, 516], [108, 548], [106, 592], [56, 606], [0, 608]], 0.15, 'black'], [[[0, 608], [56, 606], [106, 592], [76, 636], [0, 646]], 0.9, 'dark'])
  P.push([[[58, 352], [76, 326], [104, 334], [100, 350], [82, 339]], 0.9, 'gold'], [[[64, 354], [82, 338], [103, 350], [96, 372], [74, 372]], 0, 'eye'], [[[74, 350], [82, 344], [87, 351], [79, 357]], 0.6, 'pale'], [[[26, 558], [46, 544], [66, 556], [52, 576], [32, 574]], 0, 'eye'])
  return P
}

const HALF = half()

export const marquetry = (w, h, k) => {
  const hi = canvas(w * k, h * k), data = canvas(w * k, h * k)
  const a = hi.getContext('2d'), b = data.getContext('2d', { willReadFrequently: true })
  for (const c of [a, b]) { c.scale(k, k); c.lineJoin = 'round' }
  a.fillStyle = '#0c0807'; a.fillRect(0, 0, w, h)
  b.fillStyle = 'rgb(0,60,0)'; b.fillRect(0, 0, w, h)
  let id = 1
  const piece = (p, ang, dye, wide = 1) => {
    const q = outline(p), r = rng(id++ * 131)
    if (dye === 'eye') { a.fillStyle = '#0b0708'; a.fill(q); b.fillStyle = 'rgb(0,120,60)'; b.fill(q); return }
    const xs = p.map((v) => v[0]), ys = p.map((v) => v[1])
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
    const R = Math.hypot(x1 - x0, y1 - y0) / 2 + 4, [col, low] = DYE[dye]
    for (const c of [a, b]) { c.save(); c.clip(q); c.translate((x0 + x1) / 2, (y0 + y1) / 2); c.rotate(ang) }
    let y = -R - r() * 6
    while (y < R) {
      const s = (4.4 + r() * 3.2) * wide, v = 0.88 + r() * 0.2
      const t = ((((ang + (r() - 0.5) * 0.16) % Math.PI) + Math.PI) % Math.PI) / Math.PI * 255
      a.fillStyle = `rgb(${col.map((m) => Math.min(255, m * v) | 0).join()})`
      a.fillRect(-R, y, 2 * R, s + 0.5)
      for (const [o, z, f] of [[0, 0.22, 0.52], [0.22, 0.24, 0.95], [0.46, 0.32, 0.8], [0.78, 0.26, 0.45]]) {
        b.fillStyle = `rgb(${t | 0},${low * 255 | 0},${Math.min(255, f * (0.86 + r() * 0.2) * 255) | 0})`
        b.fillRect(-R, y + s * o, 2 * R, s * z + 0.4)
      }
      y += s
    }
    a.restore(); b.restore()
    a.strokeStyle = '#0c0705'; a.lineWidth = 1.5; a.stroke(q)
    b.strokeStyle = 'rgb(0,90,40)'; b.lineWidth = 1.5; b.stroke(q)
  }

  const small = w < 760
  const s = small ? w / 960 : Math.min(h * 0.86 / 770, w / 1200)
  const cx = w / 2, top = small ? h * 0.24 : h * 0.055, sun = top + 330 * s
  const far = Math.hypot(w, h)
  const N = 44
  const ray = (i, q) => { const t = -Math.PI + (i / N) * Math.PI * 2; return [cx + Math.cos(t) * q, sun + Math.sin(t) * q] }
  for (let i = 0; i < N; i++) {
    const t = -Math.PI + ((i + 0.5) / N) * Math.PI * 2, m0 = s * (i % 2 ? 560 : 660), m1 = s * (i % 2 ? 660 : 560)
    piece([[cx, sun], ray(i, m0), ray(i + 1, m1)], t + (i % 2 ? 0.12 : -0.2), i % 2 ? 'pale' : 'gold', 1.15)
    piece([ray(i, m0), ray(i, far), ray(i + 1, far), ray(i + 1, m1)], t + (i % 2 ? -0.45 : 0.4), i % 2 ? 'gold' : 'pale', 1.15)
  }
  const put = (p, m) => p.map(([x, y]) => [cx + x * s * m, top + y * s])
  for (const [p, g, d] of HALF) { piece(put(p, -1), Math.PI - g, d); piece(put(p, 1), g, d) }
  const line = top + 716 * s, step = small ? 26 : 40, cols = Math.ceil(w / (step * 3.4))
  for (let j = 0, y = line; y < h; j++) {
    const hh = step * (0.62 + j * 0.2)
    for (let i = -1; i <= cols; i++) {
      const ww = step * 3.4, x = i * ww + (j % 2 ? ww / 2 : 0)
      piece([[x, y + hh * 0.5], [x + ww / 2, y], [x + ww, y + hh * 0.5], [x + ww, y + hh * 1.5], [x + ww / 2, y + hh], [x, y + hh * 1.5]].slice(0), (i + j) % 2 ? 0.12 : -0.3, (i + j) % 3 ? 'deep' : 'green')
    }
    y += hh
  }
  return { hi, data }
}

import { curve, edge, gauss, inside, limb, rng, trace } from './geometry.js'

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const ramp = (...stops) => {
  const s = stops.map(([t, c]) => [t, hex(c)])
  const table = Array.from({ length: 101 }, (_, k) => {
    const v = k / 100, i = Math.max(1, s.findIndex((q) => q[0] >= v)), a = s[i - 1], b = s[i]
    return mix(a[1], b[1], (v - a[0]) / (b[0] - a[0]))
  })
  return (v) => table[Math.max(0, Math.min(100, Math.round(v * 100)))]
}
const COAT = ramp([0, '#2b2038'], [0.22, '#5d5068'], [0.42, '#968a94'], [0.6, '#cbc0bb'], [0.78, '#efe7da'], [1, '#fffcf2'])
const KERATIN = ramp([0, '#3a2418'], [0.35, '#8f6a3e'], [0.65, '#dcbd84'], [1, '#fff3d2'])
const SOOT = ramp([0, '#120c16'], [1, '#4a3d50'])
const SKIN = ramp([0, '#a85c00'], [0.3, '#dc9a00'], [0.6, '#f6c600'], [1, '#ffe95e'])
const LIP = ramp([0, '#2c0410'], [0.25, '#7d0b1d'], [0.55, '#cf1826'], [0.8, '#f0503f'], [1, '#ffd2bc'])
const FLESH = ramp([0, '#3f0716'], [0.25, '#8d1026'], [0.55, '#c91f30'], [0.8, '#e8534e'], [1, '#ff9f8c'])
const TOOTH = ramp([0, '#5d3a2c'], [0.35, '#b3926a'], [0.65, '#ead9ae'], [1, '#fffceb'])
const LIGHT = [-0.52, -0.66, 0.54]
const css = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`
const dab = (g, x, y, a, len, w, c) => {
  g.strokeStyle = css(c)
  g.lineWidth = w
  g.beginPath()
  g.moveTo(x - (Math.cos(a) * len) / 2, y - (Math.sin(a) * len) / 2)
  g.lineTo(x + (Math.cos(a) * len) / 2, y + (Math.sin(a) * len) / 2)
  g.stroke()
}

const S = 6, Y0 = -160, GW = 200, GH = 184
const relief = (parts, blur) => {
  const a = new Float32Array(GW * GH)
  for (const [p, h, r] of parts) {
    const t = trace(p, true, 5), xs = t.map((q) => q[0]), ys = t.map((q) => q[1])
    const i0 = Math.max(0, Math.floor(Math.min(...xs) / S)), i1 = Math.min(GW - 1, Math.ceil(Math.max(...xs) / S)), j0 = Math.max(0, Math.floor((Math.min(...ys) - Y0) / S)), j1 = Math.min(GH - 1, Math.ceil((Math.max(...ys) - Y0) / S))
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = i * S, y = Y0 + j * S
      if (!inside(t, x, y)) continue
      const d = Math.min(1, edge(t, x, y) / r)
      a[j * GW + i] = Math.max(a[j * GW + i], Math.sqrt(1 - (1 - d) ** 2) * h)
    }
  }
  for (let n = 0; n < blur; n++) {
    const b = a.slice()
    for (let j = 1; j < GH - 1; j++) for (let i = 1; i < GW - 1; i++) { const k = j * GW + i; a[k] = (b[k] * 2 + b[k - 1] + b[k + 1] + b[k - GW] + b[k + GW]) / 6 }
  }
  return a
}
const slope = (a, x, y) => {
  const i = Math.max(1, Math.min(GW - 2, Math.round(x / S))), j = Math.max(1, Math.min(GH - 2, Math.round((y - Y0) / S))), k = j * GW + i
  return [(a[k + 1] - a[k - 1]) / (2 * S), (a[k + GW] - a[k - GW]) / (2 * S)]
}

const part = (g, outline, field, o, base, seed) => {
  const R = rng(seed), t = trace(outline, true, 6), shape = new Path2D(curve(outline))
  const xs = t.map((p) => p[0]), ys = t.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
  g.fillStyle = base
  g.fill(shape)
  g.save()
  g.clip(shape)
  g.lineCap = 'round'
  for (const [n, len, wid, jit] of o.passes) for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0), r1 = R(), r2 = R(), r3 = R(), r4 = R()
    if (!inside(t, x, y)) continue
    const [gx, gy] = slope(field, x, y), m = Math.hypot(gx, gy, 1), nx = -gx / m, ny = -gy / m
    const v = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + LIGHT[2] / m) + 0.1 + (o.tone ? o.tone(x, y) : 0) + (r1 - 0.5) * jit
    const c = mix(o.ramp(v), [226, 44, 40], Math.min(0.8, Math.max(0, ny * 0.9 + nx * 0.25 - 0.12) * (o.bounce ?? 1) * 1.05))
    const a = Math.hypot(gx, gy) < 0.12 ? (o.lay ?? 0.1) + (r2 - 0.5) * 0.6 : Math.atan2(gy, gx) + Math.PI / 2 + (r2 - 0.5) * 0.5
    dab(g, x, y, a, len * (0.6 + r3 * 0.7), wid * (0.6 + r4 * 0.7), c)
  }
  g.restore()
}

const BODY = [[330, 190], [400, 196], [470, 202], [540, 206], [610, 236], [700, 256], [800, 256], [890, 238], [960, 248], [1010, 296], [1032, 370], [1030, 460], [1008, 536], [996, 592], [1030, 652], [1012, 706], [990, 762], [988, 822], [1012, 872, 1], [918, 872, 1], [926, 826], [930, 776], [944, 728], [936, 676], [892, 612], [846, 552], [770, 576], [680, 592], [600, 590], [556, 580], [540, 636], [546, 690], [522, 744], [518, 822], [542, 872, 1], [448, 872, 1], [462, 828], [466, 766], [444, 700], [448, 650], [420, 600], [372, 590], [320, 560], [290, 500], [280, 420], [290, 300]]
const FAR_FORE = [[480, 560], [436, 640], [410, 700], [392, 770], [394, 822], [404, 858, 1], [318, 858, 1], [328, 816], [332, 760], [334, 690], [346, 610], [370, 520], [430, 500]]
const FAR_HIND = [[910, 540], [886, 620], [868, 700], [850, 770], [852, 820], [862, 858, 1], [776, 858, 1], [786, 810], [794, 750], [800, 690], [790, 620], [790, 520], [850, 500]]
const MASSES = [[BODY, 90, 150],
  [[[430, 470], [520, 440], [570, 500], [552, 580], [544, 640], [538, 700], [526, 770], [528, 826], [542, 872], [448, 872], [456, 828], [460, 770], [456, 706], [446, 650], [420, 560]], 74, 48],
  [[[850, 470], [930, 440], [1010, 470], [1012, 560], [1016, 620], [1020, 650], [1004, 720], [992, 780], [996, 826], [1012, 872], [918, 872], [922, 826], [928, 772], [934, 716], [918, 660], [884, 604]], 78, 50],
  [[[400, 230], [500, 210], [590, 250], [620, 360], [610, 480], [560, 570], [480, 600], [410, 550], [380, 440], [370, 320]], 124, 110],
  [[[840, 290], [920, 256], [1000, 300], [1026, 400], [1016, 500], [970, 570], [890, 580], [830, 520], [800, 420]], 124, 110],
  [[[300, 420], [360, 440], [400, 500], [400, 580], [350, 584], [306, 540]], 80, 50]]
const FACE = [[246, 176], [272, 160], [300, 154], [328, 160], [354, 176], [374, 216], [374, 268], [360, 318], [348, 366], [344, 404], [356, 430], [352, 468], [328, 490], [300, 494], [272, 490], [248, 468], [244, 430], [256, 404], [252, 366], [240, 318], [226, 268], [226, 216]]
const HORN = limb([[360, 196, 66], [438, 186, 60], [512, 136, 50], [544, 48, 38], [524, -46, 22], [536, -126, 4]])
const EAR = [[362, 238], [420, 226], [480, 244], [512, 280], [474, 304], [418, 300], [372, 278]]
const other = (p) => p.map(([x, y]) => [600 - x, y]).reverse()
const TAIL = limb([[988, 276, 36], [1046, 324, 28], [1072, 430, 22], [1066, 560, 18], [1072, 650, 18]])
const TUFT = [[1056, 620], [1088, 620], [1108, 690], [1096, 770], [1072, 826], [1048, 766], [1042, 690]]
const full = [[1500, 52, 22, 0.16], [2600, 30, 11, 0.2], [1200, 18, 5, 0.24]]

const fields = {}
const land = (name, make) => (fields[name] ??= make())
const bodyField = () => land('body', () => relief(MASSES, 3))

export const tailPivot = [990, 282]
export function paintTail(g) {
  part(g, TAIL, bodyField(), { ramp: COAT, tone: () => -0.1, bounce: 0, passes: [[600, 30, 8, 0.3]] }, '#8d8290', 18)
  part(g, TUFT, bodyField(), { ramp: SOOT, bounce: 0, lay: 1.57, passes: [[500, 60, 6, 0.9]] }, '#17101c', 25)
}

export function paintOx(g) {
  const F = (o) => ({ passes: full, ramp: COAT, ...o })
  const legs = land('legs', () => relief([[FAR_FORE, 40, 40], [FAR_HIND, 40, 40]], 2))
  const horns = land('horns', () => relief([[HORN, 26, 26], [other(HORN), 26, 26]], 0))
  const ears = land('ears', () => relief([[EAR, 20, 40], [other(EAR), 20, 40]], 0))
  const face = land('face', () => {
    const f = relief([[FACE, 60, 64]], 1)
    for (let j = 0; j < GH; j++) for (let i = 30; i < 70; i++) {
      const x = i * S, y = Y0 + j * S
      f[j * GW + i] += 20 * gauss(x, y, 300, 330, 24, 110) + 16 * gauss(x, y, 300, 450, 60, 26) - 16 * gauss(x, y, 254, 270, 20, 20) - 16 * gauss(x, y, 346, 270, 20, 20) + 12 * gauss(x, y, 250, 236, 26, 12) + 12 * gauss(x, y, 350, 236, 26, 12)
    }
    return f
  })
  const dark = F({ tone: () => -0.42, bounce: 1.2, passes: [[900, 44, 18, 0.12], [900, 22, 8, 0.16]] })
  part(g, FAR_FORE, legs, dark, '#54465f', 32)
  part(g, FAR_HIND, legs, dark, '#54465f', 39)
  part(g, BODY, bodyField(), F({ lay: 0.05, tone: (x, y) => -0.3 * gauss(x, y, 360, 420, 110, 200) - 0.16 * gauss(x, y, 480, 640, 70, 110) }), '#cbc0bb', 46)
  const fill = (d, c) => { g.fillStyle = c; g.fill(new Path2D(d)) }
  const line = (d, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(new Path2D(d)) }
  for (const [a, b, y] of [[325, 398, 858], [783, 856, 858], [455, 534, 872], [925, 1004, 872]]) {
    fill(`M${a} ${y - 34}L${b} ${y - 34}L${b + 8} ${y + 4}L${a - 8} ${y + 4}Z`, '#1c131f')
    line(`M${(a + b) / 2} ${y - 26}L${(a + b) / 2 - 4} ${y + 2}`, '#7d6a78', 4)
  }
  part(g, EAR, ears, F({ tone: () => -0.22, passes: [[500, 30, 9, 0.24]] }), '#968a94', 53)
  part(g, other(EAR), ears, F({ tone: () => -0.1, passes: [[500, 30, 9, 0.24]] }), '#968a94', 60)
  const horn = { ramp: KERATIN, bounce: 0.4, passes: [[1600, 26, 9, 0.16], [900, 16, 4, 0.2]], tone: (x, y) => (y < -40 ? -0.45 * Math.min(1, (-40 - y) / 70) : 0.06) }
  part(g, other(HORN), horns, horn, '#dcbd84', 67)
  part(g, HORN, horns, horn, '#dcbd84', 74)
  part(g, FACE, face, F({ lay: 1.57, tone: (x, y) => -0.34 * gauss(x, y, 254, 272, 34, 30) - 0.34 * gauss(x, y, 346, 272, 34, 30) - 0.1 * gauss(x, y, 300, 390, 90, 40), passes: [[700, 34, 14, 0.12], [1500, 20, 7, 0.16], [900, 12, 3.4, 0.2]] }), '#cbc0bb', 81)
  fill(curve([[250, 436], [268, 420], [300, 414], [332, 420], [350, 436], [346, 466], [326, 484], [300, 488], [274, 484], [254, 466]]), '#211725')
  line('M262 432Q300 416 338 432', '#8f7f96', 5)
  fill(curve([[262, 448], [274, 440], [284, 448], [280, 460], [268, 460]]), '#050307')
  fill(curve([[338, 448], [326, 440], [316, 448], [320, 460], [332, 460]]), '#050307')
  line('M264 443Q274 436 284 443M336 443Q326 436 316 443', '#d9ccd6', 3)
  line('M268 478Q300 490 332 478', '#a8979f', 4)
  for (const [x, s] of [[256, 1], [344, -1]]) {
    fill(curve([[x - 20 * s, 272], [x - 6 * s, 258], [x + 12 * s, 260], [x + 20 * s, 276], [x + 6 * s, 286], [x - 10 * s, 284]]), '#120a14')
    g.fillStyle = '#6b3320'; g.beginPath(); g.arc(x, 272, 8.5, 0, 7); g.fill()
    g.fillStyle = '#040206'; g.beginPath(); g.ellipse(x, 272, 7, 4.4, 0, 0, 7); g.fill()
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - 5, 267, 3.4, 0, 7); g.fill()
    line(`M${x - 24 * s} 262Q${x - 2 * s} 244 ${x + 22 * s} 262`, '#2b2038', 5)
  }
  const R = rng(5)
  for (let i = 0; i < 90; i++) {
    const x = 262 + R() * 76, l = 34 + R() * 46, y = 160 + R() * 14, q = (x - 300) * 0.12
    line(`M${x} ${y}q${q + 5} ${l * 0.5} ${q - 3} ${l}`, css(COAT(0.35 + R() * 0.65)), 2 + R() * 4)
  }
}

export function mouth(W, H, tall) {
  const cx = W / 2, cy = tall ? H * 0.425 : H * 0.475
  const a = tall ? W * 0.445 : Math.min(W * 0.425, 720), up = tall ? H * 0.345 : H * 0.442, down = tall ? H * 0.4 : H * 0.455
  const thick = tall ? 60 : 92
  const pow = (v, e) => Math.sign(v) * Math.abs(v) ** e
  const inner = (t) => { const c = Math.cos(t), s = Math.sin(t); return [cx + a * pow(c, 0.86), cy + (s < 0 ? up : down) * pow(s, 0.9) + (s < 0 ? 16 * Math.exp(-((c / 0.22) ** 2)) : 0)] }
  const outer = (t) => {
    const c = Math.cos(t), s = Math.sin(t), [x, y] = inner(t), w = thick * (0.42 + 0.62 * Math.abs(s) ** 0.8 + (s > 0 ? 0.3 * s * s : 0))
    const bow = s < 0 ? -26 * Math.exp(-(((Math.abs(c) - 0.24) / 0.15) ** 2)) + 26 * Math.exp(-((c / 0.1) ** 2)) : 0
    return [x + c * w * 1.05, y + s * w + bow]
  }
  const ring = (f, n = 160) => Array.from({ length: n }, (_, i) => f((i / n) * Math.PI * 2))
  return { cx, cy, a, up, down, inner, outer, ring, unit: tall ? 0.62 : 1 }
}
const shapeOf = (pts) => new Path2D('M' + pts.map((p) => p.join(' ')).join('L') + 'Z')

export function paintMouth(g, W, H, m) {
  const R = rng(3), hole = m.ring(m.inner)
  g.lineCap = 'round'
  g.fillStyle = '#f4c100'
  g.fillRect(0, 0, W, H)
  for (let i = 0; i < 5200; i++) {
    const x = R() * W, y = R() * H, dx = (x - m.cx) / m.a, dy = (y - m.cy) / (y < m.cy ? m.up : m.down), d = Math.hypot(dx, dy)
    const r1 = R(), r2 = R(), r3 = R()
    if (d < 0.98) continue
    dab(g, x, y, Math.atan2(dy * m.up, dx * m.a) + Math.PI / 2 + (r1 - 0.5) * 0.5, 46 + r2 * 40, 10 + r3 * 14, SKIN(0.62 - 0.55 * Math.exp(-Math.max(0, d - 1.16) * 7) + (r1 - 0.5) * 0.2 - 0.12 * dy))
  }
  const lips = shapeOf(m.ring(m.outer))
  g.fillStyle = '#a3111f'
  g.fill(lips)
  g.save()
  g.clip(lips)
  const lit = (t, k, low) => {
    const p = m.inner(t), q = m.outer(t), A = Math.atan2(q[1] - p[1], q[0] - p[0]), e = (k - 0.48) * 1.9
    const wet = (low ? 0.42 : 0.2) * Math.exp(-(((k - (low ? 0.36 : 0.62)) / 0.11) ** 2)) * Math.max(0, Math.sin(t * 7 + 1.2) * 0.8 + 0.3)
    return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, A, 0.14 + (Math.cos(A) * e * LIGHT[0] + Math.sin(A) * e * LIGHT[1] + Math.sqrt(Math.max(0, 1 - e * e)) * 0.62) * 0.74 + wet]
  }
  for (let i = 0; i < 9000; i++) {
    const t = R() * Math.PI * 2, [x, y, A, v] = lit(t, R(), Math.sin(t) > 0), f = i / 9000
    dab(g, x, y, A + Math.PI / 2 + (R() - 0.5) * 0.3, (54 - 26 * f) * (0.6 + R() * 0.7) * m.unit ** 0.5, (17 - 9 * f) * (0.6 + R() * 0.7), LIP(v + (R() - 0.5) * 0.13))
  }
  for (let i = 0; i < 210; i++) {
    const t = R() * Math.PI * 2, k = 0.08 + R() * 0.12, l = 0.3 + R() * 0.45, [x0, y0, , v] = lit(t, k, Math.sin(t) > 0), [x1, y1] = lit(t + (R() - 0.5) * 0.03, k + l, Math.sin(t) > 0)
    g.strokeStyle = css(LIP(v - 0.2))
    g.globalAlpha = 0.55
    g.lineWidth = 1.5 + R() * 3
    g.beginPath()
    g.moveTo(x0, y0)
    g.quadraticCurveTo((x0 + x1) / 2 + (R() - 0.5) * 12, (y0 + y1) / 2, x1, y1)
    g.stroke()
  }
  g.globalAlpha = 1
  g.restore()
  const cave = shapeOf(hole)
  g.save()
  g.clip(cave)
  const dark = g.createRadialGradient(m.cx, m.cy - m.up * 0.1, m.a * 0.12, m.cx, m.cy, m.a * 1.05)
  dark.addColorStop(0, '#0b0308')
  dark.addColorStop(0.62, '#13040b')
  dark.addColorStop(1, '#4d0a18')
  g.fillStyle = dark
  g.fillRect(0, 0, W, H)
  for (let i = 0; i < 1500; i++) {
    const t = R() * Math.PI * 2, d = 0.72 + R() * 0.3, x = m.cx + Math.cos(t) * m.a * d, y = m.cy + Math.sin(t) * m.up * d
    dab(g, x, y, t + Math.PI / 2 + (R() - 0.5) * 0.3, 60 + R() * 60, 6 + R() * 12, FLESH((d - 0.7) * 0.8 + (R() - 0.5) * 0.08))
  }
  g.restore()
}

export function paintTeeth(g, m) {
  const R = rng(41)
  g.lineCap = 'round'
  g.save()
  g.clip(shapeOf(m.ring(m.inner)))
  const row = (n, from, to, size, height, dir) => {
    const walk = Array.from({ length: 121 }, (_, i) => m.inner(from + ((to - from) * i) / 120)), far = [0]
    for (let i = 1; i < walk.length; i++) far.push(far[i - 1] + Math.hypot(walk[i][0] - walk[i - 1][0], walk[i][1] - walk[i - 1][1]))
    const total = far[120]
    for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n, j = far.findIndex((v) => v >= f * total), [x, y] = walk[j], k = 1 - Math.abs(f - 0.5) * 1.1
      const w = (total / n) * (0.9 + 0.14 * k), h = height * (0.55 + 0.5 * k)
      g.save()
      g.translate(x, y - dir * 26)
      g.rotate((f - 0.5) * 0.62 * dir)
      const tooth = new Path2D(`M${-w / 2} 0L${-w / 2 + 1} ${dir * h * 0.72}Q${-w / 2 + 3} ${dir * h} ${-w * 0.2} ${dir * h}L${w * 0.24} ${dir * h}Q${w / 2 - 2} ${dir * h} ${w / 2 - 1} ${dir * h * 0.7}L${w / 2} 0Z`)
      g.fillStyle = '#d9c596'
      g.fill(tooth)
      g.save()
      g.clip(tooth)
      for (let q = 0; q < 90; q++) {
        const u = (R() - 0.5) * w, v = R() * h, e = u / (w / 2)
        dab(g, u, dir * v, 1.57 + (R() - 0.5) * 0.2, 14 + R() * 20, 3 + R() * 6, TOOTH(0.3 + 0.62 * Math.sqrt(1 - e * e * 0.9) - (e > 0 ? 0.2 * e : 0) - 0.55 * Math.exp(-v / (h * 0.24)) + 0.12 * (v / h) + 0.12 * k - 0.05 + (R() - 0.5) * 0.1))
      }
      g.restore()
      g.strokeStyle = '#3a1410'
      g.lineWidth = 3
      g.stroke(tooth)
      g.restore()
    }
  }
  const small = m.unit < 1
  row(small ? 8 : 12, Math.PI * 1.1, Math.PI * 1.9, 0, (small ? 136 : 100) * m.unit, 1)
  row(small ? 8 : 13, Math.PI * 0.9, Math.PI * 0.1, 0, 92 * m.unit, -1)
  g.restore()
}

export function paintUvula(g) {
  const R = rng(17), t = trace([[-96, -40], [96, -40], [58, 6], [32, 50], [23, 88], [34, 124], [24, 158], [0, 170], [-24, 158], [-34, 124], [-23, 88], [-32, 50], [-58, 6]], true, 6), s = shapeOf(t)
  g.fillStyle = '#7d0f20'
  g.fill(s)
  g.save()
  g.clip(s)
  g.lineCap = 'round'
  for (let i = 0; i < 1100; i++) {
    const x = (R() - 0.5) * 200, y = -40 + R() * 214, e = (x + 6) / 34
    dab(g, x, y, 1.57 + (R() - 0.5) * 0.4, 16 + R() * 14, 3 + R() * 5, FLESH(0.12 + 0.5 * Math.sqrt(Math.max(0, 1 - e * e)) + 0.2 * Math.exp(-(((y - 118) / 30) ** 2) - ((x + 12) / 12) ** 2) - 0.2 * Math.exp(-(y + 40) / 60) + (R() - 0.5) * 0.12))
  }
  g.restore()
}

export function paintTongue(g, w, h, tip) {
  const R = rng(29), P = (x, y) => [x * w, y * h]
  const pts = [P(0.02, 0.6), P(0.045, 0.34), P(0.12, 0.15), P(0.26, 0.05), P(0.42, 0.012), P(0.5, 0.02), P(0.58, 0.012), P(0.74, 0.05), P(0.88, 0.15), P(0.955, 0.34), P(0.98, 0.6), ...(tip ? [P(0.955, 0.78), P(0.86, 0.9), P(0.7, 0.975), P(0.5, 0.995), P(0.3, 0.975), P(0.14, 0.9), P(0.045, 0.78)] : [P(0.95, 0.85), P(0.9, 1.12), P(0.1, 1.12), P(0.05, 0.85)])]
  const t = trace(pts, true, 8), s = shapeOf(t)
  g.fillStyle = '#c21d2e'
  g.fill(s)
  g.save()
  g.clip(s)
  g.lineCap = 'round'
  for (let i = 0; i < 9000; i++) {
    const x = R(), y = R(), u = (x - 0.5) * 2, r1 = R(), r2 = R(), r3 = R()
    const top = 0.012 + 0.34 * Math.abs(u) ** 3.2, d = Math.max(0, y - top)
    const v = 0.52 + 0.3 * Math.exp(-(((d - 0.1) / 0.09) ** 2)) - 0.26 * Math.exp(-d / 0.03) - 0.34 * Math.abs(u) ** 5 - 0.3 * Math.exp(-((u / 0.018) ** 2)) * Math.min(1, d * 6) + 0.06 * Math.exp(-(((u + 0.05) / 0.03) ** 2)) - 0.16 * Math.max(0, y - 0.55) - (tip ? 0.5 * Math.max(0, y - 0.8 + 0.5 * u * u) : 0) + (r1 - 0.5) * 0.15 - u * 0.08
    const a = Math.atan2(1.02 * Math.abs(u) ** 2.2 * Math.sign(u) * h, w) + (r2 - 0.5) * 0.35
    dab(g, x * w, y * h, a, 24 + r3 * 34, 4 + r1 * 10, FLESH(v))
  }
  for (let i = 0; i < 700; i++) {
    const x = R(), y = 0.08 + R() * 0.92, u = (x - 0.5) * 2
    if (Math.abs(u) > 0.92) continue
    g.fillStyle = css(FLESH(0.78 + R() * 0.2))
    g.globalAlpha = 0.42
    g.beginPath()
    g.ellipse(x * w, y * h, 2 + R() * 2.4, 1.4 + R() * 1.4, 0, 0, 7)
    g.fill()
  }
  g.globalAlpha = 1
  g.restore()
}

export function paintShadow(g) {
  for (const [x, y, w] of [[365, 862, 92], [822, 862, 92], [500, 878, 104], [968, 878, 104], [660, 880, 420]]) {
    const q = g.createRadialGradient(0, 0, 0, 0, 0, 1)
    q.addColorStop(0, w > 200 ? 'rgba(50,2,14,0.5)' : 'rgba(40,2,12,0.85)')
    q.addColorStop(1, 'rgba(40,2,12,0)')
    g.save()
    g.translate(x + 16, y)
    g.scale(w, w > 200 ? 46 : 24)
    g.fillStyle = q
    g.beginPath()
    g.arc(0, 0, 1, 0, 7)
    g.fill()
    g.restore()
  }
}

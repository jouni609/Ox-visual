import { edge, inside, rng } from './geometry.js'

export const STAGES = ['#eab39f', '#f2dc93', '#a9cfae', '#c4b3d8', '#eec07f', '#9fc9d8', '#dd9297', '#b9c988']
const LAND = '#f5edd8', LINE = '#8a7462'

const even = (p, gap) => {
  const out = [p[0]]
  let rest = 0
  for (let i = 1; i < p.length; i++) {
    const [ax, ay] = p[i - 1], [bx, by] = p[i], L = Math.hypot(bx - ax, by - ay)
    let t = gap - rest
    while (t <= L) { out.push([ax + ((bx - ax) * t) / L, ay + ((by - ay) * t) / L]); t += gap }
    rest = L - (t - gap)
  }
  out.push(p[p.length - 1])
  return out
}

function wander(start, o) {
  const R = rng(o.seed), gap = 9
  let p = even(start, gap).map(([x, y], i) => [x, y + (R() - 0.5) * 6 + 9 * Math.sin(i * 0.23 + o.seed) + 8 * Math.sin(i * 0.16 + o.seed * 2.3)])
  const past = [], cut = []
  for (let n = 0; n < o.steps; n++) {
    const N = p.length, bend = new Float32Array(N), pull = new Float32Array(N)
    for (let i = 1; i < N - 1; i++) {
      const ax = p[i][0] - p[i - 1][0], ay = p[i][1] - p[i - 1][1], bx = p[i + 1][0] - p[i][0], by = p[i + 1][1] - p[i][1]
      bend[i] = Math.atan2(ax * by - ay * bx, ax * bx + ay * by) / gap
    }
    let memory = 0
    for (let i = 1; i < N; i++) { memory = memory * 0.72 + bend[i]; pull[i] = memory * 0.76 - bend[i] }
    const q = p.map((c, i) => {
      if (i < 4 || i > N - 5) return c
      const tx = p[i + 1][0] - p[i - 1][0], ty = p[i + 1][1] - p[i - 1][1], m = Math.hypot(tx, ty) || 1
      const k = Math.max(-2.4, Math.min(2.4, pull[i] * o.rate))
      let x = c[0] + (ty / m) * k, y = c[1] - (tx / m) * k
      if (y < o.top) y += (o.top - y) * 0.09
      if (y > o.low) y -= (y - o.low) * 0.09
      if (o.hull) {
        const d = o.hull, v = d(x, y)
        if (v < o.berth) {
          const gx = d(x + 8, y) - d(x - 8, y), gy = d(x, y + 8) - d(x, y - 8), g = Math.hypot(gx, gy) || 1, f = Math.min(5, (o.berth - v) * 0.5)
          x += (gx / g) * f; y += (gy / g) * f
        }
      }
      return [x, y]
    })
    for (let i = 2; i < q.length - 2; i++) { q[i] = [q[i][0] * 0.9 + (q[i - 1][0] + q[i + 1][0]) * 0.05, q[i][1] * 0.9 + (q[i - 1][1] + q[i + 1][1]) * 0.05] }
    p = even(q, gap)
    if (n % 3 === 0) for (let i = 0; i < p.length - 12; i++) for (let j = i + 9; j < Math.min(p.length, i + 170); j++) {
      if (Math.abs(p[i][0] - p[j][0]) < o.width && Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) < o.width * 0.95) {
        if (j - i > 16) cut.push({ n, line: p.slice(i + 2, j - 1) })
        p.splice(i + 1, j - i - 1)
        break
      }
    }
    if (n % o.every === 0) past.push({ n, line: p.slice() })
  }
  return { now: p, past, cut }
}

const guard = (hull) => {
  const q = 12, xs = hull.map((p) => p[0]), ys = hull.map((p) => p[1])
  const x0 = Math.min(...xs) - 96, y0 = Math.min(...ys) - 96, w = Math.ceil((Math.max(...xs) + 96 - x0) / q) + 2, h = Math.ceil((Math.max(...ys) + 96 - y0) / q) + 2
  const a = new Float32Array(w * h)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i * q, y = y0 + j * q; a[j * w + i] = edge(hull, x, y) * (inside(hull, x, y) ? -1 : 1) }
  return (x, y) => {
    const u = (x - x0) / q, v = (y - y0) / q, i = Math.floor(u), j = Math.floor(v)
    if (i < 0 || j < 0 || i >= w - 1 || j >= h - 1) return 1e3
    const f = u - i, g = v - j, k = j * w + i
    return (a[k] * (1 - f) + a[k + 1] * f) * (1 - g) + (a[k + w] * (1 - f) + a[k + w + 1] * f) * g
  }
}

const path = (g, line) => {
  g.beginPath()
  g.moveTo(...line[0])
  for (let i = 1; i < line.length - 1; i++) g.quadraticCurveTo(...line[i], (line[i][0] + line[i + 1][0]) / 2, (line[i][1] + line[i + 1][1]) / 2)
  g.lineTo(...line[line.length - 1])
}

export function survey(g, W, H, beast) {
  g.fillStyle = LAND
  g.fillRect(0, 0, W, H)
  g.lineJoin = 'round'
  g.lineCap = 'round'
  const cy = beast.reduce((s, p) => s + p[1], 0) / beast.length
  const x0 = Math.min(...beast.map((p) => p[0])), x1 = Math.max(...beast.map((p) => p[0])), y0 = Math.min(...beast.map((p) => p[1])), y1 = Math.max(...beast.map((p) => p[1]))
  const u = H > W ? 0.8 : 1
  const over = [[-300, cy - (cy - y0) * 0.7], [x0 - 60, (cy + y0) / 2], [x0 + 20, y0 - 30 * u], [(x0 + x1) / 2, y0 - 34 * u], [x1 + 10, y0 + 30], [x1 + 70, (cy + y0) / 2], [W + 260, cy - 20]]
  const under = [[-300, cy + 60], [x0 - 40, cy + 70], [x0 + 60, y1 + 30], [(x0 + x1) / 2, y1 + 36], [x1 - 30, y1 + 26], [x1 + 60, cy + 90], [W + 260, cy + 70]]
  const width = 24 * u
  const ward = guard(beast)
  const across = (y, bow) => [[-360, H * y], [W * 0.3, H * (y + bow)], [W * 0.7, H * (y - bow)], [W + 360, H * y]]
  const deep = H > W ? [[0.14, 0.02, 41], [0.38, -0.03, 52], [0.62, 0.03, 64]] : []
  const old = [...deep, [0.06, 0.03, 3], [0.94, 0.03, 8], [0.3, -0.06, 14], [0.74, 0.05, 27], [0.5, 0.08, 33]].map(([y, bow, seed], i) => ({
    ...wander(across(y, bow), { seed, steps: 250, every: 13, rate: 48, width, top: -40, low: H + 40, hull: null }), from: i * 3,
  }))
  const runs = [
    ...old,
    { ...wander(under, { seed: 5, steps: 250, every: 12, rate: 46, width, top: 0, low: H + 30, hull: ward, berth: 18 * u }), from: 5 },
    { ...wander(over, { seed: 13, steps: 260, every: 12, rate: 46, width, top: 62, low: H, hull: ward, berth: 20 * u }), from: 2 },
  ]
  for (const run of runs) {
    const last = run.past[run.past.length - 1].n
    for (const { n, line } of run.past) {
      const stage = Math.floor((n / (last + 1)) * 6)
      path(g, line)
      g.lineWidth = width + 1.8
      g.strokeStyle = LINE
      g.stroke()
      g.lineWidth = width
      g.strokeStyle = STAGES[(stage + run.from) % STAGES.length]
      g.stroke()
    }
  }
  const river = runs[runs.length - 1]
  for (const { line } of river.cut.slice(-7)) if (line.length > 8) {
    path(g, line)
    g.lineWidth = width * 0.62 + 3
    g.strokeStyle = '#0f3a50'
    g.stroke()
    g.lineWidth = width * 0.62
    g.strokeStyle = '#7fb9cb'
    g.stroke()
  }
  let now = river.now
  for (let k = 0; k < 6; k++) now = now.map((p, i) => (i && i < now.length - 1 ? [(now[i - 1][0] + p[0] * 2 + now[i + 1][0]) / 4, (now[i - 1][1] + p[1] * 2 + now[i + 1][1]) / 4] : p))
  return { d: 'M' + now.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L'), width }
}

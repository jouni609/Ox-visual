export const f1 = (v) => Math.round(v * 10) / 10

export function curve(points, closed = true, k = 1 / 6) {
  const n = points.length
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))])
  let d = `M${f1(points[0][0])} ${f1(points[0][1])}`
  const m = closed ? n : n - 1
  for (let i = 0; i < m; i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2)
    const kb = b[2] ? 0 : k, kc = c[2] ? 0 : k
    d += `C${f1(b[0] + (c[0] - a[0]) * kb)} ${f1(b[1] + (c[1] - a[1]) * kb)} ${f1(c[0] - (e[0] - b[0]) * kc)} ${f1(c[1] - (e[1] - b[1]) * kc)} ${f1(c[0])} ${f1(c[1])}`
  }
  return closed ? d + 'Z' : d
}

export function trace(points, closed = true, steps = 8, k = 1 / 6) {
  const n = points.length
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))])
  const out = []
  const m = closed ? n : n - 1
  for (let i = 0; i < m; i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2)
    const kb = b[2] ? 0 : k, kc = c[2] ? 0 : k
    const p1 = [b[0] + (c[0] - a[0]) * kb, b[1] + (c[1] - a[1]) * kb]
    const p2 = [c[0] - (e[0] - b[0]) * kc, c[1] - (e[1] - b[1]) * kc]
    for (let s = 0; s < steps; s++) {
      const t = s / steps, u = 1 - t
      const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
      out.push([w[0] * b[0] + w[1] * p1[0] + w[2] * p2[0] + w[3] * c[0], w[0] * b[1] + w[1] * p1[1] + w[2] * p2[1] + w[3] * c[1]])
    }
  }
  if (!closed) out.push(points[n - 1].slice(0, 2))
  return out
}

export function inside(poly, x, y) {
  let r = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) r = !r
  }
  return r
}

export function edge(poly, x, y) {
  let best = 1e9
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[j], [bx, by] = poly[i]
    const dx = bx - ax, dy = by - ay
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)))
    const ex = x - ax - dx * t, ey = y - ay - dy * t
    const q = ex * ex + ey * ey
    if (q < best) best = q
  }
  return Math.sqrt(best)
}

export function contours(field, w, h, level, step, ox = 0, oy = 0) {
  const segs = new Map()
  const key = (p) => `${Math.round(p[0] * 50)},${Math.round(p[1] * 50)}`
  const add = (a, b) => { const k = key(a); segs.has(k) ? segs.get(k).push([a, b]) : segs.set(k, [[a, b]]) }
  const mix = (x1, y1, v1, x2, y2, v2) => { const t = (level - v1) / (v2 - v1); return [ox + (x1 + (x2 - x1) * t) * step, oy + (y1 + (y2 - y1) * t) * step] }
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const a = field[y * w + x], b = field[y * w + x + 1], c = field[(y + 1) * w + x + 1], d = field[(y + 1) * w + x]
    const id = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)
    if (!id || id === 15) continue
    const T = () => mix(x, y, a, x + 1, y, b), R = () => mix(x + 1, y, b, x + 1, y + 1, c), B = () => mix(x, y + 1, d, x + 1, y + 1, c), L = () => mix(x, y, a, x, y + 1, d)
    if (id === 1) add(L(), B()); else if (id === 2) add(B(), R()); else if (id === 3) add(L(), R())
    else if (id === 4) add(R(), T()); else if (id === 5) { add(L(), T()); add(R(), B()) } else if (id === 6) add(B(), T())
    else if (id === 7) add(L(), T()); else if (id === 8) add(T(), L()); else if (id === 9) add(T(), B())
    else if (id === 10) { add(T(), R()); add(B(), L()) } else if (id === 11) add(T(), R()); else if (id === 12) add(R(), L())
    else if (id === 13) add(R(), B()); else if (id === 14) add(B(), L())
  }
  const lines = []
  while (segs.size) {
    const [k0, l0] = segs.entries().next().value
    const s = l0.pop(); if (!l0.length) segs.delete(k0)
    const line = [s[0], s[1]]
    let k = key(s[1])
    while (segs.has(k)) { const l = segs.get(k); const n = l.pop(); if (!l.length) segs.delete(k); line.push(n[1]); k = key(n[1]) }
    lines.push(line)
  }
  return lines
}

export const poly = (pts, close = true) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + (close ? 'Z' : '')

export function rng(seed) {
  let s = seed >>> 0
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

export const gauss = (x, y, cx, cy, rx, ry, rot = 0) => {
  const c = Math.cos(rot), s = Math.sin(rot), dx = x - cx, dy = y - cy
  const u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry
  return Math.exp(-(u * u + v * v))
}


export function taper(center, w0, w1, pow = 1, steps = 10) {
  const c = trace(center, false, steps)
  const L = [], R = []
  c.forEach((p, i) => {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)]
    const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1
    const t = i / (c.length - 1), w = (w1 + (w0 - w1) * (1 - t ** pow)) / 2
    L.push([p[0] - (dy / m) * w, p[1] + (dx / m) * w]); R.push([p[0] + (dy / m) * w, p[1] - (dx / m) * w])
  })
  return [...L, ...R.reverse()]
}
export const limb = (pts, steps = 10) => {
  const c = trace(pts.map((p) => [p[0], p[1]]), false, steps), wd = trace(pts.map((p, i) => [i * 100, p[2]]), false, steps).map((p) => p[1])
  const L = [], R = []
  c.forEach((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, q = wd[i] / 2; L.push([p[0] - (dy / m) * q, p[1] + (dx / m) * q]); R.push([p[0] + (dy / m) * q, p[1] - (dx / m) * q]) })
  const a0 = Math.atan2(L[0][1] - c[0][1], L[0][0] - c[0][0]), cap = []
  for (let i = 1; i < 12; i++) { const t = a0 + (i / 12) * Math.PI, r = wd[0] / 2; cap.push([c[0][0] + Math.cos(t) * r, c[0][1] + Math.sin(t) * r]) }
  return [...cap.reverse(), ...L, ...R.reverse()]
}

export function sampler(field, w, h, step, ox, oy) {
  const a = new Float32Array(w * h)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[j * w + i] = field(ox + i * step, oy + j * step)
  return a
}

export function band(field, w, h, level, step, ox, oy) {
  const a = field.map((v) => level - v)
  for (let i = 0; i < w; i++) { a[i] = -1e3; a[(h - 1) * w + i] = -1e3 }
  for (let j = 0; j < h; j++) { a[j * w] = -1e3; a[j * w + w - 1] = -1e3 }
  return contours(a, w, h, 0, step, ox, oy).filter((l) => l.length > 6)
}

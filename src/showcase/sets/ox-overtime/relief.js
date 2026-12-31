export const canvas = (w, h) => {
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(w))
  c.height = Math.max(1, Math.round(h))
  return c
}

export const smooth = (p, closed = true, k = 1 / 6) => {
  const n = p.length
  const at = (i) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))])
  let d = `M${p[0][0]} ${p[0][1]}`
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2)
    d += `C${(b[0] + (c[0] - a[0]) * k).toFixed(1)} ${(b[1] + (c[1] - a[1]) * k).toFixed(1)} ${(c[0] - (e[0] - b[0]) * k).toFixed(1)} ${(c[1] - (e[1] - b[1]) * k).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`
  }
  return d + (closed ? 'Z' : '')
}

export const tube = (pts, widths) => {
  const n = pts.length
  const left = [], right = []
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l
    const w = Array.isArray(widths[i]) ? widths[i] : [widths[i] / 2, widths[i] / 2]
    left.push([pts[i][0] + nx * w[0], pts[i][1] + ny * w[0]])
    right.push([pts[i][0] - nx * w[1], pts[i][1] - ny * w[1]])
  }
  return [...left, ...right.reverse()]
}

const INF = 1e12
const edt1 = (f, n, d, v, z) => {
  let k = 0
  v[0] = 0
  z[0] = -INF
  z[1] = INF
  for (let q = 1; q < n; q++) {
    let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k])
    while (s <= z[k]) {
      k--
      s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k])
    }
    k++
    v[k] = q
    z[k] = s
    z[k + 1] = INF
  }
  k = 0
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++
    d[q] = (q - v[k]) * (q - v[k]) + f[v[k]]
  }
}

const distance = (alpha, w, h) => {
  const g = new Float64Array(w * h)
  const m = Math.max(w, h) + 1
  const f = new Float64Array(m), d = new Float64Array(m), v = new Int32Array(m), z = new Float64Array(m + 1)
  for (let i = 0; i < w * h; i++) g[i] = alpha[i] > 127 ? INF : 0
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = g[y * w + x]
    edt1(f, h, d, v, z)
    for (let y = 0; y < h; y++) g[y * w + x] = d[y]
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = g[y * w + x]
    edt1(f, w, d, v, z)
    for (let x = 0; x < w; x++) g[y * w + x] = Math.sqrt(d[x])
  }
  return g
}

const boxBlur = (src, w, h, r, passes = 2) => {
  let a = src
  for (let p = 0; p < passes; p++) {
    const b = new Float32Array(w * h), c = new Float32Array(w * h)
    for (let y = 0; y < h; y++) {
      let s = 0
      for (let x = -r; x <= r; x++) s += a[y * w + Math.max(0, Math.min(w - 1, x))]
      for (let x = 0; x < w; x++) {
        b[y * w + x] = s / (2 * r + 1)
        s += a[y * w + Math.min(w - 1, x + r + 1)] - a[y * w + Math.max(0, x - r)]
      }
    }
    for (let x = 0; x < w; x++) {
      let s = 0
      for (let y = -r; y <= r; y++) s += b[Math.max(0, Math.min(h - 1, y)) * w + x]
      for (let y = 0; y < h; y++) {
        c[y * w + x] = s / (2 * r + 1)
        s += b[Math.min(h - 1, y + r + 1) * w + x] - b[Math.max(0, y - r) * w + x]
      }
    }
    a = c
  }
  return a
}

export const relief = ({ w, h, scale = 1, mask, bumps, paint, R = 60, soft = 3, depth = 1, shade }) => {
  const W = Math.round(w * scale), H = Math.round(h * scale)
  const mc = canvas(W, H), mx = mc.getContext('2d', { willReadFrequently: true })
  mx.scale(scale, scale)
  mx.fillStyle = '#fff'
  mask(mx)
  const md = mx.getImageData(0, 0, W, H).data
  const alpha = new Uint8Array(W * H)
  for (let i = 0; i < W * H; i++) alpha[i] = md[i * 4 + 3]
  const dist = distance(alpha, W, H)
  const RR = R * scale
  let z = new Float32Array(W * H)
  for (let i = 0; i < W * H; i++) {
    const t = Math.min(1, dist[i] / RR)
    z[i] = RR * Math.sqrt(1 - (1 - t) * (1 - t)) * depth
  }
  if (bumps) {
    const bc = canvas(W, H), bx = bc.getContext('2d', { willReadFrequently: true })
    bx.fillStyle = 'rgb(128,128,128)'
    bx.fillRect(0, 0, W, H)
    bx.scale(scale, scale)
    bumps(bx, scale)
    const bd = bx.getImageData(0, 0, W, H).data
    for (let i = 0; i < W * H; i++) z[i] += (bd[i * 4] - 128) * 0.5 * scale
  }
  z = boxBlur(z, W, H, Math.max(1, Math.round(soft * scale)), 2)
  let pd = null
  if (paint) {
    const pc = canvas(W, H), px = pc.getContext('2d', { willReadFrequently: true })
    px.scale(scale, scale)
    paint(px, scale)
    pd = px.getImageData(0, 0, W, H).data
  }
  const out = canvas(W, H), ox = out.getContext('2d')
  const img = ox.createImageData(W, H)
  const o = [0, 0, 0]
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x
      if (!alpha[i]) continue
      const gx = z[y * W + Math.min(W - 1, x + 1)] - z[y * W + Math.max(0, x - 1)]
      const gy = z[Math.min(H - 1, y + 1) * W + x] - z[Math.max(0, y - 1) * W + x]
      const l = 1 / Math.sqrt(gx * gx + gy * gy + 4)
      const b = pd ? [pd[i * 4], pd[i * 4 + 1], pd[i * 4 + 2]] : [128, 128, 128]
      shade(o, -gx * l, -gy * l, 2 * l, b, x / scale, y / scale, dist[i] / scale)
      img.data[i * 4] = o[0]
      img.data[i * 4 + 1] = o[1]
      img.data[i * 4 + 2] = o[2]
      img.data[i * 4 + 3] = alpha[i]
    }
  }
  ox.putImageData(img, 0, 0)
  return out
}

export const blob = (c, x, y, rx, ry, rot, v, s = 1) => {
  c.save()
  c.translate(x, y)
  c.rotate(rot)
  c.scale(rx, ry)
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  const col = v > 0 ? '255,255,255' : '0,0,0'
  const a = Math.min(1, Math.abs(v))
  for (let i = 0; i <= 8; i++) {
    const t = i / 8
    g.addColorStop(t, `rgba(${col},${(a * (1 - t * t) ** 2).toFixed(3)})`)
  }
  c.fillStyle = g
  c.fillRect(-1, -1, 2, 2)
  c.restore()
}

export const groove = (c, pts, width, v, blur, scale = 1) => {
  c.save()
  c.filter = `blur(${blur * scale}px)`
  c.strokeStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`
  c.lineWidth = width
  c.lineCap = 'round'
  c.stroke(new Path2D(smooth(pts, false)))
  c.restore()
}

export const rng = (s) => () => {
  s = (s + 0x6d2b79f5) | 0
  let t = Math.imul(s ^ (s >>> 15), 1 | s)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

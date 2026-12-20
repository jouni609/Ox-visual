export function catmullClosed(pts, k = 1 / 6) {
  const n = pts.length
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n]
    const b = pts[i]
    const c = pts[(i + 1) % n]
    const e = pts[(i + 2) % n]
    const kb = b[2] !== undefined ? b[2] : k
    const kc = c[2] !== undefined ? c[2] : k
    const c1x = b[0] + (c[0] - a[0]) * kb
    const c1y = b[1] + (c[1] - a[1]) * kb
    const c2x = c[0] - (e[0] - b[0]) * kc
    const c2y = c[1] - (e[1] - b[1]) * kc
    if (i === 0) d += `M${b[0].toFixed(1)} ${b[1].toFixed(1)}`
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`
  }
  return d + 'Z'
}

export function catmullOpen(pts, k = 1 / 6) {
  const n = pts.length
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < n - 1; i++) {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[i]
    const c = pts[i + 1]
    const e = pts[Math.min(n - 1, i + 2)]
    const kb = b[2] !== undefined ? b[2] : k
    const kc = c[2] !== undefined ? c[2] : k
    const c1x = b[0] + (c[0] - a[0]) * kb
    const c1y = b[1] + (c[1] - a[1]) * kb
    const c2x = c[0] - (e[0] - b[0]) * kc
    const c2y = c[1] - (e[1] - b[1]) * kc
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`
  }
  return d
}

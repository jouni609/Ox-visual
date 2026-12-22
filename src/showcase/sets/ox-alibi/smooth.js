const f = (v) => Math.round(v * 10) / 10

export function smooth(points, closed = true, k = 1 / 6) {
  const n = points.length
  const at = (i) => (closed ? points[((i % n) + n) % n] : points[Math.max(0, Math.min(n - 1, i))])
  let d = `M${f(points[0][0])} ${f(points[0][1])}`
  const last = closed ? n : n - 1
  for (let i = 0; i < last; i += 1) {
    const a = at(i - 1)
    const b = at(i)
    const c = at(i + 1)
    const e = at(i + 2)
    const h1 = b[2] ? [b[0], b[1]] : [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k]
    const h2 = c[2] ? [c[0], c[1]] : [c[0] - (e[0] - b[0]) * k, c[1] - (e[1] - b[1]) * k]
    d += `C${f(h1[0])} ${f(h1[1])} ${f(h2[0])} ${f(h2[1])} ${f(c[0])} ${f(c[1])}`
  }
  return closed ? `${d}Z` : d
}

export const mirror = (points, axis) => points.map(([x, y, s]) => [2 * axis - x, y, s])

export function random(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

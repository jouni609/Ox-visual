const f = (v) => +v.toFixed(1)

export function curve(points, closed = true, k = 1 / 6) {
  const n = points.length
  const at = (i) => points[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))]
  let d = `M${points[0][0]} ${points[0][1]}`
  const last = closed ? n : n - 1
  for (let i = 0; i < last; i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2)
    const c1 = b[2] ? b : [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k]
    const c2 = c[2] ? c : [c[0] - (e[0] - b[0]) * k, c[1] - (e[1] - b[1]) * k]
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${c[0]} ${c[1]}`
  }
  return closed ? `${d}Z` : d
}

export const line = (points) => curve(points, false)

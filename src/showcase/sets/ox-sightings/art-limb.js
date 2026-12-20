import { curve } from './art-curve.js'

const f = (v) => +v.toFixed(1)

export function limb(joints) {
  const left = [], right = []
  joints.forEach(([x, y, w], i) => {
    const a = joints[Math.max(0, i - 1)], b = joints[Math.min(joints.length - 1, i + 1)]
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1
    const nx = -dy / len, ny = dx / len
    left.push([f(x + nx * w), f(y + ny * w)])
    right.push([f(x - nx * w), f(y - ny * w)])
  })
  return curve([...left, ...right.reverse()], true, 1 / 7)
}

export function stamp(points, x, y, angle, closed = true, scale = 1) {
  const c = Math.cos((angle * Math.PI) / 180), s = Math.sin((angle * Math.PI) / 180)
  const at = ([px, py, corner]) => {
    const sx = px * scale, sy = py * scale
    const p = [f(x + sx * c - sy * s), f(y + sx * s + sy * c)]
    return corner ? [...p, 1] : p
  }
  return curve(points.map(at), closed, 1 / 7)
}

export function cleft(x, y, w, h, angle = 0) {
  const c = Math.cos((angle * Math.PI) / 180), s = Math.sin((angle * Math.PI) / 180)
  const at = (t) => [f(x - t * s), f(y + t * c)]
  return curve([at(h * 0.12), at(h * 1.04)], false)
}

export function hoof(x, y, w, h, angle = 0) {
  const c = Math.cos((angle * Math.PI) / 180), s = Math.sin((angle * Math.PI) / 180)
  const p = [
    [-w * 0.62, 0], [w * 0.62, 0], [w, h * 0.72], [w * 0.9, h], [w * 0.14, h], [0, h * 0.5], [-w * 0.14, h],
    [-w * 0.9, h], [-w, h * 0.72],
  ]
  return `M${p.map(([px, py]) => `${f(x + px * c - py * s)} ${f(y + px * s + py * c)}`).join('L')}Z`
}

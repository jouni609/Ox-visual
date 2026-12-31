import useStage from './useStage.js'
import { rng } from './relief.js'
import { paintHive, layout, bee } from './hive.js'
import './beehive.css'

const setup = (el, w, h, dpr) => {
  const c = el.getContext('2d'), L = layout(w, h), r = rng(8)
  const back = paintHive(w, h, dpr)
  const [mx, my] = L.mouth, [dx, dy] = L.door
  const n = L.small ? 34 : 64
  const bees = Array.from({ length: n }, (_, i) => {
    const up = r()
    return {
      t: (i + r()) / n, v: 0.028 + r() * 0.016, f: r() * 7, g: 1 + r() * 2,
      p: L.small
        ? [[mx, my], [mx - 10 - r() * 40, my - 60 - up * 120], [w * (0.1 + r() * 0.9), L.b.y + r() * 120], [w * r(), L.b.y + L.b.h * (0.6 + r() * 0.5)], [dx + (r() - 0.5) * 80, dy - 6]]
        : [[mx, my], [mx - w * (0.05 + r() * 0.05), my - h * 0.05 + (up - 0.5) * h * 0.13], [mx - w * (0.1 + r() * 0.3), h * (0.04 + up * 0.5)], [w * (0.03 + r() * 0.24), h * (0.34 + r() * 0.36)], [dx + (r() - 0.5) * 170, dy - 6]],
    }
  })
  const at = (b, t) => {
    const q = b.p.map((v) => [...v])
    for (let k = q.length - 1; k; k--) for (let i = 0; i < k; i++) { q[i][0] += (q[i + 1][0] - q[i][0]) * t; q[i][1] += (q[i + 1][1] - q[i][1]) * t }
    const e = Math.sin(Math.PI * t) * (L.small ? 12 : 24)
    return [q[0][0] + Math.sin(t * 40 * b.g + b.f) * e, q[0][1] + Math.cos(t * 31 * b.g + b.f) * e]
  }
  const draw = (now) => {
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.drawImage(back, 0, 0, w, h)
    const z = L.small ? 0.62 : Math.max(0.8, L.s * 1.45)
    bees.forEach((b, i) => {
      const t = (b.t + now * b.v) % 1
      const [x, y] = at(b, t), [u, v] = at(b, Math.min(1, t + 0.004))
      const s = z * (0.5 + Math.min(1, t * 3.4) * 0.75) * Math.min(1, (1 - t) * 22)
      c.fillStyle = 'rgba(20,10,4,.22)'
      c.beginPath(); c.ellipse(x + 7 * z, y + 13 * z * Math.min(1, t * 3), 8 * s, 4 * s, 0, 0, 7); c.fill()
      bee(c, x, y, Math.atan2(v - y, u - x), s, (Math.sin(now * 60 + i) + 1) / 2)
    })
    for (let i = 0; i < 5; i++) bee(c, dx + (i - 2) * (L.small ? 20 : 36) + Math.sin(now * 0.9 + i * 2) * 7, dy + 1, i % 2 ? -1.4 : 0.3 + Math.sin(now * 0.7 + i) * 0.5, z * 1.05, 0)
  }
  return { draw }
}

export default function Beehive() {
  const ref = useStage(setup, 1.5)
  return (
    <main className="th-ox-overtime-hive" lang="sl">
      <canvas ref={ref} className="ox-overtime-hive-art" aria-hidden="true" />
      <h1 className="ox-overtime-hive-name">Iz vola med</h1>
      <p className="ox-overtime-hive-year">Leta 1871</p>
      <p className="ox-overtime-hive-sign" lang="en">SET 16 · DESIGNED BY CLAUDE OPUS 5.6</p>
    </main>
  )
}

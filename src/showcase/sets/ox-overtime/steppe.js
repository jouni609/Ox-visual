import { canvas, smooth, tube, relief, blob, groove } from './relief.js'
const H = [400, 0]
const mirror = (p) => [...p, ...p.slice().reverse().map(([x, y]) => [-x, y])]
const headHalf = [[0, 226], [46, 228], [82, 250], [96, 296], [92, 344], [78, 400], [66, 456], [66, 500], [74, 540], [62, 578], [34, 594], [0, 598]]
const at = (p, dx = H[0]) => p.map(([x, y]) => [x + dx, y])
const shade = (gain = 1, lift = 0) => (o, nx, ny, nz, b) => {
  const k = Math.max(0, nx * -0.5 + ny * -0.55 + nz * 0.62)
  const v = b[0] * (0.1 + k * 1.02) * gain + lift
  o[0] = o[1] = o[2] = Math.max(0, Math.min(255, v))
}
export const steppe = (scale) => {
  const w = 1100, h = 880, out = canvas(w * scale, h * scale), g = out.getContext('2d')
  g.scale(scale, scale)
  const layer = ({ halo, ...o }) => {
    const c = relief({ w, h, scale, soft: 3, ...o })
    if (halo) {
      const q = canvas(c.width, c.height), x = q.getContext('2d')
      x.drawImage(c, 0, 0)
      x.globalCompositeOperation = 'source-in'
      x.fillStyle = '#fff'
      x.fillRect(0, 0, q.width, q.height)
      g.save()
      g.globalCompositeOperation = 'source-atop'
      for (let i = 0; i < 20; i++) g.drawImage(q, Math.cos(i * 0.314) * halo, Math.sin(i * 0.314) * halo, w, h)
      g.restore()
    }
    g.drawImage(c, 0, 0, w, h)
  }
  const fill = (v) => (c) => { c.fillStyle = v; c.fillRect(0, 0, w, h) }
  const leg = (p, ws, tone, gain) => {
    const e = p[p.length - 1]
    const hoof = [[e[0] - 24, e[1] - 6], [e[0] + 24, e[1] - 6], [e[0] + 36, e[1] + 36], [e[0], e[1] + 38], [e[0] - 36, e[1] + 36]]
    layer({ R: 34, shade: shade(gain), mask: (c) => { c.fill(new Path2D(smooth(tube(p, ws)))); c.fill(new Path2D(smooth(hoof, true, 0.08))) },
      bumps: (c, s) => { blob(c, p[1][0], p[1][1], 34, 36, 0, 0.4); groove(c, [[e[0], e[1] + 6], [e[0], e[1] + 40]], 6, -1, 1.5, s) },
      paint: (c) => { fill(tone)(c); c.fillStyle = '#4a4a4a'; c.fill(new Path2D(smooth(hoof, true, 0.08))) } })
  }
  leg([[748, 520], [742, 660], [736, 752]], [130, 62, 46], '#9a9a9a', 0.5)
  leg([[846, 470], [872, 640], [846, 772]], [190, 74, 50], '#cfcfcf', 0.9)
  layer({ R: 130, soft: 5, shade: shade(0.8), mask: (c) => c.fill(new Path2D(smooth([[300, 300], [370, 214], [470, 180], [590, 192], [720, 206], [836, 214], [908, 262], [936, 350], [930, 460], [880, 560], [780, 590], [660, 630], [560, 668], [430, 690], [330, 640], [276, 520], [270, 400]]))),
    bumps: (c, s) => {
      blob(c, 560, 420, 100, 190, -0.1, 0.7); blob(c, 740, 400, 120, 140, 0, 0.3); blob(c, 870, 350, 70, 110, 0, 0.5); blob(c, 850, 250, 40, 30, 0, 0.5); blob(c, 320, 470, 60, 130, 0, 0.5)
      groove(c, [[652, 240], [668, 380], [640, 540], [600, 640]], 18, -0.7, 9, s); groove(c, [[800, 280], [776, 400], [800, 540]], 16, -0.6, 9, s)
      groove(c, [[470, 480], [462, 580], [440, 680]], 12, -0.6, 6, s); groove(c, [[360, 560], [380, 630], [410, 680]], 8, -0.5, 4, s)
      for (let i = 0; i < 4; i++) groove(c, [[690 + i * 26, 330], [698 + i * 26, 420], [688 + i * 26, 520]], 7, -0.12, 5, s)
    }, paint: (c, s) => { fill('#d8d8d8')(c); c.filter = `blur(${40 * s}px)`; c.fillStyle = '#6e6e6e'; c.beginPath(); c.ellipse(400, 420, 120, 240, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(560, 640, 130, 60, 0, 0, 7); c.fill(); c.filter = 'none' } })
  leg([[350, 580], [340, 706], [344, 800]], [124, 72, 50], '#c2c2c2', 0.95)
  leg([[526, 570], [536, 716], [528, 818]], [146, 78, 54], '#d8d8d8', 1)
  const horn = (p, ws) => layer({ halo: 7, R: 26, soft: 2, shade: shade(1), mask: (c) => c.fill(new Path2D(smooth(tube(p, ws)))), bumps: (c, s) => { for (let i = 0; i < 4; i++) { const m = p[0], n = p[1], t = 0.15 + i * 0.22; const x = m[0] + (n[0] - m[0]) * t, y = m[1] + (n[1] - m[1]) * t; groove(c, [[x - 6, y - 34], [x + 5, y], [x - 6, y + 34]], 7, -0.2, 3, s) } },
    paint: (c) => { fill('#f2f2f2')(c); const e = p[p.length - 1], q = p[p.length - 3]; const gr = c.createLinearGradient(q[0], q[1], e[0], e[1]); gr.addColorStop(0, 'rgba(30,30,30,0)'); gr.addColorStop(0.7, 'rgba(30,30,30,1)'); c.fillStyle = gr; c.fillRect(0, 0, w, h) } })
  horn([[346, 252], [262, 236], [170, 196], [104, 128], [92, 60], [124, 6]], [66, 62, 52, 40, 24, 3])
  horn([[454, 252], [540, 234], [634, 190], [702, 118], [712, 50], [680, -2 + 6]], [66, 62, 52, 40, 24, 3])
  const ear = (m) => layer({ halo: 7, R: 20, soft: 2, shade: shade(m < 0 ? 1.1 : 1, 10), mask: (c) => c.fill(new Path2D(smooth([[84, 268], [130, 268], [184, 292], [204, 322], [160, 336], [100, 318]].map(([x, y]) => [H[0] + x * m, y])))), bumps: (c, s) => blob(c, H[0] + m * 146, 304, 42, 16, 0.4 * m, -0.9), paint: fill('#b5b5b5') })
  ear(-1); ear(1)
  layer({ halo: 9, R: 66, soft: 3, depth: 1.05, shade: shade(1.12, 22), mask: (c) => c.fill(new Path2D(smooth(at(mirror(headHalf))))),
    bumps: (c, s) => {
      blob(c, 400, 300, 60, 60, 0, 0.35); blob(c, 400, 440, 30, 110, 0, 0.5); blob(c, 400, 550, 70, 44, 0, 0.5)
      for (const m of [-1, 1]) { blob(c, 400 + m * 70, 312, 26, 14, 0, 0.5); groove(c, [[400 + m * 44, 350], [400 + m * 40, 430], [400 + m * 46, 500]], 9, -0.35, 5, s); blob(c, 400 + m * 34, 540, 14, 11, 0, -1); groove(c, [[400 + m * 92, 300], [400 + m * 78, 300], [400 + m * 60, 310]], 5, 0.5, 2, s) }
      groove(c, [[340, 574], [400, 582], [460, 574]], 5, -0.9, 2, s); groove(c, [[400, 550], [400, 580]], 4, -0.6, 2, s)
      for (let i = -4; i <= 4; i++) groove(c, [[400 + i * 12, 236], [400 + i * 14 + 5, 262], [400 + i * 11, 296 - Math.abs(i) * 5]], 6, i % 2 ? 0.3 : -0.3, 3, s)
    },
    paint: (c, s) => {
      fill('#cccccc')(c); c.filter = `blur(${10 * s}px)`; c.fillStyle = '#a2a2a2'; for (const m of [-1, 1]) { c.beginPath(); c.ellipse(400 + m * 66, 336, 30, 30, 0, 0, 7); c.fill() }
      c.fillStyle = '#f6f6f6'; c.beginPath(); c.ellipse(400, 512, 70, 18, 0, 0, 7); c.fill()
      c.fillStyle = '#3c3c3c'; c.beginPath(); c.ellipse(400, 556, 62, 30, 0, 0, 7); c.fill(); c.filter = 'none'
      for (const m of [-1, 1]) { c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(400 + m * 64, 334, 27, 20, m * 0.25, 0, 7); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.ellipse(400 + m * 64, 334, 20, 14, m * 0.25, 0, 7); c.fill(); c.beginPath(); c.ellipse(400 + m * 34, 542, 12, 8, -m * 0.5, 0, 7); c.fill() }
      c.fillStyle = '#fff'; for (const m of [-1, 1]) { c.beginPath(); c.arc(400 + m * 64 - 5, 329, 5, 0, 7); c.fill() }
    } })
  return out
}

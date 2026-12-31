import { smooth, tube, relief, blob, groove } from './relief.js'

export const GROUND = 806
export const MID = 467
const DRUM = 620
const rise = (x) => DRUM - Math.sqrt(DRUM * DRUM - (x - MID) ** 2)
const tilt = (x) => -Math.asin((x - MID) / DRUM)

const BODY = [
  [196, 292], [214, 262], [262, 246], [330, 256], [420, 268], [500, 262], [548, 240], [574, 196], [604, 158], [640, 150], [668, 172], [688, 214],
  [728, 226], [778, 210], [812, 190], [846, 194], [876, 226], [904, 270], [934, 316], [962, 346], [974, 376], [962, 406], [930, 420], [892, 406],
  [858, 394], [838, 408], [832, 446], [822, 496], [796, 552], [754, 592], [704, 600], [660, 570], [600, 560], [520, 572], [440, 566], [372, 540], [318, 512], [262, 500], [208, 440], [186, 370], [186, 320],
]

const EAR = [[806, 236], [782, 238], [752, 262], [732, 300], [730, 330], [750, 326], [780, 300], [806, 268]]

const NEAR_HORN = tube([[812, 214], [792, 176], [776, 130], [778, 82], [800, 40], [830, 12]], [40, 36, 31, 24, 15, 3])
const FAR_HORN = tube([[842, 206], [862, 170], [888, 134], [908, 96], [912, 56], [902, 22]], [34, 31, 26, 20, 12, 3])

const shader = (tint = 1) => (o, nx, ny, nz, b, x, y, d) => {
  const key = Math.max(0, nx * 0.3 + ny * -0.78 + nz * 0.5)
  const fill = Math.max(0, nx * 0.75 + ny * 0.25 + nz * 0.35)
  const rim = Math.max(0, -nx * 0.72 + ny * 0.45 - nz * 0.05) ** 1.6
  const hot = Math.max(0, nx * 0.22 + ny * -0.66 + nz * 0.72) ** 22
  const k = (0.1 + key * 1.12) * tint
  o[0] = b[0] * k * 1.08 + fill * 16 * tint + rim * 40 * tint + hot * 70 * tint
  o[1] = b[1] * k * 0.96 + fill * 10 * tint + rim * 132 * tint + hot * 52 * tint
  o[2] = b[2] * k * 0.82 + fill * 26 * tint + rim * 176 * tint + hot * 34 * tint
}

const HIDE = '#b5673c'

const bodySprite = (scale) => relief({
  w: 1000, h: 900, scale, R: 92, soft: 4, depth: 1.05, shade: shader(),
  mask: (c) => c.fill(new Path2D(smooth(BODY))),
  bumps: (c, s) => {
    blob(c, 640, 420, 120, 190, -0.2, 0.42)
    blob(c, 700, 470, 70, 100, 0.2, 0.35)
    blob(c, 450, 420, 190, 130, 0, 0.32)
    blob(c, 262, 300, 60, 50, 0, 0.45)
    blob(c, 270, 420, 100, 130, 0.2, 0.5)
    blob(c, 616, 210, 66, 70, 0.2, 0.4)
    blob(c, 760, 320, 90, 60, -0.3, 0.3)
    blob(c, 850, 330, 36, 46, 0.3, 0.45)
    blob(c, 866, 240, 26, 20, 0.7, 0.4)
    blob(c, 946, 378, 32, 30, 0.5, 0.45)
    blob(c, 350, 470, 60, 80, 0.4, -0.5)
    blob(c, 345, 320, 60, 44, 0, -0.35)
    groove(c, [[572, 260], [556, 350], [566, 460], [600, 530]], 26, -0.24, 16, s)
    groove(c, [[690, 230], [716, 320], [720, 420], [700, 500]], 24, -0.18, 15, s)
    groove(c, [[832, 392], [800, 330], [806, 262]], 12, -0.32, 8, s)
    for (let i = 0; i < 4; i++) groove(c, [[812 - i * 22, 404 + i * 26], [776 - i * 18, 440 + i * 26], [740 - i * 14, 540 + i * 4]], 9, -0.26, 5, s)
    for (let i = 0; i < 6; i++) groove(c, [[420 + i * 24, 330], [404 + i * 26, 420], [416 + i * 26, 510]], 10, -0.07, 7, s)
    for (let i = 0; i < 3; i++) groove(c, [[706 + i * 26, 236 - i * 2], [736 + i * 20, 300], [742 + i * 18, 390]], 10, -0.13, 6, s)
    groove(c, [[888, 300], [904, 340], [926, 366]], 6, -0.35, 4, s)
  },
  paint: (c, s) => {
    c.fillStyle = HIDE
    c.fillRect(0, 0, 1000, 900)
    c.filter = `blur(${26 * s}px)`
    c.fillStyle = '#5a2a1c'
    c.beginPath(); c.ellipse(620, 180, 70, 60, 0, 0, 7); c.fill()
    c.beginPath(); c.ellipse(760, 330, 60, 130, -0.4, 0, 7); c.fill()
    c.fillStyle = '#d79a66'
    c.beginPath(); c.ellipse(450, 540, 170, 34, 0, 0, 7); c.fill()
    c.filter = `blur(${9 * s}px)`
    c.fillStyle = '#4a2218'
    c.beginPath(); c.ellipse(862, 246, 40, 50, -0.6, 0, 7); c.fill()
    c.fillStyle = '#20120f'
    c.beginPath(); c.ellipse(964, 382, 28, 42, -0.5, 0, 7); c.fill()
    c.filter = 'none'
  },
})

const face = (c) => {
  c.save()
  c.fillStyle = '#150b0a'
  c.fill(new Path2D(smooth([[852, 272], [860, 264], [872, 265], [880, 274], [870, 280], [857, 280]])))
  c.strokeStyle = '#e0a878'
  c.lineWidth = 2.4
  c.lineCap = 'round'
  c.stroke(new Path2D(smooth([[847, 270], [858, 258], [875, 260], [886, 274]], false)))
  c.strokeStyle = '#2a130e'
  c.lineWidth = 4
  c.stroke(new Path2D(smooth([[838, 262], [856, 248], [880, 252]], false)))
  c.fillStyle = '#fff3da'
  c.beginPath(); c.ellipse(868, 269, 2.6, 2, 0, 0, 7); c.fill()
  c.fillStyle = '#080506'
  c.fill(new Path2D(smooth([[944, 358], [956, 354], [964, 364], [956, 372], [946, 368]])))
  c.strokeStyle = '#0b0607'
  c.lineWidth = 3
  c.stroke(new Path2D(smooth([[966, 396], [944, 398], [918, 386]], false)))
  c.restore()
}

const partSprite = (pts, scale, tint, base, R, bumps, tip) => relief({
  w: 1000, h: 900, scale, R, soft: 1, depth: 1, shade: shader(tint),
  mask: (c) => c.fill(new Path2D(smooth(pts))),
  bumps,
  paint: (c) => { c.fillStyle = base; c.fillRect(0, 0, 1000, 900); if (tip) { const g = c.createLinearGradient(...tip.line); tip.stops.forEach(([t, v]) => g.addColorStop(t, v)); c.fillStyle = g; c.fillRect(0, 0, 1000, 900) } },
})

const ik = (a, b, l1, l2, dir) => {
  const dx = b[0] - a[0], dy = b[1] - a[1]
  const d = Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy))
  const t = Math.atan2(dy, dx)
  const c = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))))
  return [a[0] + Math.cos(t + c * dir) * l1, a[1] + Math.sin(t + c * dir) * l1]
}

const foot = (p, reach) => {
  const s = 0.64
  if (p < s) return { x: reach * (0.5 - p / s), y: 0, a: p > s * 0.82 ? (p - s * 0.82) / (s * 0.18) * 0.5 : 0 }
  const t = (p - s) / (1 - s)
  const e = t * t * (3 - 2 * t)
  return { x: reach * (-0.5 + e), y: Math.sin(Math.PI * t) * 34, a: 0.5 + Math.sin(Math.PI * Math.min(1, t * 1.25)) * 0.28 - t * 0.5 }
}

export const foreleg = (p) => {
  const f = foot(p, 176)
  const top = [668, 478]
  const fx = 672 + f.x, fy = 742 - f.y - rise(672 + f.x)
  const knee = ik([top[0] + f.x * 0.12, top[1]], [fx, fy], 148, 126 , -1)
  const a = f.a + tilt(fx)
  const hoof = [fx + 14 * Math.cos(a) - 50 * Math.sin(a), fy + 14 * Math.sin(a) + 50 * Math.cos(a)]
  return { top: [top[0] + f.x * 0.12, top[1]], knee, fet: [fx, fy], hoof, a }
}

export const hindleg = (p) => {
  const f = foot(p, 176)
  const top = [292, 446]
  const fx = 262 + f.x, fy = 742 - f.y - rise(262 + f.x)
  const hock = ik([top[0] + f.x * 0.1, top[1]], [fx, fy], 172, 138, 1)
  const a = f.a + tilt(fx)
  const hoof = [fx + 14 * Math.cos(a) - 50 * Math.sin(a), fy + 14 * Math.sin(a) + 50 * Math.cos(a)]
  return { top: [top[0] + f.x * 0.1, top[1]], knee: hock, fet: [fx, fy], hoof, a, hind: true }
}

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

const legShape = (L, far) => {
  const { top, knee, fet, a } = L
  const pts = L.hind
    ? tube([[top[0] - 26, top[1] - 90], [top[0] - 10, top[1]], mix(top, knee, 0.5), mix(top, knee, 0.85), knee, mix(knee, fet, 0.3), mix(knee, fet, 0.7), fet], [far ? 60 : 170, far ? 96 : 156, 112, 74, 62, 48, 42, 50])
    : tube([[top[0] - 14, top[1] - 90], top, mix(top, knee, 0.5), mix(top, knee, 0.85), knee, mix(knee, fet, 0.25), mix(knee, fet, 0.7), fet], [120, 108, 84, 62, 60, 48, 42, 50])
  const r = (x, y) => [fet[0] + x * Math.cos(a) - y * Math.sin(a), fet[1] + x * Math.sin(a) + y * Math.cos(a)]
  const past = [r(-24, -10), r(24, -10), r(27, 20), r(42, 62), r(-24, 62), r(-22, 22)]
  const hoof = [r(-22, 24), r(4, 20), r(29, 22), r(47, 64), r(12, 66), r(-28, 64)]
  const cleft = [r(8, 34), r(14, 64)]
  const claw = [r(-22, 14), r(-28, 26)]
  return { pts, past, hoof, cleft, claw }
}

export const legSprite = (L, scale, tint) => {
  const S = legShape(L, tint < 0.8)
  const x0 = L.top[0] - 190, y0 = 330, w = 400, h = 490
  const c = relief({
    w, h, scale, R: 40, soft: 2, depth: 1.1, shade: shader(tint),
    mask: (m) => {
      m.translate(-x0, -y0)
      m.fill(new Path2D(smooth(S.pts)))
      m.fill(new Path2D(smooth(S.past, true, 0.1)))
    },
    bumps: (m, s) => {
      m.translate(-x0, -y0)
      blob(m, L.knee[0], L.knee[1], 30, 40, 0, 0.16)
      blob(m, L.fet[0], L.fet[1], 24, 24, 0, 0.14)
      if (L.hind) {
        blob(m, L.top[0], L.top[1] + 20, 60, 90, 0.3, 0.3)
        groove(m, [[L.knee[0] + 22, L.knee[1] - 60], [L.knee[0] + 6, L.knee[1] - 26]], 9, -0.18, 6, s)
      } else groove(m, [[L.top[0] + 18, L.top[1] + 20], [L.knee[0] + 4, L.knee[1] - 40]], 12, -0.14, 8, s)
      groove(m, S.cleft, 5, -0.9, 1.5, s)
      groove(m, [S.hoof[0], S.hoof[1], S.hoof[2]], 5, -0.6, 2, s)
    },
    paint: (m, s) => {
      m.translate(-x0, -y0)
      m.fillStyle = HIDE
      m.fillRect(x0, y0, w, h)
      m.filter = `blur(${12 * s}px)`
      m.fillStyle = '#d9a06c'
      m.beginPath(); m.ellipse((L.knee[0] + L.fet[0]) / 2, (L.knee[1] + L.fet[1]) / 2, 40, 46, 0, 0, 7); m.fill()
      m.filter = 'none'
      m.fillStyle = '#2c1a18'
      m.fill(new Path2D(smooth(S.hoof, true, 0.1)))
    },
  })
  const g = c.getContext('2d')
  g.globalCompositeOperation = 'destination-in'
  const f = g.createLinearGradient(0, (L.top[1] - 60 - y0) * scale, 0, (L.top[1] + 56 - y0) * scale)
  f.addColorStop(0, 'rgba(0,0,0,0)')
  f.addColorStop(1, '#000')
  g.fillStyle = f
  g.fillRect(0, 0, c.width, c.height)
  return { c, x: x0, y: y0, w, h }
}

export const zebuParts = (scale) => {
  const farHorn = partSprite(FAR_HORN, scale, 0.6, '#cdbb9c', 15, null, { line: [842, 200, 905, 30], stops: [[0, '#b8a384'], [0.5, '#8d7a66'], [1, '#2b211f']] })
  const body = bodySprite(scale)
  const g = body.getContext('2d')
  g.save()
  g.scale(scale, scale)
  face(g)
  const horn = partSprite(NEAR_HORN, scale, 1.1, '#d9c7a5', 17, null, { line: [812, 214, 825, 20], stops: [[0, '#cdb894'], [0.55, '#a08c74'], [1, '#2b211f']] })
  g.drawImage(horn, 0, 0, 1000, 900)
  const ear = partSprite(EAR, scale, 0.95, HIDE, 16, (c, s) => { blob(c, 762, 290, 26, 34, 0.6, -0.6) })
  g.drawImage(ear, 0, 0, 1000, 900)
  g.restore()
  return { body, farHorn }
}

export const tail = (c, sway, color = '#7c4128') => {
  const p = [[204, 280], [178, 318], [166, 400], [170 + sway * 12, 490], [168 + sway * 30, 580]]
  c.fillStyle = color
  c.fill(new Path2D(smooth(tube(p, [24, 20, 15, 12, 12]))))
  c.fillStyle = '#1b0f10'
  const e = p[4]
  c.fill(new Path2D(smooth([[e[0] - 8, e[1] - 12], [e[0] + 8, e[1] - 12], [e[0] + 17 + sway * 6, e[1] + 36], [e[0] + 6 + sway * 16, e[1] + 92], [e[0] - 14 + sway * 8, e[1] + 44]])))
}

export const PHASE = { nearHind: 0, nearFore: 0.75, farHind: 0.5, farFore: 0.25 }

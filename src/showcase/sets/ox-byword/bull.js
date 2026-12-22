import { band, curve, gauss, poly, sampler, taper, trace } from './geometry.js'

export const STEP = 46
const RED = '#cf2030', BLUE = '#1557a5', INK = '#17141a', PAPER = '#fffaf0'
const EYE = [-146, -60], LEAN = 0.1
const place = ([x, y, c]) => {
  const u = x - EYE[0], v = y - EYE[1]
  return [u * Math.cos(LEAN) - v * Math.sin(LEAN), u * Math.sin(LEAN) + v * Math.cos(LEAN), ...(c ? [c] : [])]
}
const back = (x, y) => [EYE[0] + x * Math.cos(LEAN) + y * Math.sin(LEAN), EYE[1] - x * Math.sin(LEAN) + y * Math.cos(LEAN)]
const flip = (p) => p.map(([x, y, c]) => [-x, y, ...(c ? [c] : [])]).reverse()
const both = (half) => [...half, ...flip(half.slice(1, -1))].map(place)

const FACE = both([[0, -338], [84, -338], [160, -312], [212, -262], [236, -196], [244, -120], [240, -44], [222, 36], [196, 116], [178, 186], [176, 244], [190, 296], [186, 352], [152, 400], [82, 424], [0, 430]])
const PAD = both([[0, 238], [70, 226], [134, 234], [176, 268], [184, 316], [156, 356], [84, 370], [0, 374]])
const NECK = [[-236, -110], [-300, 0], [-372, 130], [-430, 300], [-470, 520], [-500, 800], [-510, 1500, 1], [900, 1500, 1], [880, 900], [820, 560], [720, 300], [580, 110], [420, -30], [240, -130], [0, -60]].map(place)
const HORN = [[176, -254], [300, -270], [430, -296], [540, -366], [592, -480], [566, -610]]
const EAR = [[220, -190], [300, -206], [390, -196], [460, -158], [492, -112], [440, -88], [350, -84], [262, -100], [222, -134]]
const NOSTRIL = [[52, 300], [66, 272], [102, 262], [138, 276], [146, 304], [124, 322], [98, 312], [76, 324]]

const S = 7
const LUMPS = [[54, 0, 60, 58, 220], [-34, 146, 100, 60, 110], [-34, -150, 130, 60, 100], [40, 0, -230, 130, 70], [44, 150, -150, 80, 40], [36, 90, 200, 60, 60]]
const shape = (x, y) => { const [u, v] = back(x, y); return LUMPS.reduce((s, [k, ...g]) => s + k * gauss(u, v, ...g), 0) }
const muscle = (x, y) => 90 * gauss(x, y, 520, 460, 130, 260, -0.5) - 50 * gauss(x, y, 330, 560, 60, 260, -0.2) + 60 * gauss(x, y, 130, 640, 110, 150) + 60 * gauss(x, y, -220, 420, 80, 260, 0.2) + 90 * gauss(x, y, 820, 700, 140, 300, -0.4)

const rings = (area, w, h, x0, y0, seq, shift = 0) => {
  const f = sampler(area, w, h, S, x0, y0)
  let out = ''
  for (let k = Math.ceil((Math.hypot(Math.max(-x0, x0 + w * S), Math.max(-y0, y0 + h * S)) + 100) / STEP); k >= 0; k--) {
    const lines = band(f, w, h, STEP + k * STEP, S, x0, y0)
    if (lines.length) out += `<path fill-rule="evenodd" d="${lines.map((l) => poly(l)).join('')}" fill="${seq[(k + shift) % seq.length]}" stroke="${PAPER}" stroke-width="5"/>`
  }
  return out
}
const horn = (center, w, id) => {
  const c = center.map(place), t = taper(c, w, 4, 1.7), a = t[0], z = t[t.length - 1], line = trace(c, false, 14)
  const dx = c[0][0] - c[1][0], dy = c[0][1] - c[1][1], m = Math.hypot(dx, dy)
  const d = poly(t, false) + `Q${(a[0] + z[0]) / 2 + (dx / m) * w * 0.4} ${(a[1] + z[1]) / 2 + (dy / m) * w * 0.4} ${a[0]} ${a[1]}Z`
  let marks = ''
  for (const i of [5, 9, 14, 20]) {
    const p = line[i], q = line[i + 1], n = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / n, uy = (q[1] - p[1]) / n
    marks += `M${p[0] - uy * 80} ${p[1] + ux * 80}Q${p[0] + ux * 52} ${p[1] + uy * 52} ${p[0] + uy * 80} ${p[1] - ux * 80}`
  }
  return `<clipPath id="ox-byword-${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${INK}" stroke="${PAPER}" stroke-width="14" stroke-linejoin="round"/><path d="${d}" fill="${INK}"/><path clip-path="url(#ox-byword-${id})" d="${marks}" fill="none" stroke="${PAPER}" stroke-width="5"/>`
}
const cut = (id, d, inner, edge = 14) => `<clipPath id="ox-byword-${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${INK}" stroke="${PAPER}" stroke-width="${edge}" stroke-linejoin="round"/><g clip-path="url(#ox-byword-${id})">${inner}</g>`
const stroke = (pts, w, color = PAPER) => `<path d="${curve(pts.map(place), false)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`

const forelock = () => [[-104, -330, -150, -232, 44], [104, -330, 156, -226, 44], [-66, -346, -98, -190, 50], [68, -346, 104, -184, 50], [-30, -352, -44, -150, 54], [34, -352, 52, -160, 54], [2, -356, -4, -128, 58]].map(([x0, y0, x1, y1, w]) => {
  const q = (x1 - x0) * 0.5, d = poly(taper([[x0, y0 - 24], [x0 + q * 1.5 + 8, y0 + (y1 - y0) * 0.36], [x1 - q * 0.5 - 8, y0 + (y1 - y0) * 0.7], [x1 + 6, y1]].map(place), w, 5, 1.5))
  return `<path d="${d}" fill="${INK}" stroke="${PAPER}" stroke-width="10" stroke-linejoin="round"/><path d="${d}" fill="${INK}"/>`
}).join('')

export const bull = (() => {
  const near = (x, y) => Math.hypot(x, y)
  const ear = (pts, id, x0, y0) => { const d = curve(pts.map(place)); return cut(id, d, rings((x, y) => near(x, y), 52, 34, x0, y0, [RED, INK], 1) + `<path d="${curve(pts.map(([x, y]) => { const cx = pts === EAR ? 350 : -350; return place([cx + (x - cx) * 0.56, -140 + (y + 140) * 0.42]) }))}" fill="${INK}" stroke="${PAPER}" stroke-width="5"/>`) }
  const L = flip(EAR)
  return cut('neck', curve(NECK), rings((x, y) => near(x, y) - muscle(x, y), 240, 250, -600, -120, [BLUE, INK]))
    + ear(EAR, 'ear1', 340, -140) + ear(L, 'ear2', -370, -190)
    + horn(HORN, 132, 'horn1') + horn(HORN.map(([x, y]) => [-x, y]), 132, 'horn2')
    + cut('face', curve(FACE), rings((x, y) => near(x, y) - shape(x, y), 84, 122, -170, -320, [RED, BLUE, INK]))
    + forelock()
    + cut('pad', curve(PAD), '')
    + `<path d="${curve(NOSTRIL.map(place))}" fill="${RED}" stroke="${PAPER}" stroke-width="7"/><path d="${curve(flip(NOSTRIL).map(place))}" fill="${RED}" stroke="${PAPER}" stroke-width="7"/>`
    + stroke([[0, 262], [2, 300], [0, 372]], 5) + stroke([[-150, 372], [-84, 392], [0, 386], [84, 392], [150, 372]], 9)
    + `<path d="${curve([[74, -66], [100, -106], [148, -122], [198, -104], [222, -62], [200, -22], [148, -4], [96, -24]].map(place))}" fill="${INK}" stroke="${PAPER}" stroke-width="5"/>`
    + stroke([[88, -70], [116, -46], [150, -38], [184, -46], [210, -72]], 12) + stroke([[104, -88], [148, -72], [194, -90]], 5) + stroke([[108, -22], [148, -14], [188, -24]], 5)
})()

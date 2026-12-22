import { contours, curve, edge, gauss, inside, limb, poly, taper, trace } from './geometry.js'

const TILT = -0.07, MID = [350, 480]
const turn = (pts, a) => pts.map(([x, y]) => [MID[0] + (x - MID[0]) * Math.cos(a) - (y - MID[1]) * Math.sin(a), MID[1] + (x - MID[0]) * Math.sin(a) + (y - MID[1]) * Math.cos(a)])
const T = (p) => turn(p, TILT)
const flip = (p) => p.map(([x, y]) => [700 - x, y])
const BODY = [[430, 330], [520, 300], [620, 268], [720, 268], [830, 292], [950, 290], [1060, 262], [1150, 262], [1240, 300], [1330, 370], [1400, 470], [1430, 580], [1424, 690], [1370, 770], [1290, 806], [1180, 816], [1060, 820], [960, 826], [900, 820], [820, 816], [700, 822], [640, 838], [560, 852], [460, 856], [370, 852], [296, 836], [252, 796], [262, 752], [312, 722], [372, 700], [380, 620], [400, 480]]
const PARTS = [
  [[[430, 330], [520, 300], [620, 268], [720, 268], [830, 292], [950, 290], [1060, 262], [1150, 262], [1240, 300], [1330, 370], [1400, 470], [1430, 580], [1424, 690], [1370, 770], [1200, 800], [1000, 800], [800, 812], [600, 810], [480, 760], [420, 640], [400, 480]], 100, 190],
  [[[1080, 420], [1180, 380], [1290, 410], [1380, 500], [1420, 610], [1410, 710], [1340, 780], [1220, 800], [1110, 780], [1040, 700], [1020, 590], [1040, 490]], 128, 130],
  [limb([[1290, 742, 110], [1180, 774, 78], [1060, 788, 56], [960, 792, 58]]), 104, 30],
  [[[560, 330], [660, 310], [740, 370], [770, 480], [760, 600], [710, 700], [620, 750], [530, 730], [480, 640], [470, 520], [500, 410]], 124, 120],
  [limb([[640, 700, 150], [500, 730, 104], [390, 750, 84], [320, 768, 92], [282, 780, 60]]), 128, 48],
  [limb([[318, 820, 56], [410, 826, 46], [500, 824, 50]]), 74, 24],
]
const FACE = T([[262, 300], [300, 274], [350, 264], [400, 274], [438, 300], [456, 350], [454, 410], [438, 470], [424, 530], [420, 580], [434, 620], [436, 664], [410, 700], [350, 712], [290, 700], [264, 664], [266, 620], [280, 580], [276, 530], [262, 470], [246, 410], [244, 350]])
const HORN = [[418, 322], [540, 334], [680, 300], [790, 210], [830, 90], [800, -20]]
const EAR = [[446, 372], [500, 380], [570, 410], [620, 452], [630, 486], [570, 484], [500, 462], [450, 430]]
const TINT = ['#33251d', '#3d2c22', '#483428', '#533c2d', '#5e4533', '#694d38', '#74553e', '#7f5e44', '#8a674a', '#957051', '#a07958', '#ab825f', '#b68c67']
const LINE = '#f7e2b8', LAKE = '#1d6f92', DEEP = '#0f3a50'
const S = 6, X0 = 200, Y0 = 220, W = 214, H = 110
const dome = (t, x, y, r) => { if (!inside(t, x, y)) return -0.05; const d = Math.min(1, edge(t, x, y) / r); return Math.sqrt(1 - (1 - d) ** 2) }

const terrace = (f, clip) => {
  let out = ''
  for (let l = 6, k = 0; l < 190; l += 9, k++) {
    const lines = contours(f, W, H, l, S, X0, Y0).filter((p) => p.length > 5)
    if (!lines.length) break
    const main = k % 5 === 0
    out += `<path fill-rule="evenodd" d="${lines.map((p) => poly(p)).join('')}" fill="${TINT[Math.min(k, 12)]}" stroke="${LINE}" stroke-opacity="${main ? 0.95 : 0.58}" stroke-width="${main ? 2.8 : 1.4}"/>`
  }
  return `<g clip-path="url(#ox-byword-${clip})">${out}</g>`
}
const lake = (d) => `<path d="${d}" fill="${LINE}" stroke="${LINE}" stroke-width="16" stroke-linejoin="round"/><path d="${d}" fill="${LAKE}" stroke="${DEEP}" stroke-width="4" stroke-linejoin="round"/>`
const hoof = (p, cleft) => `<path d="${curve(p)}" fill="${TINT[0]}" stroke="${LINE}" stroke-width="5"/><path d="${cleft}" fill="none" stroke="${LINE}" stroke-width="4"/>`
const pond = (p) => `<path d="${curve(T(p))}" fill="${DEEP}" stroke="${LINE}" stroke-width="4"/>`

export const buffalo = (() => {
  const shapes = PARTS.map(([p, h, r]) => ({ t: trace(p, true, 5), h, r })), ft = trace(FACE, true, 5)
  const body = new Float32Array(W * H), head = new Float32Array(W * H)
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = X0 + i * S, y = Y0 + j * S
    let m = -5
    for (const q of shapes) m = Math.max(m, dome(q.t, x, y, q.r) * q.h)
    body[j * W + i] = m + (m > 0 ? 10 * gauss(x, y, 1120, 330, 60, 40) + 8 * Math.sin(x / 60 + y / 90) : 0)
    if (x > 480) { head[j * W + i] = -5; continue }
    const d = dome(ft, x, y, 84) * 110
    const [u, v] = turn([[x, y]], -TILT)[0]
    head[j * W + i] = d < 0 ? d : d + 22 * gauss(u, v, 350, 330, 60, 50) - 30 * gauss(u, v, 288, 420, 34, 34) - 30 * gauss(u, v, 412, 420, 34, 34) + 26 * gauss(u, v, 350, 500, 30, 120) + 24 * gauss(u, v, 350, 650, 90, 34) - 22 * gauss(u, v, 350, 590, 90, 24)
  }
  const horn = poly(taper(T(HORN), 100, 5, 1.5)), other = poly(taper(T(flip(HORN)), 100, 5, 1.5))
  const lid = [[268, 418], [284, 404], [304, 408], [310, 424], [294, 434], [276, 432]], nose = [[292, 640], [306, 628], [322, 636], [324, 654], [308, 662], [294, 656]]
  return {
    defs: `<clipPath id="ox-byword-hill"><path d="${curve(BODY)}"/></clipPath><clipPath id="ox-byword-brow"><path d="${curve(FACE)}"/></clipPath>`,
    tail: `<g fill="${LINE}" stroke="${LINE}" stroke-width="24" stroke-linejoin="round"><path d="${curve(BODY)}"/><path d="${poly(taper([[1400, 480], [1470, 520], [1500, 620], [1490, 720], [1440, 790]], 34, 18))}"/><path d="${curve([[1470, 740], [1450, 800], [1390, 850], [1310, 866], [1370, 820], [1410, 780], [1440, 730]])}"/></g><path d="${poly(taper([[1400, 480], [1470, 520], [1500, 620], [1490, 720], [1440, 790]], 34, 18))}" fill="${TINT[0]}"/><path d="${curve([[1470, 740], [1450, 800], [1390, 850], [1310, 866], [1370, 820], [1410, 780], [1440, 730]])}" fill="${TINT[0]}"/>`,
    body: `<path d="${curve(BODY)}" fill="${TINT[0]}" stroke="${TINT[0]}" stroke-width="10"/>${terrace(body, 'hill')}${hoof([[946, 762], [900, 768], [864, 792], [846, 826], [900, 834], [950, 824]], 'M906 830Q914 800 948 792')}${hoof([[500, 800], [548, 796], [592, 812], [600, 846], [548, 858], [502, 848]], 'M598 832Q560 822 504 826')}`,
    head: `<path d="${curve(T(EAR))}" fill="${TINT[2]}" stroke="${LINE}" stroke-width="3"/><path d="${curve(T(flip(EAR)))}" fill="${TINT[2]}" stroke="${LINE}" stroke-width="3"/>${lake(horn)}${lake(other)}<path d="${curve(FACE)}" fill="${TINT[0]}" stroke="${LINE}" stroke-width="9"/>${terrace(head, 'brow')}${pond(lid)}${pond(flip(lid))}${pond(nose)}${pond(flip(nose))}`,
  }
})()

export const hull = trace([[-150, 60], [-120, -30], [-70, -30], [-40, 110], [60, 220], [240, 250], [380, 220], [600, 210], [720, 130], [745, -60], [800, -90], [860, 60], [830, 200], [900, 262], [1060, 228], [1200, 240], [1340, 320], [1470, 440], [1550, 600], [1530, 760], [1440, 880], [1200, 880], [900, 880], [600, 890], [300, 880], [200, 800], [200, 700], [150, 560], [20, 500], [20, 420], [-60, 340]], true, 5)

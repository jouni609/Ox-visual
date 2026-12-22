import { curve, edge, f1, inside, limb, poly, trace } from './geometry.js'

const RIM = '#4a1608', COAL = '#160805', HIDE = '#c56c20', SHADE = '#ad5418', DARK = '#2a120c', RED = '#b3201c', GREEN = '#2f6b3c', BLUE = '#24597a'
const slit = (x, y, a, len, wid, bend = 0) => {
  const c = Math.cos(a), s = Math.sin(a), P = (u, v) => `${f1(x + u * c - v * s)} ${f1(y + u * s + v * c)}`
  return `M${P(-len / 2, 0)}Q${P(0, bend - wid)} ${P(len / 2, 0)}Q${P(0, bend + wid)} ${P(-len / 2, 0)}Z`
}
const dot = (x, y, r) => `M${f1(x - r)} ${f1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const whorl = (x, y, r, n = 9) => {
  let d = dot(x, y, r * 0.14)
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = a + 0.35
    d += slit(x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42, a + 0.5, r * 0.46, r * 0.13, r * 0.1)
    d += slit(x + Math.cos(b) * r * 0.86, y + Math.sin(b) * r * 0.86, b + Math.PI / 2, r * 0.4, r * 0.09, -r * 0.09)
  }
  return d
}
const hair = (t, flow, o) => {
  const xs = t.map((p) => p[0]), ys = t.map((p) => p[1])
  let d = '', row = 0
  for (let y = Math.min(...ys); y < Math.max(...ys); y += o.dy, row++) for (let x = Math.min(...xs) + ((row % 2) * o.dx) / 2; x < Math.max(...xs); x += o.dx) {
    if (!inside(t, x, y) || edge(t, x, y) < o.m || o.skip?.some((q) => Math.hypot(x - q[0], y - q[1]) < q[2])) continue
    d += slit(x, y, flow(x, y), o.len, o.wid, o.bend)
  }
  return d
}
const stitches = (t, gap, inset, r) => {
  let d = '', acc = 0
  for (let i = 1; i < t.length; i++) {
    const a = t[i - 1], b = t[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    acc += L
    if (acc < gap) continue
    acc = 0
    let nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L
    if (!inside(t, a[0] + nx * inset, a[1] + ny * inset)) { nx = -nx; ny = -ny }
    const x = a[0] + nx * inset, y = a[1] + ny * inset
    if (inside(t, x, y) && edge(t, x, y) > inset * 0.8) d += dot(x, y, r)
  }
  return d
}
const piece = (d, holes, fill, rim = RIM, extra = '', w = 15) => `<g class="ox-byword-leather"><path fill-rule="evenodd" d="${d}${holes}" fill="${fill}"/><path d="${d}" fill="none" stroke="${rim}" stroke-width="${w}" stroke-linejoin="round"/>${extra}</g>`
const knot = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${COAL}"/><circle cx="${x}" cy="${y}" r="${r * 0.38}" fill="#ffd98a"/>`
const rod = (x1, y1, x2, y2) => `<path class="ox-byword-rod" d="M${x1} ${y1}L${x2} ${y2}"/>`

const hoof = (pts) => {
  const [a, b] = pts.slice(-2), dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, w = b[2] / 2
  const P = (u, v) => [b[0] + ux * u - uy * v, b[1] + uy * u + ux * v]
  return piece(curve([P(-10, -w), P(30, -w - 8), P(62, -w - 6), P(64, 0), P(62, w + 6), P(30, w + 8), P(-10, w)]), slit(...P(44, 0), Math.atan2(uy, ux), 46, 6), DARK, COAL, '', 9)
}
const leg = (pts, fill) => {
  const t = limb(pts)
  const flow = (x, y) => {
    let best = 1e9, a = 0
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(x - (pts[i][0] + pts[i - 1][0]) / 2, y - (pts[i][1] + pts[i - 1][1]) / 2)
      if (d < best) { best = d; a = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) }
    }
    return a
  }
  return piece(poly(t), hair(t, flow, { dx: 40, dy: 24, len: 34, wid: 7, bend: 5, m: 18, skip: [[pts[0][0], pts[0][1], 34]] }), fill) + hoof(pts)
}

const TORSO = [[300, 430], [296, 352], [338, 294], [420, 268], [520, 280], [640, 296], [740, 284], [826, 244], [906, 212], [990, 190], [1066, 186], [1116, 226], [1138, 300], [1140, 380], [1168, 450], [1176, 530], [1156, 612], [1104, 678], [1030, 716], [944, 706], [860, 676], [760, 668], [640, 668], [566, 650], [520, 668], [470, 700], [404, 700], [346, 650], [312, 570], [298, 500]]
const HEAD = [[1068, 214], [1110, 192], [1156, 204], [1196, 250], [1232, 306], [1270, 360], [1310, 400], [1332, 444], [1326, 490], [1294, 514], [1262, 512], [1246, 528], [1214, 530], [1176, 506], [1130, 478], [1088, 440], [1060, 380], [1048, 300]]
const EAR = [[1082, 266], [1040, 246], [980, 250], [930, 282], [912, 314], [970, 326], [1036, 320], [1080, 300]]
const HORNS = [limb([[1104, 226, 64], [1036, 194, 60], [986, 124, 50], [986, 34, 34], [1036, -46, 4]]), limb([[1130, 222, 64], [1210, 198, 60], [1270, 134, 50], [1286, 46, 34], [1250, -40, 4]])]
const fold = (pts, turns) => pts.map((p, i) => slit(p[0], p[1], turns[i], 58, 9, -10)).join('')

export const joints = { nearFore: [960, 610], farFore: [890, 610], nearHind: [424, 600], farHind: [540, 590], tail: [320, 320], head: [1092, 240] }

export const ox = (() => {
  const t = trace(TORSO, true, 8)
  const coat = whorl(424, 452, 104) + whorl(890, 440, 104)
    + hair(t, (x, y) => (x > 990 ? 1.5 : Math.PI + 0.25 * Math.sin((x - 600) / 200) + (y - 450) / 420), { dx: 54, dy: 27, len: 44, wid: 9, bend: 8, m: 42, skip: [[424, 452, 136], [890, 440, 136], [1130, 300, 110], [1110, 520, 130], [1040, 640, 116]] })
    + fold([[1146, 474], [1140, 540], [1114, 604], [1070, 658], [1012, 684]], [1.65, 1.92, 2.25, 2.6, 2.95]) + fold([[1100, 446], [1098, 508], [1074, 566], [1032, 614], [976, 642]], [1.62, 1.9, 2.25, 2.6, 2.95])
    + stitches(t, 26, 20, 5.5)
  const eye = `<path d="${curve([[1112, 304], [1140, 276], [1176, 284], [1200, 318], [1168, 336], [1134, 332]])}" fill="none" stroke="${DARK}" stroke-width="12"/><circle cx="1158" cy="308" r="13" fill="${DARK}"/>`
  const face = curve([[1112, 304], [1140, 276], [1176, 284], [1200, 318], [1168, 336], [1134, 332]]) + slit(1140, 250, 0.6, 70, 9, -12) + slit(1160, 376, 0.9, 90, 10, 14) + slit(1130, 396, 0.95, 90, 10, 14) + slit(1100, 376, 1.1, 90, 9, 12) + slit(1212, 428, 0.8, 70, 8, 10) + curve([[1284, 414], [1306, 420], [1312, 444], [1296, 452], [1280, 436]]) + slit(1262, 488, 0.25, 84, 7, -8) + slit(1224, 350, 0.98, 80, 8, -4)
  const horn = (h, pts) => piece(poly(h), pts.map(([x, y, a, l]) => slit(x, y, a, l, 6)).join(''), GREEN, '#0f2415')
  return {
    farFore: leg([[890, 610, 110], [960, 706, 92], [1056, 772, 66], [1048, 862, 50], [1016, 926, 58]], SHADE),
    farHind: leg([[540, 590, 130], [520, 706, 106], [430, 786, 72], [352, 856, 52], [312, 926, 60]], SHADE),
    nearHind: rod(200, 822, 330, 1900) + leg([[424, 600, 150], [366, 706, 112], [270, 764, 72], [186, 824, 54], [134, 884, 62]], HIDE),
    nearFore: rod(1290, 646, 1120, 1900) + leg([[960, 610, 112], [1070, 664, 96], [1180, 676, 68], [1288, 642, 54], [1360, 650, 62]], HIDE),
    tail: piece(poly(limb([[320, 320, 44], [230, 270, 34], [160, 300, 30], [110, 250, 28], [120, 170, 30]])), '', HIDE)
      + piece(curve([[96, 190], [60, 130], [70, 60], [40, 10], [104, 40], [130, -10], [146, 50], [190, 30], [170, 100], [160, 170], [136, 210]]), slit(104, 120, -1.7, 90, 12, 8) + slit(134, 110, -1.4, 80, 10, -6), DARK, COAL),
    torso: piece(curve(TORSO), coat, HIDE) + knot(960, 610) + knot(424, 600),
    head: horn(HORNS[0], [[1064, 206, 0.8, 32], [1022, 170, 0.45, 30], [998, 122, 0.1, 27], [990, 72, -0.15, 22], [1000, 22, -0.45, 16]])
      + horn(HORNS[1], [[1176, 208, 2.1, 32], [1226, 178, 2.5, 30], [1258, 130, 2.95, 27], [1274, 80, 3.2, 22], [1274, 32, 3.5, 16]])
      + piece(curve(HEAD), face, RED, DARK, eye) + piece(curve(EAR), slit(1000, 288, -0.05, 110, 12, -6), SHADE) + knot(1092, 240, 11),
    rod: rod(1010, 420, 760, 1900),
  }
})()

const child = (x, y) => piece(curve([[x - 22, y + 18], [x - 27, y - 4], [x - 16, y - 26], [x + 6, y - 28], [x + 22, y - 14], [x + 27, y - 2], [x + 21, y + 4], [x + 18, y + 18]]), slit(x + 10, y - 4, 0.1, 16, 5), '#e8b871', RIM, `<circle cx="${x - 6}" cy="${y - 36}" r="10" fill="${DARK}"/><path d="M${x - 25} ${y - 8}Q${x - 16} ${y - 34} ${x + 14} ${y - 26}Q${x - 6} ${y - 18} ${x - 25} ${y - 8}Z" fill="${DARK}"/>`, 6)
const basket = (x, y, fill) => {
  let d = ''
  for (let j = 0; j < 2; j++) for (let i = -2; i < 3; i++) d += slit(x + i * 17 + (j ? 0 : 4), y + 20 + j * 22, j ? 0.7 : -0.7, 22, 6)
  return `<path d="M${x} ${y - 112}L${x - 40} ${y}M${x} ${y - 112}L${x + 40} ${y}" fill="none" stroke="${COAL}" stroke-width="4"/>` + child(x, y - 12) + piece(curve([[x - 50, y], [x + 50, y], [x + 42, y + 58], [x, y + 66], [x - 42, y + 58]]), d, fill, RIM, '', 8)
}

export const cowherd = {
  body: piece(curve([[-44, -24], [-8, -26], [4, -12], [26, -8], [26, 4], [-46, 4]]), '', DARK, COAL, '', 6) + piece(curve([[14, -24], [48, -26], [60, -12], [84, -8], [84, 4], [12, 4]]), '', DARK, COAL, '', 6)
    + piece(curve([[-46, -100], [46, -100], [58, -20], [18, -18], [4, -62], [-10, -18], [-46, -20]]), slit(-28, -58, 1.5, 50, 7) + slit(34, -58, 1.4, 50, 7), BLUE, '#0c2230', '', 7)
    + piece(curve([[-44, -166], [-110, -196], [-176, -174], [-232, -196], [-210, -158], [-150, -148], [-100, -164], [-42, -142]]), slit(-120, -176, 0.1, 70, 7, 6), RED, RIM, '', 7)
    + piece(curve([[-36, -232], [0, -242], [32, -230], [44, -190], [40, -150], [66, -84], [10, -72], [-58, -82], [-46, -150], [-48, -196]]), whorl(-2, -186, 28, 7) + slit(-26, -112, 1.7, 48, 7) + slit(4, -108, 1.57, 48, 7) + slit(34, -112, 1.35, 48, 7), GREEN, '#0f2415', `<path d="M-46-146Q0-134 42-148" stroke="${DARK}" stroke-width="12" fill="none"/>`, 8)
    + piece(curve([[-26, -246], [-34, -280], [-16, -312], [16, -318], [36, -300], [42, -284], [54, -272], [44, -266], [44, -252], [28, -242], [6, -238]]), slit(22, -284, 0.12, 26, 6) + slit(20, -256, 0.1, 18, 4), '#e8b871', RIM, `<circle cx="14" cy="-284" r="0" fill="none"/><path d="M-34-276Q-26-322 20-320Q36-312 38-300Q10-306-4-290Q-10-262-26-248Q-38-262-34-276Z" fill="${DARK}"/><circle cx="-18" cy="-328" r="16" fill="${DARK}"/>`, 7),
  arm: piece(poly(limb([[8, -220, 30], [54, -196, 26], [44, -240, 18]])), slit(34, -206, 0.5, 34, 6), GREEN, '#0f2415', '', 7),
  pole: `<path d="M-212-232Q0-262 206-226" fill="none" stroke="${COAL}" stroke-width="10" stroke-linecap="round"/>` + basket(-206, -122, SHADE) + basket(200, -116, SHADE),
}

export const magpie = piece(curve([[-70, 4], [-120, -8], [-190, -2], [-188, 14], [-120, 18], [-70, 28], [-20, 36], [26, 26], [52, 6], [84, 0], [54, -12], [34, -22], [8, -16], [-30, -6]]), slit(-10, 14, 0.1, 60, 9, 6) + slit(-130, 6, 0, 70, 5) + dot(38, -8, 4), DARK, COAL, '', 5)
export const wing = piece(curve([[-34, 2], [-60, -56], [-110, -104], [-80, -112], [-34, -92], [2, -46], [16, -2]]), slit(-56, -74, 0.9, 60, 7, 4) + slit(-26, -48, 1.0, 60, 8, 4), DARK, COAL, '', 5)

const curl = (x, y, r, s = 1) => { let d = ''; for (let i = 0; i < 9; i++) { const a = i * 0.72, q = r * (1 - i * 0.095); d += slit(x + Math.cos(a) * q * s, y + Math.sin(a) * q, (Math.PI / 2 + a) * s + (s < 0 ? Math.PI : 0), r * 0.62 * (1 - i * 0.07), r * 0.13, -r * 0.05) } return d }
export const cloud = piece(curve([[-330, 40], [-300, -20], [-230, -30], [-200, -96], [-120, -120], [-56, -80], [-10, -136], [80, -140], [130, -84], [200, -104], [262, -60], [262, -6], [330, 6], [392, 40], [300, 62], [160, 54], [40, 72], [-120, 58], [-240, 70]]), curl(-134, -46, 40) + curl(46, -66, 50) + curl(198, -44, 34, -1) + slit(-250, 14, 0, 110, 9, -6) + slit(-60, 28, 0, 160, 9, 6) + slit(150, 20, 0, 150, 9, -6) + slit(300, 34, 0.1, 90, 7), '#3b7f86', '#12323a', '', 10)

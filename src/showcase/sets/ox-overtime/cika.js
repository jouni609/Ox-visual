import { smooth, tube, rng } from './relief.js'
const BODY = [[862, 268], [842, 238], [790, 222], [720, 232], [600, 246], [490, 240], [420, 216], [350, 184], [296, 152], [252, 136], [204, 140], [150, 140], [106, 138], [80, 150], [72, 174], [84, 196], [116, 202], [150, 212], [182, 226], [160, 240], [128, 250], [112, 262], [120, 280], [156, 290], [214, 290], [264, 288], [292, 312], [310, 380], [330, 446], [372, 494], [440, 508], [560, 524], [680, 514], [760, 486], [830, 470], [866, 410], [874, 330]]
const legs = {
  farFore: [[[424, 450], [446, 570], [452, 660]], [88, 46, 32]],
  farHind: [[[740, 430], [724, 520], [752, 580], [736, 664]], [130, 80, 42, 32]],
  nearFore: [[[382, 440], [374, 572], [366, 672]], [104, 50, 34]],
  nearHind: [[[800, 380], [802, 480], [842, 574], [828, 672]], [130, 112, 48, 35]],
}
export const cika = (c, seed = 4) => {
  const r = rng(seed)
  const path = (p) => new Path2D(smooth(p))
  const hair = (clip, n, box, cols, ang, len, a) => {
    c.save(); c.clip(clip); c.lineCap = 'round'
    for (let i = 0; i < n; i++) {
      const x = box[0] + r() * box[2], y = box[1] + r() * box[3], t = ang(x, y) + (r() - 0.5) * 0.4, l = len * (0.5 + r())
      c.strokeStyle = cols[Math.floor(r() * cols.length)]; c.globalAlpha = a * (0.4 + r() * 0.6); c.lineWidth = 1.5 + r() * 4
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(t) * l / 2 + r() * 4, y + Math.sin(t) * l / 2, x + Math.cos(t + 0.2) * l, y + Math.sin(t + 0.2) * l); c.stroke()
    }
    c.restore()
  }
  const line = (p, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(p) }
  const leg = (k, far) => {
    const [p, w] = legs[k], q = path(tube(p, w)), e = p[p.length - 1]
    c.fillStyle = far ? '#6e2f1b' : '#a34a26'; c.fill(q)
    hair(q, 260, [e[0] - 110, 380, 200, 300], far ? ['#5c2616', '#7f3a22', '#8a4227'] : ['#8d3c1e', '#b65a31', '#c87443', '#7e341a'], () => 1.6, 26, 0.6)
    const h = new Path2D(`M${e[0] - 19} ${e[1] - 6}L${e[0] - 30} ${e[1] + 26}H${e[0] + 20}L${e[0] + 18} ${e[1] - 6}Z`)
    c.fillStyle = '#2d1a14'; c.fill(h); line(new Path2D(`M${e[0] - 7} ${e[1] + 4}L${e[0] - 10} ${e[1] + 25}`), '#8b6c55', 2)
    line(q, '#4a1d10', 3)
  }
  leg('farFore', 1); leg('farHind', 1)
  const tl = path(tube([[856, 254], [896, 280], [908, 380], [900, 470]], [22, 18, 12, 10]))
  c.fillStyle = '#f0e2c4'; c.fill(tl); line(tl, '#4a1d10', 2.5)
  const sw = path([[894, 460], [908, 462], [922, 520], [908, 580], [886, 526]])
  c.fillStyle = '#ecd9b4'; c.fill(sw); line(sw, '#4a1d10', 2.5)
  const far = path(tube([[250, 150], [228, 122], [190, 104], [158, 72], [152, 40]], [28, 26, 21, 13, 3]))
  c.fillStyle = '#cdb98e'; c.fill(far); line(far, '#3b241a', 2.5)
  const mouth = path([[84, 190], [150, 204], [196, 226], [150, 248], [116, 258], [100, 226]])
  c.fillStyle = '#5b1412'; c.fill(mouth)
  c.fillStyle = '#d98a7c'; c.fill(path([[104, 238], [140, 224], [182, 228], [150, 244], [118, 254]]))
  const b = path(BODY)
  const g = c.createLinearGradient(0, 200, 0, 520); g.addColorStop(0, '#b4552c'); g.addColorStop(0.55, '#a2461f'); g.addColorStop(1, '#6d2a14')
  c.fillStyle = g; c.fill(b)
  const flow = (x, y) => (x < 300 ? 3 : 0.5 + (x - 300) / 900 + Math.sin(y / 60) * 0.2)
  hair(b, 3000, [60, 130, 830, 400], ['#8d3c1e', '#bd6033', '#cf7d49', '#7e341a', '#a84c25'], flow, 26, 0.5)
  c.save(); c.clip(b)
  c.filter = 'blur(14px)'; c.fillStyle = 'rgba(52,16,8,.6)'
  for (const [x, y, rx, ry, t] of [[452, 380, 22, 130, 0.1], [742, 420, 22, 90, 0.4], [300, 250, 16, 50, 0.3], [600, 530, 260, 30, 0]]) { c.beginPath(); c.ellipse(x, y, rx, ry, t, 0, 7); c.fill() }
  c.fillStyle = 'rgba(236,150,92,.55)'
  for (const [x, y, rx, ry, t] of [[380, 330, 40, 90, 0], [800, 320, 44, 60, 0], [230, 180, 50, 20, 0]]) { c.beginPath(); c.ellipse(x, y, rx, ry, t, 0, 7); c.fill() }
  c.filter = 'none'
  const stripe = path([[296, 132], [350, 170], [430, 204], [500, 230], [610, 234], [720, 220], [790, 210], [880, 230], [890, 300], [880, 420], [862, 420], [858, 320], [838, 272], [780, 254], [700, 262], [600, 268], [480, 260], [410, 236], [340, 202]])
  c.fillStyle = '#f0e4c8'; c.fill(stripe)
  hair(stripe, 500, [280, 130, 620, 300], ['#fff7e2', '#d9c49c', '#e9d8b4'], flow, 20, 0.7)
  const belly = path([[330, 470], [420, 494], [560, 506], [690, 494], [760, 470], [780, 540], [500, 560], [340, 540]])
  c.fillStyle = '#e6d3ae'; c.fill(belly); hair(belly, 400, [320, 460, 460, 80], ['#fff3d8', '#c9ae82'], () => 0.1, 24, 0.6)
  c.fillStyle = '#e8cdb0'; c.fill(path([[66, 140], [110, 134], [126, 160], [120, 204], [60, 204]])); c.fill(path([[104, 248], [140, 244], [150, 292], [108, 292]]))
  c.fillStyle = '#b98b78'; c.fill(path([[66, 140], [92, 138], [102, 160], [92, 200], [60, 204]]))
  c.restore()
  c.save(); c.clip(path([[486, 350], [530, 306], [600, 292], [676, 306], [716, 350], [712, 408], [664, 450], [590, 460], [520, 444], [484, 404]]))
  c.fillStyle = '#4c1c0a'; c.fillRect(470, 280, 260, 200)
  for (let j = 0; j < 9; j++) for (let i = 0; i < 11; i++) {
    const x = 484 + i * 25 + (j % 2) * 12.5, y = 296 + j * 21.6
    const hex = new Path2D([0, 1, 2, 3, 4, 5].map((q) => `${q ? 'L' : 'M'}${x + Math.sin(q * Math.PI / 3) * 12.6} ${y + Math.cos(q * Math.PI / 3) * 12.6}`).join('') + 'Z')
    const v = r()
    c.fillStyle = v < 0.16 ? '#7a3208' : ['#f2a81d', '#ffc53a', '#e08a12'][Math.floor(r() * 3)]; c.fill(hex)
    if (v >= 0.16) { c.fillStyle = 'rgba(255,240,170,.75)'; c.beginPath(); c.ellipse(x - 3, y - 4, 4.5, 2.4, -0.5, 0, 7); c.fill() }
  }
  c.restore()
  line(path([[486, 350], [530, 306], [600, 292], [676, 306], [716, 350], [712, 408], [664, 450], [590, 460], [520, 444], [484, 404]]), '#4a1d10', 4)
  line(b, '#4a1d10', 3.5)
  leg('nearHind'); leg('nearFore')
  c.save(); c.fillStyle = '#a34a26'
  const th = path([[770, 300], [858, 290], [866, 400], [850, 440], [770, 440], [730, 400]]), sh = path([[336, 320], [420, 300], [440, 420], [420, 470], [346, 470]])
  c.filter = 'blur(7px)'; c.fill(th); c.fill(sh); c.restore()
  hair(th, 500, [730, 290, 140, 160], ['#8d3c1e', '#bd6033', '#cf7d49'], () => 1.4, 26, 0.6); hair(sh, 400, [330, 300, 120, 170], ['#8d3c1e', '#bd6033', '#cf7d49'], () => 1.5, 26, 0.6)
  line(new Path2D('M762 330C730 380 742 440 764 480M452 300C470 370 456 430 432 480M300 170C292 220 280 260 262 286'), '#5c2412', 4)
  const near = path(tube([[282, 156], [288, 116], [272, 78], [238, 46], [226, 10]], [34, 31, 25, 15, 3]))
  c.fillStyle = '#ecdcb4'; c.fill(near); c.save(); c.clip(near); c.fillStyle = '#3b241a'; c.beginPath(); c.ellipse(228, 22, 26, 24, 0, 0, 7); c.fill(); c.restore(); line(near, '#3b241a', 3)
  const ear = path([[296, 164], [330, 150], [372, 160], [384, 184], [350, 200], [312, 192]])
  c.fillStyle = '#a34a26'; c.fill(ear); c.fillStyle = '#e0b490'; c.fill(path([[318, 172], [350, 166], [372, 180], [344, 188]])); line(ear, '#4a1d10', 3)
  const eye = path([[202, 172], [216, 158], [236, 160], [246, 174], [230, 184], [212, 183]])
  c.fillStyle = '#f7ecd2'; c.fill(eye); c.fillStyle = '#23130e'; c.beginPath(); c.ellipse(222, 172, 11, 11, 0, 0, 7); c.fill(); line(eye, '#23130e', 3.5)
  c.fillStyle = '#fff'; c.beginPath(); c.arc(219, 168, 3, 0, 7); c.fill(); line(new Path2D('M196 158Q218 142 248 156'), '#4a1d10', 4)
  c.fillStyle = '#2a1210'; c.beginPath(); c.ellipse(90, 162, 9, 6, -0.7, 0, 7); c.fill()
}

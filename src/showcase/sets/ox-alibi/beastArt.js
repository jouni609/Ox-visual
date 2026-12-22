import { brush, edge } from './paint.js'
import { random } from './smooth.js'
import * as D from './devon.js'

const path = (d) => new Path2D(d)

const around = (cx, cy) => (x, y) => Math.atan2(y - cy, x - cx) + Math.PI / 2
const down = () => Math.PI / 2
const along = () => 0.12

function coat(ctx, d, box, seed, flow, dark = false) {
  const p = path(d)
  const [x, y, w, h] = box
  brush(ctx, p, {
    base: dark ? '#48170f' : '#8c2f1a',
    tones: dark ? ['#2a0c08', '#5e2113', '#38120c'] : ['#a93c20', '#6d2112', '#b9502a', '#561a10', '#9c3319'],
    box, count: Math.round((w * h) / 150), length: 34, width: 9, flow, seed, alpha: 0.75,
  })
  const shade = ctx.createLinearGradient(x, y, x + w * 0.35, y + h)
  shade.addColorStop(0, 'rgba(255,150,60,0.20)')
  shade.addColorStop(0.45, 'rgba(0,0,0,0)')
  shade.addColorStop(1, 'rgba(12,8,30,0.55)')
  ctx.save()
  ctx.clip(p)
  ctx.fillStyle = shade
  ctx.fillRect(x, y, w, h)
  ctx.restore()
  if (!dark) {
    edge(ctx, p, '#ffb04a', 9, 2, 14, 4, 0.95)
    edge(ctx, p, '#8fd0dc', -7, 5, 11, 4, 0.55)
  }
}

export function paintOx(ctx) {
  const ground = ctx.createRadialGradient(560, 930, 10, 560, 930, 430)
  ground.addColorStop(0, 'rgba(10,6,4,0.85)')
  ground.addColorStop(1, 'rgba(10,6,4,0)')
  ctx.save()
  ctx.translate(0, 930)
  ctx.scale(1, 0.14)
  ctx.translate(0, -930)
  ctx.fillStyle = ground
  ctx.fillRect(100, 450, 900, 960)
  ctx.restore()

  const hoofShade = ctx.createRadialGradient(750, 882, 4, 750, 882, 70)
  hoofShade.addColorStop(0, 'rgba(10,6,4,0.85)')
  hoofShade.addColorStop(1, 'rgba(10,6,4,0)')
  ctx.fillStyle = hoofShade
  ctx.fillRect(680, 856, 140, 52)
  D.FAR_LEGS.forEach((d, i) => coat(ctx, d, [690, 580, 110, 305], 11 + i, down, true))
  coat(ctx, D.TAIL, [830, 370, 120, 400], 21, down)
  coat(ctx, D.BODY, [270, 330, 630, 630], 31, (x, y) => (y > 720 ? Math.PI / 2 : around(580, 640)(x, y)))
  ctx.save()
  ctx.clip(path(D.BODY))
  ctx.filter = 'blur(20px)'
  ctx.fillStyle = 'rgba(30,8,6,0.55)'
  ctx.beginPath()
  ctx.ellipse(410, 640, 150, 210, -0.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  coat(ctx, D.DEWLAP, [290, 620, 210, 230], 41, down)
  D.EARS.forEach((d, i) => coat(ctx, d, i ? [470, 410, 170, 110] : [125, 420, 175, 100], 51 + i, along))
  D.EAR_INNERS.forEach((d, i) => brush(ctx, path(d), {
    base: '#b9624c', tones: ['#d48a72', '#8d3b30', '#e3a48a'], box: i ? [490, 430, 130, 70] : [150, 440, 130, 70],
    count: 90, length: 18, width: 6, flow: along, seed: 61 + i,
  }))
  coat(ctx, D.HEAD, [270, 360, 235, 420], 71, (x, y) => (y > 620 ? around(384, 720)(x, y) : Math.PI / 2 + (x - 384) * 0.004))

  D.HORNS.forEach((d, i) => {
    const p = path(d)
    const box = i ? [380, 230, 220, 200] : [155, 250, 200, 160]
    brush(ctx, p, { base: '#d9c089', tones: ['#f6e6bb', '#b99a63', '#fff1cc', '#8d714a'], box, count: 160, length: 24, width: 5, flow: () => (i ? -0.7 : 0.7), seed: 81 + i })
    edge(ctx, p, '#5a3d22', -4, -7, 12, 4, 0.8)
    edge(ctx, p, '#ffd27a', 5, 4, 7, 2, 0.9)
    ctx.save()
    ctx.clip(p)
    ctx.fillStyle = '#3a2318'
    const [tx, ty] = i ? [584, 240] : [160, 260]
    ctx.filter = 'blur(8px)'
    ctx.beginPath()
    ctx.arc(tx, ty, 34, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  })

  brush(ctx, path(D.CURLS), { base: '#a8431f', tones: ['#d4713a', '#6e2411', '#e89050'], box: [310, 340, 150, 100], count: 220, length: 17, width: 6, flow: around(385, 385), seed: 91 })

  brush(ctx, path(D.MUZZLE), { base: '#cf9478', tones: ['#e8b79a', '#b4735c', '#f2c9ad', '#9a5a48'], box: [280, 650, 205, 130], count: 260, length: 20, width: 8, flow: around(382, 780), seed: 101 })
  edge(ctx, path(D.MUZZLE), '#4c1b14', 0, -9, 14, 5, 0.75)
  edge(ctx, path(D.MUZZLE), '#ffd9a8', 7, 4, 8, 3, 0.8)
  D.NOSTRILS.forEach((d) => {
    ctx.fillStyle = '#35100b'
    ctx.fill(path(d))
  })
  ctx.strokeStyle = '#5a241a'
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(334, 748)
  ctx.quadraticCurveTo(384, 762, 436, 746)
  ctx.stroke()

  D.EYES.forEach(([x, y]) => {
    ctx.fillStyle = 'rgba(40,10,6,0.6)'
    ctx.beginPath()
    ctx.ellipse(x, y - 4, 36, 40, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#efdcc4'
    ctx.beginPath()
    ctx.ellipse(x, y, 25, 30, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#1a0905'
    ctx.beginPath()
    ctx.ellipse(x + 1, y + 2, 21, 26, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#fff8e8'
    ctx.beginPath()
    ctx.arc(x + 8, y - 10, 8, 0, Math.PI * 2)
    ctx.arc(x - 8, y + 10, 3.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#2c0d07'
    ctx.lineWidth = 9
    ctx.beginPath()
    ctx.moveTo(x - 34, y - 24)
    ctx.quadraticCurveTo(x, y - (x < 384 ? 52 : 46), x + 34, y - 30)
    ctx.stroke()
  })

  const rnd = random(5)
  ctx.save()
  ctx.clip(path(D.BODY))
  for (let i = 0; i < 90; i += 1) {
    const x = 470 + rnd() * 400
    const y = 345 + rnd() * 190
    const len = 6 + rnd() * 16
    ctx.strokeStyle = `rgba(200,232,240,${0.18 + rnd() * 0.34})`
    ctx.lineWidth = 1.2 + rnd() * 1.8
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x - len * 0.15, y + len)
    ctx.stroke()
  }
  ctx.restore()
}

export function paintShadow(ctx) {
  ctx.save()
  ctx.filter = 'blur(5px)'
  ctx.fillStyle = '#05070b'
  const horn = [
    'M300 410 C230 410 130 380 90 290 C62 225 72 130 128 40 C124 130 140 200 200 250 C250 290 320 300 372 372 Z',
    'M470 410 C540 410 640 380 680 290 C708 225 698 130 642 40 C646 130 630 200 570 250 C520 290 450 300 398 372 Z',
  ]
  horn.forEach((d) => ctx.fill(path(d)))
  D.EARS.forEach((d) => ctx.fill(path(d)))
  ctx.fill(path(D.HEAD))
  ctx.fill(path('M300 560 C200 600 80 700 40 880 C20 960 10 1000 0 1040 L770 1040 C750 940 720 800 640 690 C600 630 540 590 470 560 Z'))
  ctx.fill(path('M318 390 L352 318 L372 372 L390 300 L410 370 L446 322 L452 394 Z'))
  ctx.restore()
  ctx.save()
  ctx.filter = 'blur(2px)'
  ctx.fillStyle = '#ff3b1f'
  ;[[318, 504, 0.35], [452, 502, -0.35]].forEach(([x, y, a]) => {
    ctx.beginPath()
    ctx.ellipse(x, y, 30, 11, a, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.restore()
  const fade = ctx.createLinearGradient(0, 640, 0, 960)
  fade.addColorStop(0, 'rgba(0,0,0,0)')
  fade.addColorStop(1, 'rgba(0,0,0,1)')
  ctx.save()
  ctx.globalCompositeOperation = 'destination-out'
  ctx.fillStyle = fade
  ctx.fillRect(0, 640, 780, 400)
  ctx.restore()
}

export function paintWall(ctx, w, h, lightX, lightY) {
  const rnd = random(17)
  ctx.fillStyle = '#163040'
  ctx.fillRect(0, 0, w, h)
  let x = -20
  let seed = 200
  while (x < w) {
    const board = 80 + rnd() * 60
    const p = new Path2D()
    p.rect(x, -10, board - 5, h + 20)
    brush(ctx, p, {
      base: rnd() > 0.5 ? '#1b3a49' : '#173241',
      tones: ['#27505c', '#0f222f', '#32606a', '#132b3a'],
      box: [x, 0, board, h], count: Math.round((board * h) / 1100), length: 90, width: 7, flow: down, seed, alpha: 0.55,
    })
    ctx.fillStyle = '#07111a'
    ctx.fillRect(x + board - 6, 0, 7, h)
    x += board
    seed += 1
  }
  const glow = ctx.createRadialGradient(lightX, lightY, 20, lightX, lightY, Math.max(w, h) * 0.66)
  glow.addColorStop(0, 'rgba(255,190,80,0.96)')
  glow.addColorStop(0.3, 'rgba(226,128,40,0.66)')
  glow.addColorStop(0.62, 'rgba(120,50,30,0.22)')
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)
  const night = ctx.createLinearGradient(0, 0, w, 0)
  night.addColorStop(0, 'rgba(5,10,18,0.72)')
  night.addColorStop(0.45, 'rgba(5,10,18,0.1)')
  night.addColorStop(1, 'rgba(5,10,18,0.3)')
  ctx.fillStyle = night
  ctx.fillRect(0, 0, w, h)
  const floor = ctx.createLinearGradient(0, h * 0.8, 0, h)
  floor.addColorStop(0, 'rgba(8,8,12,0)')
  floor.addColorStop(1, 'rgba(8,8,12,0.9)')
  ctx.fillStyle = floor
  ctx.fillRect(0, h * 0.8, w, h * 0.2)
}

export function paintRain(ctx, w, h) {
  const rnd = random(33)
  ctx.lineCap = 'round'
  for (let i = 0; i < 230; i += 1) {
    const x = rnd() * w
    const y = rnd() * (h / 2)
    const len = 18 + rnd() * 34
    ctx.strokeStyle = `rgba(190,224,236,${0.14 + rnd() * 0.3})`
    ctx.lineWidth = 0.8 + rnd() * 1.4
    for (const off of [0, h / 2]) {
      ctx.beginPath()
      ctx.moveTo(x, y + off)
      ctx.lineTo(x - len * 0.18, y + off + len)
      ctx.stroke()
    }
  }
}

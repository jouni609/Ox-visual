import { random } from './smooth.js'

export function brush(ctx, path, options) {
  const { base, tones, box, count, length, width, flow, seed, alpha = 0.6 } = options
  const rnd = random(seed)
  const [x, y, w, h] = box
  ctx.save()
  ctx.clip(path)
  if (base) {
    ctx.fillStyle = base
    ctx.fill(path)
  }
  ctx.lineCap = 'round'
  for (let i = 0; i < count; i += 1) {
    const px = x + rnd() * w
    const py = y + rnd() * h
    const angle = flow(px, py) + (rnd() - 0.5) * 0.35
    const len = length * (0.5 + rnd())
    const bend = (rnd() - 0.5) * len * 0.35
    const dx = Math.cos(angle) * len
    const dy = Math.sin(angle) * len
    ctx.strokeStyle = tones[Math.floor(rnd() * tones.length)]
    ctx.globalAlpha = alpha * (0.45 + rnd() * 0.55)
    ctx.lineWidth = width * (0.4 + rnd())
    ctx.beginPath()
    ctx.moveTo(px - dx / 2, py - dy / 2)
    ctx.quadraticCurveTo(px - dy * 0.1 + bend * 0.2, py + dx * 0.1 + bend * 0.2, px + dx / 2, py + dy / 2)
    ctx.stroke()
  }
  ctx.restore()
}

export function edge(ctx, path, color, dx, dy, width, blur = 6, alpha = 1) {
  ctx.save()
  ctx.clip(path)
  ctx.translate(dx, dy)
  ctx.filter = `blur(${blur}px)`
  ctx.globalAlpha = alpha
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.stroke(path)
  ctx.restore()
}

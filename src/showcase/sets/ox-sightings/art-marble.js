const TAU = Math.PI * 2

export function seeded(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function drop(shapes, x, y, r, color) {
  for (const sh of shapes) {
    for (const p of sh.points) {
      const dx = p[0] - x, dy = p[1] - y
      const d2 = dx * dx + dy * dy || 1e-6
      const k = Math.sqrt(1 + (r * r) / d2)
      p[0] = x + dx * k
      p[1] = y + dy * k
    }
  }
  const n = Math.max(48, Math.min(260, Math.round(r * 2.2)))
  shapes.push({
    color,
    points: Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r]),
  })
}

export function comb(shapes, { vertical, at, spacing, strength, reach }) {
  for (const sh of shapes) {
    for (const p of sh.points) {
      const across = vertical ? p[0] : p[1]
      let d = (((across - at) % spacing) + spacing) % spacing
      d = Math.min(d, spacing - d)
      const push = strength * Math.pow(reach / (reach + d), 2)
      if (vertical) p[1] += push
      else p[0] += push
    }
  }
}

export function wave(shapes, { amp, len, phase = 0 }) {
  for (const sh of shapes) for (const p of sh.points) p[0] += amp * Math.sin((p[1] / len) * TAU + phase)
}

export function marble({ seed, width, height, colors, drops, min, max, combs, waves }) {
  const rand = seeded(seed)
  const shapes = []
  for (let i = 0; i < drops; i++) {
    drop(shapes, rand() * width, rand() * height, min + rand() * (max - min), colors[Math.floor(rand() * colors.length)])
  }
  for (const c of combs) comb(shapes, c)
  for (const w of waves) wave(shapes, w)
  return shapes
}

export function paint(ctx, shapes) {
  for (const sh of shapes) {
    ctx.beginPath()
    sh.points.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])))
    ctx.closePath()
    ctx.fillStyle = sh.color
    ctx.fill()
  }
}

export const toPaths = (shapes) =>
  shapes.map((sh) => `<path d="M${sh.points.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z" fill="${sh.color}"/>`).join('')

import { useEffect, useRef, useState } from 'react'
import * as r from './art-runner.js'
import { seeded } from './art-marble.js'
import './finish.css'

const HEIGHT = 720
const OX_SHIFT = -70
const OX_NOSE = 1074 + OX_SHIFT
const RAT_NOSE = 1148
const HUNDREDTH = (RAT_NOSE - OX_NOSE) / 4

function fill(g, d, color, alpha = 1) {
  g.globalAlpha = alpha
  g.fillStyle = color
  g.fill(new Path2D(d))
  g.globalAlpha = 1
}

function stroke(g, d, color, width) {
  g.strokeStyle = color
  g.lineWidth = width
  g.lineCap = 'round'
  g.lineJoin = 'round'
  g.stroke(new Path2D(d))
}

function animal(g) {
  g.save()
  g.translate(OX_SHIFT, 0)
  for (const d of [r.farHind, r.farFront]) fill(g, d, '#4a4640')
  for (const d of r.farHooves) fill(g, d, '#6d685e')
  fill(g, r.hornFar, '#7d766a')
  stroke(g, r.hornFar, '#1d1b19', 5)
  stroke(g, r.tail, '#24211e', 12)
  fill(g, r.tuft, '#24211e')
  for (const d of [r.nearHind, r.nearFront]) fill(g, d, '#262320')
  fill(g, r.body, '#262320')
  g.save()
  g.clip(new Path2D(r.body))
  g.filter = 'blur(14px)'
  for (const d of r.shade) fill(g, d, '#0c0b0a', 0.9)
  for (const d of r.light) fill(g, d, '#b0a89a', 0.62)
  g.filter = 'none'
  fill(g, r.muzzle, '#8f887c')
  g.restore()
  for (const d of r.hooves) fill(g, d, '#96907f')
  for (const d of r.creases) stroke(g, d, '#767066', 4)
  stroke(g, r.jaw, '#767066', 5)
  fill(g, r.nostril, '#0b0a09')
  fill(g, r.mouth, '#0b0a09')
  fill(g, r.eye, '#f1ebdd')
  stroke(g, r.eye, '#0b0a09', 5)
  g.fillStyle = '#0b0a09'
  g.beginPath()
  g.arc(r.pupil.x, r.pupil.y, 11, 0, 7)
  g.fill()
  g.fillStyle = '#fff'
  g.beginPath()
  g.arc(r.pupil.x + 4, r.pupil.y - 4, 3.5, 0, 7)
  g.fill()
  stroke(g, r.brow, '#968f82', 8)
  fill(g, r.ear, '#262320')
  stroke(g, r.ear, '#968f82', 4)
  fill(g, r.earInner, '#968f82')
  fill(g, r.hornNear, '#ded7c6')
  stroke(g, r.hornNear, '#1d1b19', 6)
  for (const d of r.hornRings) stroke(g, d, '#8d867a', 6)
  for (const d of r.breath) fill(g, d, '#f4f0e6', 0.75)
  g.restore()
  stroke(g, r.ratTail, '#1d1a17', 5)
  for (const d of r.ratPaws) fill(g, d, '#1d1a17')
  fill(g, r.rat, '#1d1a17')
  fill(g, r.ratEar, '#1d1a17')
  g.fillStyle = '#fff'
  g.beginPath()
  g.arc(r.ratEye.x, r.ratEye.y, 4, 0, 7)
  g.fill()
}

function develop(canvas) {
  const box = canvas.getBoundingClientRect()
  if (!box.width) return null
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(box.width * ratio)
  canvas.height = Math.round(box.height * ratio)
  const g = canvas.getContext('2d')
  const scale = Math.min(box.height / HEIGHT, box.width / 1160)
  const wide = box.width / scale
  const tall = box.height / scale
  const lift = tall - HEIGHT
  const shift = Math.max(14, wide - 1180 - (wide - 1180) * 0.3)
  g.setTransform(ratio * scale, 0, 0, ratio * scale, 0, 0)

  const rand = seeded(12)
  let y = 0
  while (y < tall) {
    const h = 1 + rand() * rand() * 22
    const depth = y / tall
    const v = Math.round((depth < 0.74 ? 198 - depth * 40 : 118) + (rand() - 0.5) * 62)
    g.fillStyle = `rgb(${v + 4},${v},${v - 8})`
    g.fillRect(0, y, wide, h + 0.6)
    y += h
  }

  g.save()
  g.translate(shift, lift * 0.55)
  g.filter = 'blur(9px)'
  g.fillStyle = 'rgba(20,18,16,.5)'
  for (const [x, w, at] of [[130, 260, 664], [440, 360, 668]]) {
    g.beginPath()
    g.ellipse(x + w / 2, at, w / 2, 9, 0, 0, 7)
    g.fill()
  }
  g.fillStyle = 'rgba(226,219,202,.32)'
  for (const [x, w, at] of [[70, 150, 628], [310, 110, 614], [90, 90, 590]]) {
    g.beginPath()
    g.ellipse(x + w / 2, at, w / 2, 18, 0, 0, 7)
    g.fill()
  }
  g.filter = 'none'
  animal(g)
  g.restore()

  const smear = seeded(40)
  for (let row = 0; row < tall; row += 3) {
    const a = smear()
    g.fillStyle = a > 0.5 ? `rgba(255,250,238,${(a - 0.5) * 0.3})` : `rgba(20,16,12,${a * 0.22})`
    g.fillRect(0, row, wide, 1.2)
  }
  for (let x = 0; x < wide; x += 4) {
    g.fillStyle = `rgba(255,250,238,${smear() * 0.055})`
    g.fillRect(x, 0, 2, tall)
  }

  const line = shift + RAT_NOSE
  g.fillStyle = '#141210'
  g.fillRect(0, 0, wide, 46)
  g.fillStyle = '#ebe5d6'
  g.font = '500 21px "DM Mono", monospace'
  g.textAlign = 'center'
  for (let i = -Math.ceil((wide - line) / HUNDREDTH); line - i * HUNDREDTH > 0; i++) {
    const x = line - i * HUNDREDTH
    const major = i % 4 === 0
    g.fillRect(x - 1, major ? 28 : 36, 2, major ? 18 : 10)
    if (major && x > 40 && x < wide - 40) g.fillText(`12.${String(36 + i).padStart(2, '0')}`, x, 22)
  }
  g.fillRect(line - 1.2, 46, 2.4, tall - 46)

  return { rat: line * scale, ox: (shift + OX_NOSE) * scale }
}

export default function Finish() {
  const canvas = useRef(null)
  const [lines, setLines] = useState({ rat: 0, ox: 0 })

  useEffect(() => {
    let live = true
    const draw = () => {
      if (!live || !canvas.current) return
      const next = develop(canvas.current)
      if (next) setLines(next)
    }
    draw()
    document.fonts.load('500 21px "DM Mono"').then(draw)
    const watch = new ResizeObserver(draw)
    watch.observe(canvas.current)
    return () => {
      live = false
      watch.disconnect()
    }
  }, [])

  return (
    <section className="th-ox-sightings-finish">
      <header className="ox-sightings-pf-head">
        <h1>Photo finish</h1>
        <p>Race 1<br />Across the river<br />Twelve runners</p>
      </header>

      <div className="ox-sightings-pf-strip">
        <canvas ref={canvas} role="img" aria-label="Photo-finish picture: a rat leaps over the line just ahead of a water buffalo's nose" />
        {lines.rat > 0 && (
          <div key={Math.round(lines.rat - lines.ox)} className="ox-sightings-pf-cursor" style={{ left: lines.rat, '--ox-sightings-gap': `${lines.ox - lines.rat}px` }} aria-hidden="true">
            <span className="ox-sightings-pf-tag ox-sightings-pf-first">1 · 12.36</span>
            <span className="ox-sightings-pf-tag ox-sightings-pf-second">2 · 12.40</span>
          </div>
        )}
      </div>

      <footer className="ox-sightings-pf-foot">
        <ol>
          <li><b>1</b><span>Rat</span><i>12.36</i></li>
          <li><b>2</b><span>Ox</span><i>short head</i></li>
          <li><b>3</b><span>Tiger</span><i>3 lengths</i></li>
        </ol>
        <p>SET 10 · DESIGNED BY CLAUDE SONNET 5.5</p>
      </footer>
    </section>
  )
}

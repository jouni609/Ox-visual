import { useLayoutEffect, useMemo, useRef } from 'react'
import { useView } from './useView.js'
import { mouth, paintMouth, paintOx, paintShadow, paintTail, paintTeeth, paintTongue, paintUvula, tailPivot } from './gouache.js'
import './tongue.css'

function Layer({ x, y, w, h, ox = 0, oy = 0, k = 1, draw, className = '', style }) {
  const ref = useRef(null), done = useRef(null)
  const job = useMemo(() => ({ w, h, ox, oy, k, draw }), [w, h, ox, oy, k, draw])
  useLayoutEffect(() => {
    if (done.current === job) return
    done.current = job
    const { w, h, ox, oy, k, draw } = job
    const c = ref.current, dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width = Math.ceil(w * dpr)
    c.height = Math.ceil(h * dpr)
    const g = c.getContext('2d', { willReadFrequently: true })
    g.scale(dpr * k, dpr * k)
    g.translate(-ox, -oy)
    draw(g)
  }, [job])
  return <canvas ref={ref} aria-hidden="true" className={`ox-byword-layer ${className}`} style={{ left: x, top: y, width: w, height: h, ...style }} />
}

const beast = (g) => { paintShadow(g); paintOx(g) }

export default function Tongue() {
  const { w, h, tall } = useView()
  const p = useMemo(() => {
    const z = tall ? w / 500 : h / 900
    const W = w / z, H = h / z, m = mouth(W, H, tall)
    const s = tall ? 0.4 : 0.61
    const tw = m.a * (tall ? 1.8 : 1.72), th = tall ? H * 0.375 : 290
    const ty = tall ? H * 0.535 : 636
    const foot = ty + (tall ? 38 : 50)
    return { z, W, low: ty + (tall ? 250 : 164), m, s, tw, th, tx: m.cx - tw / 2, ty, bx: m.cx - (tall ? 575 : 662) * s, by: foot - 872 * s, back: (g) => paintMouth(g, W, H, m), tongue: (g) => paintTongue(g, tw, th, tall), teeth: (g) => paintTeeth(g, m) }
  }, [w, h, tall])
  const { z, m, s } = p
  const line = (y, bow) => `M${m.cx - p.tw * 0.56} ${y + bow}Q${m.cx} ${y - bow} ${m.cx + p.tw * 0.56} ${y + bow}`

  return (
    <main className="th-ox-byword-tongue">
      <Layer x={0} y={0} w={w} h={h} k={z} draw={p.back} />
      <Layer className="ox-byword-uvula" x={(m.cx - 100 * m.unit) * z} y={(m.cy - m.up * 0.98) * z} w={200 * m.unit * z} h={230 * m.unit * z} ox={-100} oy={-40} k={m.unit * z} draw={paintUvula} />
      <Layer x={0} y={0} w={w} h={h} k={z} draw={p.teeth} />
      <div className="ox-byword-heave">
        <Layer x={p.tx * z} y={p.ty * z} w={p.tw * z} h={p.th * z} k={z} draw={p.tongue} />
        <Layer className="ox-byword-tailwag" x={(p.bx + 940 * s) * z} y={(p.by + 220 * s) * z} w={220 * s * z} h={640 * s * z} ox={940} oy={220} k={s * z} draw={paintTail} style={{ transformOrigin: `${(tailPivot[0] - 940) * s * z}px ${(tailPivot[1] - 220) * s * z}px` }} />
        <Layer x={p.bx * z} y={(p.by - 160 * s) * z} w={1160 * s * z} h={1100 * s * z} oy={-160} k={s * z} draw={beast} />
        <h1 lang="it" className="ox-byword-tonguetitle">
          <svg width={w} height={p.low * z} viewBox={`0 0 ${p.W} ${p.low}`}>
            <path id="ox-byword-line1" d={tall ? line(p.ty + 152, 10) : line(p.ty + 146, 20)} fill="none" />
            <path id="ox-byword-line2" d={line(p.ty + 226, 12)} fill="none" />
            {tall ? (
              <>
                <text textAnchor="middle" fontSize="76"><textPath href="#ox-byword-line1" startOffset="50%">Un bue </textPath></text>
                <text textAnchor="middle" fontSize="66"><textPath href="#ox-byword-line2" startOffset="50%">sulla lingua</textPath></text>
              </>
            ) : <text textAnchor="middle" fontSize="102"><textPath href="#ox-byword-line1" startOffset="50%">Un bue sulla lingua</textPath></text>}
          </svg>
        </h1>
      </div>
      <p lang="it" className="ox-byword-hush">Prima visione</p>
      <p lang="it" className="ox-byword-rating">Vietato ai minori<br />di 14 anni</p>
      <p className="ox-byword-tonguesign">SET 13 · DESIGNED BY <br />CLAUDE OPUS 5.6</p>
    </main>
  )
}

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useView } from './useView.js'
import { buffalo, hull } from './buffalo.js'
import { STAGES, survey } from './river.js'
import './oxbow.css'

export default function Oxbow() {
  const { w, h, tall } = useView()
  const map = useRef(null)
  const [river, setRiver] = useState(null)
  const plan = useMemo(() => {
    const z = tall ? w / 560 : h / 900
    const W = w / z, H = h / z
    const k = tall ? 0.29 : Math.min(0.6, (W - 420) / 1700)
    const x = tall ? 280 - 662 * k : W * 0.555 - 700 * k
    const y = tall ? H * 0.42 - 400 * k : H * 0.45 - 400 * k
    return { z, W, H, k, x, y, beast: hull.map((p) => [p[0] * k + x, p[1] * k + y]) }
  }, [w, h, tall])

  useLayoutEffect(() => {
    const c = map.current, dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width = Math.round(w * dpr)
    c.height = Math.round(h * dpr)
    const g = c.getContext('2d')
    g.scale(plan.z * dpr, plan.z * dpr)
    setRiver(survey(g, plan.W, plan.H, plan.beast))
  }, [plan, w, h])

  const boat = useRef(null), course = useRef(null)
  useEffect(() => {
    if (!river || !boat.current) return
    const total = course.current.getTotalLength()
    const place = (d) => {
      const a = course.current.getPointAtLength(d), b = course.current.getPointAtLength(Math.min(total, d + 5))
      boat.current.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})`)
    }
    const start = total * 0.34
    place(start)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const t0 = performance.now()
    const tick = (t) => { place((start + ((t - t0) / 1000) * 34) % total); frame = requestAnimationFrame(tick) }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [river])

  const box = `0 0 ${plan.W} ${plan.H}`
  return (
    <main className="th-ox-byword-oxbow">
      <canvas ref={map} className="ox-byword-sheet" aria-hidden="true" />
      <svg className="ox-byword-sheet" viewBox={box} aria-hidden="true">
        {river && (
          <>
            <path d={river.d} className="ox-byword-bank" strokeWidth={river.width + 6} />
            <path ref={course} d={river.d} className="ox-byword-water" strokeWidth={river.width} />
            <path d={river.d} className="ox-byword-flow" />
            <g ref={boat}>
              <path className="ox-byword-wake" d="M-14 0L-46-9M-14 0L-46 9" />
              <path className="ox-byword-boat" d="M-15-6H8Q17-4 20 0Q17 4 8 6H-15Z" />
              <rect className="ox-byword-deck" x="-10" y="-3.2" width="15" height="6.4" />
              <rect className="ox-byword-boat" x="-20" y="-5" width="6" height="10" />
            </g>
          </>
        )}
      </svg>
      <svg className="ox-byword-sheet" viewBox={box} aria-hidden="true">
        <defs dangerouslySetInnerHTML={{ __html: buffalo.defs }} />
        <g transform={`translate(${plan.x} ${plan.y}) scale(${plan.k})`}>
          <g dangerouslySetInnerHTML={{ __html: buffalo.tail }} />
          <g className="ox-byword-breathing" dangerouslySetInnerHTML={{ __html: buffalo.body }} />
          <g dangerouslySetInnerHTML={{ __html: buffalo.head }} />
        </g>
      </svg>
      <div className="ox-byword-neat" aria-hidden="true" />
      <header className="ox-byword-key">
        <h1>Oxbow</h1>
        <p className="ox-byword-courses">Former courses of the river</p>
        <ol aria-hidden="true">{STAGES.map((c, i) => <li key={c} style={{ background: c }}>{i + 1}</li>)}</ol>
        <p className="ox-byword-rivsign">SET 13 · DESIGNED BY CLAUDE OPUS 5.6</p>
      </header>
    </main>
  )
}

import { useEffect, useRef } from 'react'
import { useView } from './useView.js'
import { camera, print } from './stereo.js'
import './offox.css'

export default function OffOx() {
  const { w, h, tall } = useView()
  const left = useRef(null), right = useRef(null), ghost = useRef(null)
  const side = tall ? 24 : Math.max(74, w * 0.058)
  const gap = tall ? 0 : 16
  const pw = tall ? w - side * 2 : Math.min((w - side * 2 - gap) / 2, (h - 262) * 1.12)
  const ph = tall ? Math.min(pw * 0.86, (h - 304) / 2) : Math.min(pw / 1.02, h - 262)
  const at = (v) => 0.5 + ((v - 0.5) * ph) / pw

  useEffect(() => {
    const cam = camera()
    if (!cam) return
    let timer
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const t0 = performance.now()
    const develop = () => {
      if (!calm && !cam.ready() && performance.now() - t0 < 900) { timer = setTimeout(develop, 60); return }
      if (!cam.open()) return
      cam.speed()
      const quick = cam.speed() < 14
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const k = quick ? Math.min(dpr, 1.5) : 0.72
      const sheets = [[left.current, -0.16, 1, 71], [right.current, 0.16, 0, 977]]
      const shoot = (el, eye, mate, seed, part) => {
        const rw = Math.round(pw * k), rh = Math.round(ph * k)
        el.width = Math.round(pw * dpr)
        el.height = Math.round(ph * dpr)
        print(el, cam.expose(rw, rh, eye, mate, part), rw, rh, seed)
        el.dataset.done = 'yes'
      }
      if (!left.current || !right.current) return
      for (const sheet of sheets) shoot(...sheet)
      if (calm) cam.close()
      else timer = setTimeout(() => { if (ghost.current) shoot(ghost.current, 0.16, 1, 977, 0.54); cam.close() }, 400)
    }
    timer = setTimeout(develop, 0)
    return () => { clearTimeout(timer); cam.close() }
  }, [pw, ph])

  const plate = { width: pw, height: ph }
  return (
    <main className="th-ox-byword-offox" style={{ '--side': `${side}px` }}>
      <div className="ox-byword-pair" style={{ gap }}>
        <figure style={{ width: pw }}>
          <div className="ox-byword-plate" style={plate} aria-hidden="true">
            <canvas ref={left} />
          </div>
          <figcaption><span style={{ left: `${at(0.27) * 100}%` }}>Buck</span><span style={{ left: `${at(0.69) * 100}%` }}>Bright</span></figcaption>
        </figure>
        <figure style={{ width: pw }}>
          <div className="ox-byword-plate" style={plate} aria-hidden="true">
            <canvas ref={right} />
            <canvas ref={ghost} className="ox-byword-ghost" />
          </div>
          <figcaption><span style={{ left: `${at(0.67) * 100}%` }}>Bright</span></figcaption>
        </figure>
      </div>
      <h1 className="ox-byword-offtitle">The Off Ox</h1>
      <p className="ox-byword-offsign">SET 13 · DESIGNED BY CLAUDE OPUS 5.6</p>
      <p className="ox-byword-offkind">Stereoscopic View</p>
    </main>
  )
}

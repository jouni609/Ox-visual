import { useEffect, useRef } from 'react'
import { useView } from './useView.js'
import { STEP, bull } from './bull.js'
import './bullseye.css'

const RINGS = Array.from({ length: 64 }, (_, i) => 64 - i)
const HOLES = [[-452, 118], [-586, -156], [-396, 352], [178, -566], [-60, -520]]

export default function Bullseye() {
  const { w, h, tall } = useView()
  const look = useRef(null)
  const s = tall ? Math.min(w * 0.00076, h * 0.0004) : Math.min(h * 0.00079, w * 0.00054)
  const x = tall ? w * 0.5 - 190 * s : w * 0.6 - 60 * s
  const y = tall ? h * 0.47 : h * 0.505
  const r = tall ? 860 : 730
  const arc = tall ? `M${-r * 0.8} ${-r * 0.6}A${r} ${r} 0 0 1 ${r * 0.72} ${-r * 0.694}` : `M${-r * 0.62} ${r * 0.785}A${r} ${r} 0 0 1 ${-r * 0.55} ${-r * 0.835}`

  useEffect(() => {
    const g = look.current
    const on = (e) => {
      const dx = (e.clientX - x) / w, dy = (e.clientY - y) / h
      g.style.transform = `translate(${Math.max(-1, Math.min(1, dx * 1.6)) * 11}px, ${Math.max(-1, Math.min(1, dy * 1.6)) * 7}px)`
    }
    window.addEventListener('pointermove', on)
    return () => window.removeEventListener('pointermove', on)
  }, [x, y, w, h])

  return (
    <main className="th-ox-byword-bullseye">
      <svg className="ox-byword-target" style={{ left: x, top: y, width: 100 * s, height: 100 * s }} viewBox="0 0 100 100" aria-hidden="true">
        {RINGS.map((k) => <circle key={k} r={STEP * k} className={k % 2 ? 'ox-byword-gold' : 'ox-byword-white'} />)}
        {HOLES.map(([a, b]) => <circle key={a} cx={a} cy={b} r="13" className="ox-byword-hole" />)}
        <g dangerouslySetInnerHTML={{ __html: bull }} />
        <circle r="46" className="ox-byword-iris" />
        <g ref={look} className="ox-byword-look">
          <g className="ox-byword-glance">
            <ellipse rx="25" ry="16" className="ox-byword-pupil" />
            <circle cx="-9" cy="-7" r="6" className="ox-byword-glint" />
          </g>
        </g>
        <clipPath id="ox-byword-socket"><circle r="47" /></clipPath>
        <g clipPath="url(#ox-byword-socket)">
          <path className="ox-byword-lid ox-byword-lid-top" d="M-49-49H49V0Q0 14-49 0Z" />
          <path className="ox-byword-lid ox-byword-lid-low" d="M-49 49H49V0Q0 14-49 0Z" />
        </g>
        <circle r="48" className="ox-byword-rim" />
      </svg>
      <h1 className="ox-byword-bulltitle">
        <svg style={{ left: x, top: y, width: 100 * s, height: 100 * s }} viewBox="0 0 100 100">
          <path id="ox-byword-arc" d={arc} fill="none" />
          <text className={tall ? 'ox-byword-arc-tall' : 'ox-byword-arc-wide'} textAnchor="middle"><textPath href="#ox-byword-arc" startOffset={tall ? '56.5%' : '50%'}>Bull’s-Eye</textPath></text>
        </svg>
      </h1>
      <p className="ox-byword-bullsign">SET 13 · DESIGNED BY CLAUDE OPUS 5.6</p>
    </main>
  )
}

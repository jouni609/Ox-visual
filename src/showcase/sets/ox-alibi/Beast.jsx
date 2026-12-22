import { useEffect, useRef } from 'react'
import { paintOx, paintRain, paintShadow, paintWall } from './beastArt.js'
import './beast.css'

function Flame({ x, y, s, delay }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="ox-alibi-beast-flame" style={{ animationDelay: delay }}>
        <path d="M0 8 C-34 -6 -30 -44 -8 -66 C-10 -42 4 -40 2 -62 C0 -84 12 -100 26 -112 C18 -84 44 -64 36 -34 C32 -10 18 6 0 8Z" fill="#e8501c" />
        <path d="M2 4 C-18 -6 -16 -28 -2 -42 C0 -26 10 -28 10 -48 C24 -34 30 -16 20 -4 C15 3 8 6 2 4Z" fill="#ffc43a" />
        <path d="M4 2 C-6 -4 -4 -16 6 -24 C8 -14 16 -12 14 -4 C12 1 8 3 4 2Z" fill="#fff0b8" />
      </g>
    </g>
  )
}

function Mob({ side }) {
  return (
    <svg className={`ox-alibi-beast-mob ox-alibi-beast-mob-${side}`} viewBox="0 0 360 340" aria-hidden="true">
      <g stroke="#d9822e" strokeWidth="2.5" strokeOpacity="0.75" paintOrder="stroke">
      {side === 'left' ? (
        <>
          <path d="M214 340 L206 60 L218 58 L228 340Z" fill="#06090e" />
          <path d="M178 40 C176 90 192 108 212 110 C236 108 250 90 248 40 L238 40 C238 76 230 92 218 96 L218 30 L208 30 L208 96 C196 92 188 76 188 40Z" fill="#06090e" />
          <path d="M108 340 L84 150 L104 146 L134 340Z" fill="#06090e" />
          <Flame x={90} y={146} s={1.05} delay="0s" />
          <path d="M-10 340 L-10 252 C8 244 16 232 14 218 C-6 208 2 174 34 170 C40 160 70 158 84 172 L102 176 L84 184 C90 200 84 218 68 224 C70 240 96 244 112 262 C134 284 142 310 146 340Z" fill="#06090e" />
          <path d="M92 262 C86 236 88 218 92 208 C104 206 112 214 110 224 C112 238 118 252 130 268Z" fill="#06090e" />
          <path d="M150 340 C156 312 168 296 186 292 C172 280 172 252 196 244 C190 236 200 228 216 230 C236 232 244 244 238 252 C254 260 250 286 236 292 C262 300 278 318 284 340Z" fill="#06090e" />
        </>
      ) : (
        <>
          <path d="M248 340 L268 120 L286 122 L276 340Z" fill="#06090e" />
          <Flame x={276} y={122} s={1.15} delay="-0.7s" />
          <path d="M180 340 C186 300 204 282 230 278 C214 262 216 232 240 224 C236 212 252 206 272 208 C300 210 312 226 300 236 C316 250 308 272 292 280 C326 286 356 308 370 340Z" fill="#06090e" />
          <path d="M250 290 C252 268 258 250 262 236 C274 232 284 240 282 250 C282 266 280 282 284 296Z" fill="#06090e" />
        </>
      )}
      </g>
    </svg>
  )
}

export default function Beast() {
  const wall = useRef(null)
  const shadow = useRef(null)
  const ox = useRef(null)
  const rain = useRef(null)
  const stage = useRef(null)
  const root = useRef(null)

  useEffect(() => {
    paintOx(ox.current.getContext('2d'))
    const s = shadow.current.getContext('2d')
    paintShadow(s)
    let frame = 0
    const draw = () => {
      const box = root.current.getBoundingClientRect()
      const at = stage.current.getBoundingClientRect()
      const w = Math.max(1, Math.round(box.width))
      const h = Math.max(1, Math.round(box.height))
      wall.current.width = w
      wall.current.height = h
      paintWall(wall.current.getContext('2d'), w, h, at.left - box.left + at.width * 0.52, at.top - box.top + at.height * 0.62)
      rain.current.width = w
      rain.current.height = h * 2
      paintRain(rain.current.getContext('2d'), w, h * 2)
    }
    draw()
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    })
    observer.observe(root.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="th-ox-alibi-beast" ref={root}>
      <canvas className="ox-alibi-beast-wall" ref={wall} aria-hidden="true" />
      <div className="ox-alibi-beast-stage" ref={stage} aria-hidden="true">
        <canvas className="ox-alibi-beast-shadow" ref={shadow} width="780" height="1040" />
        <canvas className="ox-alibi-beast-ox" ref={ox} width="1000" height="1000" />
        <svg className="ox-alibi-beast-ox" viewBox="0 0 1000 1000">
          {[[316, 506], [450, 504]].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y - 31})`}>
              <g className="ox-alibi-beast-lid">
                <path d="M-27 0 C-27 -8 27 -8 27 0 L27 34 C27 76 -27 76 -27 34Z" fill="#7d2a18" />
                <path d="M-25 56 C-10 66 10 66 25 56" stroke="#2c0d07" strokeWidth="7" fill="none" strokeLinecap="round" />
              </g>
            </g>
          ))}
          <g transform="translate(384 772)">
            <path className="ox-alibi-beast-drip" d="M0 0 C6 10 9 16 9 21 C9 33 -9 33 -9 21 C-9 16 -6 10 0 0Z" fill="#cfeef8" />
          </g>
        </svg>
      </div>
      <Mob side="left" />
      <Mob side="right" />
      <div className="ox-alibi-beast-rain" aria-hidden="true">
        <canvas ref={rain} />
      </div>
      <p className="ox-alibi-beast-slug">A Nightjar Picture · SET 14 · DESIGNED BY CLAUDE SONNET 5.6</p>
      <header className="ox-alibi-beast-copy">
        <p className="ox-alibi-beast-shout">Nobody has seen it!</p>
        <h1>
          <span className="ox-alibi-beast-small">The</span>
          <span className="ox-alibi-beast-big">Beast</span>
          <span className="ox-alibi-beast-of">of Hollow Combe</span>
        </h1>
        <p className="ox-alibi-beast-cast">Doreen Palfrey · Clive Ashdown · Old Mrs Tucker</p>
        <p className="ox-alibi-beast-cert">Cert. <b>X</b></p>
      </header>
    </div>
  )
}

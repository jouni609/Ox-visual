import { useState } from 'react'
import { motion } from 'framer-motion'
import './coo.css'

function Daisy() {
  return <svg viewBox="-50 -50 100 100" aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} rx="14" ry="25" cy="-23" transform={`rotate(${i * 45})`} fill="#fff9e6"/>)}
    <circle r="19" fill="#ffce39" stroke="currentColor" strokeWidth="4"/>
  </svg>
}

function CooFace({ brushed }) {
  return <svg viewBox="0 0 720 580" role="img" aria-label="Red Highland cow with ivory horns and a thick, wavy fringe">
    <g fill="#4a1720">
      <path d="M127 318q4 33 27 37-23 4-27 37-4-33-27-37 23-4 27-37M580 22q3 27 20 30-17 3-20 30-3-27-20-30 17-3 20-30"/>
      <path fill="#fff9e6" d="M594 380q6 47 37 52-31 6-37 53-5-47-37-53 32-5 37-52M157 47q3 25 19 29-16 3-19 28-3-25-19-28 16-4 19-29"/>
    </g>
    <g stroke="#491720" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round">
      {[0,1].map(side => <g key={side} transform={side ? 'translate(720 0) scale(-1 1)' : undefined}>
        <path fill="#fff6d7" d="M265 139C180 145 94 135 36 42Q28 34 29 54C36 150 102 221 247 215Z"/>
        <path fill="#eaba89" stroke="none" d="M56 133Q124 202 225 180L222 211Q112 211 56 133"/>
        <path fill="#491720" d="M48 124Q25 78 29 42L88 103Q58 103 48 124"/>
        <path fill="#d94a1e" d="M248 219Q173 175 89 224Q90 252 127 268L113 272Q155 312 226 271Z"/>
        <path fill="#ff9c91" strokeWidth="6" d="M215 237Q161 213 121 234Q161 279 215 250"/>
      </g>)}
      <path fill="#e45820" d="M224 174Q355 82 495 181L533 284 514 272Q541 324 517 382L506 360Q505 418 458 451L456 433 413 514Q359 564 302 515L260 435 256 450Q214 429 206 349L195 374Q182 321 207 266L186 281Z"/>
      <path fill="#ff8335" stroke="none" d="M244 262Q361 208 470 267L477 354 456 337Q446 392 401 432L308 438 262 365 250 380Z"/>
      {[288,432].map(x => <g key={x}>
        <ellipse cx={x} cy="301" rx="15" ry="21" fill="#391520"/>
        <circle cx={x+4} cy="294" r="6" stroke="none" fill="white"/>
        <ellipse cx={x} cy="348" rx="24" ry="11" stroke="none" fill="#ffad85"/>
      </g>)}
      <path fill="#ffb5a2" d="M244 446C246 377 303 383 360 391C417 383 474 377 476 446C478 494 416 508 360 508S242 494 244 446Z"/>
      <path fill="#491720" d="M287 456C263 423 309 409 316 449Q295 434 287 456M433 456C457 423 411 409 404 449Q425 434 433 456Z"/>
      <path fill="none" strokeWidth="6" d="M344 475Q360 488 376 475M225 317l4-21M493 334l-5-27"/>
      <motion.g animate={{ scaleY: brushed ? .64 : 1, rotate: brushed ? -4 : 0 }} style={{ originY: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 11 }}>
        <path fill="#ff7427" d="M183 254Q169 193 231 136L210 133Q258 89 316 102Q290 81 265 84Q312 50 358 83Q392 39 445 70Q411 73 399 94Q476 78 518 160L501 152Q550 215 524 279L501 239Q499 299 445 326L453 280Q437 312 395 322L406 275Q383 333 319 357Q337 323 332 278Q299 325 258 334Q270 310 267 270Q246 303 212 309Q224 270 213 220Z"/>
        <path fill="none" strokeWidth="6" d="M267 270Q258 230 281 194M332 278Q321 232 348 177M406 275Q416 246 399 216M453 280Q460 229 438 182M231 178l17-19"/>
        <path fill="none" stroke="#ffb956" strokeWidth="13" d="M289 150q17-13 39-14M367 125q35-9 58 6M460 149l7 8"/>
      </motion.g>
    </g>
  </svg>
}

export default function Coo() {
  const [brushed, setBrushed] = useState(false)
  return <main className="th-ox-hide-coo">
    <header><div><Daisy/> Coo Club</div><small>SET 39 · DESIGNED BY GPT 6.3 ASTRA</small></header>
    <section>
      <article>
        <h1>Hairy<br/> Coo</h1>
        <p>Meet the Highland cow. A long, rain-shedding coat, a woolly underlayer and a fringe with a mind of its own.</p>
        <button onClick={() => setBrushed(!brushed)}>
          <svg width="30" height="24" viewBox="0 0 30 24" aria-hidden="true"><path stroke="currentColor" strokeWidth="3" strokeLinecap="round" d="M2 19V5H28V19M7 6V16M12 6V16M17 6V16M22 6V16"/></svg>
          {brushed ? 'Mess it up' : 'Brush my fringe'}
        </button>
      </article>
      <figure><CooFace brushed={brushed}/><aside><Daisy/></aside></figure>
    </section>
  </main>
}

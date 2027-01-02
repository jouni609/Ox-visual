import { useState } from 'react'
import { motion } from 'framer-motion'
import './pool.css'

export default function Pool() {
  const [rain, setRain] = useState(false)
  return <main className="th-ox-hide-pool">
    <header>
      <span>SET 39 · DESIGNED BY GPT 6.3 ASTRA</span>
      <button aria-pressed={rain} onClick={() => setRain(!rain)}>
        <svg viewBox="0 0 32 32" width="25" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" d="M7 20C0 18 2 9 9 10C10 0 25 2 24 11C31 10 34 19 26 20ZM11 23L8 30M18 23L15 30M25 23L22 30"/></svg>
        {rain ? 'Clear skies' : 'Let it rain'}
      </button>
    </header>
    <h1>Still Water</h1>
    <p>In the heat of the day, a water buffalo settles into the shallows to cool its skin.</p>
    <svg className="ox-hide-pond" viewBox="0 0 960 460" role="img" aria-label="Slate blue water buffalo bathing among lily pads">
      <defs>
        <linearGradient id="ox-hide-wet" x2="0" y2="1">
          <stop stopColor="#537db2"/><stop offset="1" stopColor="#142c5c"/>
        </linearGradient>
      </defs>
      <path fill="#356392" d="M113 294Q251 163 454 242Q658 141 836 294Z"/>
      <path fill="#679fbe" d="M152 265Q242 187 379 235Q235 218 152 265M626 219Q712 195 793 261Q707 213 626 219"/>
      <ellipse cx="480" cy="317" rx="340" ry="38" fill="#1482aa" opacity=".51"/>
      <motion.g animate={{ y:[0,7,0] }} transition={{ duration:6, repeat:Infinity }}>
        {[0,1].map(side => <g key={side} transform={side ? 'translate(960) scale(-1 1)' : undefined}>
          <path fill="#112855" d="M405 115Q202 202 103 29Q118 223 412 172Z"/>
          <path fill="#3c5989" d="M385 121Q196 186 112 50Q194 206 385 131Z"/>
          {Array.from({ length: 10 },(_,i) => <path key={i} d="M0 0q-10 15-3 33" stroke="#688db1" strokeWidth="3" fill="none" transform={`translate(${203+i*17} ${133+12*Math.sin(i*.4)}) rotate(${24-i*4})`}/>)}
          <path fill="#1e396b" d="M402 174Q323 150 248 220Q330 253 402 193Z"/>
          <path fill="#7793b9" d="M374 186Q321 180 272 217Q330 215 374 186"/>
        </g>)}
        <path fill="url(#ox-hide-wet)" d="M364 132Q406 76 480 92Q569 83 596 132L581 183 601 207 571 248 544 312Q480 366 416 312L389 248 359 207 379 183Z"/>
        <path fill="#182956" d="M391 136Q427 68 471 89L459 77Q530 79 560 136Q509 112 480 146L488 122Q466 148 433 151L444 129Z"/>
        {[0,1].map(side => <g key={side} transform={side ? 'translate(960) scale(-1 1)' : undefined}>
          <path fill="#0c1a42" d="M374 194Q409 175 437 213Q390 229 374 194"/>
          <circle cx="404" cy="203" r="10" fill="#ffb057"/><circle cx="404" cy="203" r="7" fill="#121837"/><circle cx="408" cy="200" r="3" fill="white"/>
          <path fill="#78afd0" d="M388 178Q424 154 445 205Q414 173 388 178M397 222L433 231 440 262Z"/>
        </g>)}
        <path fill="#102045" d="M406 305Q407 261 451 267L480 273 509 267Q553 261 554 305Q547 344 480 340Q413 344 406 305"/>
        <path fill="#547baa" d="M415 306Q414 267 467 281L480 304 493 281Q546 267 545 306L524 296 497 312H463L436 296Z"/>
        <path fill="#08162f" d="M426 306Q423 276 460 302L443 313ZM534 306Q537 276 500 302L517 313Z"/>
      </motion.g>
      {[0,1,2].map(i => <motion.ellipse key={i} cx="480" cy="340" rx="245" ry="32" fill="none" stroke="#cdfbff" strokeWidth="3" animate={{ scale:[.5,1.8],opacity:[0,1,0] }} transition={{duration:6,delay:i*2,repeat:Infinity}}/>)}
      <path fill="#dbffff" d="M42 300L357 295 263 303ZM377 337L462 331 600 335 525 341ZM641 317L848 313 926 318Z"/>
      {[[170,382,1],[782,404,.84],[900,267,.6],[82,245,.47]].map(([x,y,s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
        <path fill="#007c81" d="M0 0L70-14C16-42-125-17-76 9S134 17 89-1Z"/>
        <path fill="#ff97ba" d="M0 1Q-32-2-36-25L-12-17 0-44 12-17 36-25Q32-2 0 1"/>
        <path fill="#ffe2e2" d="M0 1L-14-27 0-17 14-27Z"/>
      </g>)}
    </svg>
    {rain && <div className="ox-hide-rain" aria-hidden="true">{Array.from({length:80}, (_,i) => <motion.i key={i} style={{left:(i*37%100)+'%'}} animate={{y:['-4vh','104vh']}} transition={{ease:'linear',duration:1+i%4*.13,delay:-i*.71,repeat:Infinity}}/>)}</div>}
  </main>
}

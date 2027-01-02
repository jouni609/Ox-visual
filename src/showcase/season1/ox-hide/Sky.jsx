import { motion } from 'framer-motion'
import './sky.css'

export default function Sky() {
  return <main className="th-ox-hide-sky">
    <svg viewBox="0 0 800 720" role="img" aria-label="Celestial bull leaping left with two golden horns and four outstretched legs">
      <defs>
        <linearGradient id="ox-hide-stars" x1="0" x2=".4" y2="1">
          <stop stopColor="#f4daff"/><stop offset="1" stopColor="#9579ee"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="#cfb4ff">
        <circle cx="400" cy="360" r="308" opacity=".45"/>
        <circle cx="400" cy="360" r="286" strokeDasharray="1 9" strokeWidth="9"/>
        <motion.g animate={{rotate:360}} transition={{duration:120,repeat:Infinity,ease:'linear'}}>
          <ellipse cx="400" cy="360" rx="340" ry="206" transform="rotate(-35 400 360)"/>
          <circle cx="679" cy="165" r="11" fill="var(--gold)"/>
        </motion.g>
      </g>
      {Array.from({length:65},(_,i) => <circle key={i} cx={(i*617)%770+15} cy={(i*i*73)%690+14} r={1+i%3} fill="#f3d9ff" opacity=".65"/>)}
      <g stroke="var(--void)" strokeWidth="5" strokeLinejoin="round">
        <path fill="#8762cc" d="M321 390L277 473 178 477 106 544 140 550 204 517 326 508 394 393M468 300L551 364 618 368 700 457 739 463 680 381 638 316 570 278Z"/>
        <path fill="none" stroke="#d4abff" strokeWidth="12" d="M557 225C627 182 630 67 716 117S716 224 689 190"/>
        <path fill="#efb9ff" d="M705 198Q641 211 671 140Q677 173 705 198"/>
        <path fill="url(#ox-hide-stars)" d="M185 293Q221 196 321 210Q365 219 421 214L522 187Q607 171 620 248L660 266 717 267 762 306 719 311 695 299 630 326 556 303 494 332Q436 404 355 404Q304 457 247 452L164 432 91 478 43 471 146 386 234 399Z"/>
        <path fill="var(--gold)" d="M43 471L77 443 91 478ZM106 544L133 518 144 550ZM717 267L762 306 719 311 706 303ZM686 440L709 420 739 463 700 457Z"/>
        <path fill="#7651bd" stroke="none" d="M270 407Q357 390 381 286Q398 339 362 379Q446 344 463 274L461 313Q498 241 555 224Q518 288 565 299L491 329Q417 403 352 401L305 433ZM334 219L423 224 367 251Z"/>
        <path fill="#fce4ff" d="M175 294L117 264Q134 309 169 313L151 353 169 427 229 438 274 378 300 337Q339 342 359 302L290 310 267 261 219 248Z"/>
        <path fill="var(--gold)" d="M193 288Q111 291 84 163Q122 233 215 242ZM249 256Q318 210 267 109Q277 201 219 226Z"/>
        <path fill="#9d78db" d="M171 298Q201 227 277 261L298 306 248 286 214 307 218 283Z"/>
        <path fill="var(--void)" d="M165 327L193 345 174 344ZM227 345L267 333 242 352ZM168 384L226 392 236 422 212 443 161 429 149 409Z"/>
        <path fill="var(--gold)" stroke="none" d="M161 409Q174 389 181 412ZM196 416Q214 396 220 419ZM207 307L210 329 223 335 207 339 199 361 197 338 185 332 201 329Z"/>
      </g>
      {[[90,333],[550,485],[417,118],[352,594],[689,370]].map(([x,y],i) => <g key={x} transform={`translate(${x} ${y})`}>
        <motion.path animate={{scale:[.66,1.3,.66]}} transition={{duration:3+i,repeat:Infinity}} fill="var(--gold)" d="M0-29Q2-2 19 0Q2 2 0 29Q-2 2-19 0Q-2-2 0-29"/>
      </g>)}
    </svg>
    <article>
      <div>Ⅱ &nbsp; / &nbsp; THE ZODIAC</div>
      <h1>Taurus</h1>
      <h2>The Bull</h2>
      <p>In Greek myth, Zeus took the shape of a white bull and carried Europa across the sea to Crete. In the night sky, Aldebaran marks the bull’s fiery eye.</p>
      <small>SET 39 · DESIGNED BY GPT 6.3 ASTRA</small>
    </article>
  </main>
}

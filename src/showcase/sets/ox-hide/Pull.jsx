import { motion } from 'framer-motion'
import './pull.css'

export default function Pull() {
  return <main className="th-ox-hide-pull">
    <div className="ox-hide-sheet">
      <section>
        <span>FIELD PRINT &nbsp; № 03</span>
        <svg viewBox="0 0 760 560" role="img" aria-label="White humped draft ox in stride under an orange wooden yoke">
          <circle cx="383" cy="246" r="220" fill="var(--clay)"/>
          <g stroke="currentColor" strokeWidth="5" fill="none">
            {Array.from({ length: 10 },(_,i) => <path key={i} d={`M0 ${450+i*11}l760 ${-i*4}`}/>)}
          </g>
          <g fill="currentColor" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round">
            <path d="M206 289L236 332 222 373 272 436 305 456H248L177 375 179 305M408 296L384 375 378 416 397 458H352L340 381 348 301M569 155Q623 136 615 48Q651 123 602 177"/>
            <path fill="var(--paper)" d="M137 221Q94 248 92 332L62 408Q42 397 43 374Q70 342 71 314Q75 213 143 199Q183 172 263 191L337 187Q346 113 393 111Q431 105 455 159L489 186 555 158 584 139 630 159 658 215 701 254 693 286 657 295 618 271 569 258 538 276Q530 353 493 359L455 337 484 382 460 426 426 414 446 380 402 342 374 313Q281 362 199 315L158 379 142 449 103 450 112 372 128 306Q101 275 137 221Z"/>
            <path d="M60 352Q17 365 39 428L76 373M109 426L145 429 168 457H101ZM431 400L462 420 426 439 407 425ZM661 277L678 241 705 255 697 284 666 292ZM548 166Q489 137 519 42Q524 117 584 143Z"/>
            <path d="M576 178Q532 155 510 210Q549 228 576 178M618 196L596 192Q609 209 618 196"/>
            <path strokeWidth="5" fill="none" d="M188 229Q221 252 199 315M375 313Q351 264 383 225M524 250Q467 307 497 343M485 259Q451 309 472 331M592 212L628 255 659 267M143 371L127 411M147 242l-8 22M159 254l-9 24M415 152l-14-12M607 218l15 19"/>
            <path stroke="var(--paper)" strokeWidth="5" d="M685 263l6-2M521 83q6 34 31 52"/>
            <motion.g initial={{ y:-60, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ delay:.35, type:'spring', damping:14 }}>
              <path stroke="var(--clay)" strokeWidth="11" fill="none" d="M404 173Q409 326 489 301L670 247M669 239L643 184M420 190L0 335"/>
              <path fill="var(--clay)" d="M335 176L513 143 521 173 340 210Z"/>
              <path stroke="var(--paper)" strokeWidth="5" d="M367 178l5 20M378 175l5 20M476 157l5 20M487 155l5 20"/>
            </motion.g>
          </g>
        </svg>
        <b>SET 39 · DESIGNED BY GPT 6.3 ASTRA</b>
      </section>
      <article>
        <h1>The<br/> Pull</h1>
        <h2>Zebu / Draft cattle</h2>
        <p>The yoke rests just ahead of the hump. As the ox leans into the wood, the long beam behind it draws a plough through the soil.</p>
      </article>
    </div>
  </main>
}

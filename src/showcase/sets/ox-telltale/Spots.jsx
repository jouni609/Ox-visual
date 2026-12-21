import './spots.css'

const flock = [[475,175,.93,-24],[580,69,.67,24],[682,137,.42,12],[720,-52,.88,-19],[470,-64,.48,-26],[311,-50,.3,22]]

function Daisy() {
  return (
    <g transform="translate(-2 -39)">
      {[0,60,120].map(a => <ellipse key={a} rx="6" ry="17" fill="#fff9e6" transform={`rotate(${a})`} />)}
      <circle r="6" fill="#ffb63d" />
    </g>
  )
}

export default function Spots() {
  return (
    <main className="th-ox-telltale-spots">
      <svg className="ox-telltale-hills" aria-hidden="true" viewBox="0 0 1440 330" preserveAspectRatio="xMidYMin slice">
        <path fill="#90be48" d="M0 16Q530 147 792 94T1440 26V330H0Z"/>
        <path fill="#148466" d="M0 138Q480 4 967 133T1440 86V330H0Z"/>
        <path fill="#155944" d="M0 265Q920 98 1440 243V330H0Z"/>
        {Array.from({ length: 68 }, (_,i) => <g key={i} transform={`translate(${i*211%1460} ${151+i*107%170}) rotate(${i*47%48-20}) scale(${.55+i%5*.19})`}>
          <path d="M0 0L-3 -41L6 -11L17 -30L8 0Z" fill="#b5d553"/>
          {i%3===0 && <Daisy/>}
        </g>)}
      </svg>
      <header className="ox-telltale-jacket">
        <h1>{['Runaway','Spots'].map(word => <span key={word}>{[...word].map((c,i) => <b key={i} style={{transform: `translateY(${i%2*.055}em) rotate(${[-7,6,-3,3,7,-4,8][i]}deg)`}}>{c}</b>)}</span>)}</h1>
        <p>by Polly Pippin</p>
      </header>
      <svg aria-hidden="true" className="ox-telltale-meadow" viewBox="0 0 800 600">
        <ellipse cx="433" cy="568" rx="326" ry="35" fill="#194837" opacity=".55"/>
        <defs>
          <clipPath id="ox-telltale-hide">
            <path d="M140 183Q127 92 197 84L189 66L222 78L229 58L247 78Q293 65 323 112L400 145L392 205Q358 230 303 208L285 224Q386 237 513 223L610 211Q687 218 699 288Q709 333 672 406L691 459L681 477L690 551L685 577L637 576L639 548L631 474L582 411Q542 432 510 430Q428 476 321 451L267 449L252 492L240 549L235 577L178 575L194 543L200 478L187 431Q113 400 124 302Z" fill="#181820" />
          </clipPath>
        </defs>
        <path d="M207 397L277 410L300 482L335 512L309 547L264 513L242 478ZM522 397L628 398L609 463L593 485L565 496L531 535L520 551L471 551L488 525L564 454Z" fill="#b9ccdc" />
        <path d="M310 494L343 516L327 540L315 530L322 546L301 553L283 522ZM494 517L534 533L524 553L485 555L491 542L480 555L465 553Z" fill="#212036" />
        <path d="M468 411Q463 462 496 469Q498 504 512 497L515 477L541 475Q549 504 560 492L560 466Q595 445 587 406Z" fill="#ff878b" />
        <path d="M658 235Q762 285 733 400Q728 423 741 452" fill="none" stroke="#212036" strokeWidth="8"/>
        <path d="M733 424Q708 460 757 497L752 473L767 487Q760 442 733 424" fill="#212036" />
        <path d="M258 102Q320 98 344 36Q349 111 282 130" fill="#fff9e6" stroke="#212036" strokeWidth="4"/>
        <path d="M277 91Q336 40 400 84Q358 121 311 111" fill="#212036" />
        <path d="M319 94L379 82L350 94Z" fill="#ff878b" />
        <path d="M140 183Q127 92 197 84L189 66L222 78L229 58L247 78Q293 65 323 112L400 145L392 205Q358 230 303 208L285 224Q386 237 513 223L610 211Q687 218 699 288Q709 333 672 406L691 459L681 477L690 551L685 577L637 576L639 548L631 474L582 411Q542 432 510 430Q428 476 321 451L267 449L252 492L240 549L235 577L178 575L194 543L200 478L187 431Q113 400 124 302Z" fill="#fff9e6" stroke="#212036" strokeWidth="4"/>
        <g clipPath="url(#ox-telltale-hide)">
          <path d="M106 231Q199 254 192 306T246 391L225 475L91 449ZM340 486Q320 446 355 409C411 358 461 461 521 388Q582 370 561 462ZM587 201C541 270 658 267 624 322Q585 380 712 372L729 212ZM658 459Q680 430 710 456L706 496L662 499Z" fill="#212036" />
          <path d="M120 189Q180 258 238 241Q274 234 284 211L306 209L286 229Q235 295 129 248Z" fill="#b9ccdc" />
          <path d="M126 191C145 156 192 183 211 116Q224 78 288 66L117 35Z" fill="#212036" />
          <path d="M233 128C265 86 319 120 293 159Q281 182 246 172Q213 161 233 128" fill="#212036" />
          <circle cx="265" cy="140" r="21" fill="#fff9e6"/>
          <circle cx="274" cy="134" r="11" fill="#212036"/>
          <circle cx="279" cy="129" r="3" fill="#fff9e6"/>
          <path d="M328 216C303 172 347 125 379 131L422 164L398 226Z" fill="#ff878b" />
          <path d="M345 195Q368 212 402 184M352 165l5 -9M380 169l6 -10" fill="none" stroke="#212036" strokeWidth="6"/>
          <path d="M175 538L248 547L238 594H148ZM624 545L694 539L707 585H610Z" fill="#212036" />
          <path d="M426 292C375 215 344 319 393 331Q365 380 431 350C482 387 507 349 476 327C544 269 472 227 426 292" fill="none" stroke="#7196b4" strokeDasharray="9 7" strokeWidth="4"/>
          <path d="M139 302l19 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M143 307l22 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M147 312l25 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M151 317l19 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M155 322l22 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M159 327l25 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M163 332l19 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M167 337l22 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M171 342l25 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M175 347l19 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M179 352l22 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M183 357l25 -21" fill="none" stroke="#666079" strokeWidth="2"/>
          <path d="M187 362l19 -21" fill="none" stroke="#666079" strokeWidth="2"/>
        </g>
        <path d="M173 553L188 575L192 562L196 578H188ZM650 577L657 561L659 577Z" fill="#fff9e6" />
        <path d="M175 115Q116 117 85 43Q71 120 151 146" fill="#fff9e6" stroke="#212036" strokeWidth="4"/>
        <path d="M173 131Q126 97 36 142Q100 217 173 151" fill="#212036" />
        <path d="M60 148Q110 127 151 149Q95 176 60 148" fill="#ff878b" />
        <path d="M195 98Q176 54 201 36L201 62L235 34L222 75L258 54L242 86" fill="#212036" />
        <path d="M206 208l7 -13m5 17l8 -16m5 15l7 -12" fill="none" stroke="#fd533a" strokeWidth="5"/>
        {flock.map(([x,y,s,angle],i) => <g key={i} transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
          <g className="ox-telltale-flutter" style={{animationDelay: `${-i*.52}s`}}>
            <path d="M0 0C-60 -82 -80 -4 -38 11Q-49 61 -2 17Q35 59 41 13C84 -6 58 -83 0 0Z" fill="#212036"/>
            <path d="M-19 -9l-26 -21l6 22ZM18 -7l25 -20l-5 21Z" fill={i%2 ? '#f74d36' : '#fff1cb'}/>
            <circle cx="-24" cy="18" r="6" fill="#ffbe24"/>
            <circle cx="23" cy="18" r="6" fill="#ffbe24"/>
            <path d="M0 13Q-3 -33 -14 -29M0 13Q5 -30 16 -29" fill="none" stroke="#212036" strokeWidth="3"/>
          </g>
        </g>)}
      </svg>
      <small>SET 12 · DESIGNED BY GPT 6.3 ASTRA</small>
      <svg className="ox-telltale-spots-grain" aria-hidden="true" width="100%" height="100%">
        <filter id="ox-telltale-spots-noise">
          <feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" stitchTiles="stitch"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-telltale-spots-noise)"/>
      </svg>
    </main>
  )
}

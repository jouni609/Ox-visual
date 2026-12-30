import { Grain, Signature, series, noise } from './Print.jsx'
import './fork.css'

function Spiral() {
  return series(65, i => {
    const t = i / 65
    const y = 246 + 400 * t
    const x = 119 + 69 * t * t
    const r = 126 * (1 - t) ** 3 + 22 + noise(i) * 32
    return <path key={i} fill={['#101427', '#873345', '#301a31', '#ff9c50'][i % 4]} opacity={0.28 + noise(i) * .66}
      d={`M${x-r} ${y+13}q${r} 0 ${2*r} -38q${-r} ${40 + noise(i+9)*18} ${-2*r} 38`} />
  })
}

function Wreckage() {
  return series(180, i => {
    const y = 440 + noise(i) * 207
    const x = 163 + (noise(i + 657) - .5) * 316
    return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 43}) scale(${noise(i*9)**3})`}
      fill="#171124" d="M-9 0L6 -3 10 2 0 4Z" />
  })
}

export default function Fork() {
  return (
    <main className="th-ox-upturned-fork">
      <svg className="ox-upturned-sky" aria-hidden="true" viewBox="0 0 1200 740" overflow="visible">
        <defs>
          <linearGradient id="ox-upturned-weather" x2="0" y2="1">
            <stop stopColor="#0b1121"/>
            <stop offset=".24" stopColor="#361931"/>
            <stop offset=".53" stopColor="#bd4040"/>
            <stop offset=".74" stopColor="#ff853a"/>
            <stop offset=".91" stopColor="#ffdb78"/>
            <stop offset="1" stopColor="#de4131"/>
          </linearGradient>
          <filter id="ox-upturned-twist" x="-10%" y="-50%" width="120%" height="200%">
            <feTurbulence baseFrequency=".009 .042" numOctaves="3" seed="3"/>
            <feDisplacementMap in="SourceGraphic" scale="52"/>
          </filter>
        </defs>
        <rect x="-1400" y="-80" width="4000" height="750" fill="url(#ox-upturned-weather)"/>
        <g filter="url(#ox-upturned-twist)">
          {series(24, i => <path key={i} transform={`translate(${noise(i)*1840-350} ${noise(i+46)*490-55}) scale(${i%2 ? -1 : 1} 1)`}
            fill={i%3 ? '#1a1328' : '#ffc669'} opacity={noise(i)*.45}
            d="M-538 -34Q-310 33 0 12L-416 37Z"/>)}
        </g>
        <path stroke="#fffacc" strokeWidth="3" fill="none" d="M-233 148L18 341 1 338 67 425 19 406 115 544M1403 100L1169 227 1180 235 1090 287 1131 294 1040 409M1131 294L1176 302 1168 316 1341 357"/>
        <path stroke="#fffacc" fill="none" d="M431 80L332 306 389 275 263 482 293 405 263 415 318 338M920 315L910 421 950 394 883 564"/>
        <defs>
          <linearGradient id="ox-upturned-fcHorn" x2="0" y2="1">
            <stop offset="0.000" stopColor="#ffe791"/>
            <stop offset="0.143" stopColor="#eb804c"/>
            <stop offset="0.286" stopColor="#8f3841"/>
            <stop offset="0.429" stopColor="#241d32"/>
            <stop offset="0.571" stopColor="#0b1626"/>
            <stop offset="0.714" stopColor="#0b1626"/>
            <stop offset="0.857" stopColor="#582b35"/>
            <stop offset="1.000" stopColor="#161527"/>
          </linearGradient>
          <linearGradient id="ox-upturned-fcHide" x2="0" y2="1">
            <stop offset="0.000" stopColor="#45283c"/>
            <stop offset="0.333" stopColor="#17182e"/>
            <stop offset="0.667" stopColor="#0b1425"/>
            <stop offset="1.000" stopColor="#080f1c"/>
          </linearGradient>
          <linearGradient id="ox-upturned-fcRim" x2="1" y2=".35">
            <stop offset="0.000" stopColor="#fba251"/>
            <stop offset="0.333" stopColor="#943440"/>
            <stop offset="0.667" stopColor="#291c31"/>
            <stop offset="1.000" stopColor="#0a1626"/>
          </linearGradient>
          <linearGradient id="ox-upturned-fcLip" x2="0" y2="1">
            <stop offset="0.000" stopColor="#ee8847"/>
            <stop offset="0.333" stopColor="#763140"/>
            <stop offset="0.667" stopColor="#1a1628"/>
            <stop offset="1.000" stopColor="#090f1d"/>
          </linearGradient>
        </defs>
        <g id="ox-upturned-storm">
          <path fill="url(#ox-upturned-fcHorn)" d="M473 114C386 143 315 5 182 38 62 68 90 272 143 395 124 287 123 143 194 131 265 118 344 256 470 213Z"/>
          <path fill="url(#ox-upturned-fcRim)" d="M467 187C349 221 270 68 178 112Q145 125 127 170C191 66 302 267 467 215Z"/>
          <path fill="#0b1325" d="M481 231C394 211 336 241 282 202 298 251 341 321 461 274Z"/>
          <path fill="url(#ox-upturned-fcRim)" d="M282 202Q328 238 416 226C385 240 328 236 313 230L355 265Q313 259 282 202"/>
          <path fill="url(#ox-upturned-fcHide)" d="M602 63L559 51 574 63 500 54 519 67Q440 60 418 115L432 100 407 162 421 151 404 226 411 278 400 305 421 301Q415 354 462 399L481 455Q446 540 513 547Q530 579 602 576Z"/>
          <path fill="url(#ox-upturned-fcRim)" d="M477 93Q424 167 458 246L443 224 450 250 480 297 489 411Q439 380 436 324L458 361 426 271 415 293Q411 148 477 93"/>
          <path fill="#080f1d" d="M410 280Q437 226 501 303L474 297Q432 306 410 280"/>
          <path fill="#ffb24c" d="M420 277Q449 269 472 292Q432 294 420 277"/>
          <path fill="#fffad5" d="M430 278L461 287 441 286Z"/>
          <path fill="#a34140" d="M424 256Q447 212 500 293Q452 237 424 256M448 317L480 305 460 319 479 353Z"/>
          <path fill="url(#ox-upturned-fcLip)" d="M600 443Q573 456 522 437Q475 436 471 503L484 490Q492 542 602 531Z"/>
          <path fill="#080d19" d="M564 510Q537 483 507 486C481 485 494 449 519 459Q556 475 564 510"/>
          <path fill="#ad4640" d="M503 533Q527 553 601 544L600 558Q532 562 503 533"/>
          <path fill="#ffcc72" d="M494 448Q504 427 540 442Q513 439 494 448"/>
          <path fill="#16182c" d="M92 235Q146 279 150 367T203 636L160 651Q136 590 130 482Q134 420 84 348L119 370Q88 305 92 235Z"/>
          <path fill="#682a39" d="M110 374L156 352 132 378 151 368 134 423 156 403Q127 502 187 627L179 630Q113 494 110 374"/>
          <Spiral/>
        </g>
        <use href="#ox-upturned-storm" transform="translate(1200 0) scale(-1 1)" />
        <path fill="url(#ox-upturned-fcLip)" d="M534 70L565 86 578 75 604 85 654 54 639 103 669 83 601 222 622 211 567 358 582 243 563 250 581 168Z"/>
        <Wreckage/>
        <g transform="translate(1200 22) scale(-1 .97)"><Wreckage/></g>
        <g fill="#0b1121">
          <path d="M-1400 652L120 635 147 623 170 633 185 625 210 638 270 632 440 654 743 647 776 640 863 649 975 637 1015 613 1036 626 1052 617 1100 635 2600 640V780H-1400Z"/>
          <path d="M713 652V624L749 608 786 624V652M795 652V603Q805 582 815 603V652"/>
          <path fill="#ffc85b" d="M743 644V626H757V644M765 633V627H772V633"/>
          {series(9, i => <g key={i} transform={`translate(${588-95*1.5**i} 655) scale(${.45*1.5**i})`}>
            <path d="M-4 0V-116H4V0M-20 -99V-105H20V-99M-14 -91V-95H14V-91"/>
            <path stroke="#0b1121" strokeWidth="2" fill="none" d="M-117 -153Q-64 -69 12 -102M-140 -153Q-80 -74 -14 -102"/>
          </g>)}
          <path fill="#882930" d="M571 653L379 775H809L620 653Z"/>
          <path fill="#fcb755" d="M588 673H591V679H587ZM586 687H591V699H583ZM582 712H592V737H574Z"/>
          <path d="M542 646L546 636 554 635 563 616H611L620 635 633 637 637 659H629V668H617V661H562V668H550V659H542Z"/>
          <path fill="#ffc960" d="M563 633L569 621H607L613 633M547 644H561V651H547ZM615 644H630V651H615Z"/>
        </g>
      </svg>
      <Grain strength={.58}/>
      <div className="ox-upturned-billing">
        <h1>Fork <span>County</span></h1>
        <p>Ruth Lane &nbsp; / &nbsp; Cal Mercer <span>A film by Vera Wade</span></p>
        <Signature/>
      </div>
    </main>
  )
}

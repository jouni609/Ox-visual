import './sounding.css'

export default function Sounding() {
  return (
    <main className="th-ox-telltale-sounding">
      <svg aria-hidden="true" className="ox-telltale-water" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ox-telltale-sea" x2="0" y2="1">
            <stop stopColor="#90ffe1"/>
            <stop offset=".2" stopColor="#088b95"/>
            <stop offset=".58" stopColor="#054161"/>
            <stop offset="1" stopColor="#031124"/>
          </linearGradient>
          <radialGradient id="ox-telltale-sky" cx=".62" cy="1" r=".65">
            <stop stopColor="#fffbb3"/>
            <stop offset=".45" stopColor="#ffae55"/>
            <stop offset="1" stopColor="#d55a43"/>
          </radialGradient>
        </defs>
        <path fill="url(#ox-telltale-sky)" d="M0 0H1440V120H0Z"/>
        <path fill="#fff3ac" opacity=".53" d="M0 42L312 56L135 58L543 83L0 67ZM1440 12L1063 53L1312 44L1193 57L1440 49Z"/>
        <path fill="url(#ox-telltale-sea)" d="M0 101Q106 116 238 100T534 103T814 104T1118 102T1440 99V900H0Z"/>
        <path fill="#88fff0" opacity=".18" d="M720 112L-120 594L-50 790L782 112ZM812 111L216 702L865 111ZM906 108L843 510L966 108ZM995 110L1440 732V560L1027 110ZM1059 110L1440 468V383Z"/>
        {Array.from({ length: 240 }, (_, i) => <path key={i} d={`M${(i*167)%1440} ${115+(i*53%83)**2/68}l${7+i%64} -2l-15 4Z`} opacity={.12+i%7*.05} fill="#baffdf" />)}
      </svg>
      <svg aria-hidden="true" className="ox-telltale-ship" viewBox="0 0 250 140">
        <g fill="#031124">
          <path d="M20 97L176 98L229 83L201 117L47 121Z M68 69H125L140 103H65ZM142 80H173V99H142Z"/>
          <path d="M46 66H130V72H46ZM72 53H88V70H72ZM100 20H104V72H100ZM89 36H120V40H89ZM101 23L72 14L74 28ZM43 54L62 99H56ZM193 95L183 51L200 95"/>
          <path d="M40 95L102 27L186 65L219 88M54 102L44 45L93 96M186 61L161 98" fill="none" stroke="#031124" strokeWidth="2"/>
          <path d="M75 77H86V86H75ZM91 77H102V86H91ZM107 77H119L122 86H107Z" fill="#ffe997"/>
        </g>
        <path d="M0 119L63 112L88 118L184 113L250 122L164 124L204 128L64 130L99 123Z" fill="#cdffe1"/>
      </svg>
      <svg className="ox-telltale-abyss" aria-hidden="true" viewBox="0 0 940 850">
        <defs>
          <linearGradient id="ox-telltale-fade" x2="0" y2="1">
            <stop offset=".56" stopColor="white"/>
            <stop offset=".79"/>
          </linearGradient>
          <mask id="ox-telltale-depth">
            <rect width="940" height="850" fill="url(#ox-telltale-fade)"/>
          </mask>
        </defs>
        <g mask="url(#ox-telltale-depth)">
          <defs>
            <linearGradient id="ox-telltale-deep" x2=".28" y2="1">
              <stop stopColor="#228d97"/>
              <stop offset=".44" stopColor="#063851"/>
              <stop offset="1" stopColor="#031124"/>
            </linearGradient>
            <linearGradient id="ox-telltale-rim" x2=".13" y2=".93">
              <stop stopColor="#b6ffe5"/>
              <stop offset=".55" stopColor="#32aeac"/>
              <stop offset="1" stopColor="#07506a"/>
            </linearGradient>
          </defs>
          <path d="M342 263C211 275 75 228 66 64Q38 291 289 350L302 433L400 591Q684 809 924 745Q821 336 561 235L424 188Q371 181 342 263" fill="url(#ox-telltale-deep)" />
          <path d="M341 240Q122 299 66 64Q66 254 310 295Z" fill="url(#ox-telltale-rim)" />
          <path d="M345 327Q195 294 66 355Q104 446 290 398Z" fill="#031124" />
          <path d="M279 362Q184 312 77 359Q146 344 191 369L143 366L194 388Q242 383 279 362" fill="#07506a" />
          <path d="M304 250Q337 157 437 185L420 169L470 187L453 171Q532 176 562 245L601 330L586 381Q587 459 519 499Q484 530 422 546Q406 616 348 610L249 592L223 517L259 405Q245 362 271 328Z" fill="url(#ox-telltale-deep)" />
          <path d="M552 246C698 248 828 185 894 18C876 248 771 343 573 349L536 318Z" fill="url(#ox-telltale-deep)" />
          <path d="M540 248Q787 221 894 18Q837 250 566 283Z" fill="url(#ox-telltale-rim)" />
          <path d="M575 331C715 309 759 243 878 310Q848 420 647 389L584 427Z" fill="#031124" />
          <path d="M618 346Q785 254 878 310Q776 315 742 365L759 338L699 365L715 347Z" fill="#07506a" />
          <path d="M618 341Q767 245 878 310Q778 276 618 341" fill="#32aeac" />
          <path d="M279 321L301 245Q335 163 435 184L423 170L466 191L453 171Q534 186 552 246Q466 196 407 251L418 230L355 298L358 265L301 355L299 340L270 446L252 458L279 373L266 361Z" fill="url(#ox-telltale-rim)" />
          <path d="M393 298L410 258L397 268L455 210L434 242L488 214L433 263L462 249L417 300L426 272Z" fill="#07506a" />
          <path d="M264 371L294 348L288 393L267 404L259 389ZM417 357Q456 298 531 331L515 362L537 393L492 382Q460 409 435 401L447 370Z" fill="#031124" />
          <path d="M410 338Q467 271 548 332Q478 308 410 338M287 316L262 361L303 337Z" fill="#32aeac" />
          <path d="M452 358Q472 338 499 350Q482 377 452 358M266 376Q270 364 288 363Q287 384 266 376Z" fill="#ffad45" />
          <path d="M458 356L488 352L477 361Z" fill="#b6ffe5" />
          <path d="M440 414Q529 412 560 371Q513 484 390 514L408 478L383 503L353 443L387 465Z" fill="#031124" />
          <path d="M424 421Q477 416 524 399L402 465Z" fill="#07506a" />
          <path d="M254 444L291 378L276 433L346 414L316 437L347 432L385 482L253 498Z" fill="#07506a" />
          <path d="M311 460Q210 435 202 504L207 549Q225 564 246 565Q274 584 332 580Q405 565 394 520Q389 471 311 460" fill="#031124" />
          <path d="M208 511Q216 436 330 467Q379 477 389 510Q358 485 329 497Q309 509 290 504Q221 470 208 511" fill="#32aeac" />
          <path d="M217 510Q239 480 251 536L233 518L218 530ZM292 536Q321 484 363 518L360 536Q346 507 324 535L302 545Z" fill="#07506a" />
          <path d="M238 570Q320 608 394 556Q355 615 238 570" fill="#07506a" />
          <path d="M559 248q32 36 15 77" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M570 246.4q32 36 15 74.24" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M581 244.8q32 36 15 71.48" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M592 243.2q32 36 15 68.72" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M603 241.6q32 36 15 65.96" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M614 240q32 36 15 63.2" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M625 238.4q32 36 15 60.44" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M636 236.8q32 36 15 57.68" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M647 235.2q32 36 15 54.92" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M658 233.6q32 36 15 52.16" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M669 232q32 36 15 49.4" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M680 230.4q32 36 15 46.64" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M691 228.8q32 36 15 43.879999999999995" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M702 227.2q32 36 15 41.120000000000005" fill="none" stroke="#031124" strokeWidth="1.8"/>
          <path d="M660 414Q606 568 411 596L413 645Q615 614 729 403Z" fill="#031124" />
          <path d="M675 405Q601 567 415 597Q598 582 697 405" fill="#07506a" />
        </g>
        <g stroke="#ffb553" fill="none" strokeWidth="3" className="ox-telltale-peal">
          <ellipse cx="432" cy="739" rx="177" ry="38"/>
          <ellipse cx="432" cy="739" rx="216" ry="52"/>
        </g>
        <g className="ox-telltale-bell">
          <path d="M441 652L435 594L485 586L491 642" fill="none" stroke="#d57b32" strokeWidth="11"/>
          <path fill="#ffb442" d="M418 625Q457 610 510 620L540 713L548 726Q479 774 374 739L391 721Z"/>
          <path fill="#a9452c" d="M474 621L509 619L540 712L548 726L487 734Z"/>
          <path fill="#ffe491" d="M423 630L441 623L425 712L400 722Z"/>
          <ellipse cx="461" cy="734" rx="87" ry="16" transform="rotate(-4 461 734)" fill="#34152a" stroke="#fd9c40" strokeWidth="5"/>
          <path fill="#ffb442" d="M451 726L474 725L477 750Q499 785 461 789Q429 783 451 752Z"/>
        </g>
        <g fill="#031629">{Array.from({length: 24}, (_,i) => <path key={i} transform={`translate(${687+i*14} ${537+Math.sin(i*7)*35-i*4}) scale(${.35+i%4*.18})`} d="M0 0Q15 -11 35 0L45 -8L42 1L45 8L35 2Q14 12 0 0"/>)}</g>
      </svg>
      <div className="ox-telltale-billing">
        <p>A FILM BY MARA KEEL</p>
        <h1>
<span>THE</span>SOUNDING</h1>
        <p>IVOR REED <b>·</b> ADA LIND</p>
      </div>
      <small>SET 12 · DESIGNED BY GPT 6.3 ASTRA</small>
      <svg className="ox-telltale-sea-grain" aria-hidden="true" width="100%" height="100%">
        <filter id="ox-telltale-sea-noise">
          <feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" stitchTiles="stitch"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-telltale-sea-noise)"/>
      </svg>
    </main>
  )
}

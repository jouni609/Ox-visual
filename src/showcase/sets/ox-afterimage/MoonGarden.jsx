import './moon-garden.css'

function Lotus({ x, y, angle, scale }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`} strokeWidth="4">
      <path d="M-7 0Q-25 130 34 202Q-6 120 7 0Z" fill="#6fb1a5"/>
      <path fill="#665caf" d="M0 10Q-80 20 -112 -43Q-48 -60 0 -18Q27 -57 111 -43Q88 16 0 10"/>
      <path fill="url(#ox-afterimage-iris)" d="M0 8Q-72 -7 -76 -90Q-20 -82 0 -25Q14 -73 73 -90Q72 -8 0 8"/>
      <path fill="url(#ox-afterimage-iris)" d="M0 0Q-48 -57 0 -129Q44 -64 0 0"/>
      <path fill="#b9aff8" d="M0 4Q-23 -29 -97 -21Q-51 26 0 4Q47 27 96 -20Q27 -29 0 4"/>
      <path fill="#fed577" d="M0 4Q-28 -11 0 -55Q27 -15 0 4"/>
      <path fill="#158a86" d="M0 12Q-21 73 -102 43Q-53 40 -42 13ZM0 12Q40 67 114 43Q66 41 45 12Z"/>
    </g>
  )
}

function Night() {
  return (
    <g>
      <g fill="#282652" strokeWidth="6">
        {Array.from({ length: 25 }, (_, i) =>
          <path key={i} transform={`rotate(${i * 14.4} 306 288)`} d="M306 288L243 -186Q320 -112 369 -186Z" fill={i % 3 ? '#24264e' : '#383460'}/>
        )}
      </g>
      <circle cx="306" cy="288" r="248" fill="#8061a6" strokeWidth="8"/>
      <g fill="#ffda87" strokeWidth="3">
        {Array.from({ length: 48 }, (_, i) =>
          <path key={i} transform={`rotate(${i * 7.5} 306 288)`} d="M306 42L320 60 306 76 292 60Z"/>
        )}
      </g>
      <circle cx="306" cy="288" r="215" fill="url(#ox-afterimage-luna)" strokeWidth="6"/>
      <g className="ox-afterimage-light" stroke="none" fill="#ffe895">
        <path d="M144 151Q275 -9 457 142Q320 58 144 151Z"/>
        {[[65,114],[640,110],[754,302],[847,181],[561,182],[677,228],[963,95],[42,372],[939,373]].map(([x,y],i) =>
          <path key={x} transform={`translate(${x} ${y}) scale(${i % 2 ? .6 : 1})`} d="M0 -23Q3 -2 14 0Q3 2 0 23Q-3 2 -14 0Q-3 -2 0 -23"/>
        )}
      </g>
      <g fill="url(#ox-afterimage-leaf)" strokeWidth="6">
        <path d="M1007 217Q890 349 812 534Q849 132 1027 -27Q993 144 854 373Q971 194 1007 217"/>
        <path d="M779 491Q731 233 881 20Q771 148 778 300Q749 204 713 172Q735 250 685 442Z"/>
        <path d="M1006 310Q890 412 851 619Q909 526 1020 511Z"/>
        <path d="M8 766Q66 614 -17 431Q100 523 82 681Q106 598 163 572Q121 680 152 720Z"/>
      </g>
      <Lotus x={867} y={339} angle={19} scale={.96}/>
      <Lotus x={746} y={232} angle={-11} scale={.65}/>
    </g>
  )
}

function Zebu() {
  return (
    <g strokeWidth="7" strokeLinejoin="round" fill="url(#ox-afterimage-opal)">
      <path fill="#8587bf" d="M707 598C799 629 931 472 941 623Q936 716 998 716Q929 777 902 688Q911 607 873 638Q828 734 716 693Z"/>
      <path d="M276 303C361 352 373 245 465 242C552 231 563 356 628 366C725 382 823 329 886 427C951 531 871 671 736 691L421 694C321 689 284 614 295 567Q244 525 255 446L153 478 134 383Z"/>
      <path fill="#b6aeda" d="M294 430Q230 540 343 618C410 572 414 472 381 411Q330 518 294 430"/>
      <path fill="#ffedc5" d="M303 309Q380 367 428 276Q374 316 382 417Q370 501 345 529C326 462 339 386 303 309"/>
      <path fill="#c0bfe1" d="M465 242Q526 256 506 357Q487 423 562 451Q645 474 737 388C604 446 573 381 550 318Q521 237 465 242"/>
      <path fill="#9591ca" d="M439 365Q499 455 466 506C447 547 468 566 547 572Q640 596 750 484L735 685 452 696Q354 680 340 603Q427 550 439 365"/>
      <path d="M462 620Q497 651 603 628L677 599Q611 668 626 690L473 700Z"/>
      <path d="M858 416Q761 378 714 452Q669 496 652 553C636 595 695 572 712 588C669 649 564 659 540 698Q786 718 859 624Q952 504 858 416"/>
      <path fill="#b7aedc" d="M811 410Q743 441 754 515Q763 580 712 588Q704 609 656 632Q811 627 800 520Q776 465 811 410"/>
      <path fill="#9184bf" d="M887 538Q858 687 618 671Q566 677 540 698Q849 733 887 538"/>
      <path d="M427 476C351 524 378 584 359 620Q301 590 241 634L131 636 95 691 360 677Q460 678 464 639Q479 571 427 476"/>
      <path fill="#a69ccd" d="M359 620Q350 654 249 653L143 664 134 690 360 677Q468 688 464 624L439 566Q449 664 359 620"/>
      <path fill="#49436b" d="M163 636L123 634 74 663 69 691 128 690Z"/>
      <path d="M293 684Q315 643 402 639Q524 609 539 669Q547 704 478 713L218 718 246 675Z"/>
      <path fill="#64609a" d="M270 676L211 670 163 693 152 718H244Z"/>
      <path fill="#f3bd6e" d="M359 319Q346 413 250 475L262 517Q374 450 381 314Z"/>
      <path fill="none" stroke="#734957" strokeWidth="3" d="M366 330Q347 435 260 492"/>
      <path fill="#423355" d="M232 330C145 279 102 171 162 106C156 198 201 219 265 261Z"/>
      <path fill="#8c75b1" strokeWidth="4" d="M161 128Q151 226 240 277Q160 251 161 128"/>
      <path d="M144 302C150 257 217 238 273 252Q351 260 348 341C331 427 244 418 212 454L158 497Q90 514 65 454Q143 358 144 302"/>
      <path fill="#c3b4e3" d="M93 461Q177 414 193 378C220 344 269 404 335 367Q321 407 239 420L158 497Z"/>
      <path fill="#826ba1" d="M85 428Q136 432 164 464L158 497Q90 523 64 471Q54 440 85 428"/>
      <path fill="#221d39" stroke="none" d="M80 458Q90 433 119 458Q97 454 91 468Z"/>
      <path fill="none" strokeWidth="5" d="M75 484Q105 500 144 479M163 287Q183 308 216 293M148 401Q150 380 175 358"/>
      <path fill="#41345b" d="M161 331Q190 307 222 324Q200 354 161 331"/>
      <circle cx="182" cy="329" r="7" fill="#ffca63" stroke="none"/>
      <path d="M282 323Q354 261 422 282Q365 352 306 345Z"/>
      <path fill="#956f9e" strokeWidth="4" d="M305 326Q345 300 397 291Q342 336 305 326"/>
      <path fill="#302346" d="M234 267C294 226 340 167 327 94C400 185 346 268 285 290Q248 302 234 267"/>
      <path fill="#aa84ab" strokeWidth="3" d="M335 121Q354 212 254 271Q351 240 335 121"/>
      <g strokeWidth="4" fill="#ffca68">
        <path d="M273 505Q290 543 259 584Q212 556 246 507Z"/>
        <path d="M252 532Q261 543 255 564Q240 552 252 532" fill="#cf703c"/>
        <circle cx="257" cy="505" r="14"/>
      </g>
    </g>
  )
}

function Glass() {
  return (
    <svg className="ox-afterimage-glass" viewBox="0 0 1000 850" aria-hidden="true">
      <defs>
        <radialGradient id="ox-afterimage-luna">
          <stop stopColor="#fffdda"/><stop offset="1" stopColor="#fcc170"/>
        </radialGradient>
        <linearGradient id="ox-afterimage-iris" x2=".22" y2="1">
          <stop stopColor="#fee8e5"/><stop offset=".58" stopColor="#b6a3ee"/><stop offset="1" stopColor="#8762c1"/>
        </linearGradient>
        <linearGradient id="ox-afterimage-leaf" x2=".78" y2="1">
          <stop stopColor="#7bc4a6"/><stop offset=".57" stopColor="#187278"/><stop offset="1" stopColor="#15384f"/>
        </linearGradient>
        <linearGradient id="ox-afterimage-opal" x2=".35" y2="1">
          <stop stopColor="#fff6ca"/><stop offset=".49" stopColor="#fff2e4"/><stop offset="1" stopColor="#cdc9ed"/>
        </linearGradient>
      </defs>
      <g stroke="var(--lead)">
        <Night/>
        <Zebu/>
        <g strokeWidth="6" fill="url(#ox-afterimage-leaf)">
          {Array.from({length: 10}, (_,i) =>
            <path key={i} transform={`translate(${i * 110 - 52} ${807 + Math.sin(i * 3.8) * 28})`} d="M0 78Q-28 -45 -106 -94Q-2 -90 16 -31Q23 -102 128 -113Q56 -60 65 -24Q110 -51 176 -37Q79 -22 60 85Z"/>
          )}
          <path d="M864 803Q857 587 991 511Q971 671 891 721Q930 657 1034 660L996 873Z"/>
        </g>
        <Lotus x={63} y={757} angle={-22} scale={1.18}/>
        <Lotus x={374} y={802} angle={10} scale={.81}/>
        <Lotus x={602} y={747} angle={-13} scale={.8}/>
        <Lotus x={838} y={683} angle={6} scale={1.2}/>
      </g>
    </svg>
  )
}

export default function MoonGarden() {
  return (
    <article className="th-ox-afterimage-garden">
      <Glass/>
      <section className="ox-afterimage-nocturne">
        <svg viewBox="0 0 300 50" aria-hidden="true">
          <path fill="none" stroke="var(--amber)" strokeWidth="1.5" d="M0 25H116M184 25H300M88 25Q119 -5 134 25Q119 55 88 25M212 25Q181 -5 166 25Q181 55 212 25"/>
          <path d="M150 0Q168 25 150 50Q132 25 150 0M64 25L75 20 86 25 75 30ZM236 25L225 20 214 25 225 30Z"/>
        </svg>
        <h1>Moon <i>Garden</i></h1>
        <p>Under a crown of horns,<br/>the white zebu folds its legs.<br/>The night opens petal by petal.</p>
        <small>SET 5 · DESIGNED BY GPT 6.3 ASTRA</small>
      </section>
      <svg className="ox-afterimage-patina" width="100%" height="100%" aria-hidden="true">
        <filter id="ox-afterimage-bubbles">
          <feTurbulence type="fractalNoise" baseFrequency=".041 .087" numOctaves="5"/>
          <feDiffuseLighting surfaceScale="4" diffuseConstant="1.2">
            <feDistantLight azimuth="65" elevation="44"/>
          </feDiffuseLighting>
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-afterimage-bubbles)"/>
      </svg>
    </article>
  )
}

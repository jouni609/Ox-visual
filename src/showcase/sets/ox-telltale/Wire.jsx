import './wire.css'

export default function Wire() {
  return (
    <main className="th-ox-telltale-wire">
      <div className="ox-telltale-cover" aria-hidden="true">{[0,1,2,3].map(i=>
<i key={i}/>)}</div>
      <header className="ox-telltale-song">
        <p>FOX-TROT</p>
        <h1>ON THE WIRE</h1>
      </header>
      <svg aria-hidden="true" className="ox-telltale-staff" viewBox="0 -50 1000 550">
        <g stroke="#151636" fill="none" strokeWidth="2">
          {[0,1,2,3,4].map(i=>
          <path key={i} d={`M${14+i*4} ${17+i*13}q${486-i*4} 51 ${972-i*8} 0`}/>)}
        </g>
        <path d="M422 226C297 231 75 331 14 17C106 271 276 135 416 156Z" fill="#151636" />
        <path d="M390 173C260 164 129 262 45 100C125 282 287 180 385 206Z" fill="#f49e32" />
        <path d="M403 183Q307 176 222 205Q348 192 389 210" fill="#fff1cb" />
        <path d="M414 231C344 250 338 196 260 271Q328 338 409 259" fill="#151636" />
        <path d="M384 254Q331 239 282 273Q325 304 384 254" fill="#ef4b29" />
        <path d="M304 278Q327 261 359 265L335 269L346 271L318 278Z" fill="#f49e32" />
        <g transform="translate(1000 0) scale(-1 1)">
          <path d="M422 226C297 231 75 331 14 17C106 271 276 135 416 156Z" fill="#151636" />
          <path d="M390 173C260 164 129 262 45 100C125 282 287 180 385 206Z" fill="#f49e32" />
          <path d="M403 183Q307 176 222 205Q348 192 389 210" fill="#fff1cb" />
          <path d="M414 231C344 250 338 196 260 271Q328 338 409 259" fill="#151636" />
          <path d="M384 254Q331 239 282 273Q325 304 384 254" fill="#ef4b29" />
          <path d="M304 278Q327 261 359 265L335 269L346 271L318 278Z" fill="#f49e32" />
        </g>
        <path d="M500 122Q462 113 431 144L391 144Q372 162 380 205L387 222Q378 260 401 283Q395 314 415 336L434 381Q418 419 439 445L449 467Q500 488 551 467L561 445Q582 419 566 381L585 336Q605 314 599 283Q622 260 613 222L620 205Q628 162 609 144L569 144Q538 113 500 122" fill="#151636" />
        <path d="M500 140Q461 138 445 157L401 161L399 201L410 212L451 226L428 246L413 280Q437 326 443 369L469 394L500 384" fill="#ef4b29" />
        <path d="M500 165L465 160L434 185L463 181L447 194L475 199L455 205L480 216L476 270L458 313L462 357L500 383" fill="#fff1cb" />
        <path d="M412 240Q431 243 441 272L408 262Z" fill="#151636" />
        <path d="M405 244Q429 243 437 266Q412 268 405 244" fill="#fff1cb" />
        <path d="M414 245L425 248L424 262L414 259Z" fill="#151636" />
        <path d="M410 218L449 230L440 239Z" fill="#fff1cb" />
        <path d="M461 262L448 295L450 337L436 287Z" fill="#f49e32" />
        <path d="M395 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
        <path d="M401 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
        <path d="M407 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
        <path d="M413 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
        <g transform="translate(1000 0) scale(-1 1)">
          <path d="M500 140Q461 138 445 157L401 161L399 201L410 212L451 226L428 246L413 280Q437 326 443 369L469 394L500 384" fill="#ef4b29" />
          <path d="M500 165L465 160L434 185L463 181L447 194L475 199L455 205L480 216L476 270L458 313L462 357L500 383" fill="#fff1cb" />
          <path d="M412 240Q431 243 441 272L408 262Z" fill="#151636" />
          <path d="M405 244Q429 243 437 266Q412 268 405 244" fill="#fff1cb" />
          <path d="M414 245L425 248L424 262L414 259Z" fill="#151636" />
          <path d="M410 218L449 230L440 239Z" fill="#fff1cb" />
          <path d="M461 262L448 295L450 337L436 287Z" fill="#f49e32" />
          <path d="M395 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
          <path d="M401 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
          <path d="M407 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
          <path d="M413 154l5 50" fill="none" stroke="#151636" strokeWidth="2"/>
        </g>
        <path d="M456 388Q444 396 445 421L458 441Q500 457 542 441L555 421Q556 396 544 388Q500 371 456 388Z" fill="#fff1cb" />
        <path d="M480 414Q455 380 453 412L471 425L463 411Z" fill="#151636" />
        <g transform="translate(1000 0) scale(-1 1)">
          <path d="M480 414Q455 380 453 412L471 425L463 411Z" fill="#151636" />
        </g>
        <path d="M455 450Q500 463 545 450Q500 476 455 450" fill="#ef4b29" />
        <path d="M475 393Q500 384 525 393L500 398Z" fill="#f49e32" />
        {[[118,1],[212,3],[282,2],[402,0],[535,1],[615,3],[770,2],[839,0]].map(([x,line],i) =>
        <g key={i} transform={`translate(${x} ${17+line*13+25.5*(1-((x-500)/486)**2)}) scale(${i%3?-1:1} 1)`}>
          <g className={i===5?'ox-telltale-landing':undefined}>
            <path fill="#151636" d="M-39 17L-8 -14Q-2 -34 11 -24L23 -22L13 -18Q15 1 -3 -2L-2 2H-6L-7 -3L-32 19L-22 4Z"/>
            <path d="M-13 -6L8 -14Q6 -4 -13 -6" fill="#ef4b29"/>
            <circle cx="7" cy="-21" r="1.65" fill="#fff1cb"/>
            {i===5 && <path className="ox-telltale-beat" fill="#151636" d="M-5 -7Q-34 -8 -55 -71L-30 -45L-34 -62L3 -14Z"/>}
          </g>
        </g>)}
        <path transform="translate(88 -3)" fill="#151636" d="M652 -57Q679 -64 693 -41Q707 -67 741 -71L710 -52L721 -54L698 -34L693 -15L688 -30L672 -18L684 -37Z"/>
        <g fill="#ef4b29">{[0,1,2,3].map(i=>
          <path key={i} d={`M${40+i*19} 301l12 -12l12 12l-12 12ZM${882+i*19} 301l12 -12l12 12l-12 12Z`} />)}</g>
      </svg>
      <footer className="ox-telltale-print">
        <p>
<span>Music by</span> LEN DALE</p>
        <small>SET 12 · DESIGNED BY GPT 6.3 ASTRA</small>
      </footer>
      <svg className="ox-telltale-print-grain" aria-hidden="true" width="100%" height="100%">
        <filter id="ox-telltale-print-noise">
          <feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" stitchTiles="stitch"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-telltale-print-noise)"/>
      </svg>
    </main>
  )
}

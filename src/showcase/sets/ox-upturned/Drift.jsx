import { Grain, Signature, series, noise } from './Print.jsx'
import './drift.css'

function Carp({ x, y, angle, size }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <path fill="#065358" opacity=".46" d="M37 33C88 6 150 98 213 32C118 83 92 -22 37 33"/>
      <path fill="#ffad15" d="M0 0C48 -59 87 28 167 5L207 -32 198 0 221 25 167 10C102 33 48 11 31 16Z"/>
      <path fill="#ed4c16" d="M0 0Q52 -22 84 1L58 0 73 13 54 11 67 34 32 16ZM78 -14L134 5 107 7Z"/>
      <path fill="#fff1a1" d="M6 -3Q37 -31 65 -9L34 -10 28 -4ZM68 -8Q112 14 168 5L112 13Z"/>
      <circle cx="18" cy="-6" r="3" fill="#092037"/>
    </g>
  )
}

function Water({ count, offset }) {
  const palette = ['#02575c','#27ac90','#8edda6','#aaf5b8','#0c857a','#22c0a3','#feef98']
  return series(count, i => {
    const n = i + offset
    const x = noise(n) * 2350 - 480
    const y = noise(n+412) * 1760 - 480
    const length = 30 + 320 * noise(n+102)**2
    const depth = 14 + 40 * noise(n+33)
    const lean = Math.sin(y*.011+x*.004)*10 - 9
    return <path key={i} transform={`translate(${x} ${y}) rotate(${lean})`}
      fill={palette[Math.floor(noise(n+678)*palette.length)]} opacity={.35+noise(n+65)*.63}
      d={`M0 0q${length*.6} ${-depth} ${length} 0l${-length*.21} -3 32 7q${-length*.38} ${-depth*.43} ${-length*.79-32} -4`} />
  })
}

function Glints() {
  return series(160, i => {
    const r = noise(i)
    const x = r * 1040
    const y = 675 - r * 331 + noise(i+84)*124
    if (x > 110 && x < 355 && y < 650) return null
    return <path key={i} fill={['#9df4bb','#32c6af','#037479','#fff9bd'][i%4]}
      transform={`translate(${x} ${y}) rotate(-14) scale(${.08+noise(i+27)**3})`}
      d="M0 7Q63 -26 143 -5L100 -3 124 1Q82 -5 0 7"/>
  })
}

export default function Drift() {
  return (
    <main className="th-ox-upturned-drift">
      <svg aria-hidden="true" viewBox="0 0 1480 940" overflow="visible">
        <defs>
          <filter id="ox-upturned-brush" x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence baseFrequency=".025 .12" type="fractalNoise" numOctaves="3" seed="12"/>
            <feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>
        <g filter="url(#ox-upturned-brush)">
          <Water count={1500} offset={320}/>
          <Carp x={230} y={347} size={.85} angle={155}/>
          <Carp x={1005} y={770} size={1.3} angle={-30}/>
          <Carp x={876} y={821} size={.74} angle={-9}/>
          <Carp x={1375} y={625} size={.84} angle={14}/>
          <g transform="translate(239 124)">
            <path fill="#004854" opacity=".75" d="M118 555Q142 306 751 328Q1164 308 985 414L1034 447Q879 448 434 705Q35 854 118 555"/>
            <path fill="#123d49" d="M491 302Q763 96 964 268L1010 366 865 390 881 424 612 476 478 412Z"/>
            <path fill="#397678" d="M523 315Q790 91 951 275Q873 221 746 277L786 273 594 347Z"/>
            <path fill="#101e36" d="M281 296C108 244 6 79 176 9Q105 76 189 129L396 189ZM284 345Q94 375 94 262L240 282Z"/>
            <path fill="#436d73" d="M144 32Q53 176 303 212Q92 151 144 32M128 296L243 311 211 328Z"/>
            <path fill="#10223b" d="M167 546L245 408Q196 354 225 305Q191 178 351 165Q492 131 624 258L680 382 621 495 550 483 415 584 366 664 226 684 132 637Z"/>
            <path fill="#0b1a2e" d="M497 201C639 191 880 144 731 22C980 109 762 325 572 330Z"/>
            <path fill="#496d73" d="M596 214Q903 129 745 30Q946 152 589 257L566 227Z"/>
            <path fill="#112239" d="M545 354Q617 297 796 303Q782 404 661 408L538 386Z"/>
            <path fill="#4a8181" d="M554 357Q632 312 759 326L706 338 735 346 617 363 646 380Z"/>
            <path fill="#365564" d="M243 304Q247 180 385 188L488 220 408 241 472 245Q326 278 305 397L285 350 206 534 259 394ZM563 282Q505 288 445 390L593 329 501 343ZM529 405L436 493 469 489 364 544 379 485Z"/>
            <path fill="#050f22" d="M417 394Q494 330 527 357L500 399 441 412ZM207 345L228 309 252 369Z"/>
            <path fill="#ffa848" d="M442 390Q472 357 501 372Q485 400 442 390M218 341L228 332 237 351Z"/>
            <path fill="#061326" d="M456 380L493 372 477 389 454 389Z"/>
            <path fill="#719b95" d="M429 377L490 324 543 320 487 341ZM237 310L257 233 316 200 268 250Z"/>
            <path fill="#214358" d="M113 588Q142 492 223 531Q347 495 389 577L367 635 319 650 281 638 178 651Q112 648 113 588Z"/>
            <path fill="#081329" d="M135 561Q182 525 173 604L153 581 131 589ZM254 603Q295 520 342 574Q349 597 303 590Z"/>
            <path fill="#538385" d="M127 560L147 523 207 541 151 539ZM246 594Q304 503 356 577Q308 541 246 594M180 656L342 649 245 670Z"/>
            {series(54, i => <path key={i} transform={`translate(${303+noise(i)*208} ${179+noise(i+193)*80}) rotate(${-12+i*.4}) scale(${noise(i+3)})`}
              fill={i%3 ? '#619698' : '#9ad9ac'} opacity=".65" d="M0 0Q-42 17 -54 74L-33 41 -39 56Z"/>)}
            {series(32, i => <path key={i} transform={`translate(${609+i*5} ${219-i*1.6}) rotate(${-17-i*1.6}) scale(${.25+noise(i)*.45})`}
              fill="#a3e4bb" opacity=".6" d="M0 0L45 4 9 9 22 13Z"/>)}
            <path fill="#fff59b" d="M458 373L481 365 470 377 458 378M211 548L267 533 252 543M131 551L145 525 171 531M256 289L285 224 279 252"/>
            <path fill="#55b5a2" d="M503 396L459 466 476 445 460 491 536 406ZM161 100L221 137 203 139M660 368L736 346 714 365"/>
            <Glints/>
          </g>
          <Carp x={92} y={655} size={1.27} angle={-81}/>
          <Carp x={237} y={772} size={.94} angle={-122}/>
          <Carp x={690} y={882} size={.96} angle={176}/>
          <Carp x={1232} y={165} size={1.1} angle={-41}/>
        </g>
      </svg>
      <h1>Drift</h1>
      <Signature/>
      <Grain frequency=".26 .52" strength={.38}/>
    </main>
  )
}

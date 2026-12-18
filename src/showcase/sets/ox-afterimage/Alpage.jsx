import { motion, useReducedMotion } from 'framer-motion'
import './alpage.css'

function Valley() {
  return (
    <svg className="ox-afterimage-valley" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ox-afterimage-distance" x2="0" y2="1">
          <stop stopColor="#37759c"/><stop offset="1" stopColor="#b9dddc"/>
        </linearGradient>
        <linearGradient id="ox-afterimage-field" x2=".28" y2="1">
          <stop stopColor="#d0df60"/><stop offset="1" stopColor="#478e50"/>
        </linearGradient>
        <path id="ox-afterimage-pine" d="M0 0L-8 39 -4 37 -15 61 -9 58 -19 82 -3 79 -2 89H2L3 79 19 82 10 57 15 61 6 36 9 40Z"/>
      </defs>
      <path fill="#fff9e2" d="M0 91L67 147 84 127 182 210 284 150 359 185 502 36 550 95 570 81 603 164 684 52 837 190 995 68 1440 217V600H0Z"/>
      <path fill="url(#ox-afterimage-distance)" d="M0 91L67 173 82 155 177 237 275 166 321 228 412 159 395 190 458 142 449 160 490 109 486 145 502 132 502 36 516 77 512 88 537 124 550 111 570 81 610 210 684 52 675 182 869 218 991 106 1440 217V600H0Z"/>
      <path fill="#ddf3e7" d="M0 150L76 211 47 200 114 270 61 236ZM180 212L284 150 247 195 232 193 191 235ZM359 185L502 36 458 112 428 134 431 119 392 172 379 167 316 250ZM493 171L504 144 519 164 518 142 551 196 511 164 503 194 463 226Z"/>
      <path fill="#27678b" d="M0 195L140 276 246 300 311 266 423 237 502 205 589 254 810 137V600H0Z"/>
      <path fill="#75ada3" d="M0 242Q249 414 492 268T1440 330V600H0Z"/>
      <path fill="#164f60" d="M0 269Q122 331 259 356L502 402 0 471Z"/>
      <g fill="#164f60">
        {Array.from({ length: 60 }, (_, i) =>
          <use key={i} href="#ox-afterimage-pine" transform={`translate(${i * 6} ${253 + i * 2 + 11 * Math.sin(i * 35)}) scale(.38)`}/>
        )}
      </g>
      <path fill="#82b749" d="M0 431Q340 406 663 265L960 600H0Z"/>
      <path fill="url(#ox-afterimage-field)" d="M0 359Q415 420 738 596L1440 600H0Z"/>
      <path fill="#337858" d="M0 529Q326 505 650 389L844 600H0Z"/>
      <path fill="#134d44" d="M0 450Q185 550 432 600H0Z"/>
      <g fill="#10424b">
        {[[24,212,1.97],[65,276,1.34],[95,322,.91],[304,353,.62],[323,352,.71],[355,362,.5],[461,325,.43],[447,313,.66],[487,317,.38]].map(([x,y,s]) =>
          <use key={x} href="#ox-afterimage-pine" transform={`translate(${x} ${y}) scale(${s})`}/>
        )}
      </g>
      <path fill="#fbe3ab" d="M134 372L162 350 192 373V401L134 394Z"/>
      <path fill="#713824" d="M192 373L249 382V408L192 401ZM154 397V378H165V398ZM175 380H183V391H175Z"/>
      <path fill="#d64e29" d="M121 372L161 344 229 352 264 383 191 376 161 351 132 374Z"/>
      <path fill="#fff1ba" d="M0 441Q151 410 219 419T263 447Q223 467 527 481Q202 472 247 445T0 449"/>
      {Array.from({ length: 55 }, (_, i) =>
        <g key={i} transform={`translate(${(i * 173) % 470} ${480 + (i * 37) % 130}) scale(${.17 + (i % 5) * .19})`}>
          <path d="M0 0L2 40Q-12 33 -13 14L0 33" fill="#9dbb48"/>
          <path d="M0 5Q-19 1 -6 -3Q-4 -21 3 -6Q24 -10 8 1Q9 12 0 5" fill={i % 3 ? '#ffefc2' : '#f6b934'}/>
          <circle r="3" fill="#ed9436"/>
        </g>
      )}
    </svg>
  )
}

const tones = {
  hide: ['#eea44d','#b04922','#73251d','#361c22'],
  cream: ['#fffce7','#fff1ce','#e3b582','#a76c47'],
  pink: ['#ffd0a6','#f89679','#c95749','#853132'],
  brass: ['#fff6a0','#fdbd33','#c67716','#6e3617'],
  horn: ['#201b27','#875445','#f1cd8a','#a45629'],
}

function Simmental() {
  return (
    <svg className="ox-afterimage-simmental" viewBox="0 0 870 850" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
      <defs>
        {Object.entries(tones).map(([id, colors]) =>
          <radialGradient id={`ox-afterimage-${id}`} key={id} cx=".24" cy=".2" r=".89">
            {colors.map((color,i) => <stop key={i} offset={i / 3} stopColor={color}/>)}
          </radialGradient>
        )}
        <filter id="ox-afterimage-rim" x="-2%" y="-2%" width="104%" height="104%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="2.5"/>
          <feColorMatrix values="0 0 0 0 .025 0 0 0 0 .009 0 0 0 0 .017 0 0 0 1 0"/>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id="ox-afterimage-strap" x2="1" y2=".35">
          <stop stopColor="#6c1a17"/><stop offset=".46" stopColor="#ff5c32"/><stop offset="1" stopColor="#9b1819"/>
        </linearGradient>
      </defs>
      <g filter="url(#ox-afterimage-rim)">
        <path fill="url(#ox-afterimage-hide)" d="M326 280C482 264 608 316 701 380Q784 377 897 457V1110H327Q307 973 248 864L209 627 237 561Z"/>
        <path fill="url(#ox-afterimage-cream)" d="M734 391Q677 480 722 534T699 735Q730 669 795 702T903 639V449Q820 386 734 391"/>
        <path fill="url(#ox-afterimage-strap)" d="M283 685Q485 592 584 332L675 371Q597 606 334 767Z"/>
        <path d="M302 689Q499 588 592 346M335 752Q583 589 659 378" stroke="#fdad3d" strokeWidth="3" strokeDasharray="9 5" fill="none"/>
        {[ [595,420],[553,495],[501,561],[440,620],[373,674] ].map(([x,y]) =>
          <g key={x} transform={`translate(${x} ${y})`}>
            {Array.from({length: 8}, (_, i) => <ellipse key={i} transform={`rotate(${i * 45})`} cy="-17" rx="6" ry="12" fill="#ffdfa1"/>)}
            <circle r="10" fill="url(#ox-afterimage-brass)"/>
          </g>
        )}
        <path d="M298 623L334 767Q206 762 127 727L149 663Z" fill="url(#ox-afterimage-strap)"/>
        <g transform="translate(130 714) rotate(12) scale(.83)">
          <rect x="-47" y="-35" width="94" height="75" rx="23" fill="none" stroke="#994a16" strokeWidth="17"/>
          <path fill="url(#ox-afterimage-brass)" d="M-131 174C-121 144 -96 163 -89 76Q-89 2 -49 0H44Q88 4 93 86T133 174Z"/>
          <path fill="#ffdf68" d="M-64 36Q-47 20 -43 23Q-61 113 -53 143L-95 154Q-70 101 -64 36M-103 147Q20 118 109 150Q19 131 -103 153"/>
          <ellipse cy="174" rx="133" ry="24" fill="#542d1d" stroke="#de9320" strokeWidth="9"/>
        </g>
        <path fill="url(#ox-afterimage-hide)" d="M243 198C153 131 103 172 38 151C36 235 146 290 237 257Z"/>
        <path fill="#713320" d="M199 218Q95 176 63 178Q126 245 199 240Z"/>
        <path fill="url(#ox-afterimage-horn)" d="M277 164Q138 153 126 32Q84 175 232 222Z"/>
        <path fill="url(#ox-afterimage-hide)" d="M198 204Q206 113 323 123C441 105 552 205 527 331Q528 439 445 499C407 539 381 621 324 652Q270 689 137 605L60 480Q163 364 157 307Q145 270 198 204"/>
        <path fill="#672719" d="M503 276Q481 401 389 467L324 586Q371 448 422 413Q487 336 463 287"/>
        <path fill="url(#ox-afterimage-cream)" d="M202 209Q195 172 226 142L215 154Q247 99 300 123Q272 103 252 119Q290 87 339 122Q377 104 409 151L385 138C439 201 334 216 329 280Q318 367 292 402C264 463 317 488 353 493Q277 499 278 569L314 610Q253 678 131 611L52 480Q161 364 185 313Q213 298 202 209"/>
        <path fill="#fffbe4" d="M232 180Q252 135 298 146L269 152 307 153Q242 164 215 224L256 167Z"/>
        <linearGradient id="ox-afterimage-tip" x1=".7" x2=".95" y1=".9" y2=".38">
          <stop stopColor="#694122" stopOpacity="0"/><stop offset="1" stopColor="#372130"/>
        </linearGradient>
        <path fill="url(#ox-afterimage-horn)" d="M433 172C562 164 647 107 659 13C685 130 582 238 460 244Q419 235 433 172"/>
        <path fill="url(#ox-afterimage-tip)" d="M433 172C562 164 647 107 659 13C685 130 582 238 460 244Q419 235 433 172"/>
        <path fill="#ffe5ab" d="M451 184Q545 176 605 123Q559 173 455 201Z"/>
        <path fill="url(#ox-afterimage-hide)" d="M461 253Q499 197 621 210Q716 223 765 197C748 308 596 369 487 293Z"/>
        <path fill="#5b2822" d="M505 257Q546 217 634 233Q696 247 729 222Q683 302 561 300L584 290Q540 292 505 257"/>
        <path fill="#d27a49" d="M697 246Q655 280 601 282L623 268 568 271Q580 248 697 246"/>
        <path fill="#662a22" d="M301 322Q358 244 418 294Q393 331 350 333Z"/>
        <path fill="#311621" d="M309 316Q351 258 396 289L422 278 402 299Q359 336 309 316M154 310Q134 281 173 269L193 288 168 315Z"/>
        <path fill="#b26427" d="M320 314Q357 329 382 303Q380 286 359 287Q326 290 320 314"/>
        <ellipse cx="350" cy="301" rx="23" ry="15" fill="#281720"/>
        <path fill="#ffd79b" d="M307 281Q359 218 418 268Q361 243 307 281M318 329Q353 349 388 326Q366 351 318 329"/>
        <circle cx="340" cy="294" r="6" fill="white"/><circle cx="164" cy="289" r="4" fill="white"/>
        <path fill="#48201b" d="M80 549Q113 651 256 584Z"/>
        <path fill="url(#ox-afterimage-pink)" d="M41 463Q72 422 139 447L223 467Q279 486 258 559Q241 607 171 589L103 574Q-8 558 41 463"/>
        <path fill="#65232a" d="M220 508C188 485 145 521 161 554Q162 528 203 534Q241 536 220 508M55 476Q88 445 89 512Q78 488 57 504Q45 491 55 476"/>
        <path fill="#ffdeac" d="M143 534Q170 472 221 499Q170 461 143 534M70 460Q107 442 153 472L105 462Z"/>
        <path fill="#ffc599" d="M103 532q4 -7 8 0t-8 0M125 524q4 -7 8 0t-8 0M114 541q4 -7 8 0t-8 0M136 542q4 -7 8 0t-8 0"/>
        <path fill="#f6bd90" d="M109 574Q217 614 249 574Q211 623 109 574"/>
      </g>
    </svg>
  )
}

export default function Alpage() {
  const still = useReducedMotion()
  return (
    <article className="th-ox-afterimage-alpage">
      <Valley/>
      <section className="ox-afterimage-tour">
        <div><i aria-hidden="true"/> Switzerland</div>
        <h1 lang="fr">Alpage</h1>
        <p>In summer, the cows climb to high pasture. A bell rings in the folds of the valley.</p>
      </section>
      <motion.svg
        className="ox-afterimage-swifts"
        viewBox="0 0 200 115"
        aria-hidden="true"
        animate={still ? { x: 0, y: 0, rotate: 0 } : { x: [0, -32, 0], y: [0, 9, 0], rotate: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M0 53Q37 43 58 55Q73 18 105 14Q80 20 64 66L61 75 54 62Q37 51 0 53M82 95Q105 76 129 84Q137 62 166 54Q138 72 133 91Q106 81 82 95"/>
      </motion.svg>
      <Simmental/>
      <div className="ox-afterimage-imprint">SET 5 · DESIGNED BY GPT 6.3 ASTRA</div>
      <svg className="ox-afterimage-mist" width="100%" height="100%" aria-hidden="true">
        <filter id="ox-afterimage-spray"><feTurbulence baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
        <rect width="100%" height="100%" filter="url(#ox-afterimage-spray)"/>
      </svg>
    </article>
  )
}

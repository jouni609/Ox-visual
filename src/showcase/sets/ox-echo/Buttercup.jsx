import './buttercup.css'

function Blossom({ x, y, size = 1, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} strokeWidth="5">
      <path fill="var(--gold)" d="M-21 -23 C-48 -81 48 -81 23 -24 C72 -62 102 21 33 15 C84 68 -14 89 0 30 C-16 90 -86 43 -32 10 C-98 13 -67 -64 -21 -23Z" />
      <path d="M-4 -21 L-11 -37 M20 -8 L37 -16 M15 14 L25 28 M-12 17 L-21 27 M-21 -8 L-36 -16" fill="none" stroke="var(--toffee)" />
      <circle r="18" fill="var(--milk)" />
      <circle r="7" stroke="none" fill="var(--toffee)" />
    </g>
  )
}

function Bouquet() {
  return (
    <g className="ox-echo-bouquet" fill="var(--leaf)" strokeWidth="6">
      <path d="M344 516 Q140 481 102 280 M278 496 Q181 443 180 208 M335 524 Q184 424 73 441" fill="none" />
      <path d="M201 384 Q130 375 56 332 Q58 418 214 411 Q155 375 154 288 Q232 311 225 410 M240 450 Q176 363 253 315 Q283 382 240 450 M186 459 Q94 423 82 500 Q149 502 186 459 M304 508 Q166 463 146 540 Q223 562 304 508Z" />
      <path d="M90 367 L166 394 M192 337 L208 381 M246 361 L239 414 M189 526 L262 508" strokeWidth="4" stroke="var(--milk)" fill="none" />
      <Blossom x={107} y={274} size={1.18} angle={-9} />
      <Blossom x={192} y={198} size={.74} angle={14} />
      <Blossom x={71} y={442} size={.66} angle={-20} />
      <Blossom x={275} y={451} size={.87} angle={22} />
    </g>
  )
}

function Jersey() {
  return (
    <svg viewBox="0 0 1100 600" className="ox-echo-jersey" aria-hidden="true">
      <defs>
        <pattern id="ox-echo-blush" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle r="2" cx="4" cy="4" fill="var(--toffee)" stroke="none" />
        </pattern>
      </defs>
      <g stroke="var(--ink)" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">
        <g className="ox-echo-stems"><Bouquet /></g>
        <g transform="translate(1100 0) scale(-1 1)"><g className="ox-echo-stems"><Bouquet /></g></g>
        <g transform="rotate(-5 550 300)">
          <path fill="var(--toffee)" d="M392 366 Q412 482 323 521 Q529 601 776 519 Q689 475 704 353Z" />
          <path fill="var(--milk)" d="M389 460 Q465 534 565 516 L653 488 Q627 549 552 559 Q432 558 389 460" stroke="none" />
          {[0, 1].map(side => (
            <g key={side} transform={side ? 'translate(1100 0) scale(-1 1)' : undefined}>
              <path fill="var(--milk)" d="M444 154 Q375 177 328 130 Q290 93 307 30 Q315 6 327 30 Q346 87 420 75 Q458 70 473 101Z" />
              <path fill="var(--gold)" stroke="none" d="M319 82 Q350 136 436 108 L416 151 Q343 153 319 82" />
              <path fill="var(--gold)" d="M379 164 Q292 76 161 110 Q150 192 245 237 Q302 262 369 233Z" />
              <path fill="var(--toffee)" strokeWidth="7" d="M354 203 Q285 118 188 130 Q254 237 354 203Z" />
              <path d="M342 202 Q280 155 226 149 L264 178 L248 176 Q296 205 342 202" fill="var(--ink)" stroke="none" />
            </g>
          ))}
          <path fill="var(--gold)" d="M550 62 C438 52 365 86 345 180 Q331 240 347 290 Q356 350 406 417 L421 480 Q435 547 548 548 Q664 547 680 474 L694 417 Q754 335 756 268 C782 122 686 56 550 62Z" />
          <path fill="var(--toffee)" stroke="none" d="M364 167 Q338 226 357 301 Q369 357 420 414 L441 450 Q399 340 402 314 Q367 267 383 219Z M724 159 Q776 242 731 333 L680 425 L656 437 Q705 339 697 293 Q751 245 724 159" />
          <path fill="var(--milk)" stroke="none" d="M532 322 Q554 236 491 186 Q445 142 532 101 Q646 97 602 186 Q538 267 580 339 L624 421 L487 421Z" />
          <path fill="var(--milk)" d="M412 122 Q370 61 469 65 Q464 24 533 39 Q601 6 623 62 Q704 57 680 118 Q664 168 609 132 Q541 215 509 144 Q430 197 412 122Z" />
          <path fill="none" d="M510 145 Q549 113 521 97 M614 131 Q572 118 603 88 M456 127 Q438 110 453 99" strokeWidth="6" />
          {[false,true].map(flip => (
            <g key={String(flip)} transform={flip ? 'translate(1100 0) scale(-1 1)' : undefined}>
              <path d="M397 219 Q411 191 444 196" strokeWidth="8" fill="none" />
              <ellipse cx="437" cy="272" rx="32" ry="46" fill="var(--ink)" strokeWidth="4" />
              <circle cx="446" cy="255" r="13" fill="var(--milk)" stroke="none" />
              <circle cx="420" cy="281" r="5" fill="var(--milk)" stroke="none" />
              <path d="M417 249 Q386 244 383 222 M416 259 Q384 264 376 247" fill="none" strokeWidth="7" />
              <ellipse cx="428" cy="346" rx="48" ry="25" fill="url(#ox-echo-blush)" stroke="none" />
            </g>
          ))}
          <path fill="var(--milk)" d="M550 383 C478 364 387 384 399 449 Q411 531 552 520 C674 531 716 463 695 419 Q667 362 550 383Z" />
          <path fill="var(--ink)" stroke="none" d="M453 438 C443 403 502 398 495 439 Q489 453 476 441 Q459 454 453 438 M605 439 C598 398 657 403 647 438 Q640 454 624 441 Q611 453 605 439" />
          <path d="M485 467 C509 500 586 510 629 458" fill="none" strokeWidth="8" />
          <path d="M618 454 Q633 451 638 466" strokeWidth="7" fill="none" />
          <path d="M689 154 Q668 80 728 84 Q737 124 689 154 M693 156 Q739 183 769 124 Q724 120 693 156" fill="var(--leaf)" strokeWidth="6" />
          <Blossom x={672} y={155} size={.81} angle={13} />
        </g>
      </g>
    </svg>
  )
}

function DairySeal() {
  return (
    <svg viewBox="0 0 160 160" className="ox-echo-wrappress">
      <defs>
        <path id="ox-echo-seal-type" d="M80 138 A58 58 0 1 1 80 22 A58 58 0 1 1 80 138" />
      </defs>
      <circle cx="80" cy="80" r="76" stroke="var(--ink)" strokeWidth="5" strokeDasharray="2 4" fill="var(--milk)" />
      <circle cx="80" cy="80" r="71" fill="var(--ink)" />
      <circle cx="80" cy="80" r="50" fill="var(--milk)" />
      <text fill="var(--milk)" letterSpacing="1.1">
        <textPath href="#ox-echo-seal-type" startOffset="50%" textAnchor="middle">SET 7 · DESIGNED BY GPT 6.3 ASTRA</textPath>
      </text>
      <g stroke="var(--ink)" aria-hidden="true">
        <Blossom x={80} y={80} size={.68} />
        <path d="M65 141 Q80 146 96 141" fill="none" stroke="var(--gold)" strokeWidth="4" />
      </g>
    </svg>
  )
}

export default function Buttercup() {
  return (
    <main className="th-ox-echo-buttercup">
      <div className="ox-echo-wrapper">
        <header className="ox-echo-brand">
          <div>Sweet cream butter</div>
          <h1>Buttercup</h1>
        </header>
        <figure aria-label="A honey-coloured Jersey cow with cream curls wears a buttercup among sprays of yellow flowers">
          <Jersey />
        </figure>
        <DairySeal />
        <p>Rich milk from a little brown cow. The high butterfat in Jersey milk makes it a favourite in the creamery.</p>
      </div>
    </main>
  )
}

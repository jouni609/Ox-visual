import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './nandi.css'

export default function Nandi() {
  const reduced = useReducedMotion()
  const [ringCount, setRingCount] = useState(0)
  const [ringing, setRinging] = useState(false)

  useEffect(() => {
    if (!ringing) return undefined
    const timer = window.setTimeout(() => setRinging(false), 1600)
    return () => window.clearTimeout(timer)
  }, [ringing])

  const handleRing = () => {
    setRingCount((prev) => prev + 1)
    setRinging(true)
  }

  return (
    <main className="ox-crown-nandi-page th-ox-crown-nandi">
      <div className="ox-crown-nandi-layout">
        <section className="ox-crown-nandi-editorial">
          <div className="ox-crown-nandi-heading">
            <p className="ox-crown-nandi-kicker">
              <span>PLATE 03 · BOS INDICUS</span>
              <span className="ox-crown-nandi-sanskrit" lang="hi">
                नन्दी
              </span>
            </p>
            <h1 className="ox-crown-nandi-title">NANDI</h1>
            <p className="ox-crown-nandi-copy">
              Seated forever before the inner sanctum, the sacred zebu waits with folded hooves and steady gaze. Cast in Chola bronze and dressed in fresh marigold, stillness itself becomes devotion.
            </p>
          </div>

          <div className="ox-crown-nandi-plaque" role="note">
            <span className="ox-crown-nandi-rivet" aria-hidden="true" />
            <span className="ox-crown-nandi-sig">SET 3 · DESIGNED BY GEMINI 4 NEON</span>
            <span className="ox-crown-nandi-rivet" aria-hidden="true" />
          </div>
        </section>

        <figure
          className="ox-crown-nandi-stage"
          aria-label="Bronze relief illustration of Nandi, the seated sacred zebu bull with towering shoulder hump, crescent horns, and marigold garland resting on a lamp-lit stone pedestal"
        >
          <button
            type="button"
            className={`ox-crown-nandi-bell-btn${ringing ? ' ox-crown-nandi-bell-active' : ''}`}
            onClick={handleRing}
            aria-label="Ring temple bell above Nandi"
          >
            <span className="ox-crown-nandi-bell-chain" aria-hidden="true" />
            <svg className="ox-crown-nandi-bell-icon" viewBox="0 0 64 76" aria-hidden="true">
              <path
                d="M32 6 C22 6 16 14 14 28 L8 54 C6 59 10 62 16 62 L48 62 C54 62 58 59 56 54 L50 28 C48 14 42 6 32 6 Z"
                fill="#E5B663"
                stroke="#3A230C"
                strokeWidth="3"
              />
              <path d="M16 48 L48 48" stroke="#8C591D" strokeWidth="3" />
              <circle cx="32" cy="64" r="6" fill="#F6D58B" stroke="#3A230C" strokeWidth="2.5" />
            </svg>
            <span className="ox-crown-nandi-bell-hint">RING BELL</span>
          </button>

          <motion.svg
            className="ox-crown-nandi-svg"
            viewBox="0 0 920 740"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <radialGradient id="ox-crown-nandi-aura" cx="50%" cy="48%" r="52%">
                <stop offset="0%" stopColor="#F5B44A" stopOpacity="0.46" />
                <stop offset="56%" stopColor="#26646B" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0B1F24" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ox-crown-nandi-bronze" x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stopColor="#F5D388" />
                <stop offset="38%" stopColor="#D7A14E" />
                <stop offset="76%" stopColor="#9D6B2A" />
                <stop offset="100%" stopColor="#5D3C17" />
              </linearGradient>
              <linearGradient id="ox-crown-nandi-verdigris" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#65BBAE" />
                <stop offset="100%" stopColor="#2A6D68" />
              </linearGradient>
              <linearGradient id="ox-crown-nandi-stone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B5B60" />
                <stop offset="100%" stopColor="#172F34" />
              </linearGradient>
              <linearGradient id="ox-crown-nandi-horn" x1="0" y1="1" x2="0.3" y2="0">
                <stop offset="0%" stopColor="#9A6829" />
                <stop offset="60%" stopColor="#F4D489" />
                <stop offset="100%" stopColor="#FFF2CB" />
              </linearGradient>
            </defs>

            <path
              d="M92 640 L92 318 C92 142 254 58 460 58 C666 58 828 142 828 318 L828 640 Z"
              fill="#112E34"
              stroke="#57A195"
              strokeWidth="3.5"
              opacity="0.92"
            />
            <path
              d="M122 630 L122 326 C122 172 272 92 460 92 C648 92 798 172 798 326 L798 630 Z"
              fill="none"
              stroke="#DDA959"
              strokeWidth="2"
              strokeDasharray="6 8"
              opacity="0.55"
            />

            <ellipse cx="460" cy="368" rx="340" ry="260" fill="url(#ox-crown-nandi-aura)" />

            {ringCount > 0 && !reduced && (
              <motion.circle
                key={ringCount}
                cx="460"
                cy="240"
                r="60"
                fill="none"
                stroke="#F7D78C"
                strokeWidth="3"
                initial={{ r: 36, opacity: 0.9 }}
                animate={{ r: 310, opacity: 0 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            )}

            <g className="ox-crown-nandi-smoke">
              <path
                d="M150 510 C132 456 174 422 152 368 C134 322 164 282 148 240"
                fill="none"
                stroke="#A8D6CF"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.34"
              />
              <path
                d="M770 510 C786 458 750 420 772 364 C788 320 756 276 774 236"
                fill="none"
                stroke="#A8D6CF"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.34"
              />
            </g>

            <path
              d="M104 576 L816 576 L840 618 L80 618 Z"
              fill="url(#ox-crown-nandi-stone)"
              stroke="#5BA79A"
              strokeWidth="2.5"
            />
            <rect x="64" y="618" width="792" height="34" rx="4" fill="#13292E" stroke="#DDA959" strokeWidth="2.2" />
            <path
              d="M126 576 Q156 594 186 576 Q216 594 246 576 Q276 594 306 576 Q336 594 366 576 Q396 594 426 576 Q456 594 486 576 Q516 594 546 576 Q576 594 606 576 Q636 594 666 576 Q696 594 726 576 Q756 594 786 576"
              fill="none"
              stroke="#DDA959"
              strokeWidth="2.5"
              opacity="0.72"
            />

            <g>
              <path d="M122 576 L178 576 L168 552 L132 552 Z" fill="#C9913F" stroke="#2B1A09" strokeWidth="2.5" />
              <path d="M116 552 C136 544 164 544 184 552 C176 566 124 566 116 552 Z" fill="#E8B968" />
              <path
                className="ox-crown-nandi-flame"
                d="M150 548 C139 532 142 512 150 496 C158 512 161 532 150 548 Z"
                fill="#F7A72B"
              />
              <path
                className="ox-crown-nandi-flame"
                d="M150 546 C145 536 146 524 150 514 C154 524 155 536 150 546 Z"
                fill="#FFF1B8"
              />
            </g>

            <g>
              <path d="M742 576 L798 576 L788 552 L752 552 Z" fill="#C9913F" stroke="#2B1A09" strokeWidth="2.5" />
              <path d="M736 552 C756 544 784 544 804 552 C796 566 744 566 736 552 Z" fill="#E8B968" />
              <path
                className="ox-crown-nandi-flame"
                d="M770 548 C759 532 762 512 770 496 C778 512 781 532 770 548 Z"
                fill="#F7A72B"
              />
              <path
                className="ox-crown-nandi-flame"
                d="M770 546 C765 536 766 524 770 514 C774 524 775 536 770 546 Z"
                fill="#FFF1B8"
              />
            </g>

            <path
              d="M238 272 C196 246 172 204 188 148 C198 186 222 218 258 238 Z"
              fill="url(#ox-crown-nandi-horn)"
              stroke="#241608"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            <path
              d="M708 424 C748 456 754 514 714 556 C678 578 614 576 556 574 C536 574 522 558 538 544 C562 528 608 534 654 522 C690 512 706 474 696 446 Z"
              fill="#7A4F1D"
              stroke="#241608"
              strokeWidth="3.5"
            />

            <path
              d="M320 296 C348 256 386 204 440 200 C494 196 526 250 562 290 C618 308 692 314 730 364 C762 408 758 492 716 544 C684 576 614 576 534 576 L264 576 C228 576 204 562 206 536 C208 508 242 496 278 492 C264 460 258 424 276 376 Z"
              fill="url(#ox-crown-nandi-bronze)"
              stroke="#241608"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            <path
              d="M352 290 C376 252 406 218 442 216 C478 216 504 254 532 292 C584 316 654 320 692 356 C650 342 586 340 526 320 C486 306 462 260 434 256 C402 252 378 274 352 290 Z"
              fill="#FFF0C4"
              opacity="0.78"
            />

            <path
              d="M474 316 C532 326 604 328 666 350 L656 468 C614 484 534 486 468 468 Z"
              fill="#1E5252"
              stroke="#241608"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M482 328 C534 338 598 340 654 358 L646 444 C606 458 538 460 478 444 Z"
              fill="none"
              stroke="#F3CF82"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <path
              d="M468 468 Q490 490 514 472 Q538 492 562 474 Q586 492 610 474 Q634 490 656 468"
              fill="none"
              stroke="#F3CF82"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <polygon points="562,366 594,394 562,422 530,394" fill="#DDA959" stroke="#241608" strokeWidth="2.5" />
            <circle cx="562" cy="394" r="10" fill="#D93829" stroke="#241608" strokeWidth="2" />

            <path
              d="M276 380 C252 426 254 474 282 512 C308 488 326 464 334 422 C314 412 296 398 276 380 Z"
              fill="#B37D36"
              stroke="#241608"
              strokeWidth="3"
            />
            <path
              d="M274 408 Q298 424 322 414 M268 440 Q296 456 322 444 M270 472 Q294 484 314 474"
              fill="none"
              stroke="#4D3010"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d="M244 514 C282 484 358 476 410 502 C434 516 442 544 424 568 C406 576 364 574 328 574 L246 574 C216 574 202 554 214 532 C222 520 232 518 244 514 Z"
              fill="#C79243"
              stroke="#241608"
              strokeWidth="3.8"
            />
            <path
              d="M292 528 C332 520 374 524 406 544"
              fill="none"
              stroke="#6B4416"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M206 542 L244 542 L248 574 L202 574 Z"
              fill="#2B2118"
              stroke="#120D08"
              strokeWidth="2.5"
            />
            <line x1="224" y1="544" x2="224" y2="574" stroke="#8C7456" strokeWidth="2" />

            <path
              d="M524 532 C568 482 648 456 704 486 C726 504 716 558 674 574 L528 574 C504 574 504 550 524 532 Z"
              fill="#B88337"
              stroke="#241608"
              strokeWidth="3.8"
            />
            <path
              d="M578 524 C618 504 662 504 692 522"
              fill="none"
              stroke="#6B4416"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M506 548 L544 546 L546 574 L502 574 Z"
              fill="#2B2118"
              stroke="#120D08"
              strokeWidth="2.5"
            />

            <g className={`ox-crown-nandi-garland${ringing ? ' ox-crown-nandi-garland-sway' : ''}`}>
              <path
                d="M342 292 C366 364 364 438 308 492"
                fill="none"
                stroke="#D93829"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <circle cx="352" cy="316" r="12" fill="#F59E22" stroke="#5A280A" strokeWidth="2" />
              <circle cx="358" cy="346" r="11" fill="#FBF2DC" stroke="#5A280A" strokeWidth="2" />
              <circle cx="358" cy="376" r="12" fill="#F59E22" stroke="#5A280A" strokeWidth="2" />
              <circle cx="350" cy="408" r="11" fill="#E34B2B" stroke="#5A280A" strokeWidth="2" />
              <circle cx="338" cy="438" r="12" fill="#F59E22" stroke="#5A280A" strokeWidth="2" />
              <circle cx="322" cy="466" r="11" fill="#FBF2DC" stroke="#5A280A" strokeWidth="2" />
              <circle cx="304" cy="492" r="12" fill="#F59E22" stroke="#5A280A" strokeWidth="2" />
            </g>

            <path
              d="M278 270 C316 274 342 302 338 342 C334 388 292 414 238 416 C192 418 158 402 150 382 C142 362 154 338 178 320 C206 298 228 272 278 270 Z"
              fill="url(#ox-crown-nandi-bronze)"
              stroke="#241608"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            <path
              d="M174 334 C156 346 146 368 154 388 C164 408 192 414 218 404 C232 396 236 376 226 356 C214 336 192 324 174 334 Z"
              fill="#A8742D"
              stroke="#241608"
              strokeWidth="3"
            />
            <ellipse cx="172" cy="372" rx="8" ry="11" transform="rotate(-18 172 372)" fill="#241608" />
            <path d="M166 394 Q190 402 214 394" fill="none" stroke="#241608" strokeWidth="3.2" strokeLinecap="round" />

            <path
              d="M294 300 C328 296 362 312 370 338 C346 348 314 342 292 322 Z"
              fill="#C89344"
              stroke="#241608"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M304 314 C324 314 342 322 354 332" fill="none" stroke="#5A3912" strokeWidth="3" strokeLinecap="round" />

            <path d="M222 334 Q240 322 258 334 Q240 344 222 334 Z" fill="#1F140A" />
            <circle cx="238" cy="333" r="3.4" fill="#FFF3C8" />
            <path d="M214 322 Q240 310 264 324" fill="none" stroke="#FFF0C4" strokeWidth="3.5" strokeLinecap="round" />

            <path d="M212 302 L222 288 L232 302 L222 314 Z" fill="#D93829" />

            <path
              d="M282 280 C244 260 220 218 232 152 C244 192 268 228 308 248 C312 264 298 282 282 280 Z"
              fill="url(#ox-crown-nandi-horn)"
              stroke="#241608"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M284 264 C256 244 240 212 242 174"
              fill="none"
              stroke="#FFF8E2"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </motion.svg>
        </figure>
      </div>
    </main>
  )
}

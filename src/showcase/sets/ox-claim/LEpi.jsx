import { useEffect, useRef } from 'react'
import './l-epi.css'

export default function LEpi() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const draw = () => {
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const sky = ctx.createLinearGradient(0, 0, w * 0.85, h)
      sky.addColorStop(0, '#181d34')
      sky.addColorStop(0.52, '#222844')
      sky.addColorStop(1, '#15192c')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, w, h)

      const glow = ctx.createRadialGradient(w * 0.78, h * 0.44, 18, w * 0.76, h * 0.46, Math.max(w, h) * 0.56)
      glow.addColorStop(0, 'rgba(244, 200, 91, 0.22)')
      glow.addColorStop(0.45, 'rgba(244, 200, 91, 0.06)')
      glow.addColorStop(1, 'rgba(24, 29, 52, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      let seed = 19660417
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0
        return seed / 4294967296
      }

      const specks = Math.min(5200, Math.floor((w * h) / 260))
      for (let i = 0; i < specks; i++) {
        const x = rand() * w
        const y = rand() * h
        const a = rand() * 0.055
        ctx.fillStyle = rand() > 0.45 ? `rgba(247, 240, 224, ${a})` : `rgba(10, 12, 22, ${a * 1.4})`
        ctx.fillRect(x, y, 1.5, 1.5)
      }

      ctx.strokeStyle = 'rgba(247, 240, 224, 0.035)'
      ctx.lineWidth = 1
      for (let y = 0; y < h; y += 6) {
        if (rand() > 0.55) {
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(w, y + (rand() - 0.5) * 2)
          ctx.stroke()
        }
      }
    }

    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [])

  return (
    <main className="th-ox-claim-lepi">
      <canvas ref={canvasRef} className="ox-claim-lepi-grain" aria-hidden="true" />

      <div className="ox-claim-lepi-poster">
        <header className="ox-claim-lepi-header">
          <p className="ox-claim-lepi-kicker" lang="fr">UN FILM DE HENRI DELAUNAY</p>
          <h1 className="ox-claim-lepi-title" lang="fr">L’Épi</h1>
          <p className="ox-claim-lepi-sub" lang="fr">UNE COMÉDIE NOCTURNE · PARIS 1966</p>
        </header>

        <figure className="ox-claim-lepi-stage" aria-hidden="true">
          <svg className="ox-claim-lepi-svg" viewBox="0 0 1120 700" role="presentation">
            <defs>
              <linearGradient id="ox-claim-lepi-wall" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2e3556" />
                <stop offset="100%" stopColor="#1e233b" />
              </linearGradient>
              <linearGradient id="ox-claim-lepi-room" x1="0.2" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#fbe39c" />
                <stop offset="55%" stopColor="#f0bd4f" />
                <stop offset="100%" stopColor="#cf8e2d" />
              </linearGradient>
              <linearGradient id="ox-claim-lepi-spill" x1="1" y1="0.4" x2="0" y2="0.7">
                <stop offset="0%" stopColor="#f7cc64" stopOpacity="0.44" />
                <stop offset="55%" stopColor="#f7cc64" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#f7cc64" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ox-claim-lepi-body" x1="0" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#fcf5e8" />
                <stop offset="68%" stopColor="#ebe0ca" />
                <stop offset="100%" stopColor="#c4b59e" />
              </linearGradient>
              <linearGradient id="ox-claim-lepi-patch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#853924" />
                <stop offset="55%" stopColor="#5f2416" />
                <stop offset="100%" stopColor="#3c150d" />
              </linearGradient>
              <linearGradient id="ox-claim-lepi-horn" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#f2e6c8" />
                <stop offset="66%" stopColor="#c9b282" />
                <stop offset="100%" stopColor="#3e2f24" />
              </linearGradient>
              <linearGradient id="ox-claim-lepi-tongue" x1="0" y1="0.8" x2="1" y2="0.1">
                <stop offset="0%" stopColor="#d46270" />
                <stop offset="55%" stopColor="#eb8691" />
                <stop offset="100%" stopColor="#f6adb3" />
              </linearGradient>
              <clipPath id="ox-claim-lepi-cow-clip">
                <path d="M 86 172 C 98 144, 126 130, 162 138 C 194 146, 224 142, 258 130 C 284 120, 314 126, 348 136 C 392 146, 434 134, 464 120 C 482 114, 514 126, 540 148 C 560 164, 572 180, 568 202 C 564 218, 546 226, 524 222 C 504 218, 488 222, 466 216 C 446 222, 412 240, 378 264 C 350 284, 318 294, 286 296 C 242 302, 192 300, 152 288 C 130 280, 114 268, 102 246 C 88 222, 76 198, 86 172 Z" />
              </clipPath>
              <clipPath id="ox-claim-lepi-window-clip">
                <rect x="706" y="132" width="322" height="396" rx="4" />
              </clipPath>
            </defs>

            <g id="ox-claim-lepi-sky">
              <path d="M 196 86 A 38 38 0 1 0 242 134 A 30 30 0 1 1 196 86 Z" fill="#f7e6b2" opacity="0.92" />
              <circle cx="96" cy="112" r="2.2" fill="#f7e6b2" opacity="0.65" />
              <circle cx="348" cy="72" r="1.8" fill="#f7e6b2" opacity="0.55" />
              <circle cx="482" cy="96" r="2.4" fill="#f7e6b2" opacity="0.6" />
              <circle cx="622" cy="54" r="1.8" fill="#f7e6b2" opacity="0.48" />
            </g>

            <g id="ox-claim-lepi-townhouse">
              <path d="M 468 94 L 1094 94 L 1094 612 L 468 612 Z" fill="url(#ox-claim-lepi-wall)" />
              <path d="M 448 94 L 510 34 L 1096 34 L 1096 94 Z" fill="#171b2f" />
              <rect x="536" y="16" width="24" height="36" fill="#1b2036" />
              <rect x="574" y="22" width="18" height="28" fill="#1b2036" />
              <line x1="468" y1="94" x2="1094" y2="94" stroke="#424b75" strokeWidth="4" />
              <rect x="514" y="164" width="96" height="158" fill="#171c31" stroke="#3c446b" strokeWidth="3" />
              <line x1="562" y1="164" x2="562" y2="322" stroke="#3c446b" strokeWidth="3" />
              <line x1="514" y1="242" x2="610" y2="242" stroke="#3c446b" strokeWidth="3" />
              <rect x="488" y="164" width="22" height="158" fill="#232945" stroke="#3a4266" strokeWidth="2" />
              <rect x="614" y="164" width="22" height="158" fill="#232945" stroke="#3a4266" strokeWidth="2" />
            </g>

            <g id="ox-claim-lepi-street">
              <path d="M 28 584 C 240 568, 480 572, 1096 594 L 1096 680 L 28 680 Z" fill="#14182b" />
              <path d="M 704 528 L 236 656 L 680 664 L 1030 528 Z" fill="url(#ox-claim-lepi-spill)" />
              <g fill="none" stroke="#353d61" strokeWidth="2" opacity="0.55">
                <ellipse cx="144" cy="628" rx="34" ry="8" />
                <ellipse cx="236" cy="638" rx="40" ry="9" />
                <ellipse cx="348" cy="642" rx="42" ry="9" />
                <ellipse cx="468" cy="636" rx="38" ry="8" />
                <ellipse cx="590" cy="644" rx="44" ry="9" />
                <ellipse cx="722" cy="634" rx="38" ry="8" />
              </g>
            </g>

            <g id="ox-claim-lepi-bedroom-window">
              <rect x="652" y="128" width="46" height="404" fill="#1d233d" stroke="#47507a" strokeWidth="2.5" />
              <g stroke="#323a5e" strokeWidth="2">
                <line x1="658" y1="156" x2="692" y2="156" />
                <line x1="658" y1="184" x2="692" y2="184" />
                <line x1="658" y1="212" x2="692" y2="212" />
                <line x1="658" y1="240" x2="692" y2="240" />
                <line x1="658" y1="268" x2="692" y2="268" />
                <line x1="658" y1="296" x2="692" y2="296" />
                <line x1="658" y1="324" x2="692" y2="324" />
                <line x1="658" y1="352" x2="692" y2="352" />
                <line x1="658" y1="380" x2="692" y2="380" />
                <line x1="658" y1="408" x2="692" y2="408" />
                <line x1="658" y1="436" x2="692" y2="436" />
                <line x1="658" y1="464" x2="692" y2="464" />
                <line x1="658" y1="492" x2="692" y2="492" />
              </g>
              <rect x="1036" y="128" width="44" height="404" fill="#1d233d" stroke="#47507a" strokeWidth="2.5" />

              <rect x="706" y="132" width="322" height="396" rx="4" fill="url(#ox-claim-lepi-room)" />

              <g clipPath="url(#ox-claim-lepi-window-clip)">
                <rect x="706" y="132" width="322" height="190" fill="#f9d87b" opacity="0.55" />
                <rect x="756" y="176" width="66" height="82" fill="#d99738" stroke="#6c3d1a" strokeWidth="3" />
                <circle cx="789" cy="212" r="14" fill="#f9e29c" />

                <path d="M 962 198 L 992 198 L 1002 238 L 952 238 Z" fill="#fff3cc" stroke="#8a5620" strokeWidth="2.5" />
                <rect x="974" y="238" width="6" height="44" fill="#6c3d1a" />
                <rect x="954" y="282" width="48" height="10" rx="3" fill="#6c3d1a" />

                <g id="ox-claim-lepi-bed-and-sleeper">
                  <rect x="988" y="344" width="14" height="184" fill="#633319" />
                  <circle cx="995" cy="340" r="9" fill="#d49e38" />
                  <rect x="736" y="424" width="266" height="108" fill="#5e291d" />
                  <path d="M 744 432 C 800 416, 868 412, 922 426 L 988 430 L 988 526 L 744 526 Z" fill="#8f2d27" />
                  <path d="M 768 436 L 768 526 M 804 428 L 804 526 M 840 426 L 840 526 M 876 426 L 876 526 M 912 430 L 912 526" stroke="#f2dfb8" strokeWidth="4" opacity="0.28" />

                  <ellipse cx="892" cy="414" rx="58" ry="26" fill="#fcf5e6" stroke="#d4bfa0" strokeWidth="2.5" />

                  <path d="M 852 426 C 856 398, 882 384, 916 390 C 934 394, 948 410, 952 432 Z" fill="#2c4472" />
                  <path d="M 870 400 L 874 428 M 892 394 L 896 428 M 914 396 L 918 428" stroke="#f7f1e3" strokeWidth="3.2" />

                  <ellipse cx="842" cy="388" rx="33" ry="29" fill="#f2c4a6" stroke="#854a34" strokeWidth="2" />
                  <path d="M 808 389 C 804 391, 804 396, 809 398" fill="#f2c4a6" stroke="#854a34" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M 822 390 C 828 394, 836 394, 842 390" fill="none" stroke="#472216" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M 848 392 C 853 394, 858 393, 862 390" fill="none" stroke="#472216" strokeWidth="2" strokeLinecap="round" />
                  <ellipse cx="828" cy="399" rx="6" ry="3.5" fill="#e5938a" opacity="0.45" />
                  <path d="M 830 405 C 836 408, 844 407, 848 403" fill="none" stroke="#854a34" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M 838 358 C 860 356, 878 370, 874 394 C 864 394, 858 382, 848 374 C 834 364, 822 368, 814 374 C 814 362, 824 358, 838 358 Z" fill="#241c1b" />

                  <g className="ox-claim-lepi-cowlick">
                    <path d="M 826 364 C 804 344, 796 310, 816 286 C 834 264, 864 274, 856 298 C 850 314, 832 314, 828 302 C 826 292, 836 288, 840 294" fill="none" stroke="#1e1717" strokeWidth="9.5" strokeLinecap="round" />
                    <path d="M 826 364 C 804 344, 796 310, 816 286 C 834 264, 864 274, 856 298" fill="none" stroke="#3c2f2d" strokeWidth="3.5" strokeLinecap="round" />
                  </g>
                </g>

                <path className="ox-claim-lepi-curtain" d="M 976 132 L 1028 132 L 1028 456 C 998 420, 992 350, 984 282 C 978 230, 976 178, 976 132 Z" fill="#fcf5e3" opacity="0.72" />
              </g>

              <rect x="706" y="132" width="322" height="396" rx="4" fill="none" stroke="#452b1a" strokeWidth="10" />
              <rect x="694" y="524" width="346" height="20" rx="3" fill="#3a4268" stroke="#535d8a" strokeWidth="2.5" />
            </g>

            <g id="ox-claim-lepi-cow" transform="translate(88 182) scale(1.14)">
              <ellipse cx="222" cy="416" rx="190" ry="18" fill="#0c0f1d" opacity="0.56" />

              <g id="ox-claim-lepi-far-legs">
                <path d="M 136 254 C 146 284, 152 308, 146 334 C 142 356, 144 378, 146 394 L 160 408 L 138 412 L 128 394 C 126 372, 126 346, 124 328 C 118 302, 112 278, 108 258 Z" fill="#b4a28b" />
                <path d="M 138 396 L 160 408 L 154 414 L 134 414 L 128 400 Z" fill="#2d1f19" />
                <path d="M 314 248 C 328 278, 336 306, 338 330 C 344 356, 348 378, 354 394 L 372 408 L 348 412 L 336 396 C 328 374, 322 350, 318 330 C 308 302, 298 278, 290 258 Z" fill="#b4a28b" />
                <path d="M 346 396 L 372 408 L 366 414 L 344 414 L 338 400 Z" fill="#2d1f19" />
              </g>

              <g id="ox-claim-lepi-far-horn">
                <path d="M 484 118 C 504 100, 522 86, 534 72 C 522 96, 508 114, 492 126 Z" fill="#a89373" />
                <path d="M 464 134 C 446 122, 424 120, 412 128 C 424 140, 444 146, 464 144 Z" fill="#c7b59d" />
              </g>

              <g id="ox-claim-lepi-tail">
                <path d="M 88 176 C 72 204, 66 264, 62 336" fill="none" stroke="#dbceb9" strokeWidth="6.5" strokeLinecap="round" />
                <path d="M 88 176 C 72 204, 66 264, 62 336" fill="none" stroke="#6c3020" strokeWidth="2.5" strokeLinecap="round" opacity="0.48" />
                <path d="M 62 328 C 48 344, 44 366, 56 382 C 68 370, 74 348, 64 328 Z" fill="#4f2015" />
                <path d="M 60 340 C 55 352, 55 364, 58 376" fill="none" stroke="#2c110b" strokeWidth="2" strokeLinecap="round" />
              </g>

              <g id="ox-claim-lepi-udder">
                <path d="M 148 282 C 150 314, 168 332, 194 330 C 216 328, 228 312, 232 290 Z" fill="#f0c3c1" />
                <path d="M 164 324 L 160 340 M 182 328 L 180 344 M 202 324 L 204 338" stroke="#d89696" strokeWidth="5" strokeLinecap="round" />
              </g>

              <path d="M 86 172 C 98 144, 126 130, 162 138 C 194 146, 224 142, 258 130 C 284 120, 314 126, 348 136 C 392 146, 434 134, 464 120 C 482 114, 514 126, 540 148 C 560 164, 572 180, 568 202 C 564 218, 546 226, 524 222 C 504 218, 488 222, 466 216 C 446 222, 412 240, 378 264 C 350 284, 318 294, 286 296 C 242 302, 192 300, 152 288 C 130 280, 114 268, 102 246 C 88 222, 76 198, 86 172 Z" fill="url(#ox-claim-lepi-body)" />

              <g clipPath="url(#ox-claim-lepi-cow-clip)">
                <path d="M 176 132 C 216 140, 248 124, 296 124 C 322 152, 308 194, 290 228 C 272 260, 244 286, 204 276 C 174 268, 164 232, 156 194 C 152 170, 160 144, 176 132 Z" fill="url(#ox-claim-lepi-patch)" />
                <path d="M 78 152 C 106 138, 134 144, 148 172 C 156 190, 144 220, 126 234 C 108 248, 86 244, 74 218 Z" fill="url(#ox-claim-lepi-patch)" />
                <path d="M 322 134 C 354 132, 386 140, 414 132 C 426 160, 418 196, 394 222 C 370 246, 336 254, 314 236 C 300 212, 304 164, 322 134 Z" fill="url(#ox-claim-lepi-patch)" />
                <path d="M 218 158 C 228 176, 232 204, 224 228 M 252 146 C 264 174, 266 208, 256 238 M 344 152 C 354 176, 354 202, 344 224" stroke="#36140c" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.24" />
                <ellipse cx="236" cy="186" rx="18" ry="12" transform="rotate(-14 236 186)" fill="#451910" opacity="0.32" />
                <ellipse cx="272" cy="176" rx="14" ry="10" transform="rotate(10 272 176)" fill="#451910" opacity="0.26" />
                <ellipse cx="364" cy="182" rx="16" ry="11" transform="rotate(-8 364 182)" fill="#451910" opacity="0.28" />
                <path d="M 100 248 C 166 276, 256 284, 344 252 C 396 232, 456 206, 536 206 L 540 244 L 300 320 L 100 310 Z" fill="#2c3152" opacity="0.34" />
                <path d="M 484 138 C 504 134, 522 144, 524 160 C 526 174, 510 184, 492 178 C 476 174, 470 152, 484 138 Z" fill="#5c2417" />
                <path d="M 540 152 C 558 160, 572 178, 570 200 C 566 218, 548 226, 528 222 C 520 202, 526 172, 540 152 Z" fill="#ebaba8" />
                <path d="M 466 116 L 574 116 L 574 232 L 486 232 C 476 196, 470 156, 466 116 Z" fill="#f9d872" opacity="0.18" />
              </g>

              <g id="ox-claim-lepi-near-legs">
                <path d="M 94 190 C 122 192, 146 218, 144 258 C 140 288, 118 312, 110 338 C 108 358, 114 380, 116 398 L 132 412 L 102 416 L 92 396 C 90 374, 86 352, 86 334 C 94 306, 94 274, 84 240 Z" fill="#efe4d2" />
                <path d="M 92 210 C 108 210, 124 228, 126 254 C 116 268, 96 266, 86 244 Z" fill="#632719" />
                <path d="M 102 398 L 132 412 L 126 418 L 98 418 L 92 400 Z" fill="#2d1f19" />
                <path d="M 113 406 L 114 418" stroke="#efe4d2" strokeWidth="1.6" />

                <path d="M 260 226 C 288 224, 314 244, 312 280 C 310 304, 306 322, 308 338 C 310 358, 312 380, 314 398 L 332 412 L 302 416 L 292 398 C 288 376, 286 354, 284 338 C 280 314, 274 294, 268 274 Z" fill="#f2e8d6" />
                <path d="M 276 234 C 296 238, 310 256, 306 282 L 280 286 Z" fill="#612518" />
                <path d="M 300 398 L 332 412 L 326 418 L 298 418 L 292 400 Z" fill="#2d1f19" />
                <path d="M 312 406 L 313 418" stroke="#f2e8d6" strokeWidth="1.6" />
              </g>

              <g id="ox-claim-lepi-head-features">
                <g className="ox-claim-lepi-tongue">
                  <path d="M 556 202 C 590 206, 622 192, 646 154 C 652 142, 642 132, 632 142 C 614 164, 594 188, 560 192 Z" fill="url(#ox-claim-lepi-tongue)" />
                  <path d="M 564 198 C 592 196, 616 180, 636 150" fill="none" stroke="#b94c59" strokeWidth="2.2" strokeLinecap="round" />
                </g>

                <ellipse cx="552" cy="184" rx="6.5" ry="4" transform="rotate(-18 552 184)" fill="#7d3b40" />
                <ellipse cx="563" cy="190" rx="4.5" ry="3.2" transform="rotate(14 563 190)" fill="#7d3b40" />
                <path d="M 538 208 C 546 212, 554 210, 562 206" fill="none" stroke="#8a4449" strokeWidth="2.4" strokeLinecap="round" />

                <ellipse cx="501" cy="157" rx="8" ry="6" fill="#1d1413" />
                <circle cx="504" cy="155" r="2.2" fill="#fbf7ee" />
                <path d="M 490 151 C 498 145, 508 146, 514 152" fill="none" stroke="#2c120d" strokeWidth="2.4" strokeLinecap="round" />

                <path d="M 454 134 C 430 132, 404 142, 394 156 C 412 166, 438 164, 458 150 Z" fill="#64271a" />
                <path d="M 448 140 C 430 140, 412 148, 404 155 C 418 159, 436 156, 448 148 Z" fill="#d99794" />

                <path d="M 464 122 C 474 96, 496 76, 520 68 C 510 92, 494 114, 476 130 Z" fill="url(#ox-claim-lepi-horn)" />
                <path d="M 468 120 C 480 98, 498 82, 516 72" fill="none" stroke="#faf4e6" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
              </g>
            </g>
          </svg>
        </figure>

        <footer className="ox-claim-lepi-footer">
          <div className="ox-claim-lepi-billing" lang="fr">
            <span>AVEC <strong>CLAIRE MOREL</strong> · <strong>MARCEL VASSEUR</strong></span>
            <span>MUSIQUE <strong>GEORGES LEMOINE</strong> · 35MM EASTMANCOLOR</span>
          </div>
          <p className="ox-claim-lepi-sig">SET 17 · DESIGNED BY GEMINI NEON</p>
        </footer>
      </div>
    </main>
  )
}

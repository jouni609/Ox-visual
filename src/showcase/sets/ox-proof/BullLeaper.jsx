import { useEffect, useRef } from 'react'
import { catmullClosed, catmullOpen } from './curve.js'
import './bull-leaper.css'

const BODY_PTS = [
  [764, 246, 0.14], [794, 256, 0.14], [834, 282, 0.12],
  [874, 322, 0.12], [906, 356, 0.10], [924, 376, 0.08],
  [926, 402, 0.08], [910, 424, 0.08], [880, 428, 0.08],
  [850, 416, 0.10], [816, 408, 0.12], [786, 398, 0.12],
  [774, 426, 0.14], [762, 462, 0.14], [746, 492, 0.14],
  [770, 518, 0.12], [804, 548, 0.10], [830, 576, 0.08],
  [832, 594, 0.08], [798, 626, 0.08], [780, 648, 0.06],
  [786, 668, 0.04], [802, 686, 0.02], [768, 690, 0.02],
  [750, 678, 0.04], [744, 658, 0.04], [746, 640, 0.06],
  [764, 608, 0.08], [774, 582, 0.08], [734, 558, 0.10],
  [694, 524, 0.12], [656, 506, 0.14], [568, 504, 0.16],
  [478, 490, 0.16], [404, 462, 0.14], [376, 464, 0.12],
  [362, 494, 0.12], [344, 532, 0.10], [326, 566, 0.08],
  [292, 612, 0.08], [272, 644, 0.06], [254, 664, 0.04],
  [234, 688, 0.02], [208, 670, 0.02], [216, 650, 0.04],
  [232, 636, 0.04], [244, 622, 0.06], [272, 584, 0.08],
  [292, 546, 0.06], [304, 506, 0.10], [286, 456, 0.12],
  [272, 396, 0.14], [276, 338, 0.14], [294, 296, 0.10],
  [326, 276, 0.12], [386, 272, 0.14], [482, 286, 0.16],
  [582, 260, 0.14], [658, 222, 0.14], [718, 224, 0.14],
]

const FAR_FORE_PTS = [
  [758, 476, 0.12], [802, 496, 0.10], [848, 514, 0.08],
  [864, 528, 0.08], [898, 564, 0.08], [918, 588, 0.06],
  [936, 606, 0.04], [954, 628, 0.02], [924, 640, 0.02],
  [908, 632, 0.04], [896, 616, 0.04], [884, 602, 0.06],
  [850, 574, 0.08], [820, 550, 0.08], [772, 534, 0.10],
  [730, 512, 0.12],
]

const FAR_HIND_PTS = [
  [310, 456, 0.12], [276, 492, 0.10], [250, 524, 0.08],
  [208, 564, 0.08], [184, 590, 0.06], [164, 606, 0.04],
  [142, 626, 0.02], [122, 608, 0.02], [130, 590, 0.04],
  [148, 576, 0.04], [162, 564, 0.06], [198, 532, 0.08],
  [226, 498, 0.06], [250, 466, 0.10], [288, 424, 0.12],
]

const NEAR_HORN_PTS = [
  [764, 260, 0.10], [794, 252, 0.14], [828, 230, 0.14],
  [852, 192, 0.14], [856, 146, 0.10], [848, 124, 0.02],
  [838, 152, 0.10], [828, 188, 0.14], [804, 218, 0.14],
  [768, 240, 0.10],
]

const FAR_HORN_PTS = [
  [800, 250, 0.10], [840, 236, 0.14], [880, 206, 0.14],
  [908, 166, 0.14], [916, 124, 0.10], [910, 102, 0.02],
  [898, 132, 0.10], [884, 166, 0.14], [854, 202, 0.14],
  [800, 234, 0.10],
]

const NEAR_EAR_PTS = [
  [758, 276, 0.10], [728, 268, 0.12], [696, 272, 0.12],
  [678, 286, 0.04], [700, 300, 0.12], [732, 302, 0.12],
  [762, 294, 0.10],
]

const FAR_EAR_PTS = [
  [804, 262, 0.10], [826, 252, 0.12], [844, 256, 0.04],
  [832, 270, 0.12], [810, 272, 0.10],
]

const TAIL_SHAFT_PTS = [
  [298, 294, 0.12], [248, 274, 0.14], [194, 296, 0.14],
  [144, 272, 0.14], [108, 234, 0.14],
]

const TAIL_TUFT_PTS = [
  [118, 242, 0.10], [102, 216, 0.14], [80, 200, 0.12],
  [72, 218, 0.04], [88, 226, 0.06], [80, 240, 0.04],
  [102, 248, 0.12], [114, 248, 0.14],
]

const BODY_PATH = catmullClosed(BODY_PTS)
const FAR_FORE_PATH = catmullClosed(FAR_FORE_PTS)
const FAR_HIND_PATH = catmullClosed(FAR_HIND_PTS)
const NEAR_HORN_PATH = catmullClosed(NEAR_HORN_PTS)
const FAR_HORN_PATH = catmullClosed(FAR_HORN_PTS)
const NEAR_EAR_PATH = catmullClosed(NEAR_EAR_PTS)
const FAR_EAR_PATH = catmullClosed(FAR_EAR_PTS)
const TAIL_PATH = catmullOpen(TAIL_SHAFT_PTS)
const TAIL_TUFT_PATH = catmullClosed(TAIL_TUFT_PTS)

function drawFrescoWall(canvas, phase) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = canvas.width
  const h = canvas.height

  const base = ctx.createLinearGradient(0, 0, w, h)
  base.addColorStop(0, '#2a7294')
  base.addColorStop(0.52, '#236282')
  base.addColorStop(1, '#1c516d')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  for (let i = 0; i < 6; i++) {
    const y = (i / 6) * h
    const seam = ctx.createLinearGradient(0, y, 0, y + h / 6)
    seam.addColorStop(0, 'rgba(244, 234, 212, 0.055)')
    seam.addColorStop(0.18, 'rgba(244, 234, 212, 0)')
    seam.addColorStop(0.86, 'rgba(14, 38, 54, 0)')
    seam.addColorStop(1, 'rgba(14, 38, 54, 0.075)')
    ctx.fillStyle = seam
    ctx.fillRect(0, y, w, h / 6)
  }

  for (let i = 0; i < 4800; i++) {
    const gx = ((i * 6599 + 19) % 10000) / 10000 * w
    const gy = ((i * 3821 + 53) % 10000) / 10000 * h
    const s = 1.4 + (i % 3) * 0.9
    if (i % 5 === 0) {
      ctx.fillStyle = 'rgba(238, 228, 202, 0.065)'
    } else if (i % 2 === 0) {
      ctx.fillStyle = 'rgba(16, 44, 62, 0.075)'
    } else {
      ctx.fillStyle = 'rgba(72, 148, 182, 0.06)'
    }
    ctx.fillRect(gx, gy, s, s)
  }

  ctx.save()
  ctx.fillStyle = '#e8dec5'
  ctx.beginPath()
  ctx.moveTo(w, 0)
  ctx.lineTo(w * 0.91, 0)
  ctx.lineTo(w * 0.94, h * 0.11)
  ctx.lineTo(w * 0.98, h * 0.19)
  ctx.lineTo(w, h * 0.25)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(0, h)
  ctx.lineTo(w * 0.11, h)
  ctx.lineTo(w * 0.07, h * 0.89)
  ctx.lineTo(w * 0.02, h * 0.81)
  ctx.lineTo(0, h * 0.72)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = 'rgba(38, 24, 17, 0.38)'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.moveTo(w * 0.24, 0)
  ctx.lineTo(w * 0.26, h * 0.12)
  ctx.lineTo(w * 0.23, h * 0.22)
  ctx.lineTo(w * 0.28, h * 0.34)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(w * 0.78, h)
  ctx.lineTo(w * 0.75, h * 0.84)
  ctx.lineTo(w * 0.79, h * 0.72)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(242, 232, 208, 0.26)'
  ctx.lineWidth = 1.1
  ctx.beginPath()
  ctx.moveTo(w * 0.24 + 1.5, 0)
  ctx.lineTo(w * 0.26 + 1.5, h * 0.12)
  ctx.lineTo(w * 0.23 + 1.5, h * 0.22)
  ctx.lineTo(w * 0.28 + 1.5, h * 0.34)
  ctx.stroke()
  ctx.restore()

  const bandH = Math.max(38, h * 0.068)
  const drawBorderBand = (yTop) => {
    ctx.fillStyle = '#e7dbc0'
    ctx.fillRect(0, yTop, w, bandH)
    ctx.fillStyle = '#d79931'
    ctx.fillRect(0, yTop + 4, w, bandH * 0.22)
    ctx.fillRect(0, yTop + bandH - bandH * 0.22 - 4, w, bandH * 0.22)
    ctx.fillStyle = '#261510'
    ctx.fillRect(0, yTop, w, 3.5)
    ctx.fillRect(0, yTop + bandH - 3.5, w, 3.5)

    const cell = bandH * 1.45
    const count = Math.ceil(w / cell) + 1
    for (let i = 0; i < count; i++) {
      const rx = i * cell + cell * 0.5
      const ry = yTop + bandH * 0.5
      const r = bandH * 0.22
      ctx.fillStyle = i % 2 === 0 ? '#b24722' : '#246688'
      ctx.beginPath()
      ctx.arc(rx, ry, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#f2e7cf'
      ctx.beginPath()
      ctx.arc(rx, ry, r * 0.42, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#261510'
      ctx.lineWidth = 1.8
      ctx.beginPath()
      ctx.moveTo(rx - cell * 0.5, yTop + bandH * 0.26)
      ctx.lineTo(rx - cell * 0.5, yTop + bandH * 0.74)
      ctx.stroke()
    }
  }
  drawBorderBand(0)
  drawBorderBand(h - bandH)

  const sunX = w * (0.38 + Math.sin(phase) * 0.16)
  const sun = ctx.createRadialGradient(sunX, h * 0.26, w * 0.04, sunX, h * 0.36, w * 0.56)
  sun.addColorStop(0, 'rgba(255, 245, 214, 0.18)')
  sun.addColorStop(0.5, 'rgba(255, 232, 178, 0.05)')
  sun.addColorStop(1, 'rgba(255, 232, 178, 0)')
  ctx.fillStyle = sun
  ctx.fillRect(0, 0, w, h)
}

export default function BullLeaper() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      drawFrescoWall(canvas, 0)
    }
    render()
    window.addEventListener('resize', render)
    if (reduced) return () => window.removeEventListener('resize', render)

    let rafId = 0
    const start = performance.now()
    const tick = (now) => {
      const phase = ((now - start) / 6800) * Math.PI * 2
      drawFrescoWall(canvas, phase)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', render)
    }
  }, [])

  return (
    <main className="th-ox-proof-bull-leaper">
      <canvas ref={canvasRef} className="ox-proof-bl-wall" aria-hidden="true" />

      <header className="ox-proof-bl-header">
        <span className="ox-proof-bl-loc">KNOSSOS · EAST WING · c. 1550 BCE</span>
        <h1 className="ox-proof-bl-title">BULL-LEAPER</h1>
      </header>

      <div className="ox-proof-bl-stage" aria-hidden="true">
        <svg className="ox-proof-bl-svg" viewBox="20 -12 1044 776">
          <defs>
            <clipPath id="ox-proof-bl-body"><path d={BODY_PATH} /></clipPath>
            <clipPath id="ox-proof-bl-ff"><path d={FAR_FORE_PATH} /></clipPath>
            <clipPath id="ox-proof-bl-fh"><path d={FAR_HIND_PATH} /></clipPath>
            <clipPath id="ox-proof-bl-nh"><path d={NEAR_HORN_PATH} /></clipPath>
            <clipPath id="ox-proof-bl-fh2"><path d={FAR_HORN_PATH} /></clipPath>
            <linearGradient id="ox-proof-bl-hide" x1="0.3" y1="0.05" x2="0.55" y2="1">
              <stop offset="0%" stopColor="#f3e8cf" />
              <stop offset="55%" stopColor="#e8d8b6" />
              <stop offset="100%" stopColor="#d2bd94" />
            </linearGradient>
            <linearGradient id="ox-proof-bl-terra" x1="0.2" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#c75e31" />
              <stop offset="52%" stopColor="#a8431e" />
              <stop offset="100%" stopColor="#7d2d15" />
            </linearGradient>
            <linearGradient id="ox-proof-bl-far" x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#8c371c" />
              <stop offset="52%" stopColor="#af4d27" />
              <stop offset="100%" stopColor="#752b14" />
            </linearGradient>
            <linearGradient id="ox-proof-bl-belly" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#5e2412" stopOpacity="0" />
              <stop offset="58%" stopColor="#5e2412" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#3c150a" stopOpacity="0.52" />
            </linearGradient>
            <linearGradient id="ox-proof-bl-hn" x1="0.2" y1="0.9" x2="0.8" y2="0">
              <stop offset="0%" stopColor="#d2c09c" />
              <stop offset="54%" stopColor="#f4ead4" />
              <stop offset="82%" stopColor="#5c4636" />
              <stop offset="100%" stopColor="#221712" />
            </linearGradient>
            <linearGradient id="ox-proof-bl-hf" x1="0.2" y1="0.9" x2="0.8" y2="0">
              <stop offset="0%" stopColor="#b8a482" />
              <stop offset="52%" stopColor="#e4d8bc" />
              <stop offset="80%" stopColor="#4e3a2d" />
              <stop offset="100%" stopColor="#1d130e" />
            </linearGradient>
            <linearGradient id="ox-proof-bl-hoof" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#4d3d35" />
              <stop offset="60%" stopColor="#291f1b" />
              <stop offset="100%" stopColor="#16100e" />
            </linearGradient>
          </defs>

          <g transform="translate(24, 58)">
            <g className="ox-proof-bl-acrobat">
              <path d="M582 260 C586 232 584 206 574 180 L558 186 C568 212 572 238 570 264 L562 272 C570 276 584 274 590 266 Z" fill="#92381c" stroke="#261510" strokeWidth="2.4" strokeLinejoin="round" />

              <path d="M498 118 C462 108 424 102 384 86 C366 78 346 70 326 62 C314 58 308 66 318 76 C334 90 356 96 378 106 C418 124 456 130 492 140 Z" fill="#92381c" stroke="#261510" strokeWidth="2.5" strokeLinejoin="round" />

              <path d="M618 164 C598 128 564 104 514 102 C480 102 444 108 400 84 C374 68 348 48 320 34 C308 28 298 38 308 48 C332 68 358 88 388 106 C428 128 470 132 508 136 C542 140 564 156 580 184 C596 188 612 180 618 164 Z" fill="#b84c27" stroke="#261510" strokeWidth="2.6" strokeLinejoin="round" />

              <path d="M524 100 C510 112 508 128 514 142 L486 136 C482 122 486 106 498 98 Z" fill="#dfa036" stroke="#261510" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M510 100 C500 112 498 126 502 138" fill="none" stroke="#f5ebd4" strokeWidth="2.2" />

              <path d="M610 164 C622 188 634 214 644 234 L658 238 C662 246 648 250 634 244 C626 238 622 228 618 220 C608 202 600 184 590 170 Z" fill="#b84c27" stroke="#261510" strokeWidth="2.5" strokeLinejoin="round" />

              <path d="M636 168 C648 170 656 180 652 192 C648 200 638 204 628 202 L614 196 C612 182 620 166 636 168 Z" fill="#b84c27" stroke="#261510" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M618 176 C622 162 638 156 652 164 C662 170 668 182 676 196 C666 192 660 184 652 178 C656 188 656 200 652 212 C646 200 644 188 640 178 C632 176 624 178 618 176 Z" fill="#1e1411" stroke="#150d0b" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M626 186 Q632 183 638 186 Q632 189 626 186 Z" fill="#f5ebd4" />
              <circle cx="632" cy="186" r="1.4" fill="#150d0b" />
            </g>

            <path d={FAR_EAR_PATH} fill="#9e3e1e" stroke="#261510" strokeWidth="2.8" strokeLinejoin="round" />

            <path d={FAR_HORN_PATH} fill="url(#ox-proof-bl-hf)" stroke="#261510" strokeWidth="2.8" strokeLinejoin="round" />
            <g clipPath="url(#ox-proof-bl-fh2)" opacity="0.42">
              <path d="M824 226 Q830 234 832 242 M844 214 Q850 222 852 230 M864 198 Q870 206 872 214 M884 178 Q890 186 892 194" fill="none" stroke="#574030" strokeWidth="1.8" />
            </g>

            <g>
              <path d={FAR_FORE_PATH} fill="url(#ox-proof-bl-far)" stroke="#261510" strokeWidth="3" strokeLinejoin="round" />
              <g clipPath="url(#ox-proof-bl-ff)">
                <path d="M826 516 C856 510 886 520 896 546 C878 562 844 562 820 546 Z" fill="#e2d4b4" opacity="0.86" />
                <path d="M906 604 L956 626 L928 648 L892 626 Z" fill="url(#ox-proof-bl-hoof)" />
                <path d="M926 614 L934 638" stroke="#110b09" strokeWidth="2.2" />
              </g>
              <path d={FAR_FORE_PATH} fill="none" stroke="#261510" strokeWidth="3" strokeLinejoin="round" />
            </g>

            <g>
              <path d={FAR_HIND_PATH} fill="url(#ox-proof-bl-far)" stroke="#261510" strokeWidth="3" strokeLinejoin="round" />
              <g clipPath="url(#ox-proof-bl-fh)">
                <path d="M180 532 C206 510 238 504 258 522 C242 548 214 568 186 568 Z" fill="#e2d4b4" opacity="0.84" />
                <path d="M118 588 L174 584 L168 634 L118 628 Z" fill="url(#ox-proof-bl-hoof)" />
                <path d="M148 594 L138 622" stroke="#110b09" strokeWidth="2.2" />
              </g>
              <path d={FAR_HIND_PATH} fill="none" stroke="#261510" strokeWidth="3" strokeLinejoin="round" />
            </g>

            <g className="ox-proof-bl-tail">
              <path d={TAIL_PATH} fill="none" stroke="#261510" strokeWidth="11.5" strokeLinecap="round" />
              <path d={TAIL_PATH} fill="none" stroke="#b64f28" strokeWidth="6.5" strokeLinecap="round" />
              <path d={TAIL_PATH} fill="none" stroke="#e4cfa6" strokeWidth="2.2" strokeLinecap="round" transform="translate(0,-1.8)" />
              <path d={TAIL_TUFT_PATH} fill="#9b3d1e" stroke="#261510" strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M112 240 Q96 220 78 214 M106 244 Q90 232 82 236" fill="none" stroke="#261510" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            <g>
              <path d={BODY_PATH} fill="url(#ox-proof-bl-hide)" />
              <g clipPath="url(#ox-proof-bl-body)">
                <path d="M930 242 L636 218 C614 270 626 336 664 380 C686 406 694 452 678 508 L838 692 L852 544 L782 486 L792 406 L930 432 Z" fill="url(#ox-proof-bl-terra)" />
                <path d="M588 264 C542 256 494 274 474 312 C450 336 444 378 470 406 C496 428 538 412 556 388 C584 380 606 346 600 310 C606 286 600 270 588 264 Z" fill="url(#ox-proof-bl-terra)" />
                <path d="M618 408 C586 398 548 412 532 444 C518 476 530 508 566 512 L632 512 C642 482 640 432 618 408 Z" fill="url(#ox-proof-bl-terra)" />
                <path d="M402 268 C346 258 286 278 268 334 C258 394 280 462 296 520 L204 686 L258 702 L344 584 C366 544 378 504 388 468 C378 426 356 392 372 358 C400 334 420 298 402 268 Z" fill="url(#ox-proof-bl-terra)" />

                <path d="M826 272 C802 262 782 270 782 288 C798 308 828 334 856 354 C872 344 868 318 852 296 Z" fill="#f0e4ca" opacity="0.90" />
                <path d="M832 562 C806 556 776 566 764 594 C758 622 752 646 746 664 L786 666 C798 638 820 602 832 562 Z" fill="#ecddb9" opacity="0.92" />
                <path d="M294 544 C272 572 252 606 234 646 L268 660 C292 628 314 596 332 564 Z" fill="#ecddb9" opacity="0.90" />

                <path d="M388 432 C464 460 554 466 648 446 C666 462 674 484 662 512 L386 508 Z" fill="url(#ox-proof-bl-belly)" />
                <path d="M758 242 C686 226 586 270 474 294 C398 296 328 286 292 310 C338 304 404 316 482 318 C584 296 680 256 758 258 Z" fill="#faf2df" opacity="0.46" />
                <path d="M660 252 Q636 274 622 308 M640 248 Q616 270 602 304 M724 344 Q742 384 752 430 M738 354 Q756 392 764 438" fill="none" stroke="#5b1e0e" strokeWidth="2.2" strokeLinecap="round" opacity="0.50" />

                <path d="M928 366 C902 358 874 368 866 390 C862 408 876 430 900 432 L930 428 Z" fill="#2d201c" />
                <path d="M914 376 C898 370 882 376 876 386 C888 382 902 380 914 384 Z" fill="#7c6358" opacity="0.48" />
                <path d="M914 390 C908 382 898 386 898 396 C899 404 910 404 914 396 Z" fill="#0d0706" />
                <path d="M886 396 C880 390 872 394 874 402 C876 408 884 407 886 400 Z" fill="#0d0706" />
                <path d="M916 414 Q894 420 872 410" fill="none" stroke="#110908" strokeWidth="2.6" strokeLinecap="round" />

                <path d="M744 656 L806 658 L806 694 L744 694 Z" fill="url(#ox-proof-bl-hoof)" />
                <path d="M776 662 L782 688" stroke="#0d0806" strokeWidth="2.4" />
                <path d="M204 646 L264 646 L260 694 L202 686 Z" fill="url(#ox-proof-bl-hoof)" />
                <path d="M234 654 L224 684" stroke="#0d0806" strokeWidth="2.4" />
              </g>
              <path d={BODY_PATH} fill="none" stroke="#261510" strokeWidth="3.2" strokeLinejoin="round" />
            </g>

            <path d="M834 302 Q812 288 790 296" fill="none" stroke="#261510" strokeWidth="3" strokeLinecap="round" />
            <path d="M832 312 Q812 300 792 312 Q812 324 832 312 Z" fill="#f6ecd6" stroke="#261510" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="816" cy="312" r="6.8" fill="#1d110d" />
            <circle cx="818.5" cy="309.5" r="2.2" fill="#fbf6ea" />

            <path d="M674 328 C658 372 666 432 706 496 M764 498 C782 522 804 542 828 562 M386 294 C398 328 388 364 362 384 M358 486 C332 456 306 414 294 360 M302 496 C298 522 294 538 292 546 M294 548 Q310 558 324 564" fill="none" stroke="#261510" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />

            <path d={NEAR_EAR_PATH} fill="#b54b25" stroke="#261510" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M750 282 Q722 276 692 284 Q720 295 750 290 Z" fill="#e6cfa5" />

            <path d={NEAR_HORN_PATH} fill="url(#ox-proof-bl-hn)" stroke="#261510" strokeWidth="3" strokeLinejoin="round" />
            <g clipPath="url(#ox-proof-bl-nh)" opacity="0.46">
              <path d="M782 240 Q788 250 790 258 M800 234 Q806 244 810 252 M818 222 Q824 232 828 240 M834 204 Q840 212 844 220" fill="none" stroke="#574030" strokeWidth="1.9" />
              <path d="M784 246 C818 234 842 200 848 152" fill="none" stroke="#fff9eb" strokeWidth="2.4" opacity="0.65" />
            </g>
          </g>
        </svg>
      </div>

      <footer className="ox-proof-bl-footer">
        <span className="ox-proof-bl-sig">PLATE IV · SET 11 · DESIGNED BY GEMINI NEON</span>
      </footer>
    </main>
  )
}

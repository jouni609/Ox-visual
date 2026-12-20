import { useEffect, useRef } from 'react'
import { catmullClosed, catmullOpen } from './curve.js'
import './last-urus.css'

const BODY_PTS = [
  [338, 174, 0.14], [288, 166, 0.14], [244, 178, 0.14],
  [222, 212, 0.12], [214, 246, 0.12], [196, 294, 0.10],
  [184, 326, 0.08], [186, 354, 0.08], [208, 372, 0.08],
  [244, 372, 0.08], [272, 358, 0.10], [294, 352, 0.12],
  [286, 384, 0.12], [274, 418, 0.14], [262, 458, 0.12],
  [258, 496, 0.10], [264, 532, 0.06], [260, 548, 0.06],
  [260, 594, 0.08], [254, 620, 0.06], [242, 638, 0.04],
  [234, 658, 0.02], [258, 664, 0.02], [266, 656, 0.02],
  [274, 664, 0.02], [292, 656, 0.04], [294, 636, 0.04],
  [290, 616, 0.06], [292, 578, 0.08], [298, 536, 0.06],
  [320, 488, 0.10], [344, 464, 0.12], [388, 470, 0.12],
  [416, 468, 0.10], [424, 512, 0.10], [430, 546, 0.06],
  [426, 560, 0.06], [432, 602, 0.08], [428, 628, 0.06],
  [418, 646, 0.04], [412, 662, 0.02], [434, 668, 0.02],
  [442, 660, 0.02], [450, 668, 0.02], [466, 660, 0.04],
  [468, 640, 0.04], [462, 620, 0.06], [462, 584, 0.08],
  [466, 544, 0.06], [486, 494, 0.10], [504, 456, 0.12],
  [572, 452, 0.16], [640, 434, 0.14], [668, 434, 0.12],
  [686, 464, 0.12], [702, 498, 0.10], [710, 528, 0.06],
  [704, 574, 0.08], [696, 604, 0.06], [684, 624, 0.04],
  [676, 642, 0.02], [710, 644, 0.02], [722, 636, 0.04],
  [726, 618, 0.04], [722, 602, 0.06], [732, 564, 0.08],
  [752, 520, 0.06], [744, 480, 0.10], [762, 430, 0.12],
  [778, 366, 0.14], [776, 304, 0.14], [762, 256, 0.10],
  [736, 232, 0.12], [684, 224, 0.14], [618, 228, 0.16],
  [534, 178, 0.14], [456, 134, 0.14], [392, 148, 0.14],
]

const FAR_HIND_PTS = [
  [586, 432, 0.12], [592, 478, 0.10], [598, 514, 0.06],
  [592, 560, 0.08], [586, 594, 0.06], [574, 614, 0.04],
  [568, 630, 0.02], [598, 632, 0.02], [610, 624, 0.04],
  [614, 608, 0.04], [612, 592, 0.06], [622, 554, 0.08],
  [640, 512, 0.06], [634, 474, 0.10], [648, 428, 0.12],
]

const LEFT_HORN_PTS = [
  [264, 198, 0.10], [208, 194, 0.14], [158, 176, 0.14],
  [124, 140, 0.14], [116, 94, 0.12], [136, 58, 0.08],
  [148, 46, 0.02], [148, 74, 0.10], [150, 114, 0.14],
  [178, 148, 0.14], [220, 166, 0.14], [272, 170, 0.10],
]

const RIGHT_HORN_PTS = [
  [318, 194, 0.10], [378, 190, 0.14], [434, 168, 0.14],
  [474, 128, 0.14], [484, 80, 0.12], [468, 46, 0.08],
  [454, 34, 0.02], [452, 64, 0.10], [446, 106, 0.14],
  [416, 142, 0.14], [370, 162, 0.14], [316, 166, 0.10],
]

const POLL_BOSS_PTS = [
  [242, 178, 0.14], [276, 162, 0.14], [314, 162, 0.14],
  [344, 176, 0.14], [334, 212, 0.14], [292, 224, 0.14],
  [248, 212, 0.14],
]

const LEFT_EAR_PTS = [
  [240, 210, 0.10], [208, 204, 0.12], [176, 210, 0.12],
  [158, 224, 0.04], [180, 238, 0.12], [212, 238, 0.12],
  [238, 228, 0.10],
]

const RIGHT_EAR_PTS = [
  [344, 214, 0.10], [380, 206, 0.12], [416, 212, 0.12],
  [438, 226, 0.04], [412, 244, 0.12], [376, 244, 0.12],
  [342, 234, 0.10],
]

const TAIL_SHAFT_PTS = [
  [760, 254, 0.12], [792, 294, 0.14], [810, 360, 0.14],
  [804, 428, 0.14], [818, 488, 0.14],
]

const TAIL_TUFT_PTS = [
  [814, 476, 0.10], [834, 496, 0.14], [840, 528, 0.12],
  [828, 554, 0.04], [816, 540, 0.06], [810, 556, 0.04],
  [800, 526, 0.12], [804, 496, 0.14],
]

const BODY_PATH = catmullClosed(BODY_PTS)
const FAR_HIND_PATH = catmullClosed(FAR_HIND_PTS)
const LEFT_HORN_PATH = catmullClosed(LEFT_HORN_PTS)
const RIGHT_HORN_PATH = catmullClosed(RIGHT_HORN_PTS)
const POLL_BOSS_PATH = catmullClosed(POLL_BOSS_PTS)
const LEFT_EAR_PATH = catmullClosed(LEFT_EAR_PTS)
const RIGHT_EAR_PATH = catmullClosed(RIGHT_EAR_PTS)
const TAIL_PATH = catmullOpen(TAIL_SHAFT_PTS)
const TAIL_TUFT_PATH = catmullClosed(TAIL_TUFT_PTS)

function drawMarshPlate(canvas, phase) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = canvas.width
  const h = canvas.height

  const bg = ctx.createRadialGradient(w * 0.42, h * 0.44, w * 0.04, w * 0.48, h * 0.5, w * 0.78)
  bg.addColorStop(0, '#1e242d')
  bg.addColorStop(0.38, '#10141a')
  bg.addColorStop(0.75, '#090b0f')
  bg.addColorStop(1, '#050608')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const pulse = 0.88 + Math.sin(phase) * 0.12
  const camX = w * 0.14
  const camY = h * 0.72

  ctx.save()
  ctx.beginPath()
  ctx.moveTo(camX, camY)
  ctx.lineTo(w * 0.36, -h * 0.08)
  ctx.lineTo(w * 1.05, h * 0.48)
  ctx.lineTo(w * 0.88, h * 1.04)
  ctx.closePath()
  const beam = ctx.createRadialGradient(camX, camY, w * 0.01, w * 0.56, h * 0.46, w * 0.72)
  beam.addColorStop(0, `rgba(246, 250, 255, ${(0.72 * pulse).toFixed(3)})`)
  beam.addColorStop(0.14, `rgba(218, 228, 240, ${(0.34 * pulse).toFixed(3)})`)
  beam.addColorStop(0.52, `rgba(146, 160, 178, ${(0.16 * pulse).toFixed(3)})`)
  beam.addColorStop(0.84, `rgba(60, 70, 84, ${(0.06 * pulse).toFixed(3)})`)
  beam.addColorStop(1, 'rgba(9, 11, 15, 0)')
  ctx.fillStyle = beam
  ctx.fill()
  ctx.restore()

  const halo = ctx.createRadialGradient(w * 0.55, h * 0.44, w * 0.02, w * 0.56, h * 0.48, w * 0.36)
  halo.addColorStop(0, `rgba(232, 239, 248, ${(0.32 * pulse).toFixed(3)})`)
  halo.addColorStop(0.45, `rgba(154, 166, 182, ${(0.14 * pulse).toFixed(3)})`)
  halo.addColorStop(1, 'rgba(9, 11, 15, 0)')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, w, h)

  const waterY = h * 0.77
  const waterGrad = ctx.createLinearGradient(0, waterY, 0, h)
  waterGrad.addColorStop(0, '#0a0d12')
  waterGrad.addColorStop(0.4, '#0f141c')
  waterGrad.addColorStop(1, '#06080b')
  ctx.fillStyle = waterGrad
  ctx.fillRect(0, waterY, w, h - waterY)

  for (let i = 0; i < 34; i++) {
    const ry = waterY + 6 + (i * (h - waterY)) / 34
    const rx = w * (0.14 + ((i * 73) % 72) / 100)
    const rw = w * (0.04 + ((i * 29) % 14) / 100)
    const alpha = (0.06 + (1 - i / 34) * 0.14) * pulse
    ctx.strokeStyle = `rgba(218, 227, 238, ${alpha.toFixed(3)})`
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(rx, ry)
    ctx.lineTo(rx + rw, ry)
    ctx.stroke()
  }

  for (let i = 0; i < 24; i++) {
    const tx = (i / 23) * w
    const lean = ((i * 19) % 15) - 7
    const trunkW = 8 + ((i * 13) % 16)
    ctx.fillStyle = i % 3 === 0 ? '#0c0f15' : '#080a0e'
    ctx.beginPath()
    ctx.moveTo(tx - trunkW * 0.5, waterY + 12)
    ctx.lineTo(tx + lean - trunkW * 0.3, 0)
    ctx.lineTo(tx + lean + trunkW * 0.3, 0)
    ctx.lineTo(tx + trunkW * 0.5, waterY + 12)
    ctx.closePath()
    ctx.fill()
  }

  for (let i = 0; i < 68; i++) {
    const x = ((i * 97 + 17) % 1000) / 1000 * w
    const topY = waterY - h * (0.10 + ((i * 43) % 28) / 100)
    const bend = (((i * 31) % 30) - 15) * (w / 1440)
    const inFlash = x > w * 0.12 && x < w * 0.86
    ctx.strokeStyle = inFlash ? `rgba(182, 194, 210, ${(0.22 * pulse).toFixed(3)})` : 'rgba(20, 24, 30, 0.72)'
    ctx.lineWidth = 1.6 + (i % 3) * 0.6
    ctx.beginPath()
    ctx.moveTo(x, waterY + 28)
    ctx.quadraticCurveTo(x + bend * 0.5, (waterY + topY) * 0.5, x + bend, topY)
    ctx.stroke()
    if (i % 4 === 0) {
      ctx.fillStyle = inFlash ? 'rgba(196, 206, 220, 0.34)' : '#0c0f14'
      ctx.beginPath()
      ctx.ellipse(x + bend * 0.82, topY + 18, 3.2, 14, bend * 0.012, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  for (let i = 0; i < 110; i++) {
    const rx = ((i * 173 + 41) % 1000) / 1000 * w
    const ry = ((i * 257 + 19) % 1000) / 1000 * h
    const len = 24 + (i % 5) * 16
    const inBeam = rx > w * 0.16 && ry < h * 0.84 && (ry - camY) / Math.max(20, rx - camX) < 0.38
    ctx.strokeStyle = inBeam
      ? `rgba(236, 244, 255, ${(0.28 + (i % 4) * 0.08) * pulse})`
      : 'rgba(136, 148, 166, 0.09)'
    ctx.lineWidth = inBeam ? 1.25 : 0.8
    ctx.beginPath()
    ctx.moveTo(rx, ry)
    ctx.lineTo(rx - len * 0.24, ry + len)
    ctx.stroke()
  }

  ctx.save()
  ctx.fillStyle = `rgba(255, 253, 246, ${(0.92 * pulse).toFixed(3)})`
  const burst = ctx.createRadialGradient(camX, camY, 2, camX, camY, w * 0.08)
  burst.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * pulse).toFixed(3)})`)
  burst.addColorStop(0.28, `rgba(232, 242, 255, ${(0.45 * pulse).toFixed(3)})`)
  burst.addColorStop(1, 'rgba(232, 242, 255, 0)')
  ctx.fillStyle = burst
  ctx.beginPath()
  ctx.arc(camX, camY, w * 0.08, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  for (let i = 0; i < 2400; i++) {
    const gx = ((i * 7919) % 10000) / 10000 * w
    const gy = ((i * 4253 + 97) % 10000) / 10000 * h
    const bright = i % 3 === 0
    ctx.fillStyle = bright ? 'rgba(230, 236, 244, 0.06)' : 'rgba(4, 5, 7, 0.16)'
    ctx.fillRect(gx, gy, 1.5, 1.5)
  }

  const vig = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.26, w * 0.5, h * 0.5, w * 0.72)
  vig.addColorStop(0, 'rgba(0,0,0,0)')
  vig.addColorStop(1, 'rgba(3,4,6,0.72)')
  ctx.fillStyle = vig
  ctx.fillRect(0, 0, w, h)
}

export default function LastUrus() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderSize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      drawMarshPlate(canvas, 0)
    }
    renderSize()
    window.addEventListener('resize', renderSize)
    if (reduced) return () => window.removeEventListener('resize', renderSize)

    let rafId = 0
    const start = performance.now()
    const tick = (now) => {
      const elapsed = (now - start) / 1000
      const phase = (elapsed / 6.5) * Math.PI * 2
      drawMarshPlate(canvas, phase)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', renderSize)
    }
  }, [])

  const sprockets = Array.from({ length: 14 }, (_, i) => i)

  return (
    <main className="th-ox-proof-last-urus">
      <canvas ref={canvasRef} className="ox-proof-urus-canvas" aria-hidden="true" />

      <div className="ox-proof-urus-sprockets ox-proof-urus-sprockets-l" aria-hidden="true">
        {sprockets.map((i) => <span key={i} className="ox-proof-urus-hole" />)}
      </div>
      <div className="ox-proof-urus-sprockets ox-proof-urus-sprockets-r" aria-hidden="true">
        {sprockets.map((i) => <span key={i} className="ox-proof-urus-hole" />)}
      </div>

      <div className="ox-proof-urus-stage" aria-hidden="true">
        <svg className="ox-proof-urus-tripod" viewBox="0 0 260 280">
          <line x1="112" y1="98" x2="48" y2="274" stroke="#181d25" strokeWidth="7" strokeLinecap="round" />
          <line x1="112" y1="98" x2="178" y2="274" stroke="#12161d" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="112" y1="98" x2="112" y2="274" stroke="#0d1016" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="82" y="64" width="60" height="44" rx="3" fill="#171b22" stroke="#8b96a6" strokeWidth="2" />
          <circle cx="136" cy="86" r="14" fill="#232934" stroke="#c8d3e2" strokeWidth="2.5" />
          <circle cx="136" cy="86" r="6" fill="#0b0e13" />
          <line x1="112" y1="64" x2="112" y2="30" stroke="#9ea9b8" strokeWidth="3.2" />
          <path d="M90 22 L134 22 L126 36 L98 36 Z" fill="#cfd8e4" stroke="#171b22" strokeWidth="2" />
          <circle cx="112" cy="18" r="10" fill="#ffffff" opacity="0.9" />
          <path d="M142 108 Q196 154 254 196" fill="none" stroke="#b9c4d4" strokeWidth="1.4" strokeDasharray="6 4" opacity="0.7" />
        </svg>

        <svg className="ox-proof-urus-svg" viewBox="0 0 960 720">
          <defs>
            <clipPath id="ox-proof-u-body"><path d={BODY_PATH} /></clipPath>
            <clipPath id="ox-proof-u-fh"><path d={FAR_HIND_PATH} /></clipPath>
            <clipPath id="ox-proof-u-lh"><path d={LEFT_HORN_PATH} /></clipPath>
            <clipPath id="ox-proof-u-rh"><path d={RIGHT_HORN_PATH} /></clipPath>
            <linearGradient id="ox-proof-u-coat" x1="0.12" y1="0.15" x2="0.88" y2="0.85">
              <stop offset="0%" stopColor="#464d59" />
              <stop offset="28%" stopColor="#262b34" />
              <stop offset="65%" stopColor="#14171d" />
              <stop offset="100%" stopColor="#090b0f" />
            </linearGradient>
            <linearGradient id="ox-proof-u-flash" x1="0.08" y1="0.08" x2="0.84" y2="0.78">
              <stop offset="0%" stopColor="#f5f8fc" stopOpacity="0.94" />
              <stop offset="34%" stopColor="#b5bfce" stopOpacity="0.60" />
              <stop offset="72%" stopColor="#48505e" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#14171d" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ox-proof-u-brisket" cx="26%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#edf2f9" stopOpacity="0.78" />
              <stop offset="46%" stopColor="#7f8999" stopOpacity="0.40" />
              <stop offset="100%" stopColor="#14171c" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ox-proof-u-muzzle-frost" cx="44%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#dde4ee" stopOpacity="0.80" />
              <stop offset="60%" stopColor="#a0a9b8" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#22262e" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ox-proof-u-poll" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#a2acb9" />
              <stop offset="45%" stopColor="#525a68" />
              <stop offset="100%" stopColor="#282d36" />
            </linearGradient>
            <linearGradient id="ox-proof-u-far" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#303640" />
              <stop offset="45%" stopColor="#191d24" />
              <stop offset="100%" stopColor="#0c0e12" />
            </linearGradient>
            <linearGradient id="ox-proof-u-horn-l" x1="0.85" y1="0.9" x2="0.15" y2="0.05">
              <stop offset="0%" stopColor="#6f7782" />
              <stop offset="22%" stopColor="#c4cbd6" />
              <stop offset="46%" stopColor="#ffffff" />
              <stop offset="78%" stopColor="#505560" />
              <stop offset="100%" stopColor="#101318" />
            </linearGradient>
            <linearGradient id="ox-proof-u-horn-r" x1="0.12" y1="0.9" x2="0.85" y2="0.05">
              <stop offset="0%" stopColor="#646c77" />
              <stop offset="24%" stopColor="#b8c0cc" />
              <stop offset="48%" stopColor="#f4f7fc" />
              <stop offset="80%" stopColor="#464b56" />
              <stop offset="100%" stopColor="#0e1016" />
            </linearGradient>
            <linearGradient id="ox-proof-u-hoof" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#9aa2b0" />
              <stop offset="40%" stopColor="#353b45" />
              <stop offset="100%" stopColor="#0b0d11" />
            </linearGradient>
            <filter id="ox-proof-u-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <ellipse cx="486" cy="656" rx="296" ry="26" fill="#030406" opacity="0.72" />

          <g>
            <path d={FAR_HIND_PATH} fill="url(#ox-proof-u-far)" stroke="#080a0d" strokeWidth="2.2" strokeLinejoin="round" />
            <g clipPath="url(#ox-proof-u-fh)">
              <path d="M582 440 L602 440 L592 628 L572 628 Z" fill="#929ca9" opacity="0.38" />
              <path d="M566 606 L614 606 L614 636 L566 636 Z" fill="url(#ox-proof-u-hoof)" />
            </g>
            <path d={FAR_HIND_PATH} fill="none" stroke="#080a0d" strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          <path d={TAIL_PATH} fill="none" stroke="#080a0d" strokeWidth="10.5" strokeLinecap="round" />
          <path d={TAIL_PATH} fill="none" stroke="#242932" strokeWidth="6.5" strokeLinecap="round" />
          <path d={TAIL_PATH} fill="none" stroke="#909aa8" strokeWidth="1.8" strokeLinecap="round" transform="translate(-2, 0)" />
          <path d={TAIL_TUFT_PATH} fill="#161920" stroke="#080a0d" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M816 486 Q826 512 828 544 M812 492 Q812 518 812 548" fill="none" stroke="#788190" strokeWidth="1.5" strokeLinecap="round" />

          <path d={LEFT_HORN_PATH} fill="url(#ox-proof-u-horn-l)" stroke="#080a0d" strokeWidth="2.6" strokeLinejoin="round" />
          <g clipPath="url(#ox-proof-u-lh)">
            <path d="M242 188 C186 184 140 152 126 96" fill="none" stroke="#ffffff" strokeWidth="3.6" opacity="0.92" />
            <path d="M236 170 Q232 182 232 194 M218 166 Q214 178 214 190 M200 160 Q194 172 192 184 M182 152 Q174 162 172 174 M164 140 Q154 148 152 160" fill="none" stroke="#424752" strokeWidth="1.8" opacity="0.58" />
          </g>

          <path d={LEFT_EAR_PATH} fill="#1d222b" stroke="#080a0d" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M170 222 Q198 214 230 218 Q200 232 174 228 Z" fill="#d8e0eb" opacity="0.78" />
          <path d="M180 224 Q202 222 222 223" fill="none" stroke="#363c47" strokeWidth="1.5" />

          <g>
            <path d={BODY_PATH} fill="url(#ox-proof-u-coat)" />
            <g clipPath="url(#ox-proof-u-body)">
              <ellipse cx="356" cy="396" rx="146" ry="132" fill="url(#ox-proof-u-brisket)" />

              <path d="M386 150 C432 132 490 144 544 188 C568 238 564 316 522 376 C474 398 416 376 392 314 Z" fill="#3a404c" opacity="0.78" />
              <path d="M396 146 C446 130 508 156 588 214 C644 226 704 222 754 248 C708 238 648 242 586 234 C510 182 452 152 394 166 Z" fill="#edf2f8" opacity="0.88" />

              <path d="M254 388 C294 378 332 414 338 470 C334 522 304 570 290 626 L250 626 C252 564 250 488 254 388 Z" fill="url(#ox-proof-u-flash)" />
              <path d="M262 456 C268 496 270 528 268 548 C268 580 268 608 258 632 L246 632 C252 606 254 578 254 546 C254 522 252 492 252 456 Z" fill="#ffffff" opacity="0.90" />

              <path d="M412 454 C426 500 436 538 436 564 C438 594 438 618 428 644 L416 644 C422 618 424 592 422 560 C420 534 410 500 402 454 Z" fill="#dae2ec" opacity="0.82" />
              <path d="M326 442 C366 456 406 458 446 446 C434 468 416 480 388 480 C356 480 334 468 326 442 Z" fill="#090b10" opacity="0.62" />

              <path d="M524 246 C592 246 658 258 688 306 C694 358 666 410 618 426 C562 424 522 392 512 332 Z" fill="#2e343f" opacity="0.68" />
              <path d="M652 240 C704 236 752 262 770 318 C776 376 754 438 728 484 C702 464 680 416 672 356 C666 306 644 268 652 240 Z" fill="#323945" opacity="0.72" />
              <path d="M670 426 C688 462 706 496 714 526 C710 564 706 594 694 622 L682 622 C692 594 698 562 702 526 C694 498 676 464 658 428 Z" fill="#b4becd" opacity="0.62" />

              <path d="M332 198 C374 218 408 278 406 352 C398 402 358 432 308 424 C290 400 282 374 286 346 C322 332 346 286 342 232 Z" fill="#242933" />
              <path d="M334 252 Q364 288 374 342 M324 282 Q352 318 362 368 M296 368 Q326 394 358 406" fill="none" stroke="#6c7586" strokeWidth="2" strokeLinecap="round" opacity="0.54" />
              <path d="M262 358 C302 356 344 328 358 276 C370 308 364 358 326 382 C302 396 280 392 268 380 Z" fill="#090b0f" opacity="0.76" />

              <path d="M236 178 C280 164 330 174 348 210 C356 262 342 320 304 348 C274 364 236 364 204 346 C192 314 206 258 220 214 Z" fill="#323844" />
              <path d="M242 178 C278 170 310 182 314 212 C294 252 262 290 232 322 C214 324 202 312 204 290 C216 252 228 210 242 178 Z" fill="url(#ox-proof-u-flash)" />
              <path d="M286 256 C318 258 344 282 340 316 C332 342 302 356 276 348 C274 316 276 284 286 256 Z" fill="#4f5766" opacity="0.74" />
              <path d="M294 268 C316 272 332 290 328 314 C320 332 298 340 282 336 C284 312 288 288 294 268 Z" fill="#8590a2" opacity="0.48" />

              <path d="M214 216 C224 206 238 210 242 224 C232 226 220 226 212 228 Z" fill="#e8eef6" opacity="0.78" />
              <path d="M276 226 C298 214 322 222 328 238 C312 238 292 236 276 240 Z" fill="#d3dce9" opacity="0.78" />
              <ellipse cx="223" cy="234" rx="11" ry="8" transform="rotate(14 223 234)" fill="#0a0c10" opacity="0.88" />
              <ellipse cx="300" cy="245" rx="17" ry="10.5" transform="rotate(-12 300 245)" fill="#090b0f" opacity="0.88" />

              <ellipse cx="232" cy="336" rx="56" ry="44" fill="url(#ox-proof-u-muzzle-frost)" />
              <path d="M186 322 C214 310 256 314 274 336 C280 354 264 374 230 376 C198 378 180 356 186 322 Z" fill="#171a20" />
              <path d="M198 324 C220 316 248 320 262 332 C244 328 218 326 198 332 Z" fill="#eef4fc" opacity="0.74" />
              <path d="M194 340 C200 331 211 334 211 344 C210 352 199 353 194 346 Z" fill="#040507" />
              <path d="M238 344 C246 336 258 340 256 350 C253 358 241 357 238 349 Z" fill="#040507" />
              <path d="M198 362 Q230 370 264 358" fill="none" stroke="#040507" strokeWidth="2.5" strokeLinecap="round" />

              <path d="M418 156 Q444 174 468 202 M436 150 Q464 170 490 200 M454 148 Q484 168 510 198 M282 406 Q312 426 352 436 M292 426 Q326 444 366 452" fill="none" stroke="#edf2fa" strokeWidth="1.8" strokeOpacity="0.58" strokeLinecap="round" />

              <path d="M230 634 L296 634 L296 668 L230 668 Z" fill="url(#ox-proof-u-hoof)" />
              <path d="M266 638 L266 666" stroke="#050608" strokeWidth="2.6" />
              <path d="M408 638 L470 638 L470 672 L408 672 Z" fill="url(#ox-proof-u-hoof)" />
              <path d="M442 642 L442 670" stroke="#050608" strokeWidth="2.6" />
              <path d="M672 618 L726 618 L726 648 L672 648 Z" fill="url(#ox-proof-u-hoof)" />
              <path d="M700 622 L696 646" stroke="#050608" strokeWidth="2.2" />
            </g>
            <path d={BODY_PATH} fill="none" stroke="#9aa5b6" strokeWidth="1.4" strokeOpacity="0.44" strokeLinejoin="round" />
            <path d={BODY_PATH} fill="none" stroke="#06080b" strokeWidth="2.4" strokeLinejoin="round" />
          </g>

          <path d={RIGHT_HORN_PATH} fill="url(#ox-proof-u-horn-r)" stroke="#080a0d" strokeWidth="2.6" strokeLinejoin="round" />
          <g clipPath="url(#ox-proof-u-rh)">
            <path d="M342 184 C406 178 456 142 470 84" fill="none" stroke="#ffffff" strokeWidth="3.4" opacity="0.88" />
            <path d="M356 164 Q360 176 362 188 M376 160 Q380 172 382 184 M396 152 Q402 162 406 172 M416 140 Q422 150 426 160 M434 124 Q442 132 446 142" fill="none" stroke="#424752" strokeWidth="1.8" opacity="0.58" />
          </g>

          <path d={POLL_BOSS_PATH} fill="url(#ox-proof-u-poll)" />
          <path d="M242 178 Q278 162 316 164 Q332 168 344 176" fill="none" stroke="#080a0d" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M246 184 Q264 176 286 184 Q306 176 334 184 M254 196 Q278 188 302 196 Q318 190 338 196 M262 208 Q284 202 312 208" fill="none" stroke="#e4ebf5" strokeWidth="2" strokeLinecap="round" opacity="0.76" />

          <g filter="url(#ox-proof-u-glow)">
            <path d="M214 234 Q223 227 231 235 Q223 241 214 234 Z" fill="#181c24" stroke="#050608" strokeWidth="1.6" />
            <ellipse cx="222" cy="234.5" rx="3.8" ry="2.8" fill="#06080b" />
            <circle cx="220.5" cy="234" r="2.2" fill="#ffffff" />

            <path d="M286 246 Q300 237 314 245 Q300 254 286 246 Z" fill="#181c24" stroke="#050608" strokeWidth="1.7" />
            <ellipse cx="299" cy="245.5" rx="5.2" ry="3.6" fill="#06080b" />
            <circle cx="297.5" cy="245" r="2.6" fill="#ffffff" />
          </g>

          <path d="M288 346 C318 336 338 312 342 276" fill="none" stroke="#080a0d" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
          <path d="M276 422 C314 438 358 446 406 436" fill="none" stroke="#e2e7ef" strokeWidth="1.8" strokeLinecap="round" opacity="0.54" />
          <path d="M710 528 Q730 524 748 520" fill="none" stroke="#9aa5b6" strokeWidth="1.6" strokeLinecap="round" opacity="0.52" />

          <path d={RIGHT_EAR_PATH} fill="#1d222b" stroke="#080a0d" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M352 222 Q384 216 420 226 Q388 239 354 232 Z" fill="#b6c0cf" opacity="0.78" />
          <path d="M362 226 Q386 224 410 227" fill="none" stroke="#2c313b" strokeWidth="1.5" />

          <g opacity="0.88">
            <path d="M180 704 Q196 618 220 554 M218 708 Q226 632 240 584 M492 710 Q484 636 472 586 M526 708 Q538 626 558 564 M646 704 Q662 630 680 578 M768 708 Q786 626 812 562" fill="none" stroke="#07090d" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M186 704 Q202 622 224 560 M528 708 Q540 630 560 570 M648 704 Q664 634 682 584" fill="none" stroke="#b6c2d2" strokeWidth="1.4" strokeOpacity="0.44" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      <header className="ox-proof-urus-header">
        <div className="ox-proof-urus-stamp">
          <span className="ox-proof-urus-stamp-code">JAKTORÓW · 1934</span>
          <span className="ox-proof-urus-stamp-sub">PLATE IV · 1/100 S</span>
        </div>
        <h1 className="ox-proof-urus-title">THE LAST URUS</h1>
      </header>

      <footer className="ox-proof-urus-billing">
        <div className="ox-proof-urus-credits">
          <span>WRÓBLEWSKI EXPEDITION</span>
          <span className="ox-proof-urus-sep">·</span>
          <span lang="la">BOS PRIMIGENIUS</span>
          <span className="ox-proof-urus-sep">·</span>
          <span>MAGNESIUM TRIPWIRE NO. 4</span>
        </div>
        <div className="ox-proof-urus-sig">SET 11 · DESIGNED BY GEMINI NEON</div>
      </footer>
    </main>
  )
}

import { useEffect, useRef } from 'react'
import { catmullClosed, catmullOpen } from './curve.js'
import './millefleurs.css'

const BODY_PTS = [
  [244, 166, 0.14], [218, 164, 0.14], [196, 170, 0.12],
  [178, 192, 0.12], [162, 218, 0.12], [142, 250, 0.12],
  [122, 276, 0.10], [106, 292, 0.08], [102, 314, 0.08],
  [112, 336, 0.08], [134, 344, 0.08], [156, 338, 0.10],
  [184, 328, 0.12], [214, 320, 0.14], [238, 306, 0.14],
  [250, 326, 0.14], [256, 356, 0.14], [266, 386, 0.14],
  [280, 412, 0.14], [304, 430, 0.14], [324, 434, 0.12],
  [326, 474, 0.10], [333, 514, 0.06], [331, 532, 0.06],
  [334, 580, 0.08], [328, 610, 0.05], [316, 630, 0.04],
  [306, 650, 0.02], [346, 652, 0.02], [356, 646, 0.04],
  [358, 628, 0.04], [355, 610, 0.05], [358, 570, 0.08],
  [362, 526, 0.06], [380, 478, 0.10], [396, 434, 0.14],
  [458, 444, 0.16], [530, 438, 0.16], [588, 422, 0.14],
  [610, 436, 0.12], [634, 442, 0.10], [652, 428, 0.10],
  [668, 446, 0.12], [688, 478, 0.12], [702, 514, 0.08],
  [696, 566, 0.08], [688, 608, 0.05], [674, 630, 0.04],
  [664, 650, 0.02], [704, 652, 0.02], [716, 646, 0.04],
  [718, 628, 0.04], [715, 608, 0.05], [724, 562, 0.08],
  [742, 510, 0.06], [736, 466, 0.12], [750, 424, 0.12],
  [770, 362, 0.14], [772, 304, 0.14], [762, 250, 0.10],
  [740, 224, 0.12], [698, 212, 0.14], [644, 214, 0.14],
  [572, 232, 0.16], [482, 228, 0.16], [392, 204, 0.14],
  [336, 206, 0.14], [292, 198, 0.14], [264, 180, 0.14],
]

const FAR_FORE_PTS = [
  [292, 408, 0.12], [280, 458, 0.10], [264, 504, 0.06],
  [258, 524, 0.06], [248, 574, 0.08], [238, 604, 0.05],
  [222, 624, 0.04], [212, 642, 0.02], [250, 645, 0.02],
  [260, 638, 0.04], [264, 620, 0.04], [262, 602, 0.05],
  [272, 560, 0.08], [286, 518, 0.06], [310, 468, 0.10],
  [332, 420, 0.12],
]

const FAR_HIND_PTS = [
  [596, 410, 0.12], [606, 460, 0.12], [620, 506, 0.08],
  [610, 562, 0.08], [598, 602, 0.05], [582, 624, 0.04],
  [572, 642, 0.02], [610, 644, 0.02], [620, 638, 0.04],
  [623, 620, 0.04], [622, 600, 0.05], [636, 556, 0.08],
  [656, 506, 0.06], [652, 464, 0.12], [668, 418, 0.12],
]

const NEAR_HORN_PTS = [
  [244, 176, 0.10], [272, 170, 0.14], [302, 150, 0.14],
  [316, 116, 0.14], [310, 84, 0.08], [301, 70, 0.02],
  [298, 88, 0.10], [296, 116, 0.14], [278, 144, 0.14],
  [246, 158, 0.10],
]

const FAR_HORN_PTS = [
  [200, 178, 0.10], [172, 168, 0.14], [144, 144, 0.14],
  [132, 110, 0.14], [138, 78, 0.08], [147, 66, 0.02],
  [150, 84, 0.10], [154, 112, 0.14], [172, 140, 0.14],
  [204, 160, 0.10],
]

const NEAR_EAR_PTS = [
  [248, 198, 0.10], [276, 190, 0.12], [304, 194, 0.12],
  [322, 205, 0.04], [304, 219, 0.12], [274, 222, 0.12],
  [244, 214, 0.10],
]

const FAR_EAR_PTS = [
  [196, 192, 0.10], [172, 184, 0.12], [150, 190, 0.04],
  [164, 206, 0.12], [188, 206, 0.10],
]

const TAIL_SHAFT_PTS = [
  [756, 246, 0.12], [784, 294, 0.14], [798, 366, 0.14],
  [792, 438, 0.14], [804, 502, 0.14],
]

const TAIL_TUFT_PTS = [
  [801, 490, 0.10], [818, 512, 0.14], [824, 544, 0.12],
  [814, 570, 0.04], [803, 558, 0.06], [798, 574, 0.04],
  [788, 544, 0.12], [792, 512, 0.14],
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

const WEFT_ROWS = Array.from({ length: 92 }, (_, i) => 168 + i * 5.2)

const FLOWER_TYPES = ['marigold', 'daisy', 'columbine', 'periwinkle', 'strawberry', 'carnation']

const MEADOW_SPRIGS = (() => {
  const list = []
  let s = 177
  const rand = () => {
    s = (s * 48271) % 2147483647
    return (s & 0xfffffff) / 0xfffffff
  }
  const cols = 14
  const rows = 9
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const fx = (c + 0.25 + rand() * 0.52) / cols
      const fy = (r + 0.25 + rand() * 0.52) / rows
      const type = FLOWER_TYPES[(r * 5 + c * 3) % FLOWER_TYPES.length]
      const scale = 0.72 + rand() * 0.46
      const tilt = (rand() - 0.5) * 0.42
      list.push({ fx, fy, type, scale, tilt })
    }
  }
  return list
})()

function drawBotanicalSprig(ctx, x, y, type, scale, tilt) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(tilt)
  ctx.scale(scale, scale)

  ctx.strokeStyle = '#3f6b4f'
  ctx.lineWidth = 2.2
  ctx.beginPath()
  ctx.moveTo(0, 22)
  ctx.quadraticCurveTo(-5, 10, 0, -4)
  ctx.stroke()

  ctx.fillStyle = '#477656'
  ctx.beginPath()
  ctx.ellipse(-9, 13, 8, 3.6, -0.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(9, 11, 8, 3.6, 0.5, 0, Math.PI * 2)
  ctx.fill()

  if (type === 'marigold') {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      ctx.fillStyle = i % 2 === 0 ? '#dfb046' : '#c98a2b'
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * 7, -6 + Math.sin(a) * 7, 5, 2.8, a, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#8b3e1f'
    ctx.beginPath()
    ctx.arc(0, -6, 3.8, 0, Math.PI * 2)
    ctx.fill()
  } else if (type === 'daisy') {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2
      ctx.fillStyle = '#f2e8d2'
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * 7.5, -6 + Math.sin(a) * 7.5, 4.8, 2.2, a, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#e0ad3e'
    ctx.beginPath()
    ctx.arc(0, -6, 3.6, 0, Math.PI * 2)
    ctx.fill()
  } else if (type === 'columbine') {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2
      ctx.fillStyle = '#bf3a42'
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * 7, -6 + Math.sin(a) * 7, 5.2, 3.2, a, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#f2d382'
    ctx.beginPath()
    ctx.arc(0, -6, 3.2, 0, Math.PI * 2)
    ctx.fill()
  } else if (type === 'periwinkle') {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2
      ctx.fillStyle = '#6c98cc'
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * 7.5, -6 + Math.sin(a) * 7.5, 5.4, 3.2, a + 0.2, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#f4ecd8'
    ctx.beginPath()
    ctx.arc(0, -6, 2.6, 0, Math.PI * 2)
    ctx.fill()
  } else if (type === 'strawberry') {
    ctx.fillStyle = '#c4373e'
    ctx.beginPath()
    ctx.moveTo(-6, -10)
    ctx.quadraticCurveTo(0, -14, 6, -10)
    ctx.quadraticCurveTo(5, 2, 0, 5)
    ctx.quadraticCurveTo(-5, 2, -6, -10)
    ctx.fill()
    ctx.fillStyle = '#f4d98c'
    ctx.fillRect(-2, -6, 1.5, 1.5)
    ctx.fillRect(2, -4, 1.5, 1.5)
    ctx.fillRect(0, -1, 1.5, 1.5)
    ctx.fillStyle = '#f3ebd8'
    ctx.beginPath()
    ctx.arc(-9, -12, 3.4, 0, Math.PI * 2)
    ctx.fill()
  } else {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      ctx.fillStyle = '#d47c8a'
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * 6.5, -6 + Math.sin(a) * 6.5, 5, 3, a, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#8b2434'
    ctx.beginPath()
    ctx.arc(0, -6, 3.2, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

function drawTapestryCanvas(canvas, phase) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = canvas.width
  const h = canvas.height

  const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.08, w * 0.5, h * 0.5, w * 0.72)
  bg.addColorStop(0, '#192642')
  bg.addColorStop(0.56, '#121b31')
  bg.addColorStop(1, '#0b1121')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const padX = w * 0.055
  const padY = h * 0.068
  const innerW = w - padX * 2
  const innerH = h - padY * 2
  const unit = Math.max(0.65, Math.min(w, h) / 960)

  for (const s of MEADOW_SPRIGS) {
    const x = padX + s.fx * innerW
    const y = padY + s.fy * innerH
    drawBotanicalSprig(ctx, x, y, s.type, s.scale * unit * 1.12, s.tilt)
  }

  const borderW = Math.max(20, Math.min(w, h) * 0.036)
  ctx.strokeStyle = '#9e2e36'
  ctx.lineWidth = borderW
  ctx.strokeRect(borderW * 0.5, borderW * 0.5, w - borderW, h - borderW)

  ctx.strokeStyle = '#d6a33e'
  ctx.lineWidth = 2.6
  ctx.strokeRect(borderW + 3, borderW + 3, w - borderW * 2 - 6, h - borderW * 2 - 6)
  ctx.strokeRect(5, 5, w - 10, h - 10)

  for (let i = 0; i < 34; i++) {
    const t = (i + 0.5) / 34
    const bx = borderW + t * (w - borderW * 2)
    ctx.fillStyle = i % 2 === 0 ? '#dfb046' : '#f2e8d2'
    ctx.beginPath()
    ctx.arc(bx, borderW * 0.5, borderW * 0.16, 0, Math.PI * 2)
    ctx.arc(bx, h - borderW * 0.5, borderW * 0.16, 0, Math.PI * 2)
    ctx.fill()
  }

  for (let i = 0; i < 20; i++) {
    const t = (i + 0.5) / 20
    const by = borderW + t * (h - borderW * 2)
    ctx.fillStyle = i % 2 === 0 ? '#dfb046' : '#f2e8d2'
    ctx.beginPath()
    ctx.arc(borderW * 0.5, by, borderW * 0.16, 0, Math.PI * 2)
    ctx.arc(w - borderW * 0.5, by, borderW * 0.16, 0, Math.PI * 2)
    ctx.fill()
  }

  const stepY = Math.max(3, Math.round(4 * unit))
  ctx.fillStyle = 'rgba(7, 10, 20, 0.20)'
  for (let y = 0; y < h; y += stepY) {
    ctx.fillRect(0, y, w, 1.3)
  }
  ctx.fillStyle = 'rgba(245, 236, 214, 0.045)'
  for (let x = 0; x < w; x += stepY * 2) {
    ctx.fillRect(x, 0, 1.1, h)
  }

  const lightX = w * (0.48 + Math.sin(phase) * 0.14)
  const lightY = h * (0.38 + Math.cos(phase) * 0.06)
  const sheen = ctx.createRadialGradient(lightX, lightY, w * 0.04, lightX, lightY, w * 0.52)
  sheen.addColorStop(0, 'rgba(255, 248, 224, 0.15)')
  sheen.addColorStop(0.55, 'rgba(224, 198, 138, 0.04)')
  sheen.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, w, h)
}

export default function Millefleurs() {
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
      drawTapestryCanvas(canvas, 0)
    }
    render()
    window.addEventListener('resize', render)
    if (reduced) return () => window.removeEventListener('resize', render)

    let rafId = 0
    const start = performance.now()
    const tick = (now) => {
      const phase = ((now - start) / 8800) * Math.PI * 2
      drawTapestryCanvas(canvas, phase)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', render)
    }
  }, [])

  return (
    <main className="th-ox-proof-millefleurs">
      <canvas ref={canvasRef} className="ox-proof-mf-loom" aria-hidden="true" />

      <header className="ox-proof-mf-scroll">
        <h1 className="ox-proof-mf-title" lang="fr">MILLEFLEURS</h1>
        <span className="ox-proof-mf-sub">CHILLINGHAM · WILD WHITE</span>
      </header>

      <div className="ox-proof-mf-stage" aria-hidden="true">
        <svg className="ox-proof-mf-cow" viewBox="0 0 960 720">
          <defs>
            <clipPath id="ox-proof-mf-body"><path d={BODY_PATH} /></clipPath>
            <clipPath id="ox-proof-mf-ff"><path d={FAR_FORE_PATH} /></clipPath>
            <clipPath id="ox-proof-mf-fh"><path d={FAR_HIND_PATH} /></clipPath>
            <clipPath id="ox-proof-mf-nh"><path d={NEAR_HORN_PATH} /></clipPath>
            <clipPath id="ox-proof-mf-fh2"><path d={FAR_HORN_PATH} /></clipPath>
            <linearGradient id="ox-proof-mf-coat" x1="0.35" y1="0.04" x2="0.48" y2="1">
              <stop offset="0%" stopColor="#fdf9f0" />
              <stop offset="48%" stopColor="#f3ebd9" />
              <stop offset="76%" stopColor="#dfd5bf" />
              <stop offset="100%" stopColor="#c0baaf" />
            </linearGradient>
            <linearGradient id="ox-proof-mf-far" x1="0.2" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#8b94a8" />
              <stop offset="44%" stopColor="#b7bdc9" />
              <stop offset="86%" stopColor="#9aa2b3" />
              <stop offset="100%" stopColor="#7c8599" />
            </linearGradient>
            <linearGradient id="ox-proof-mf-belly" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#7d88a3" stopOpacity="0" />
              <stop offset="48%" stopColor="#7d88a3" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#5a657f" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id="ox-proof-mf-leg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fffdf8" stopOpacity="0.24" />
              <stop offset="56%" stopColor="#d2ccbe" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#7d87a0" stopOpacity="0.48" />
            </linearGradient>
            <linearGradient id="ox-proof-mf-thigh" x1="0" y1="0.18" x2="1" y2="0.65">
              <stop offset="0%" stopColor="#7c87a1" stopOpacity="0" />
              <stop offset="56%" stopColor="#7c87a1" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#535e78" stopOpacity="0.60" />
            </linearGradient>
            <radialGradient id="ox-proof-mf-flank" cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#989fae" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#989fae" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ox-proof-mf-hn" x1="0.1" y1="1" x2="0.7" y2="0">
              <stop offset="0%" stopColor="#d4c7ad" />
              <stop offset="52%" stopColor="#f2e9d5" />
              <stop offset="76%" stopColor="#544d49" />
              <stop offset="100%" stopColor="#1b1920" />
            </linearGradient>
            <linearGradient id="ox-proof-mf-hf" x1="0.85" y1="1" x2="0.25" y2="0">
              <stop offset="0%" stopColor="#bfb29a" />
              <stop offset="50%" stopColor="#e2d8c2" />
              <stop offset="74%" stopColor="#48423f" />
              <stop offset="100%" stopColor="#18161d" />
            </linearGradient>
            <linearGradient id="ox-proof-mf-muz" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#4c4a59" />
              <stop offset="42%" stopColor="#262530" />
              <stop offset="100%" stopColor="#14131a" />
            </linearGradient>
            <linearGradient id="ox-proof-mf-hoof" x1="0.15" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stopColor="#4a4854" />
              <stop offset="55%" stopColor="#292832" />
              <stop offset="100%" stopColor="#15141c" />
            </linearGradient>
          </defs>

          <ellipse cx="472" cy="656" rx="310" ry="30" fill="#09101f" opacity="0.62" />

          <path d={FAR_EAR_PATH} fill="#2b262c" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M158 193 Q174 192 190 198 Q176 203 162 198 Z" fill="#a8635b" opacity="0.88" />

          <path d={FAR_HORN_PATH} fill="url(#ox-proof-mf-hf)" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
          <g clipPath="url(#ox-proof-mf-fh2)" opacity="0.38">
            <path d="M180 154 Q188 162 194 172 M168 144 Q176 152 184 162 M156 132 Q164 140 172 148 M146 118 Q155 124 162 132" fill="none" stroke="#5b5046" strokeWidth="1.6" />
          </g>

          <g>
            <path d={FAR_FORE_PATH} fill="url(#ox-proof-mf-far)" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
            <g clipPath="url(#ox-proof-mf-ff)">
              <path d="M208 622 C230 622 252 624 268 628 L268 650 L208 650 Z" fill="url(#ox-proof-mf-hoof)" />
              <path d="M236 626 L230 644" stroke="#0d0e14" strokeWidth="1.8" />
            </g>
            <path d={FAR_FORE_PATH} fill="none" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
          </g>

          <g>
            <path d={FAR_HIND_PATH} fill="url(#ox-proof-mf-far)" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
            <g clipPath="url(#ox-proof-mf-fh)">
              <path d="M568 622 C590 622 612 624 628 628 L628 650 L568 650 Z" fill="url(#ox-proof-mf-hoof)" />
              <path d="M596 626 L590 644" stroke="#0d0e14" strokeWidth="1.8" />
            </g>
            <path d={FAR_HIND_PATH} fill="none" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
          </g>

          <path d={TAIL_PATH} fill="none" stroke="#181b29" strokeWidth="10.2" strokeLinecap="round" />
          <path d={TAIL_PATH} fill="none" stroke="#e8dec9" strokeWidth="6.2" strokeLinecap="round" />
          <path d={TAIL_PATH} fill="none" stroke="#9ea3b0" strokeWidth="2" strokeLinecap="round" transform="translate(2,0)" />
          <path d={TAIL_TUFT_PATH} fill="#e2d7c0" stroke="#181b29" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M802 502 Q812 528 812 560 M798 508 Q798 534 798 566 M806 512 Q818 530 818 550" fill="none" stroke="#767378" strokeWidth="1.5" strokeLinecap="round" />

          <g>
            <path d={BODY_PATH} fill="url(#ox-proof-mf-coat)" />
            <g clipPath="url(#ox-proof-mf-body)">
              <path d="M372 374 C434 388 518 386 588 370 C630 364 652 384 662 436 L654 456 L376 456 Z" fill="url(#ox-proof-mf-belly)" />
              <path d="M262 378 C286 390 314 394 334 410 C336 428 330 442 322 450 L260 444 Z" fill="url(#ox-proof-mf-belly)" />
              <path d="M306 250 C346 236 384 274 396 338 C404 388 386 436 356 462 C328 446 312 404 304 344 Z" fill="#e5dac5" opacity="0.58" />
              <path d="M366 324 C394 354 398 412 378 470 L354 470 C366 422 366 374 352 334 Z" fill="#8993aa" opacity="0.38" />
              <path d="M316 276 C342 270 364 296 366 346 C366 382 350 408 332 414 C318 384 312 328 316 276 Z" fill="#fffdf6" opacity="0.58" />
              <rect x="310" y="440" width="68" height="212" fill="url(#ox-proof-mf-leg)" />
              <path d="M668 440 L752 440 L736 650 L656 650 Z" fill="url(#ox-proof-mf-leg)" />
              <path d="M214 298 C242 298 268 328 278 368 C286 400 306 420 332 432 L256 434 L218 330 Z" fill="#c7c0b4" opacity="0.62" />
              <path d="M242 326 Q260 354 270 388 M258 312 Q278 344 290 380 M272 300 Q292 332 304 364" fill="none" stroke="#858999" strokeWidth="2" strokeLinecap="round" opacity="0.50" />
              <ellipse cx="598" cy="316" rx="44" ry="66" fill="url(#ox-proof-mf-flank)" />
              <path d="M636 220 C698 218 750 246 770 308 C778 368 756 432 734 484 C720 510 702 512 688 492 C662 454 652 402 662 344 C660 294 630 262 624 232 Z" fill="url(#ox-proof-mf-thigh)" />
              <path d="M648 242 C692 242 728 270 734 320 C736 368 716 408 688 424 C668 384 664 308 648 242 Z" fill="#fffdf6" opacity="0.60" />
              <path d="M722 418 C736 440 740 474 738 506 L716 510 C718 476 714 446 706 420 Z" fill="#77829b" opacity="0.40" />
              <path d="M336 210 C422 204 536 232 646 218 C694 214 732 230 752 252 C710 240 648 238 576 248 C484 244 402 226 328 232 Z" fill="#fffef9" opacity="0.86" />
              <path d="M214 170 C188 194 158 234 132 272 L146 280 C170 246 198 206 226 184 Z" fill="#fffef9" opacity="0.82" />
              <path d="M164 330 C194 310 222 288 238 256 C256 278 262 308 242 330 L184 338 Z" fill="#c4bdb2" opacity="0.62" />
              <path d="M604 418 C624 416 648 420 656 434 C646 448 618 448 604 432 Z" fill="#e6cac0" opacity="0.88" />
              <path d="M622 438 L620 446 M638 440 L640 448" stroke="#99746c" strokeWidth="2.4" strokeLinecap="round" />

              {WEFT_ROWS.map((y, idx) => (
                <line key={idx} x1="96" y1={y.toFixed(1)} x2="780" y2={y.toFixed(1)} stroke="#787b8a" strokeWidth="1.05" strokeOpacity="0.16" strokeDasharray="11 3 6 2" />
              ))}

              <path d="M302 626 C324 626 346 628 362 632 L362 656 L302 656 Z" fill="url(#ox-proof-mf-hoof)" />
              <path d="M332 630 L326 652" stroke="#0b0c12" strokeWidth="2" />
              <path d="M660 626 C682 626 704 628 720 632 L720 656 L660 656 Z" fill="url(#ox-proof-mf-hoof)" />
              <path d="M690 630 L684 652" stroke="#0b0c12" strokeWidth="2" />

              <path d="M96 278 C124 268 154 276 164 298 C170 316 160 340 136 346 L96 346 Z" fill="url(#ox-proof-mf-muz)" />
              <path d="M112 288 C128 280 146 284 154 296 C142 292 126 292 112 296 Z" fill="#969db4" opacity="0.46" />
              <path d="M112 304 C117 297 126 300 126 308 C125 315 116 315 112 309 Z" fill="#08080c" />
              <path d="M142 308 C148 301 158 305 156 314 C154 321 145 319 142 312 Z" fill="#08080c" />
              <path d="M112 328 Q136 334 160 324" fill="none" stroke="#0a0a0f" strokeWidth="2.3" strokeLinecap="round" />
            </g>
            <path d={BODY_PATH} fill="none" stroke="#181b29" strokeWidth="2.6" strokeLinejoin="round" />
          </g>

          <path d="M202 178 Q216 187 232 180 M210 188 Q224 196 238 189" fill="none" stroke="#a39a89" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M174 218 Q192 208 210 215" fill="none" stroke="#5c5652" strokeWidth="2.1" strokeLinecap="round" />
          <ellipse cx="192" cy="227" rx="11.2" ry="7.6" transform="rotate(-14 192 227)" fill="#1a171f" stroke="#1e2030" strokeWidth="1.5" />
          <ellipse cx="191" cy="227" rx="6" ry="5.8" fill="#3f2d25" />
          <circle cx="191" cy="227" r="3.2" fill="#0a090d" />
          <circle cx="188.2" cy="224.5" r="2.2" fill="#fffdf8" />

          <path d="M356 290 C378 326 386 376 376 434 M335 520 Q348 524 359 520 M644 228 C634 258 646 290 672 308 M652 424 C676 402 698 370 718 324 M724 416 C728 448 730 478 732 504 M702 514 Q718 510 736 508" fill="none" stroke="#626778" strokeWidth="1.6" strokeLinecap="round" opacity="0.54" />

          <path d={NEAR_EAR_PATH} fill="#2b262c" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M258 204 Q284 199 310 206 Q286 217 258 213 Z" fill="#b3685f" />

          <path d={NEAR_HORN_PATH} fill="url(#ox-proof-mf-hn)" stroke="#181b29" strokeWidth="2.5" strokeLinejoin="round" />
          <g clipPath="url(#ox-proof-mf-nh)" opacity="0.4">
            <path d="M254 164 Q264 158 274 168 M268 156 Q278 150 288 160 M282 144 Q292 140 300 148 M294 130 Q304 128 312 134" fill="none" stroke="#5b5046" strokeWidth="1.6" />
          </g>

          <g>
            {[
              [236, 650, '#dfb046'], [296, 658, '#f2e8d2'], [366, 652, '#bf3a42'],
              [448, 662, '#6c98cc'], [548, 654, '#dfb046'], [618, 658, '#bf3a42'],
              [696, 658, '#f2e8d2'], [754, 652, '#d47c8a'],
            ].map(([fx, fy, col], i) => (
              <g key={i} transform={`translate(${fx}, ${fy})`}>
                <path d="M0 24 Q-4 8 0 -10 M-8 22 Q-14 10 -18 2 M8 22 Q14 10 18 0" fill="none" stroke="#457455" strokeWidth="2.4" strokeLinecap="round" />
                <ellipse cx="-11" cy="10" rx="8" ry="3.5" transform="rotate(-24 -11 10)" fill="#4c805d" />
                <ellipse cx="11" cy="8" rx="8" ry="3.5" transform="rotate(24 11 8)" fill="#4c805d" />
                <circle cx="0" cy="-10" r="6.5" fill={col} />
                <circle cx="-6" cy="-6" r="4.8" fill={col} />
                <circle cx="6" cy="-6" r="4.8" fill={col} />
                <circle cx="0" cy="-8" r="3" fill="#f7dfa0" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <footer className="ox-proof-mf-footer">
        <span className="ox-proof-mf-sig">SET 11 · DESIGNED BY GEMINI NEON</span>
      </footer>
    </main>
  )
}

import { cr } from './shapes.js'
import './sailors-farm.css'

const P = {
  body: [[176, 110], [206, 96], [244, 90], [286, 90], [326, 102], [354, 130], [364, 164], [356, 198], [334, 216], [300, 224], [258, 226], [218, 218], [190, 206], [168, 188], [158, 166], [160, 138]],
  dewlap: [[62, 204], [84, 226], [122, 238], [158, 242], [180, 226], [172, 202], [140, 214], [100, 212]],
  head: [[132, 102], [160, 114], [176, 144], [174, 178], [158, 202], [130, 214], [98, 216], [66, 206], [46, 188], [42, 166], [54, 148], [78, 132], [100, 114]],
  hornNear: [[143, 98], [177, 92], [206, 89], [227, 77], [241, 55], [250, 34], [246, 58], [237, 84], [217, 104], [182, 116], [150, 127]],
  hornFar: [[121, 98], [87, 92], [58, 89], [37, 77], [23, 55], [14, 34], [18, 58], [27, 84], [47, 104], [82, 116], [114, 127]],
  earNear: [[166, 140], [198, 134], [222, 144], [208, 160], [182, 160], [160, 154]],
  earFar: [[94, 138], [64, 132], [40, 142], [54, 158], [82, 158], [102, 148]],
  legFN: [[150, 192], [196, 200], [198, 222], [192, 244], [188, 262], [194, 282], [192, 296], [176, 296], [170, 288], [164, 296], [152, 296], [146, 286], [156, 270], [158, 246], [150, 226], [140, 210]],
  legFF: [[208, 204], [240, 210], [240, 232], [234, 250], [232, 270], [236, 286], [232, 296], [218, 296], [212, 288], [206, 296], [204, 296], [198, 286], [206, 268], [208, 246], [202, 228], [196, 214]],
  legHN: [[260, 210], [304, 212], [318, 228], [316, 248], [304, 260], [300, 280], [306, 288], [304, 296], [288, 296], [282, 288], [276, 296], [268, 296], [260, 286], [270, 272], [278, 252], [268, 238], [258, 224]],
  legHF: [[318, 198], [356, 202], [370, 222], [368, 244], [358, 258], [354, 276], [360, 288], [354, 294], [340, 294], [334, 286], [328, 294], [322, 296], [314, 286], [326, 268], [330, 246], [318, 228], [308, 214]],
  tail: [[346, 132], [368, 144], [384, 172], [392, 206], [388, 238], [380, 252], [372, 248], [376, 220], [374, 188], [360, 158], [340, 144]],
  tuft: [[374, 236], [392, 242], [396, 262], [386, 282], [372, 298], [360, 286], [360, 264], [364, 246]],
}

const D = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, cr(v)]))

const TOOTH = 'M 236 12 C 300 16 330 70 356 140 C 392 228 434 330 438 430 C 442 520 414 624 356 692 C 322 732 280 752 240 756 C 190 758 140 742 104 700 C 52 640 24 548 22 452 C 20 350 66 240 102 146 C 132 68 174 16 236 12 Z'

const ink = '#241811'
const oxIvory = '#efdfbe'
const oxHead = '#f1e3c5'
const oxHi = '#f8efdb'
const oxHorn = '#efdfbe'

function OxArt() {
  return (
    <g transform="translate(48 320) scale(0.92)">
      <g fill={oxIvory}>
        <path d={D.legFF} />
        <path d={D.legFN} />
        <path d={D.legHN} />
        <path d={D.legHF} />
      </g>
      <g clipPath="url(#ox-keepsake-sailors-cLegs)">
        <path d="M172 200 L200 200 L198 224 L188 264 L192 298 L162 298 Z" fill="url(#ox-keepsake-sailors-hA)" opacity=".9" />
        <path d="M222 208 L242 210 L240 232 L232 272 L234 298 L208 298 L206 268 Z" fill="url(#ox-keepsake-sailors-hA)" opacity=".85" />
        <path d="M288 214 L318 226 L316 250 L302 272 L304 298 L276 298 L268 276 Z" fill="url(#ox-keepsake-sailors-hB)" opacity=".85" />
        <path d="M340 202 L370 222 L366 250 L356 274 L356 296 L322 296 Z" fill="url(#ox-keepsake-sailors-hB)" opacity=".85" />
      </g>
      <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <path d={D.legFF} />
        <path d={D.legFN} />
        <path d={D.legHN} />
        <path d={D.legHF} />
      </g>
      <g fill="none" stroke={ink} strokeLinecap="round">
        <path d="M148 280 l-3 8 M154 282 l-2 8 M160 282 l0 8 M166 282 l2 8" strokeWidth="1.2" />
        <path d="M202 282 l-2 9 M208 284 l0 8 M214 284 l2 8 M220 282 l3 8" strokeWidth="1.2" />
        <path d="M264 280 l-3 10 M270 282 l-1 9 M276 284 l1 8 M282 284 l3 8 M288 282 l4 8" strokeWidth="1.2" />
        <path d="M322 278 l-3 10 M328 280 l-1 9 M334 280 l1 9 M340 280 l3 9 M346 278 l5 8" strokeWidth="1.2" />
        <path d="M168 278 L172 294 M158 268 L194 268" strokeWidth="1.3" />
        <path d="M212 280 L216 294 M204 270 L234 270" strokeWidth="1.3" />
        <path d="M280 280 L284 294 M270 270 L310 272" strokeWidth="1.3" />
        <path d="M332 278 L338 292 M324 270 L366 272" strokeWidth="1.3" />
      </g>

      <path d={D.tail} fill={oxIvory} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d={D.tuft} fill="url(#ox-keepsake-sailors-hB)" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <g fill="none" stroke={ink} strokeLinecap="round">
        <path d="M376 248 C374 260 370 274 368 288 M384 246 C382 260 378 276 376 290 M392 250 C392 264 386 278 382 290 M394 258 C392 270 388 282 384 288" strokeWidth="1.1" />
        <path d="M362 260 C358 270 358 282 362 288" strokeWidth="1.1" />
      </g>

      <g fill={oxHorn}>
        <path d={D.hornNear} />
        <path d={D.hornFar} />
        <path d={D.earNear} />
        <path d={D.earFar} />
      </g>
      <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <path d={D.hornNear} />
        <path d={D.hornFar} />
        <path d={D.earNear} />
        <path d={D.earFar} />
      </g>
      <g fill="none" stroke={ink} strokeLinecap="round">
        <path d="M168 96 C170 104 172 110 175 114" strokeWidth="1.4" />
        <path d="M194 92 C196 100 198 106 201 110" strokeWidth="1.4" />
        <path d="M216 84 C218 92 220 98 223 102" strokeWidth="1.4" />
        <path d="M234 70 C236 78 238 84 240 88" strokeWidth="1.4" />
        <path d="M98 96 C96 104 94 112 93 119" strokeWidth="1.4" />
        <path d="M74 92 C72 100 70 106 69 111" strokeWidth="1.4" />
        <path d="M52 94 C50 100 49 104 48 108" strokeWidth="1.4" />
        <path d="M33 82 C33 86 33 90 34 92" strokeWidth="1.4" />
        <path d="M228 86 C226 96 222 108 216 116" strokeWidth="1.5" />
        <path d="M242 66 C240 80 234 94 226 104" strokeWidth="1.4" />
        <path d="M220 92 C230 80 240 64 246 46" strokeWidth="1" opacity=".75" />
        <path d="M26 88 C30 98 36 108 44 114" strokeWidth="1.5" />
        <path d="M12 64 C18 76 26 88 36 96" strokeWidth="1.4" />
        <path d="M32 82 C28 68 22 52 18 40" strokeWidth="1" opacity=".75" />
        <path d="M176 144 C188 139 200 139 212 144" strokeWidth="1.4" />
        <path d="M178 150 C190 146 200 146 208 150" strokeWidth="1" opacity=".8" />
        <path d="M88 142 C76 138 62 138 52 143" strokeWidth="1.4" />
        <path d="M86 148 C74 146 62 146 54 150" strokeWidth="1" opacity=".8" />
      </g>

      <path d={D.dewlap} fill={oxIvory} />
      <g clipPath="url(#ox-keepsake-sailors-cDew)">
        <path d="M54 200 C76 220 110 232 148 238 L178 226 L172 208 C146 224 102 222 74 204 Z" fill="url(#ox-keepsake-sailors-hC)" />
      </g>
      <path d={D.dewlap} fill="none" stroke={ink} strokeWidth="2.1" strokeLinejoin="round" />

      <path d={D.body} fill={oxIvory} />
      <g clipPath="url(#ox-keepsake-sailors-cBody)">
        <path d="M196 202 C238 220 292 222 342 200 L330 226 C286 240 240 236 204 220 Z" fill="url(#ox-keepsake-sailors-hA)" />
        <path d="M166 182 C180 202 204 214 236 218 C222 228 202 228 188 218 C172 204 162 190 156 174 Z" fill="url(#ox-keepsake-sailors-hB)" />
        <path d="M352 130 C366 160 364 192 344 218 L328 224 C342 196 340 160 326 134 Z" fill="url(#ox-keepsake-sailors-hB)" />
        <path d="M174 140 C176 164 170 190 152 206 C146 214 134 218 118 216 L118 204 C140 202 154 188 158 166 C160 152 160 140 166 132 Z" fill="url(#ox-keepsake-sailors-hC)" />
      </g>
      <path d={D.body} fill="none" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
        <path d="M214 124 C228 142 232 168 224 194" strokeWidth="1.8" />
        <path d="M242 126 C252 142 254 162 248 180" strokeWidth="1.15" opacity=".8" />
        <path d="M262 128 C270 142 272 160 268 176" strokeWidth="1.1" opacity=".7" />
        <path d="M316 120 C332 142 336 172 322 204" strokeWidth="1.8" />
        <path d="M304 146 C312 162 310 184 298 200" strokeWidth="1.15" opacity=".8" />
        <path d="M206 216 l-4 7 M218 220 l-3 7 M232 224 l-3 7 M246 226 l-2 7 M260 228 l-1 7 M276 228 l0 7 M292 226 l2 7 M308 222 l3 7" strokeWidth="1" opacity=".8" />
        <path d="M84 220 C100 228 120 230 140 228" strokeWidth="1.2" />
        <path d="M108 236 C126 240 146 238 162 232" strokeWidth="1" opacity=".8" />
      </g>

      <path d={D.head} fill={oxHead} />
      <g clipPath="url(#ox-keepsake-sailors-cHead)">
        <path d="M140 120 C162 130 174 150 172 176 L160 192 C160 162 150 140 128 126 Z" fill="url(#ox-keepsake-sailors-hC)" />
        <path d="M54 164 C64 176 64 190 56 204 L48 186 Z" fill="url(#ox-keepsake-sailors-hC)" />
        <path d="M46 172 C60 172 78 178 88 190 C92 202 82 212 66 212 C52 210 42 196 42 182 Z" fill="url(#ox-keepsake-sailors-hD)" opacity=".55" />
      </g>
      <path d={D.head} fill="none" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 116 C126 108 138 106 146 110 M128 122 C132 114 140 112 148 116 M114 122 C118 114 124 112 130 114" strokeWidth="1.3" />
        <path d="M124 157 C132 150 148 149 158 154 C152 162 134 164 124 157 Z" fill={oxHi} />
        <ellipse cx="142" cy="155" rx="4.6" ry="3.6" fill={ink} stroke="none" />
        <circle cx="140.4" cy="153.8" r="1.2" fill={oxHi} stroke="none" />
        <path d="M119 151 C130 144 148 144 162 151" strokeWidth="2" />
        <path d="M126 163 C136 168 150 166 158 160" strokeWidth="1.15" />
        <path d="M72 147 C78 142 90 141 98 145 C94 151 80 153 72 147 Z" fill={oxHi} />
        <ellipse cx="86" cy="146.2" rx="3.5" ry="2.9" fill={ink} stroke="none" />
        <circle cx="84.9" cy="145.2" r=".9" fill={oxHi} stroke="none" />
        <path d="M67 142 C78 137 92 137 102 142" strokeWidth="1.8" />
        <path d="M54 184 C60 178 70 180 70 188 C66 194 56 192 54 184 Z" fill={ink} stroke="none" />
        <path d="M78 184 C84 179 92 182 91 189 C86 194 78 192 78 184 Z" fill={ink} stroke="none" />
        <path d="M58 182 C62 180 66 180 68 182" stroke={oxHi} strokeWidth="1" />
        <path d="M82 182 C85 180 88 181 90 183" stroke={oxHi} strokeWidth="1" />
        <path d="M58 208 C72 214 90 212 106 202" strokeWidth="1.9" />
        <path d="M106 202 C112 198 114 190 112 182" strokeWidth="1.3" />
        <path d="M44 180 C46 194 56 206 72 212 C88 216 100 212 108 206" strokeWidth="1.3" opacity=".85" />
        <circle cx="70" cy="210" r="9" strokeWidth="2.1" />
        <path d="M63 205 C66 202 72 202 76 205" stroke={oxHi} strokeWidth="1.1" />
        <path d="M112 170 C122 180 138 184 154 178" strokeWidth="1.5" />
        <path d="M132 186 C126 196 112 204 96 206" strokeWidth="1.2" opacity=".8" />
      </g>

      <g>
        <path d="M170 122 C164 146 166 170 182 184 C200 188 208 160 210 108" fill="none" stroke={ink} strokeWidth="10.5" strokeLinecap="round" />
        <path d="M170 122 C164 146 166 170 182 184 C200 188 208 160 210 108" fill="none" stroke="#d8b982" strokeWidth="6.2" strokeLinecap="round" />
        <path d="M170 122 C164 146 166 170 182 184 C200 188 208 160 210 108" fill="none" stroke="#8e6d42" strokeWidth="1.3" strokeDasharray="3 5" />
        <path d="M146 116 C164 98 202 88 242 90 C252 91 254 103 244 107 C210 105 178 112 154 132 C146 138 138 124 146 116 Z" fill="#d8b982" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M154 115 C176 101 206 95 240 97" fill="none" stroke="#8e6d42" strokeWidth="1.4" />
        <path d="M158 122 C180 109 208 103 240 105" fill="none" stroke="#8e6d42" strokeWidth="1.1" />
        <circle cx="158" cy="114" r="3" fill={ink} />
        <circle cx="238" cy="94" r="2.8" fill={ink} />
        <circle cx="182" cy="184" r="4.6" fill="none" stroke={ink} strokeWidth="2.2" />
        <circle cx="182" cy="184" r="1.8" fill={ink} />
      </g>
    </g>
  )
}

export default function SailorsFarm() {
  return (
    <section className="th-ox-keepsake-sailors">
      <svg className="ox-keepsake-sailors-grain" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <filter id="ox-keepsake-sailors-grainf" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="6" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 .36 0 0 0 0 .3 0 0 0 0 .2 0 0 0 .55 0" />
            <feComposite operator="in" in2="SourceGraphic" />
          </filter>
        </defs>
        <rect width="400" height="400" fill="#6b5230" filter="url(#ox-keepsake-sailors-grainf)" />
      </svg>

      <div className="ox-keepsake-sailors-lantern" aria-hidden="true">
        <svg viewBox="0 0 110 200" focusable="false">
          <defs>
            <radialGradient id="ox-keepsake-sailors-flame" cx=".5" cy=".55" r=".6">
              <stop offset="0" stopColor="#fff6d8" />
              <stop offset=".55" stopColor="#ffc45c" />
              <stop offset="1" stopColor="#d87a23" />
            </radialGradient>
            <linearGradient id="ox-keepsake-sailors-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe4a3" stopOpacity=".95" />
              <stop offset=".55" stopColor="#f0a943" stopOpacity=".92" />
              <stop offset="1" stopColor="#a95c1c" stopOpacity=".95" />
            </linearGradient>
            <linearGradient id="ox-keepsake-sailors-iron" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#11181a" />
              <stop offset=".45" stopColor="#3a4a48" />
              <stop offset="1" stopColor="#0c1214" />
            </linearGradient>
            <linearGradient id="ox-keepsake-sailors-brass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#6f4d1c" />
              <stop offset=".45" stopColor="#e0aa52" />
              <stop offset="1" stopColor="#7a5320" />
            </linearGradient>
          </defs>
          <g className="ox-keepsake-sailors-hang">
            <line x1="55" y1="0" x2="55" y2="38" stroke="#7d6a4a" strokeWidth="4" />
            <line x1="55" y1="2" x2="55" y2="38" stroke="#b39a6c" strokeWidth="1.4" strokeDasharray="2 5" />
            <circle cx="55" cy="44" r="7" fill="none" stroke="#2a3433" strokeWidth="3.4" />
            <path d="M32 72 C33 62 40 54 48 52 L62 52 C70 54 77 62 78 72 Z" fill="url(#ox-keepsake-sailors-iron)" stroke="#080c0d" strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="47" y="42" width="16" height="12" rx="3" fill="url(#ox-keepsake-sailors-brass)" stroke="#080c0d" strokeWidth="2.2" />
            <path d="M34 74 L76 74 L70 130 L40 130 Z" fill="url(#ox-keepsake-sailors-glass)" stroke="#080c0d" strokeWidth="2.6" strokeLinejoin="round" />
            <ellipse cx="55" cy="97" rx="15" ry="25" fill="url(#ox-keepsake-sailors-flame)" opacity=".85" />
            <path d="M55 80 C61 90 64 98 61 108 C59 114 52 115 49 109 C46 102 51 96 52 88 C52 84 53 82 55 80 Z" fill="#fff8de" />
            <path d="M55 92 C58 98 59 104 56 108 C54 111 51 109 51 104 C51 100 53 96 55 92 Z" fill="#ffd676" />
            <path d="M41 98 C47 93 63 93 69 98" fill="none" stroke="#1c2626" strokeWidth="3" strokeLinecap="round" />
            <path d="M40 131 L70 131 L66 147 L44 147 Z" fill="url(#ox-keepsake-sailors-iron)" stroke="#080c0d" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M42 134 L68 134" stroke="url(#ox-keepsake-sailors-brass)" strokeWidth="4" strokeLinecap="round" />
            <path d="M48 148 C48 160 62 160 62 148" fill="none" stroke="#2a3433" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      <div className="ox-keepsake-sailors-tooth" aria-hidden="true">
        <svg viewBox="0 0 460 820" focusable="false">
          <defs>
            <clipPath id="ox-keepsake-sailors-toothclip">
              <path d={TOOTH} />
            </clipPath>
            <clipPath id="ox-keepsake-sailors-cBody">
              <path d={D.body} />
            </clipPath>
            <clipPath id="ox-keepsake-sailors-cHead">
              <path d={D.head} />
            </clipPath>
            <clipPath id="ox-keepsake-sailors-cDew">
              <path d={D.dewlap} />
            </clipPath>
            <clipPath id="ox-keepsake-sailors-cLegs">
              <path d={D.legFF} />
              <path d={D.legFN} />
              <path d={D.legHN} />
              <path d={D.legHF} />
            </clipPath>
            <pattern id="ox-keepsake-sailors-hA" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
              <line x1="0" y1="0" x2="0" y2="5" stroke={ink} strokeWidth="1.25" />
            </pattern>
            <pattern id="ox-keepsake-sailors-hB" width="5.5" height="5.5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
              <line x1="0" y1="0" x2="0" y2="5.5" stroke={ink} strokeWidth="1.15" />
            </pattern>
            <pattern id="ox-keepsake-sailors-hC" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(78)">
              <line x1="0" y1="0" x2="0" y2="4" stroke={ink} strokeWidth="1" />
            </pattern>
            <pattern id="ox-keepsake-sailors-hD" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
              <line x1="0" y1="0" x2="0" y2="3.4" stroke={ink} strokeWidth="1.1" />
            </pattern>
            <radialGradient id="ox-keepsake-sailors-ivory" cx=".36" cy=".3" r=".86">
              <stop offset="0" stopColor="#fdf7e9" />
              <stop offset=".34" stopColor="#f4e9d0" />
              <stop offset=".68" stopColor="#e7d5b0" />
              <stop offset=".9" stopColor="#cdb183" />
              <stop offset="1" stopColor="#b0905f" />
            </radialGradient>
            <linearGradient id="ox-keepsake-sailors-sheenfill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fffaf0" stopOpacity="0" />
              <stop offset=".45" stopColor="#fffaf0" stopOpacity=".62" />
              <stop offset=".6" stopColor="#ffe6ad" stopOpacity=".42" />
              <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ox-keepsake-sailors-plinth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4a3320" />
              <stop offset=".4" stopColor="#2a1c11" />
              <stop offset="1" stopColor="#100a06" />
            </linearGradient>
            <filter id="ox-keepsake-sailors-enamel" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency=".014 .11" numOctaves="2" seed="8" result="n" />
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 .42 0 0 0 0 .3 0 0 0 0 .16 0 0 0 .22 0" />
              <feComposite operator="in" in2="SourceGraphic" />
            </filter>
            <filter id="ox-keepsake-sailors-soft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          <ellipse cx="236" cy="800" rx="196" ry="18" fill="#030708" opacity=".7" filter="url(#ox-keepsake-sailors-soft)" />
          <path d="M 126 742 C 126 726 334 726 334 742 L 344 790 C 344 812 116 812 116 790 Z" fill="url(#ox-keepsake-sailors-plinth)" />
          <path d="M 132 744 C 166 732 294 732 328 744" fill="none" stroke="#8a6a3e" strokeWidth="2" opacity=".55" />
          <path d="M 122 786 C 160 806 300 806 338 786" fill="none" stroke="#5c4225" strokeWidth="2" opacity=".6" />

          <g clipPath="url(#ox-keepsake-sailors-toothclip)">
            <path d={TOOTH} fill="url(#ox-keepsake-sailors-ivory)" />
            <ellipse cx="126" cy="280" rx="72" ry="236" fill="#fffdf5" opacity=".28" />
            <path d={TOOTH} fill="none" stroke="#8a6a3e" strokeWidth="30" opacity=".3" />
            <path d={TOOTH} fill="none" stroke="#5c4225" strokeWidth="9" opacity=".3" />
            <rect x="0" y="0" width="460" height="820" fill="#b08a52" filter="url(#ox-keepsake-sailors-enamel)" opacity=".55" />

            <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
              <path d="M 118 248 C 130 238 142 240 148 248 C 154 256 168 256 174 246 C 182 238 196 240 202 248 C 210 258 226 256 232 246 C 240 238 254 240 260 248 C 268 258 284 256 290 246 C 298 238 312 240 320 248 C 326 256 338 254 348 244" strokeWidth="2" />
              <path d="M 134 262 C 146 254 158 256 164 264 C 172 272 186 270 192 260 C 200 252 214 254 220 262 C 228 272 244 270 250 260 C 258 252 272 254 278 262 C 286 272 302 270 308 260 C 314 254 324 254 332 260" strokeWidth="1.6" opacity=".85" />
              <path d="M 126 296 C 142 288 160 286 178 290 C 202 296 228 296 250 290 C 270 286 290 288 308 296" strokeWidth="1.6" opacity=".7" />
              <path d="M 176 280 C 168 274 156 276 158 286 C 160 292 170 290 168 284" strokeWidth="1.4" opacity=".8" />
              <path d="M 254 280 C 262 274 274 276 272 286 C 270 292 260 290 262 284" strokeWidth="1.4" opacity=".8" />
              <path d="M 142 208 L 108 190" strokeWidth="2.8" />
              <path d="M 140 92 C 146 96 152 96 158 92 M 158 90 C 164 94 170 94 176 90" strokeWidth="1.6" opacity=".7" />
              <path d="M 300 76 C 306 80 312 80 318 76 M 318 74 C 324 78 330 78 336 74" strokeWidth="1.6" opacity=".7" />
            </g>

            <g stroke={ink} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
              <path d="M 160 220 C 178 210 200 210 218 220 C 216 234 200 238 188 238 C 174 238 162 234 160 220 Z" fill="#f9f1de" />
              <path d="M 166 194 C 180 185 198 185 214 192 C 212 204 200 208 188 208 C 176 208 168 204 166 194 Z" fill="#f9f1de" />
              <path d="M 172 170 C 182 162 196 162 208 168 C 206 177 198 181 188 181 C 178 181 174 177 172 170 Z" fill="#f9f1de" />
              <path d="M 196 226 C 220 208 250 208 270 222 C 266 240 246 245 230 245 C 214 245 200 238 196 226 Z" fill="#f9f1de" />
              <path d="M 202 190 C 220 176 248 176 262 188 C 258 202 242 207 230 207 C 216 207 206 201 202 190 Z" fill="#f9f1de" />
              <path d="M 208 158 C 222 147 242 147 254 158 C 250 169 240 173 230 173 C 218 173 212 167 208 158 Z" fill="#f9f1de" />
              <path d="M 270 148 C 290 160 300 186 296 214 L 266 224 Z" fill="#f9f1de" />
              <path d="M 186 140 C 170 164 148 196 122 212 C 146 214 170 206 186 190 Z" fill="#f9f1de" />
              <path d="M 188 152 C 176 172 162 194 144 206 C 160 206 176 198 188 184 Z" fill="#f9f1de" />
              <path d="M 228 122 C 216 142 204 160 190 172 C 206 172 220 164 228 148 Z" fill="#f9f1de" />
              <path d="M 231 112 L 262 105 L 250 116 L 262 125 L 230 121 Z" fill={ink} />
            </g>
            <g fill="none" stroke={ink} strokeLinecap="round">
              <path d="M 188 240 L 188 132 M 230 240 L 230 114 M 270 240 L 270 142" strokeWidth="2.6" />
              <path d="M 230 114 L 110 212 M 230 114 L 316 234 M 188 132 L 150 236 M 188 132 L 304 238 M 270 142 L 314 236" strokeWidth="1" opacity=".65" />
              <path d="M 170 222 C 172 230 176 234 182 236 M 206 226 C 208 236 214 240 222 242 M 236 228 C 238 236 244 240 250 242" strokeWidth="1.1" opacity=".6" />
              <path d="M 172 184 L 176 187 M 178 196 L 182 199 M 206 168 L 210 171 M 212 180 L 216 183 M 236 152 L 240 155 M 242 164 L 246 167" strokeWidth="1" opacity=".6" />
              <path d="M 150 234 C 170 246 288 250 318 232 L 304 254 C 274 264 192 264 164 252 Z" fill={ink} stroke={ink} strokeWidth="2.2" />
              <path d="M 162 238 C 192 249 282 250 310 236" stroke="#f1e5c8" strokeWidth="1.5" opacity=".85" />
            </g>
            <g fill="#f1e5c8">
              <circle cx="184" cy="246" r="1.7" />
              <circle cx="202" cy="249" r="1.7" />
              <circle cx="220" cy="250" r="1.7" />
              <circle cx="238" cy="250" r="1.7" />
              <circle cx="256" cy="249" r="1.7" />
              <circle cx="274" cy="247" r="1.7" />
              <circle cx="292" cy="244" r="1.7" />
            </g>

            <g>
              <path d="M 128 316 L 152 306 L 152 338 L 128 329 L 137 322 Z" fill="#faf3e1" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
              <path d="M 308 306 L 332 316 L 323 322 L 332 329 L 308 338 Z" fill="#faf3e1" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
              <path d="M 152 306 C 198 299 262 299 308 306 L 308 338 C 262 331 198 331 152 338 Z" fill="#faf3e1" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
              <text x="230" y="328" textAnchor="middle" className="ox-keepsake-sailors-etch" fontSize="25" letterSpacing="5">HOME</text>
              <path d="M 164 322 l 5 -4 l 5 4 l -5 4 Z M 286 322 l 5 -4 l 5 4 l -5 4 Z" fill={ink} />
            </g>

            <OxArt />

            <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
              <path d="M 52 602 C 114 595 204 597 240 600 C 288 597 352 595 410 600" strokeWidth="2.2" />
              <path d="M 60 598 l -5 -9 M 66 597 l 2 -10 M 72 597 l 6 -7 M 382 598 l -4 -9 M 388 597 l 3 -10 M 394 598 l 7 -7" strokeWidth="1.5" />
              <path d="M 64 566 L 106 566 L 84 546 Z" fill="#f6eedb" strokeWidth="2.2" />
              <path d="M 96 552 L 96 540 L 102 540 L 102 557" fill="#f6eedb" strokeWidth="1.8" />
              <path d="M 70 566 L 70 602 L 100 602 L 100 566 Z" fill="#f7f0dd" strokeWidth="2.2" />
              <path d="M 78 602 L 78 586 L 88 586 L 88 602 Z" fill={ink} strokeWidth="1.4" />
              <rect x="79" y="571" width="10" height="8" fill={ink} />
              <path d="M 56 590 L 172 588 M 56 597 L 172 598" strokeWidth="2" />
              <path d="M 60 582 L 60 604 M 100 582 L 100 604 M 136 584 L 136 604" strokeWidth="2.6" />
              <path d="M 86 562 L 126 564 M 86 569 L 126 571 M 90 562 L 88 572 M 104 562 L 102 573 M 118 563 L 117 573" strokeWidth="1.1" opacity=".8" />
              <path d="M 128 598 l -4 8 M 134 598 l 3 8 M 162 599 l -3 8 M 168 598 l 4 8" strokeWidth="1.4" />
              <path d="M 404 598 l -4 8 M 410 599 l 4 8" strokeWidth="1.4" />
            </g>

            <g>
              <path d="M 108 676 L 168 676 M 292 676 L 352 676" stroke={ink} strokeWidth="1.4" opacity=".8" />
              <path d="M 178 676 l 6 -4 l 6 4 l -6 4 Z M 282 676 l 6 -4 l 6 4 l -6 4 Z" fill={ink} />
              <text x="235" y="690" textAnchor="middle" className="ox-keepsake-sailors-etch" fontSize="31" letterSpacing="3">1847</text>
              <path d="M 134 714 C 178 723 286 723 326 714 M 140 724 C 182 733 280 733 320 724" fill="none" stroke={ink} strokeWidth="1.6" opacity=".6" />
            </g>
          </g>

          <g className="ox-keepsake-sailors-sheen" clipPath="url(#ox-keepsake-sailors-toothclip)">
            <rect x="-220" y="-80" width="104" height="980" fill="url(#ox-keepsake-sailors-sheenfill)" transform="rotate(15 230 400)" />
          </g>

          <path d={TOOTH} fill="none" stroke="#3b2a16" strokeWidth="2.2" opacity=".5" />
          <path d="M 222 24 C 176 32 142 86 114 150 C 78 240 38 342 35 448" fill="none" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round" opacity=".5" />
        </svg>
      </div>

      <div className="ox-keepsake-sailors-copy">
        <p className="ox-keepsake-sailors-kicker">New Bedford · 1847</p>
        <h1 className="ox-keepsake-sailors-title" aria-label="The Sailor’s Farm">
          <span className="ox-keepsake-sailors-l1" aria-hidden="true">The</span>
          <span className="ox-keepsake-sailors-l2" aria-hidden="true">Sailor’s</span>
          <span className="ox-keepsake-sailors-l3" aria-hidden="true">Farm</span>
        </h1>
        <svg className="ox-keepsake-sailors-rule" viewBox="0 0 280 18" aria-hidden="true" focusable="false">
          <path d="M 2 9 C 46 9 88 9 126 9 M 154 9 C 194 9 238 9 278 9" fill="none" stroke="#c9963f" strokeWidth="1.4" />
          <path d="M 140 2 L 148 9 L 140 16 L 132 9 Z" fill="#e2a44c" />
          <path d="M 124 9 C 118 3 110 4 112 9 C 113 12 118 12 118 9 M 156 9 C 162 3 170 4 168 9 C 167 12 162 12 162 9" fill="none" stroke="#c9963f" strokeWidth="1.3" />
        </svg>
        <p className="ox-keepsake-sailors-maker">Scrimshaw by J. Tarbox, boatsteerer</p>
        <p className="ox-keepsake-sailors-sig">SET 9 · DESIGNED BY DEEPSEEK V4.1 FLASH</p>
      </div>
    </section>
  )
}

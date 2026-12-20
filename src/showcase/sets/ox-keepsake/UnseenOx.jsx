import { taper } from './shapes.js'
import './unseen-ox.css'

const K = '#15110e'
const B = '#eee2c6'
const V = '#c23a1c'
const D = '#c8b58e'

const BUST = 'M 200 108 L 130 118 L 92 142 L 58 186 L 34 242 L 28 294 L 40 334 L 64 358 L 96 372 L 136 380 L 200 384 L 264 380 L 304 372 L 336 358 L 360 334 L 372 294 L 366 242 L 342 186 L 308 142 L 270 118 Z'
const EAR_L = 'M 120 160 L 92 152 L 58 154 L 26 168 L 44 186 L 74 198 L 102 196 L 122 186 Z'
const EAR_R = 'M 280 160 L 308 152 L 342 154 L 374 168 L 356 186 L 326 198 L 298 196 L 278 186 Z'
const HORN_L = taper([[160, 132], [112, 138], [68, 128], [34, 104], [14, 70], [8, 34], [18, 8]], [25, 23, 19, 15, 11, 7, 3.5])
const HORN_R = taper([[240, 132], [288, 138], [332, 128], [366, 104], [386, 70], [392, 34], [382, 8]], [25, 23, 19, 15, 11, 7, 3.5])
const HEAD = 'M 200 76 L 216 84 L 248 96 L 280 120 L 294 158 L 290 194 L 282 226 L 268 256 L 254 286 L 236 306 L 200 318 L 164 306 L 146 286 L 132 256 L 118 226 L 110 194 L 106 158 L 120 120 L 152 96 L 184 84 Z'
const BLAZE = 'M 200 90 L 218 106 L 226 134 L 216 154 L 222 178 L 226 206 L 222 232 L 232 250 L 200 262 L 168 250 L 178 232 L 174 206 L 178 178 L 184 154 L 174 134 L 182 106 Z'
const MUZZLE = 'M 146 280 C 144 258 166 246 200 246 C 234 246 256 258 254 280 C 254 304 234 320 200 320 C 166 320 146 304 146 280 Z'

export default function UnseenOx() {
  return (
    <section className="th-ox-keepsake-unseen">
      <svg className="ox-keepsake-unseen-grain" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <filter id="ox-keepsake-unseen-paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="3" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 .42 0 0 0 0 .32 0 0 0 0 .2 0 0 0 .5 0" />
            <feComposite operator="in" in2="SourceGraphic" />
          </filter>
        </defs>
        <rect width="400" height="400" fill="#5a4526" filter="url(#ox-keepsake-unseen-paper)" />
      </svg>

      <div className="ox-keepsake-unseen-stage" aria-hidden="true">
        <div className="ox-keepsake-unseen-glow">
          <svg viewBox="0 0 400 400" focusable="false">
            <defs>
              <radialGradient id="ox-keepsake-unseen-glowgrad" cx=".5" cy=".47" r=".54">
                <stop offset="0" stopColor="#f4e8cc" />
                <stop offset=".48" stopColor="#e8d8b6" />
                <stop offset=".8" stopColor="#bd9f6c" />
                <stop offset="1" stopColor="#5c4526" stopOpacity="0" />
              </radialGradient>
              <filter id="ox-keepsake-unseen-blob" x="-25%" y="-25%" width="150%" height="150%">
                <feTurbulence type="fractalNoise" baseFrequency="0.034" numOctaves="2" seed="7" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="30" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <g filter="url(#ox-keepsake-unseen-blob)">
              <ellipse cx="200" cy="200" rx="176" ry="198" fill="url(#ox-keepsake-unseen-glowgrad)" />
            </g>
          </svg>
        </div>

        <div className="ox-keepsake-unseen-oxwrap">
          <svg viewBox="0 0 400 400" focusable="false">
            <defs>
              <filter id="ox-keepsake-unseen-rough" x="-6%" y="-6%" width="112%" height="112%">
                <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="11" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <g filter="url(#ox-keepsake-unseen-rough)">
              <g fill={K}>
                <path d={BUST} />
                <g transform="rotate(-3.2 200 200)">
                  <path d={EAR_L} />
                  <path d={EAR_R} />
                  <path d={HORN_L} />
                  <path d={HORN_R} />
                  <path d={HEAD} />
                </g>
              </g>

              <g fill="none" stroke={B} strokeLinecap="round" strokeLinejoin="round">
                <path d="M 126 146 C 94 168 68 206 58 258 C 54 292 60 320 78 344" strokeWidth="5.4" />
                <path d="M 274 146 C 306 168 332 206 342 258 C 346 292 340 320 322 344" strokeWidth="5.4" />
                <path d="M 120 188 C 96 212 82 244 78 280 C 76 304 84 326 100 342" strokeWidth="3.4" />
                <path d="M 280 188 C 304 212 318 244 322 280 C 324 304 316 326 300 342" strokeWidth="3.4" />
                <path d="M 48 276 C 48 300 56 322 72 340" strokeWidth="3.2" />
                <path d="M 352 276 C 352 300 344 322 328 340" strokeWidth="3.2" />
                <path d="M 56 224 L 72 240" strokeWidth="2.8" />
                <path d="M 344 224 L 328 240" strokeWidth="2.8" />
                <path d="M 72 252 L 88 268" strokeWidth="2.6" />
                <path d="M 328 252 L 312 268" strokeWidth="2.6" />

                <path d="M 156 312 C 150 334 136 354 116 366" strokeWidth="4.2" />
                <path d="M 244 312 C 250 334 264 354 284 366" strokeWidth="4.2" />
                <path d="M 200 318 C 200 336 200 356 200 376" strokeWidth="3.4" />
                <path d="M 178 314 C 174 332 166 348 154 362" strokeWidth="3.2" />
                <path d="M 222 314 C 226 332 234 348 246 362" strokeWidth="3.2" />
              </g>

              <g fill="none" stroke={V} strokeLinecap="round">
                <path d="M 122 143 C 112 143 102 141 94 138" strokeWidth="4.4" />
                <path d="M 76 136 C 68 133 62 129 56 124" strokeWidth="4.2" />
                <path d="M 278 143 C 288 143 298 141 306 138" strokeWidth="4.4" />
                <path d="M 324 136 C 332 133 338 129 344 124" strokeWidth="4.2" />
                <path d="M 82 208 C 74 226 70 246 72 266" strokeWidth="4.6" />
                <path d="M 318 214 C 322 232 324 252 320 270" strokeWidth="4.2" />
                <path d="M 60 304 L 70 322" strokeWidth="3.4" />
                <path d="M 340 292 L 332 312" strokeWidth="3.6" />
                <path d="M 190 330 C 188 342 188 352 192 362" strokeWidth="3.4" />
              </g>

              <g transform="rotate(-3.2 200 200)">
                <g fill={D}>
                  <path d="M 112 168 L 92 162 L 68 164 L 50 172 L 64 182 L 86 188 L 104 186 L 118 180 Z" />
                  <path d="M 288 168 L 308 162 L 332 164 L 350 172 L 336 182 L 314 188 L 296 186 L 282 180 Z" />
                </g>
                <g fill={V}>
                  <path d="M 98 172 L 74 174 L 78 179 L 100 178 Z" />
                  <path d="M 302 172 L 326 174 L 322 179 L 300 178 Z" />
                </g>

                <g fill="none" stroke={B} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M 150 132 C 116 142 80 140 50 124 C 28 112 14 90 10 64 C 8 48 10 34 16 20" strokeWidth="4" />
                  <path d="M 140 148 L 136 122" strokeWidth="2.6" />
                  <path d="M 100 152 L 104 122" strokeWidth="2.6" />
                  <path d="M 61 144 L 75 112" strokeWidth="2.4" />
                  <path d="M 33 122 L 45 98" strokeWidth="2.4" />
                  <path d="M 17 84 L 15 60" strokeWidth="2.2" />
                  <path d="M 250 132 C 284 142 320 140 350 124 C 372 112 386 90 390 64 C 392 48 390 34 384 20" strokeWidth="4" />
                  <path d="M 260 148 L 264 122" strokeWidth="2.6" />
                  <path d="M 300 152 L 296 122" strokeWidth="2.6" />
                  <path d="M 339 144 L 325 112" strokeWidth="2.4" />
                  <path d="M 367 122 L 355 98" strokeWidth="2.4" />
                  <path d="M 383 84 L 385 60" strokeWidth="2.2" />
                  <path d="M 108 174 C 130 173 160 181 184 197" strokeWidth="7.4" />
                  <path d="M 292 174 C 270 173 240 181 216 197" strokeWidth="7.4" />
                  <path d="M 112 212 C 118 240 134 266 152 284" strokeWidth="5.2" />
                  <path d="M 288 212 C 282 240 266 266 248 284" strokeWidth="5.2" />
                  <path d="M 134 250 C 142 268 150 282 166 294" strokeWidth="3.2" />
                  <path d="M 266 250 C 258 268 250 282 234 294" strokeWidth="3.2" />
                  <path d="M 172 216 C 166 232 164 248 170 260" strokeWidth="3.2" />
                  <path d="M 228 216 C 234 232 236 248 230 260" strokeWidth="3.2" />
                </g>

                <path d={BLAZE} fill={B} />
                <path d="M 200 100 L 203 132 L 197 156 L 202 180" fill="none" stroke={K} strokeWidth="2" strokeLinecap="round" opacity=".45" />

                <path d="M 114 198 L 130 188 L 152 188 L 164 198 L 150 207 L 128 208 Z" fill={B} stroke={K} strokeWidth="2.6" strokeLinejoin="round" />
                <circle cx="139" cy="197.5" r="6.6" fill={V} />
                <circle cx="139" cy="197.5" r="3" fill={K} />
                <circle cx="137.2" cy="195.8" r="1.2" fill={B} />
                <path d="M 286 198 L 270 188 L 248 188 L 236 198 L 250 207 L 272 208 Z" fill={B} stroke={K} strokeWidth="2.6" strokeLinejoin="round" />
                <circle cx="261" cy="197.5" r="6.6" fill={V} />
                <circle cx="261" cy="197.5" r="3" fill={K} />
                <circle cx="259.2" cy="195.8" r="1.2" fill={B} />

                <path d={MUZZLE} fill={B} stroke={K} strokeWidth="3.2" strokeLinejoin="round" />
                <path d="M 146 280 C 144 258 166 246 200 246 C 234 246 256 258 254 280" fill="none" stroke={D} strokeWidth="1.8" opacity=".75" />
                <path d="M 160 284 L 175 274 L 190 278 L 192 290 L 180 298 L 162 294 Z" fill={K} />
                <path d="M 240 284 L 225 274 L 210 278 L 208 290 L 220 298 L 238 294 Z" fill={K} />
                <path d="M 170 285 C 175 282 182 283 185 288" fill="none" stroke={V} strokeWidth="2.6" strokeLinecap="round" />
                <path d="M 230 285 C 225 282 218 283 215 288" fill="none" stroke={V} strokeWidth="2.6" strokeLinecap="round" />
                <path d="M 200 290 L 200 307" fill="none" stroke={K} strokeWidth="2.8" strokeLinecap="round" />
                <path d="M 174 311 C 184 305 216 305 226 311" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </div>
      </div>

      <header className="ox-keepsake-unseen-head">
        <p className="ox-keepsake-unseen-kicker" lang="de">
          <span>Ein Film in fünf Akten</span>
          <span className="ox-keepsake-unseen-year">1922</span>
        </p>
        <h1 className="ox-keepsake-unseen-title" lang="de" aria-label="Der ungesehene Ochse">
          <span className="ox-keepsake-unseen-l1" aria-hidden="true">Der</span>
          <span className="ox-keepsake-unseen-l2" aria-hidden="true">ungesehene</span>
          <span className="ox-keepsake-unseen-l3" aria-hidden="true">Ochse</span>
        </h1>
      </header>

      <footer className="ox-keepsake-unseen-foot">
        <div className="ox-keepsake-unseen-credits" lang="de">
          <p>Regie · Hedwig Lohmeyer</p>
          <p>Kamera · Otto Berg</p>
          <p>Bauten · Emil Raabe</p>
        </div>
        <p className="ox-keepsake-unseen-sig">SET 9 · DESIGNED BY DEEPSEEK V4.1 FLASH</p>
      </footer>
    </section>
  )
}

import { Grain, Signature, series, noise } from './Print.jsx'
import './nine.css'

function Leaf() {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 140">
      <g fill="#ba863c" stroke="#e5b763" strokeWidth="1">
        <path d="M6 140V6H140C64 8 24 31 16 72ZM38 38Q123 12 111 42Q106 54 94 44Q98 35 102 39Q105 28 75 38Z"/>
        <path d="M36 40Q14 117 43 114Q57 102 43 95Q37 100 41 104Q27 103 36 78Z"/>
        <path d="M42 42Q72 41 78 68L64 57 92 92 56 65 64 79Q41 71 42 42Z"/>
        <circle cx="23" cy="23" r="6"/>
      </g>
    </svg>
  )
}

export default function Nine() {
  return (
    <main className="th-ox-upturned-nine">
      <div className="ox-upturned-rail">
        <Leaf/><Leaf/><Leaf/><Leaf/>
        <h1>No. 9</h1>
        <svg className="ox-upturned-metal" aria-hidden="true" viewBox="0 0 800 860">
          <defs>
            <linearGradient id="ox-upturned-brGold" x1=".2" y1="0" x2=".85" y2=".5">
              <stop offset="0.000" stopColor="#311809"/>
              <stop offset="0.100" stopColor="#985621"/>
              <stop offset="0.200" stopColor="#f7c260"/>
              <stop offset="0.300" stopColor="#ffe69b"/>
              <stop offset="0.400" stopColor="#d5973f"/>
              <stop offset="0.500" stopColor="#98612b"/>
              <stop offset="0.600" stopColor="#5c3218"/>
              <stop offset="0.700" stopColor="#331c0c"/>
              <stop offset="0.800" stopColor="#150d08"/>
              <stop offset="0.900" stopColor="#794512"/>
              <stop offset="1.000" stopColor="#31190b"/>
            </linearGradient>
            <linearGradient id="ox-upturned-brLip" x2="0" y2="1">
              <stop offset="0.000" stopColor="#291607"/>
              <stop offset="0.143" stopColor="#bb762a"/>
              <stop offset="0.286" stopColor="#ffe688"/>
              <stop offset="0.429" stopColor="#cc8c2e"/>
              <stop offset="0.571" stopColor="#714316"/>
              <stop offset="0.714" stopColor="#321b0b"/>
              <stop offset="0.857" stopColor="#180e09"/>
              <stop offset="1.000" stopColor="#905421"/>
            </linearGradient>
            <linearGradient id="ox-upturned-brRing" x2="0" y2="1">
              <stop offset="0.000" stopColor="#5d360f"/>
              <stop offset="0.111" stopColor="#170e08"/>
              <stop offset="0.222" stopColor="#683009"/>
              <stop offset="0.333" stopColor="#edaa3c"/>
              <stop offset="0.444" stopColor="#f8d685"/>
              <stop offset="0.556" stopColor="#a36023"/>
              <stop offset="0.667" stopColor="#3f210c"/>
              <stop offset="0.778" stopColor="#170d06"/>
              <stop offset="0.889" stopColor="#593108"/>
              <stop offset="1.000" stopColor="#25140e"/>
            </linearGradient>
            <radialGradient id="ox-upturned-brDome" cx=".35" cy=".2" r=".78">
              <stop stopColor="#fff3ac"/>
              <stop offset=".18" stopColor="#ecb357"/>
              <stop offset=".5" stopColor="#98572a"/>
              <stop offset=".82" stopColor="#492712"/>
              <stop offset=".95" stopColor="#241007"/>
              <stop offset="1" stopColor="#965d21"/>
            </radialGradient>
            <filter id="ox-upturned-brCast">
              <feTurbulence baseFrequency=".36" numOctaves="3" type="fractalNoise" result="pits"/>
              <feColorMatrix in="pits" type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 .58 0"/>
              <feComposite in2="SourceGraphic" operator="in"/>
              <feBlend in2="SourceGraphic" mode="overlay"/>
            </filter>
          </defs>
          <g filter="url(#ox-upturned-brCast)" fill="url(#ox-upturned-brDome)" stroke="#25170d" strokeWidth="4">
            <g id="ox-upturned-ears">
              <path fill="url(#ox-upturned-brGold)" d="M288 195C158 267 31 200 68 18 2 103 20 307 252 309Z"/>
              <path fill="url(#ox-upturned-brLip)" d="M256 198Q208 229 214 289Q225 323 259 315L295 209Z"/>
              <path d="M249 314Q146 279 77 363Q52 387 32 379Q99 480 258 370Z"/>
              <path fill="#22140b" d="M225 335Q155 306 83 399Q168 366 226 363Z"/>
            </g>
            <use href="#ox-upturned-ears" transform="translate(800 0) scale(-1 1)" />
            <path d="M400 147Q589 88 591 289L604 378 581 385Q590 465 527 503L519 614Q400 716 281 614L273 503Q210 465 219 385L196 378 209 289Q211 88 400 147Z"/>
            <g id="ox-upturned-brows">
              <path fill="url(#ox-upturned-brGold)" d="M263 256Q199 302 213 379L254 379Q184 424 297 510L313 454Q259 391 322 351Z"/>
              <path fill="#140e09" d="M233 359Q265 304 315 370L278 392Z"/>
              <ellipse cx="273" cy="362" rx="26" ry="22"/>
              <ellipse fill="#25170d" cx="276" cy="360" rx="15" ry="14"/>
              <circle fill="#ffeb9e" stroke="none" cx="268" cy="353" r="6"/>
              <path fill="url(#ox-upturned-brLip)" d="M207 355Q213 255 280 302L338 377Q260 316 207 355Z"/>
              <path fill="url(#ox-upturned-brGold)" d="M251 260Q275 152 382 190C310 204 350 347 373 401L305 531Q259 484 304 387Z"/>
            </g>
            <use href="#ox-upturned-brows" transform="translate(800 0) scale(-1 1)" />
            <path d="M399 220C325 276 369 418 301 490L398 537 499 490C432 396 475 271 399 220Z"/>
            <g stroke="#40220b" strokeWidth="2">
              <path fill="url(#ox-upturned-brGold)" d="M400 175Q506 142 530 219Q471 173 441 274L400 356 353 275Q340 185 265 225Q302 138 400 175Z"/>
              <path fill="url(#ox-upturned-brDome)" d="M400 191C360 191 359 235 400 315C444 234 439 191 400 191Z"/>
              <path fill="url(#ox-upturned-brLip)" d="M400 200L421 233 400 275 379 233Z"/>
              <path fill="none" stroke="#ffe494" d="M400 276L378 232 399 199M235 321Q268 289 317 356M272 422Q300 481 325 415"/>
            </g>
            <ellipse fill="url(#ox-upturned-brLip)" cx="400" cy="597" rx="113" ry="65"/>
            <path d="M400 487C314 446 261 473 254 530Q246 607 400 611Q553 607 546 530C541 478 487 444 400 487Z"/>
            <g id="ox-upturned-nostrils">
              <path fill="url(#ox-upturned-brLip)" d="M365 570Q355 493 311 488C261 484 260 561 315 550Z"/>
              <path fill="#160d08" d="M357 563Q341 504 304 504C271 509 279 542 308 541Z"/>
            </g>
            <use href="#ox-upturned-nostrils" transform="translate(800 0) scale(-1 1)" />
            <circle fill="none" stroke="#1b1009" strokeWidth="45" cx="400" cy="677" r="145" strokeDasharray="642 83 191"/>
            <circle fill="none" stroke="url(#ox-upturned-brRing)" strokeWidth="37" cx="400" cy="677" r="145" strokeDasharray="642 83 191"/>
            <circle fill="none" stroke="url(#ox-upturned-brGold)" strokeWidth="7" cx="400" cy="677" r="156" strokeDasharray="680 106 198"/>
          </g>
          <g opacity=".42">
            {series(230, i => {
              const x = 400 + (noise(i)-.5) * 295
              const y = 199 + noise(i+432) * 365
              return <path key={i} d={`M${x} ${y}l${noise(i+90)*4} -2`} stroke={i%3 ? '#492711' : '#f6d884'} strokeWidth={noise(i)*2}/>
            })}
          </g>
        </svg>
        <Signature/>
      </div>
      <Grain strength={.34} frequency=".29 .027"/>
    </main>
  )
}

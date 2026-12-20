import { cr } from './shapes.js'
import './bottom-border.css'

const P = {
  body: [[500, 196], [512, 204], [516, 220], [510, 236], [490, 242], [468, 238], [448, 228], [432, 222], [440, 244], [424, 262], [404, 270], [386, 254], [398, 244], [400, 260], [404, 276], [400, 300], [402, 314], [410, 318], [408, 324], [356, 324], [350, 318], [358, 308], [360, 290], [354, 272], [346, 256], [334, 250], [306, 256], [266, 260], [224, 256], [200, 248], [206, 262], [206, 274], [192, 296], [184, 312], [194, 318], [190, 324], [148, 324], [154, 310], [160, 296], [146, 278], [140, 264], [136, 240], [136, 202], [140, 170], [156, 146], [196, 140], [244, 146], [296, 130], [326, 118], [352, 116], [382, 124], [410, 124], [434, 134], [462, 154], [488, 178]],
  horn: [[402, 106], [432, 92], [462, 74], [488, 48], [506, 22], [508, 38], [494, 62], [474, 88], [448, 110], [426, 126], [408, 142], [392, 132]],
  farFore: [[418, 246], [444, 262], [448, 288], [454, 308], [448, 316], [420, 316], [414, 308], [418, 290], [420, 272], [410, 256]],
  farHind: [[204, 238], [212, 264], [196, 290], [188, 312], [198, 320], [166, 322], [158, 312], [166, 292], [178, 268], [170, 250], [182, 228]],
  tail: [[158, 142], [130, 150], [106, 174], [96, 212], [98, 252], [104, 272], [112, 270], [110, 248], [110, 212], [120, 180], [144, 158], [162, 152]],
  tuft: [[100, 252], [114, 258], [112, 280], [104, 298], [94, 314], [86, 302], [84, 282], [88, 262]],
}

const D = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, cr(v)]))

const INK = '#2d221b'
const CREAM = '#eadab4'
const MADDER = '#9c4a34'
const MADDER_D = '#7c3526'
const MADDER_L = '#b05c40'
const OCHRE = '#c79743'
const OCHRE_L = '#e2c37f'
const UMBER = '#3c2d22'
const WOAD = '#3e5774'
const WOAD_D = '#2f435b'
const SAGE = '#78815a'
const RUST = '#a85c34'

const out = { fill: 'none', stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round', strokeDasharray: '2.3 2.5' }
const fine = { fill: 'none', stroke: INK, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', strokeDasharray: '2.2 2.4' }

function OxArt() {
  return (
    <g transform="translate(520 34) scale(1.16)">
      <g fill={MADDER_D}>
        <path d={D.farFore} />
        <path d={D.farHind} />
      </g>
      <g fill="url(#ox-keepsake-border-laidA)">
        <path d={D.farFore} />
        <path d={D.farHind} />
      </g>
      <g {...out}>
        <path d={D.farFore} />
        <path d={D.farHind} />
      </g>
      <path d={D.tail} fill={MADDER} />
      <path d={D.tail} fill="url(#ox-keepsake-border-laidA)" />
      <path d={D.tuft} fill={UMBER} />
      <path d={D.tuft} fill="url(#ox-keepsake-border-laidC)" />
      <g {...out}>
        <path d={D.tail} />
        <path d={D.tuft} />
      </g>
      <g fill="none" stroke={OCHRE} strokeWidth="1.4" strokeDasharray="1.5 2.4" strokeLinecap="round">
        <path d="M100 262 C96 276 92 292 94 304 M108 262 C106 274 102 286 100 296 M114 260 C114 270 112 280 110 288" />
      </g>
      <path d={D.horn} fill={CREAM} />
      <path d={D.horn} fill="url(#ox-keepsake-border-laidB)" />
      <g clipPath="url(#ox-keepsake-border-cHorn)">
        <path d="M406 106 C420 110 434 112 448 108" fill="none" stroke={OCHRE} strokeWidth="5" strokeDasharray="1.8 2.6" strokeLinecap="round" />
        <path d="M432 96 C444 102 456 104 468 98" fill="none" stroke={UMBER} strokeWidth="3.4" strokeDasharray="1.4 2.6" strokeLinecap="round" />
        <path d="M462 78 C470 84 478 86 486 82" fill="none" stroke={OCHRE} strokeWidth="3.2" strokeDasharray="1.4 2.4" strokeLinecap="round" />
        <path d="M486 56 C491 60 496 61 500 59" fill="none" stroke={UMBER} strokeWidth="2.4" strokeDasharray="1.2 2.2" strokeLinecap="round" />
        <path d="M496 44 L507 24 L505 36 Z" fill={UMBER} opacity=".85" />
      </g>
      <g {...out}>
        <path d={D.horn} />
      </g>
      <path d="M396 128 C404 102 420 76 442 46 C446 41 448 42 446 50 C436 78 420 104 406 132" fill={CREAM} fillOpacity=".55" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2.4" />
      <path d={D.body} fill={MADDER} />
      <g clipPath="url(#ox-keepsake-border-cBody)">
        <path d="M296 128 C330 112 370 114 410 122 C452 134 486 168 508 200 L514 228 C492 244 462 242 432 224 C430 246 410 266 388 258 C366 250 344 250 318 256 C292 214 288 168 296 128 Z" fill={MADDER_L} opacity=".65" />
        <path d="M136 168 C176 146 230 142 292 132 C296 178 304 222 334 250 C282 262 228 258 184 244 C162 230 146 204 136 168 Z" fill={RUST} opacity=".45" />
        <path d="M182 232 C220 250 278 260 342 250 L352 262 C286 272 224 266 188 250 Z" fill={MADDER_D} opacity=".8" />
        <path d={D.body} fill="url(#ox-keepsake-border-laidA)" />
        <path d="M296 128 C330 112 370 114 410 122 C452 134 486 168 508 200 L514 228 C492 244 462 242 432 224 C430 246 410 266 388 258 C366 250 344 250 318 256 C292 214 288 168 296 128 Z" fill="url(#ox-keepsake-border-laidB)" />
        <path d="M300 142 C322 150 342 172 352 206 L372 204 C362 168 338 140 314 130 Z" fill={WOAD} />
        <path d="M300 142 C322 150 342 172 352 206 L372 204 C362 168 338 140 314 130 Z" fill="url(#ox-keepsake-border-laidWoad)" />
        <path d="M326 124 C350 118 380 122 402 136 C400 152 378 156 356 150 C340 146 326 136 326 124 Z" fill={SAGE} />
        <path d="M326 124 C350 118 380 122 402 136 C400 152 378 156 356 150 C340 146 326 136 326 124 Z" fill="url(#ox-keepsake-border-laidC)" />
      </g>
      <g {...out}>
        <path d={D.body} />
      </g>
      <g fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2.2 2.4">
        <path d="M400 144 C382 140 366 144 354 154 C366 162 384 162 398 156 Z" fill={OCHRE} />
        <path d="M472 194 C452 200 426 202 404 194" />
        <path d="M444 214 C428 206 414 204 398 208" />
        <path d="M392 214 C396 232 390 250 378 258" />
        <path d="M384 220 C376 236 370 246 358 250" />
        <path d="M438 160 C444 152 456 151 464 157 C458 165 446 166 438 160 Z" fill={CREAM} />
        <circle cx="452" cy="158" r="3.6" fill={INK} stroke="none" />
        <path d="M436 154 C444 147 458 147 466 154" />
        <path d="M440 166 C448 171 458 169 464 163" />
        <path d="M504 206 C508 200 512 204 510 212 C506 216 502 212 504 206 Z" fill={INK} stroke="none" />
        <path d="M494 200 C488 208 488 218 494 226" />
        <path d="M470 232 C484 234 496 230 504 224" />
        <path d="M462 226 C466 222 472 222 476 224" />
        <path d="M310 146 C300 166 298 192 308 214 C318 230 334 240 350 244" />
        <path d="M322 154 C314 172 314 192 322 208" />
        <path d="M150 178 C160 164 178 160 194 168 C204 176 206 190 198 202 C190 212 176 214 166 208" />
        <path d="M166 176 C174 170 184 172 188 180 C190 188 184 194 176 192 C170 190 168 184 172 180" />
        <path d="M202 164 C216 172 222 188 218 204" />
        <path d="M246 142 C252 154 254 168 250 182" />
        <path d="M272 138 C280 150 282 166 278 180" />
        <path d="M272 200 C282 192 296 194 302 204 C306 214 296 224 286 220 C278 216 278 206 286 204" />
        <path d="M160 294 C166 288 176 290 178 298" />
        <path d="M198 298 C204 292 214 294 216 302" />
        <path d="M356 296 C362 290 372 292 374 300" />
        <path d="M412 290 C418 284 428 286 430 294" />
        <path d="M168 310 L170 322 M186 310 L186 322 M370 310 L370 322 M388 308 L390 316 M154 312 L158 320 M202 304 L200 316" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M300 132 C324 142 344 166 356 202" stroke={CREAM} strokeWidth="2" strokeDasharray="1.2 3.4" />
        <path d="M310 128 C334 140 354 166 366 202" stroke={OCHRE} strokeWidth="1.6" strokeDasharray="1 3.6" />
        <g fill={CREAM} stroke="none">
          <circle cx="323" cy="146" r="2.2" /><circle cx="334" cy="154" r="2.2" /><circle cx="344" cy="164" r="2.2" /><circle cx="351" cy="176" r="2.2" /><circle cx="357" cy="189" r="2.2" />
        </g>
        <path d="M236 148 C238 166 242 186 248 202" stroke={MADDER_D} strokeWidth="3.2" strokeDasharray="2 3" opacity=".8" />
        <path d="M262 144 C264 162 266 180 270 196" stroke={MADDER_D} strokeWidth="2.6" strokeDasharray="2 3" opacity=".7" />
        <path d="M224 150 C226 168 230 188 236 204" stroke={MADDER_D} strokeWidth="2.6" strokeDasharray="2 3" opacity=".7" />
        <path d="M180 156 C186 172 192 190 196 208" stroke={OCHRE} strokeWidth="2.4" strokeDasharray="1.6 3.2" opacity=".85" />
        <path d="M140 196 C138 214 140 234 148 250" stroke={MADDER_D} strokeWidth="3" strokeDasharray="2 3" opacity=".75" />
        <path d="M418 112 C414 102 408 96 400 92" stroke={UMBER} strokeWidth="2" strokeDasharray="1.5 2.2" />
        <path d="M446 102 C440 90 432 82 422 78" stroke={UMBER} strokeWidth="2" strokeDasharray="1.5 2.2" />
        <path d="M414 136 C402 160 394 182 394 202 C396 212 410 212 416 200" stroke={INK} strokeWidth="13" />
        <path d="M414 136 C402 160 394 182 394 202 C396 212 410 212 416 200" stroke={OCHRE} strokeWidth="8.5" />
        <path d="M414 136 C402 160 394 182 394 202 C396 212 410 212 416 200" stroke={UMBER} strokeWidth="1.6" strokeDasharray="2 3" />
        <path d="M356 110 C372 98 396 96 420 102" stroke={UMBER} strokeWidth="1.6" strokeDasharray="2 3" />
        <path d="M360 116 C378 106 400 104 422 108" stroke={OCHRE_L} strokeWidth="1.4" strokeDasharray="1.5 3" />
        <path d="M366 98 C364 108 364 120 366 130" stroke={WOAD} strokeWidth="6" />
        <path d="M414 94 C416 104 416 114 414 122" stroke={WOAD} strokeWidth="6" />
        <path d="M366 98 C364 108 364 120 366 130 M414 94 C416 104 416 114 414 122" stroke={CREAM} strokeWidth="2" strokeDasharray="1.2 3" />
      </g>
      <path d="M340 118 C348 98 382 88 420 94 C434 96 438 114 424 120 C396 114 368 120 352 134 C340 140 332 128 340 118 Z" fill={OCHRE} />
      <path d="M340 118 C348 98 382 88 420 94 C434 96 438 114 424 120 C396 114 368 120 352 134 C340 140 332 128 340 118 Z" fill="url(#ox-keepsake-border-laidB)" />
      <path d="M340 118 C348 98 382 88 420 94 C434 96 438 114 424 120 C396 114 368 120 352 134 C340 140 332 128 340 118 Z" {...out} />
      <circle cx="394" cy="204" r="5.5" fill="none" stroke={INK} strokeWidth="2.6" />
      <circle cx="394" cy="204" r="2.4" fill={INK} />
    </g>
  )
}

function LowerArt() {
  return (
    <svg viewBox="0 0 1200 460" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="ox-keepsake-border-laidA" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(74)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#1d1510" strokeWidth="1.15" opacity=".34" />
          <line x1="2.4" y1="0" x2="2.4" y2="5" stroke="#fff4d8" strokeWidth="1" opacity=".2" />
        </pattern>
        <pattern id="ox-keepsake-border-laidB" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#1d1510" strokeWidth="1.15" opacity=".34" />
          <line x1="2.4" y1="0" x2="2.4" y2="5" stroke="#fff4d8" strokeWidth="1" opacity=".2" />
        </pattern>
        <pattern id="ox-keepsake-border-laidC" width="4.2" height="4.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <line x1="0" y1="0" x2="0" y2="4.2" stroke="#1d1510" strokeWidth="1.1" opacity=".36" />
          <line x1="2" y1="0" x2="2" y2="4.2" stroke="#fff4d8" strokeWidth=".9" opacity=".2" />
        </pattern>
        <pattern id="ox-keepsake-border-laidWoad" width="4.2" height="4.2" patternUnits="userSpaceOnUse" patternTransform="rotate(6)">
          <line x1="0" y1="0" x2="0" y2="4.2" stroke="#16212c" strokeWidth="1.2" opacity=".4" />
          <line x1="2.1" y1="0" x2="2.1" y2="4.2" stroke="#b9cbdb" strokeWidth=".95" opacity=".3" />
        </pattern>
        <clipPath id="ox-keepsake-border-cBody"><path d={D.body} /></clipPath>
        <clipPath id="ox-keepsake-border-cHorn"><path d={D.horn} /></clipPath>
      </defs>

      <g fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="2.6 2.8">
        <path d="M22 410 C120 405 210 414 312 409 C430 403 520 413 642 408 C760 403 852 414 970 408 C1058 404 1128 410 1182 407" />
        <path d="M48 412 l-7 -13 M56 410 l2 -15 M64 412 l8 -12 M110 407 l-5 -12 M118 407 l4 -13 M276 410 l-6 -12 M284 410 l3 -13 M1092 408 l-5 -13 M1100 409 l4 -12 M1140 408 l7 -13" />
      </g>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 318 338 L 682 272" stroke={INK} strokeWidth="15" />
        <path d="M 318 338 L 682 272" stroke={OCHRE} strokeWidth="9.5" />
        <path d="M 320 338 L 680 273" stroke={UMBER} strokeWidth="1.6" strokeDasharray="3 6" />
        <path d="M 272 334 L 398 348 L 462 400 L 436 414 L 384 384 L 262 360 Z" fill={OCHRE} stroke={INK} strokeWidth="2.8" strokeDasharray="2.4 2.6" />
        <path d="M 276 340 L 392 353 L 446 396" fill="none" stroke={OCHRE_L} strokeWidth="2.2" strokeDasharray="2.4 3.4" />
        <path d="M 276 352 L 372 374" fill="none" stroke={UMBER} strokeWidth="2" strokeDasharray="3 4" />
        <path d="M 394 322 L 410 324 L 422 382 L 442 398 L 432 412 L 410 402 L 392 354 Z" fill={WOAD_D} stroke={INK} strokeWidth="2.7" strokeDasharray="2.2 2.4" />
        <path d="M 400 332 L 414 378" fill="none" stroke={OCHRE_L} strokeWidth="1.6" strokeDasharray="2 4" />
        <path d="M 426 398 L 474 407 L 456 418 L 422 413 Z" fill={WOAD} stroke={INK} strokeWidth="2.6" strokeDasharray="2.2 2.4" />
        <path d="M 302 344 C 272 316 234 278 194 246" stroke={INK} strokeWidth="11" />
        <path d="M 302 344 C 272 316 234 278 194 246" stroke={OCHRE} strokeWidth="6.4" />
        <path d="M 322 354 C 294 328 258 298 220 268" stroke={INK} strokeWidth="11" />
        <path d="M 322 354 C 294 328 258 298 220 268" stroke={OCHRE_L} strokeWidth="6" />
        <path d="M 322 356 C 294 330 260 302 224 272" stroke={UMBER} strokeWidth="1.4" strokeDasharray="2.4 4.4" />
        <circle cx="320" cy="340" r="7" fill={MADDER_D} stroke={INK} strokeWidth="2.2" />
      </g>

      <g>
        <path d="M 170 318 L 146 396" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        <path d="M 170 318 L 146 396" stroke={OCHRE} strokeWidth="10" strokeLinecap="round" />
        <path d="M 192 318 L 210 394" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        <path d="M 192 318 L 210 394" stroke={OCHRE_L} strokeWidth="10" strokeLinecap="round" />
        <path d="M 170 326 L 158 360 M 192 328 L 200 362" fill="none" stroke={UMBER} strokeWidth="2" strokeDasharray="3 4" />
        <path d="M 136 396 L 160 394 L 170 405 L 136 407 Z" fill={UMBER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 200 394 L 224 394 L 232 405 L 202 407 Z" fill={UMBER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 164 254 C 178 246 204 248 218 264 L 228 336 C 208 348 174 346 150 334 Z" fill={SAGE} stroke={INK} strokeWidth="2.8" strokeDasharray="2.4 2.6" strokeLinejoin="round" />
        <path d="M 220 268 C 234 276 244 286 252 300" fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" />
        <path d="M 220 268 C 234 276 244 286 252 300" fill="none" stroke={SAGE} strokeWidth="13" strokeLinecap="round" />
        <path d="M 184 276 C 202 290 214 304 224 320" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <path d="M 184 276 C 202 290 214 304 224 320" fill="none" stroke={SAGE} strokeWidth="12" strokeLinecap="round" />
        <path d="M 158 310 C 180 318 204 318 226 312" fill="none" stroke={MADDER} strokeWidth="8" strokeLinecap="round" />
        <path d="M 168 258 C 186 264 200 274 212 288" fill="none" stroke={OCHRE_L} strokeWidth="1.8" strokeDasharray="2 4.2" />
        <path d="M 160 332 C 182 340 204 340 226 332" fill="none" stroke={MADDER_D} strokeWidth="2.2" strokeDasharray="3 3" />
        <circle cx="197" cy="234" r="18" fill={CREAM} stroke={INK} strokeWidth="2.8" />
        <path d="M 178 228 C 180 208 204 202 214 214 C 204 214 194 218 188 232 Z" fill={MADDER} stroke={INK} strokeWidth="2.4" strokeDasharray="2.2 2.4" strokeLinejoin="round" />
        <path d="M 204 230 C 210 232 212 236 210 240" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="205" cy="226" r="2.2" fill={INK} />
        <path d="M 188 246 C 196 250 206 248 212 242" fill="none" stroke={UMBER} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 184 234 C 182 228 184 222 190 218" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="250" cy="301" r="7.5" fill={CREAM} stroke={INK} strokeWidth="2.4" />
        <circle cx="223" cy="320" r="7.5" fill={CREAM} stroke={INK} strokeWidth="2.4" />
        <path d="M 246 300 l 8 1 M 220 319 l 6 2" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <OxArt />
    </svg>
  )
}

function UpperArt() {
  return (
    <svg viewBox="0 0 1200 268" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="ox-keepsake-border-mail" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <rect width="5" height="5" fill={SAGE} />
          <path d="M0 0 V5" stroke={INK} strokeWidth="1.1" opacity=".65" />
          <path d="M2.5 0 V5" stroke={CREAM} strokeWidth=".9" opacity=".45" />
        </pattern>
        <pattern id="ox-keepsake-border-mailB" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <rect width="5" height="5" fill={OCHRE} />
          <path d="M0 0 V5" stroke={INK} strokeWidth="1.1" opacity=".6" />
          <path d="M2.5 0 V5" stroke={OCHRE_L} strokeWidth=".9" opacity=".55" />
        </pattern>
      </defs>

      <g transform="translate(0 18)">
      <g fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="2.6 2.8">
        <path d="M0 214 C120 209 238 217 356 212 C476 207 592 218 712 212 C832 206 952 218 1074 212 C1124 210 1164 211 1200 213" />
        <path d="M34 210 l-6 -12 M42 209 l3 -13 M52 211 l8 -10 M320 212 l-5 -11 M328 212 l4 -12 M912 212 l-6 -11 M922 213 l4 -12 M1054 211 l-5 -12 M1062 212 l5 -12" />
      </g>

      <g>
        <path d="M84 215 L84 112 C84 84 112 70 148 70 C186 70 216 72 252 70 L252 215 Z" fill={OCHRE} stroke={INK} strokeWidth="2.8" strokeDasharray="2.6 2.6" strokeLinejoin="round" />
        <path d="M100 203 L100 116 C100 96 122 84 150 84 C180 84 204 85 236 84 L236 203 Z" fill={WOAD_D} stroke={INK} strokeWidth="2.2" strokeDasharray="2.4 2.4" />
        <path d="M114 194 L114 122 C114 104 130 96 150 96 C176 96 198 96 222 96 L222 194" fill="none" stroke={OCHRE_L} strokeWidth="2.2" strokeDasharray="2 4" />
        <path d="M112 128 C136 120 190 120 224 128 M112 148 C140 140 190 140 224 148 M112 168 C140 160 190 160 224 168" fill="none" stroke={OCHRE} strokeWidth="1.8" strokeDasharray="2 4" />
        <path d="M74 150 L102 150 M234 150 L266 150" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M74 150 L102 150 M234 150 L266 150" fill="none" stroke={OCHRE_L} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M74 150 L74 214 M262 150 L262 214" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M74 150 L74 214 M262 150 L262 214" fill="none" stroke={MADDER} strokeWidth="6" strokeLinecap="round" />
        <circle cx="74" cy="148" r="6.5" fill={OCHRE_L} stroke={INK} strokeWidth="2.2" />
        <circle cx="262" cy="148" r="6.5" fill={OCHRE_L} stroke={INK} strokeWidth="2.2" />
        <path d="M136 204 L146 196 L168 200 L164 214 L138 214 Z" fill={UMBER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M198 204 L216 196 L232 203 L232 214 L202 214 Z" fill={UMBER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M142 204 C150 184 158 154 162 134 C176 126 198 126 212 134 C216 156 224 184 232 204 Z" fill={MADDER} stroke={INK} strokeWidth="2.8" strokeDasharray="2.5 2.6" strokeLinejoin="round" />
        <path d="M160 142 C172 150 182 172 186 198 M206 142 C198 158 194 180 196 198" fill="none" stroke={MADDER_D} strokeWidth="2.4" strokeDasharray="2.2 3" />
        <path d="M148 198 C174 204 200 204 226 198" fill="none" stroke={OCHRE_L} strokeWidth="2.4" strokeDasharray="2 4" />
        <path d="M154 132 C170 122 202 122 220 134 L212 148 C196 140 176 140 160 148 Z" fill={WOAD} stroke={INK} strokeWidth="2.4" strokeDasharray="2.2 2.4" strokeLinejoin="round" />
        <path d="M122 188 L132 94" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        <path d="M122 188 L132 94" fill="none" stroke={OCHRE} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="128" cy="172" r="5" fill="none" stroke={INK} strokeWidth="4.5" />
        <circle cx="128" cy="172" r="5" fill="none" stroke={OCHRE_L} strokeWidth="2.2" />
        <circle cx="133" cy="88" r="6.5" fill={OCHRE_L} stroke={INK} strokeWidth="2.4" />
        <path d="M128 84 C124 78 130 72 136 76 M138 84 C144 78 138 72 132 76" fill="none" stroke={OCHRE_L} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M168 138 L130 164" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        <path d="M168 138 L130 164" fill="none" stroke={MADDER} strokeWidth="10" strokeLinecap="round" />
        <circle cx="126" cy="167" r="7" fill={CREAM} stroke={INK} strokeWidth="2.4" />
        <path d="M236 102 L272 38" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M236 102 L272 38" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
        <path d="M226 108 L250 94" fill="none" stroke={OCHRE} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M204 138 L230 112" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        <path d="M204 138 L230 112" fill="none" stroke={MADDER} strokeWidth="10" strokeLinecap="round" />
        <circle cx="235" cy="105" r="7.5" fill={CREAM} stroke={INK} strokeWidth="2.4" />
        <circle cx="180" cy="105" r="17" fill={CREAM} stroke={INK} strokeWidth="2.8" />
        <path d="M164 104 C166 90 180 84 192 88" fill="none" stroke={UMBER} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="188" cy="103" r="2.2" fill={INK} />
        <path d="M194 108 C197 110 197 113 194 115 M176 117 C182 121 190 119 194 115" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M163 94 L164 76 L172 85 L180 70 L188 85 L196 76 L198 94 Z" fill={OCHRE_L} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M84 204 L252 204 L252 216 L84 216 Z" fill={OCHRE} stroke={INK} strokeWidth="2.6" strokeDasharray="2.4 2.6" />
        <path d="M96 210 L240 210" fill="none" stroke={MADDER_D} strokeWidth="2.2" strokeDasharray="3 4" />
      </g>

      <g>
        <path d="M382 128 L468 56" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        <path d="M382 128 L468 56" fill="none" stroke={OCHRE_L} strokeWidth="1.8" strokeDasharray="4 4" />
        <path d="M466 52 L486 46 L474 64 Z" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M372 174 L354 211 M392 174 L412 211" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M372 174 L354 211" fill="none" stroke={OCHRE_L} strokeWidth="8" strokeLinecap="round" />
        <path d="M392 174 L412 211" fill="none" stroke={OCHRE} strokeWidth="8" strokeLinecap="round" />
        <path d="M346 209 L362 208 L368 215 L344 215 Z M404 209 L420 208 L426 215 L402 215 Z" fill={UMBER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M360 128 C374 118 396 120 408 134 L414 184 L354 182 Z" fill="url(#ox-keepsake-border-mail)" stroke={INK} strokeWidth="2.6" strokeDasharray="2.4 2.5" strokeLinejoin="round" />
        <path d="M356 174 C374 180 396 180 412 176" fill="none" stroke={MADDER} strokeWidth="6" />
        <circle cx="386" cy="104" r="14" fill={CREAM} stroke={INK} strokeWidth="2.6" />
        <path d="M370 104 C372 84 398 82 402 102 L402 111 L370 111 Z" fill={OCHRE} stroke={INK} strokeWidth="2.4" strokeDasharray="2.2 2.4" strokeLinejoin="round" />
        <path d="M386 88 L386 112" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="394" cy="104" r="2" fill={INK} />
        <path d="M410 132 C428 144 436 172 428 196 C420 188 410 186 402 188 C406 168 406 148 410 132 Z" fill={WOAD} stroke={INK} strokeWidth="2.6" strokeDasharray="2.3 2.4" strokeLinejoin="round" />
        <path d="M414 144 L416 188 M404 168 L430 164" fill="none" stroke={OCHRE_L} strokeWidth="2.4" strokeDasharray="2.4 3" />
        <circle cx="416" cy="166" r="6.5" fill={OCHRE} stroke={INK} strokeWidth="2.2" />
        <circle cx="394" cy="138" r="6" fill={CREAM} stroke={INK} strokeWidth="2.3" />
      </g>

      <g>
        <path d="M512 174 L492 211 M534 174 L552 211" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M512 174 L492 211" fill="none" stroke={OCHRE} strokeWidth="8" strokeLinecap="round" />
        <path d="M534 174 L552 211" fill="none" stroke={OCHRE_L} strokeWidth="8" strokeLinecap="round" />
        <path d="M484 209 L500 208 L506 215 L482 215 Z M544 209 L560 208 L566 215 L542 215 Z" fill={UMBER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M500 130 C514 120 540 122 552 136 L558 186 L496 186 Z" fill={MADDER} stroke={INK} strokeWidth="2.8" strokeDasharray="2.5 2.6" strokeLinejoin="round" />
        <path d="M502 150 L552 148 M506 170 L556 168" fill="none" stroke={MADDER_D} strokeWidth="2.4" strokeDasharray="2.4 3" />
        <path d="M556 120 L566 58" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        <path d="M556 120 L566 58" fill="none" stroke={OCHRE_L} strokeWidth="1.8" strokeDasharray="4 4" />
        <path d="M558 58 C580 54 590 72 580 92 C572 82 564 78 554 78 Z" fill={CREAM} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M540 136 L553 110" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
        <path d="M540 136 L553 110" fill="none" stroke={MADDER} strokeWidth="9" strokeLinecap="round" />
        <circle cx="554" cy="107" r="7" fill={CREAM} stroke={INK} strokeWidth="2.4" />
        <circle cx="522" cy="104" r="14" fill={CREAM} stroke={INK} strokeWidth="2.6" />
        <path d="M506 102 C510 84 536 84 540 102 L540 111 L506 111 Z" fill={WOAD} stroke={INK} strokeWidth="2.4" strokeDasharray="2.2 2.4" strokeLinejoin="round" />
        <path d="M522 88 L522 112" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="514" cy="104" r="2" fill={INK} />
        <path d="M474 132 C456 146 450 172 460 196 C468 188 478 186 486 188 C482 168 480 148 474 132 Z" fill={OCHRE} stroke={INK} strokeWidth="2.6" strokeDasharray="2.3 2.4" strokeLinejoin="round" />
        <path d="M470 144 L468 188 M458 168 L484 164" fill="none" stroke={WOAD_D} strokeWidth="2.4" strokeDasharray="2.4 3" />
        <circle cx="468" cy="166" r="6.5" fill={WOAD} stroke={INK} strokeWidth="2.2" />
      </g>

      <g>
        <path d="M634 174 L612 211 M658 174 L680 211" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M634 174 L612 211" fill="none" stroke={OCHRE_L} strokeWidth="8" strokeLinecap="round" />
        <path d="M658 174 L680 211" fill="none" stroke={OCHRE} strokeWidth="8" strokeLinecap="round" />
        <path d="M604 209 L620 208 L626 215 L602 215 Z M672 209 L688 208 L694 215 L670 215 Z" fill={UMBER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M622 130 C636 120 660 122 672 136 L678 186 L616 186 Z" fill="url(#ox-keepsake-border-mailB)" stroke={INK} strokeWidth="2.6" strokeDasharray="2.4 2.5" strokeLinejoin="round" />
        <path d="M618 174 C636 180 658 180 676 176" fill="none" stroke={WOAD} strokeWidth="6" />
        <path d="M660 134 L762 120" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        <path d="M660 134 L762 120" fill="none" stroke={OCHRE_L} strokeWidth="1.8" strokeDasharray="4 4" />
        <path d="M760 114 L782 119 L762 127 Z" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="650" cy="104" r="14" fill={CREAM} stroke={INK} strokeWidth="2.6" />
        <path d="M634 104 C636 84 662 82 666 102 L666 111 L634 111 Z" fill={OCHRE} stroke={INK} strokeWidth="2.4" strokeDasharray="2.2 2.4" strokeLinejoin="round" />
        <path d="M650 88 L650 112" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="658" cy="104" r="2" fill={INK} />
        <path d="M678 130 C700 144 706 174 696 198 C688 190 678 188 668 190 C672 170 672 148 678 130 Z" fill={WOAD} stroke={INK} strokeWidth="2.6" strokeDasharray="2.3 2.4" strokeLinejoin="round" />
        <path d="M684 144 L688 188 M674 168 L698 164" fill="none" stroke={OCHRE_L} strokeWidth="2.4" strokeDasharray="2.4 3" />
        <circle cx="686" cy="166" r="6.5" fill={OCHRE} stroke={INK} strokeWidth="2.2" />
        <path d="M672 136 L696 152" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M672 136 L696 152" fill="none" stroke={OCHRE} strokeWidth="8" strokeLinecap="round" />
      </g>

      <g>
        <path d="M838 174 L814 211 M860 176 L886 211" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M838 174 L814 211" fill="none" stroke={OCHRE} strokeWidth="8" strokeLinecap="round" />
        <path d="M860 176 L886 211" fill="none" stroke={OCHRE_L} strokeWidth="8" strokeLinecap="round" />
        <path d="M806 209 L822 208 L828 215 L804 215 Z M878 209 L894 208 L900 215 L876 215 Z" fill={UMBER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M824 130 C838 120 864 122 876 136 L882 186 L820 186 Z" fill={RUST} stroke={INK} strokeWidth="2.8" strokeDasharray="2.5 2.6" strokeLinejoin="round" />
        <path d="M826 150 L876 148 M830 170 L880 168" fill="none" stroke={MADDER_D} strokeWidth="2.4" strokeDasharray="2.4 3" />
        <path d="M828 136 L806 62" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M828 136 L806 62" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
        <path d="M800 70 L832 64" fill="none" stroke={OCHRE} strokeWidth="5" strokeLinecap="round" />
        <path d="M828 136 L810 110" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
        <path d="M828 136 L810 110" fill="none" stroke={RUST} strokeWidth="9" strokeLinecap="round" />
        <circle cx="806" cy="106" r="7" fill={CREAM} stroke={INK} strokeWidth="2.4" />
        <circle cx="852" cy="106" r="14" fill={CREAM} stroke={INK} strokeWidth="2.6" />
        <path d="M836 104 C840 84 864 84 868 104 L868 112 L836 112 Z" fill={WOAD} stroke={INK} strokeWidth="2.4" strokeDasharray="2.2 2.4" strokeLinejoin="round" />
        <path d="M852 88 L852 112" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="846" cy="105" r="2" fill={INK} />
        <path d="M798 134 C778 148 772 174 782 198 C790 190 800 188 810 190 C806 170 804 150 798 134 Z" fill={WOAD_D} stroke={INK} strokeWidth="2.6" strokeDasharray="2.3 2.4" strokeLinejoin="round" />
        <path d="M794 146 L790 190 M782 170 L808 166" fill="none" stroke={OCHRE_L} strokeWidth="2.4" strokeDasharray="2.4 3" />
        <circle cx="792" cy="168" r="6.5" fill={OCHRE} stroke={INK} strokeWidth="2.2" />
      </g>

      <g>
        <path d="M936 206 C958 190 1000 188 1028 198 L1024 214 L942 214 Z" fill="url(#ox-keepsake-border-mail)" stroke={INK} strokeWidth="2.6" strokeDasharray="2.4 2.5" strokeLinejoin="round" />
        <path d="M962 186 L944 166 M1004 188 L1024 172" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M962 186 L944 166" fill="none" stroke={SAGE} strokeWidth="7" strokeLinecap="round" />
        <path d="M1004 188 L1024 172" fill="none" stroke={SAGE} strokeWidth="7" strokeLinecap="round" />
        <circle cx="926" cy="200" r="13" fill={CREAM} stroke={INK} strokeWidth="2.6" />
        <path d="M912 198 C916 180 938 180 942 198 L942 206 L912 206 Z" fill={OCHRE} stroke={INK} strokeWidth="2.2" strokeDasharray="2.2 2.4" strokeLinejoin="round" />
        <circle cx="920" cy="200" r="2" fill={INK} />
        <path d="M962 214 L948 232 M986 214 L992 234" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M962 214 L948 232 M986 214 L992 234" fill="none" stroke={OCHRE} strokeWidth="6" strokeLinecap="round" />
        <path d="M900 176 L948 218" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
        <path d="M900 176 L948 218" fill="none" stroke={OCHRE_L} strokeWidth="1.8" strokeDasharray="4 4" />
        <path d="M1018 176 C1038 180 1048 200 1038 218 C1028 212 1018 212 1010 216 C1012 200 1012 186 1018 176 Z" fill={WOAD} stroke={INK} strokeWidth="2.5" strokeDasharray="2.3 2.4" strokeLinejoin="round" />
        <circle cx="1026" cy="198" r="5.5" fill={OCHRE} stroke={INK} strokeWidth="2" />
      </g>

      <g>
        <path d="M1118 214 C1120 184 1114 156 1120 128 L1134 130 C1130 158 1136 186 1134 214 Z" fill={OCHRE} stroke={INK} strokeWidth="2.6" strokeDasharray="2.4 2.6" strokeLinejoin="round" />
        <path d="M1122 176 C1112 164 1104 158 1092 152 M1128 158 C1140 146 1148 142 1160 136" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M1122 176 C1112 164 1104 158 1092 152 M1128 158 C1140 146 1148 142 1160 136" fill="none" stroke={OCHRE_L} strokeWidth="2" strokeDasharray="3 4" />
        <path d="M1086 132 C1074 112 1092 92 1114 98 C1120 78 1150 78 1158 98 C1178 98 1186 124 1168 136 C1178 154 1156 168 1138 158 C1122 170 1098 162 1098 146 C1078 148 1074 138 1086 132 Z" fill={SAGE} stroke={INK} strokeWidth="2.8" strokeDasharray="2.5 2.6" strokeLinejoin="round" />
        <path d="M1100 122 C1108 108 1126 106 1134 118 C1124 126 1108 130 1100 122 Z M1140 104 C1152 104 1160 116 1154 128 C1144 122 1138 114 1140 104 Z M1126 138 C1138 134 1150 140 1152 152 C1140 154 1130 150 1126 138 Z" fill={OCHRE} stroke={INK} strokeWidth="2.2" strokeDasharray="2.2 2.4" />
        <path d="M1108 118 C1116 112 1124 112 1130 116 M1144 110 C1150 112 1154 118 1154 122 M1132 142 C1140 142 1146 146 1148 150" fill="none" stroke={CREAM} strokeWidth="2" strokeDasharray="1.8 3.4" strokeLinecap="round" />
      </g>
      </g>
    </svg>
  )
}

export default function BottomBorder() {
  return (
    <section className="th-ox-keepsake-border">
      <div className="ox-keepsake-border-trim" aria-hidden="true" />
      <header className="ox-keepsake-border-head">
        <h1 className="ox-keepsake-border-title" aria-label="The Bottom Border">
          <span aria-hidden="true">The Bottom</span>{' '}<span aria-hidden="true">Border</span>
        </h1>
      </header>
      <div className="ox-keepsake-border-upper">
        <p className="ox-keepsake-border-titulus ox-keepsake-border-titulus-rex" lang="la">HIC REX PUGNAT</p>
        <p className="ox-keepsake-border-titulus ox-keepsake-border-titulus-milites" lang="la">HIC MILITES CERTANT</p>
        <UpperArt />
      </div>
      <div className="ox-keepsake-border-lower">
        <p className="ox-keepsake-border-titulus ox-keepsake-border-titulus-bos" lang="la">HIC BOS ARAT</p>
        <LowerArt />
      </div>
      <div className="ox-keepsake-border-braid" aria-hidden="true">
        <svg className="ox-keepsake-border-needle" viewBox="0 0 120 38" focusable="false">
          <path d="M4 26 C22 14 34 34 54 24 C68 17 76 20 86 22" fill="none" stroke="#9c4a34" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M8 31 C24 43 40 34 58 30 C72 27 80 30 92 26" fill="none" stroke="#c79743" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 4" />
          <path d="M78 21 L114 8 L116 12 L82 26 Z" fill="#eadab4" stroke="#2d221b" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M84 21 L111 11" fill="none" stroke="#f8f1e2" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="115" cy="10" rx="2.2" ry="4" fill="#eadab4" stroke="#2d221b" strokeWidth="1.8" transform="rotate(-22 115 10)" />
          <circle cx="112.4" cy="13.6" r="2.4" fill="#c79743" stroke="#2d221b" strokeWidth="1.6" />
        </svg>
      </div>
      <footer className="ox-keepsake-border-foot">
        <p className="ox-keepsake-border-sig">SET 9 · DESIGNED BY DEEPSEEK V4.1 FLASH</p>
        <svg className="ox-keepsake-border-mark" viewBox="0 0 130 22" aria-hidden="true" focusable="false">
          <path d="M2 11 H38 M92 11 H128" fill="none" stroke="#3c2d22" strokeWidth="1.6" strokeDasharray="2.4 3" />
          <path d="M44 11 L52 3 L60 11 L52 19 Z M70 11 L78 3 L86 11 L78 19 Z M57 11 L65 4 L73 11 L65 18 Z" fill="none" stroke="#9c4a34" strokeWidth="2" />
          <circle cx="65" cy="11" r="2.4" fill="#c79743" />
        </svg>
      </footer>
    </section>
  )
}

import { motion } from 'framer-motion'
import './reine.css'

const INK = '#14213D'
const ICE = '#E9F1F0'

const RED = {
  coat: '#E2472D',
  shade: '#AF2F1B',
  light: '#EBA73E',
  horn: '#EFF4F2',
  collar: '#1B2A4E',
  bell: '#EBA73E',
  bellShade: '#B97C24',
}

const BLUE = {
  coat: '#1B2A4E',
  shade: '#111B34',
  light: '#2F86C6',
  horn: '#EFF4F2',
  collar: '#2F86C6',
  bell: '#EBA73E',
  bellShade: '#B97C24',
}

const TAIL = 'M 66 318 C 34 336 16 378 22 426 C 26 448 34 462 42 474'
const TAIL_TUFT = 'M 42 462 C 60 480 60 510 40 530 C 22 508 22 480 34 462 Z'

const NEAR_HORN = 'M 458 222 C 486 196 514 172 540 168 C 524 200 496 228 464 250 Z'

const FAR_HIND =
  'M 180 406 C 172 442 160 478 152 510 C 148 528 146 546 146 560 L 190 560 C 192 544 198 526 206 506 C 218 474 232 444 244 418 Z'
const FAR_HIND_HOOF = 'M 140 552 L 194 552 L 204 568 L 134 568 Z'
const NEAR_HIND =
  'M 104 406 C 88 442 74 482 66 516 C 62 534 60 548 62 560 L 110 560 C 112 546 118 530 126 512 C 142 478 166 446 186 420 Z'
const NEAR_HIND_HOOF = 'M 54 552 L 114 552 L 124 568 L 48 568 Z'
const FAR_FORE =
  'M 332 404 C 330 440 332 478 340 510 C 344 530 348 546 350 560 L 394 560 C 392 544 388 526 384 506 C 378 472 376 438 380 408 Z'
const FAR_FORE_HOOF = 'M 344 552 L 398 552 L 408 568 L 338 568 Z'
const NEAR_FORE =
  'M 374 394 C 382 430 398 466 422 498 C 436 516 446 538 450 560 L 498 560 C 492 540 482 520 468 500 C 450 472 440 436 444 396 Z'
const NEAR_FORE_HOOF = 'M 444 552 L 502 552 L 512 568 L 438 568 Z'

const BODY =
  'M 392 262 C 360 246 318 248 282 266 C 244 286 208 298 170 296 C 132 294 96 298 74 316 C 52 336 42 374 50 406 C 58 434 86 448 116 450 L 402 454 C 434 454 454 436 456 412 C 460 384 444 352 426 326 C 418 304 408 278 392 262 Z'

const SHOULDER_PATCH = 'M 300 270 C 336 256 372 262 398 280 C 388 308 364 332 328 342 C 308 324 298 298 300 270 Z'
const FLANK_PATCH = 'M 146 318 C 182 306 222 308 252 324 C 244 346 218 362 182 366 C 162 352 150 336 146 318 Z'

const NECK =
  'M 392 258 C 414 242 440 232 468 236 L 500 334 C 478 354 462 386 456 416 C 430 408 404 360 392 258 Z'

const HEAD =
  'M 448 228 C 480 224 508 242 528 266 C 546 286 564 304 572 322 C 578 338 570 352 552 356 C 528 360 502 348 482 336 C 468 318 454 292 448 262 C 444 248 444 236 448 228 Z'

const MUZZLE = 'M 540 308 C 560 306 576 320 576 338 C 574 352 558 356 540 350 C 528 340 528 318 540 308 Z'
const EAR = 'M 454 262 C 432 266 412 276 396 292 C 416 298 442 294 464 282 Z'

const COLLAR = 'M 402 262 C 394 308 408 360 448 400'

function Cow({ c, bellDelay, tailDelay }) {
  return (
    <g>
      <g className="ox-reliquary-reine-tail" style={{ animationDelay: tailDelay }}>
        <path d={TAIL} fill="none" stroke={c.shade} strokeWidth="16" strokeLinecap="round" />
        <path d="M 60 324 C 34 344 22 380 26 418" fill="none" stroke={c.light} strokeWidth="5" strokeLinecap="round" />
        <path d={TAIL_TUFT} fill={c.light} stroke={c.shade} strokeWidth="5" strokeLinejoin="round" />
        <path d="M 42 476 C 46 490 44 504 40 514" fill="none" stroke={c.shade} strokeWidth="4" strokeLinecap="round" />
      </g>

      <path d={FAR_HIND} fill={c.shade} />
      <path d={FAR_HIND_HOOF} fill={INK} />
      <path d={FAR_FORE} fill={c.shade} />
      <path d={FAR_FORE_HOOF} fill={INK} />

      <path d={BODY} fill={c.coat} />
      <path d={FLANK_PATCH} fill={c.light} />
      <path d={SHOULDER_PATCH} fill={c.light} />

      <g fill="none" stroke={ICE} strokeLinecap="round">
        <path d="M 92 320 C 114 302 144 298 172 302" strokeWidth="5" />
        <path d="M 290 266 C 320 252 354 252 382 264" strokeWidth="5" opacity="0.85" />
        <path d="M 122 320 C 94 344 84 384 94 420" strokeWidth="5" opacity="0.9" />
        <path d="M 216 330 C 248 320 282 318 314 328" strokeWidth="5" />
        <path d="M 202 356 C 236 346 270 344 302 354" strokeWidth="4.5" opacity="0.85" />
        <path d="M 190 384 C 222 374 256 372 288 382" strokeWidth="4" opacity="0.7" />
        <path d="M 388 294 C 368 320 358 358 362 398" strokeWidth="6" />
        <path d="M 406 288 C 390 316 382 354 386 396" strokeWidth="4.5" opacity="0.75" />
        <path d="M 154 430 C 224 442 302 444 372 438" strokeWidth="5" opacity="0.8" />
        <path d="M 172 414 C 200 422 226 424 254 420" strokeWidth="4" opacity="0.6" />
      </g>

      <path d={NEAR_HIND} fill={c.coat} />
      <path d={NEAR_HIND_HOOF} fill={INK} />
      <g fill="none" stroke={ICE} strokeLinecap="round">
        <path d="M 120 432 C 106 460 96 490 88 520" strokeWidth="5" opacity="0.85" />
        <path d="M 168 438 C 154 466 142 494 132 520" strokeWidth="4" opacity="0.6" />
        <path d="M 128 472 C 122 494 114 514 108 530" strokeWidth="4" opacity="0.65" />
      </g>

      <path d={NEAR_FORE} fill={c.coat} />
      <path d={NEAR_FORE_HOOF} fill={INK} />
      <g fill="none" stroke={ICE} strokeLinecap="round">
        <path d="M 400 412 C 406 446 422 478 446 506" strokeWidth="5" opacity="0.9" />
        <path d="M 440 412 C 446 442 460 470 480 494" strokeWidth="4" opacity="0.65" />
        <path d="M 420 470 C 430 488 440 504 450 520" strokeWidth="4" opacity="0.6" />
        <path d="M 352 424 C 350 450 352 474 358 496" strokeWidth="4" opacity="0.45" />
      </g>
      <path d="M 52 546 L 112 546" fill="none" stroke={c.light} strokeWidth="5" strokeLinecap="round" />
      <path d="M 444 546 L 500 546" fill="none" stroke={c.light} strokeWidth="5" strokeLinecap="round" />

      <path d={NECK} fill={c.coat} />
      <g fill="none" stroke={ICE} strokeLinecap="round">
        <path d="M 412 276 C 426 306 438 342 446 382" strokeWidth="5" opacity="0.85" />
        <path d="M 452 250 C 466 262 478 280 486 300" strokeWidth="4" opacity="0.65" />
      </g>

      <path d={HEAD} fill={c.coat} />
      <path d={MUZZLE} fill={c.light} />
      <g fill="none" stroke={ICE} strokeLinecap="round">
        <path d="M 464 244 C 482 246 498 256 512 270" strokeWidth="4.5" opacity="0.8" />
        <path d="M 470 300 C 486 304 502 314 514 328" strokeWidth="5" />
        <path d="M 484 346 C 498 352 514 356 528 356" strokeWidth="4" opacity="0.75" />
        <path d="M 480 218 C 492 204 510 194 530 190" strokeWidth="4" opacity="0.85" />
      </g>
      <path d="M 486 282 C 496 272 512 272 522 282 C 512 292 496 292 486 282 Z" fill={INK} />
      <circle cx="507" cy="280" r="3.4" fill={ICE} />
      <path d="M 476 266 C 490 258 512 258 526 268" fill="none" stroke={c.light} strokeWidth="5" strokeLinecap="round" />
      <path d="M 554 330 C 560 326 566 330 566 338 C 562 342 554 340 552 334 Z" fill={INK} />
      <path d="M 562 348 C 552 352 540 350 530 344" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      <path d={NEAR_HORN} fill={c.horn} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <g fill="none" stroke="#2B4A6B" strokeLinecap="round">
        <path d="M 476 204 C 492 190 510 180 528 176" strokeWidth="4" opacity="0.7" />
        <path d="M 480 212 C 490 222 496 234 498 246" strokeWidth="4" />
        <path d="M 496 202 C 506 212 512 224 514 236" strokeWidth="4" />
      </g>
      <path d="M 468 232 C 492 212 514 196 534 184" fill="none" stroke={ICE} strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />

      <path d={COLLAR} fill="none" stroke={c.collar} strokeWidth="19" strokeLinecap="round" />
      <path d={COLLAR} fill="none" stroke={ICE} strokeWidth="4" strokeLinecap="round" opacity="0.7" strokeDasharray="1 22" />
      <path d="M 394 284 C 404 322 420 358 446 386" fill="none" stroke={c.light} strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />

      <path d={EAR} fill={c.shade} />
      <path d="M 446 270 C 428 276 414 284 406 290" fill="none" stroke={c.light} strokeWidth="4.5" strokeLinecap="round" />

      <g className="ox-reliquary-reine-bell" style={{ animationDelay: bellDelay }}>
        <path d="M 430 404 C 432 394 442 394 444 404" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M 421 410 C 421 398 453 398 453 410 L 469 456 C 469 470 453 474 437 472 C 421 474 405 470 405 456 Z" fill={c.bell} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M 406 456 C 422 466 452 466 468 456 L 468 462 C 452 474 422 474 406 462 Z" fill={c.bellShade} />
        <path d="M 427 412 C 427 426 422 442 416 454" fill="none" stroke={ICE} strokeWidth="5" strokeLinecap="round" opacity="0.9" />
        <circle cx="437" cy="476" r="8" fill={INK} />
      </g>
    </g>
  )
}

const CLOUD_A = 'M 560 118 C 560 96 588 88 612 96 C 624 74 664 70 684 90 C 710 78 748 88 752 110 C 772 112 780 126 768 138 L 572 138 C 556 134 552 126 560 118 Z'
const CLOUD_B = 'M 1128 414 C 1128 394 1154 386 1176 394 C 1188 374 1224 372 1242 390 C 1268 380 1302 390 1306 410 C 1324 412 1332 426 1320 436 L 1140 436 C 1124 432 1120 422 1128 414 Z'
const CLOUD_C = 'M 1256 88 C 1256 72 1278 66 1296 72 C 1306 54 1338 52 1354 66 C 1374 58 1404 66 1408 82 C 1422 84 1428 96 1420 104 L 1266 104 C 1252 100 1250 94 1256 88 Z'

const TUFTS = [
  { d: 'M 28 648 C 42 622 68 618 86 640', c: ICE, w: 6, dur: 3.6, delay: 0 },
  { d: 'M 112 628 C 126 606 148 602 164 622', c: '#2F86C6', w: 6, dur: 4.1, delay: -1.1 },
  { d: 'M 206 650 C 222 626 246 622 264 644', c: '#EBA73E', w: 6, dur: 3.8, delay: -0.5 },
  { d: 'M 318 630 C 332 608 354 604 370 624', c: ICE, w: 6, dur: 4.4, delay: -1.8 },
  { d: 'M 446 644 C 460 622 484 620 500 640', c: '#2F86C6', w: 6, dur: 3.7, delay: -0.8 },
  { d: 'M 566 624 C 580 602 602 598 618 618', c: '#EBA73E', w: 6, dur: 4.2, delay: -2.0 },
  { d: 'M 686 646 C 702 622 726 620 744 640', c: ICE, w: 6, dur: 3.9, delay: -1.4 },
  { d: 'M 792 628 C 806 606 828 602 844 622', c: '#2F86C6', w: 6, dur: 4.3, delay: -0.3 },
  { d: 'M 902 646 C 916 624 940 620 956 640', c: ICE, w: 6, dur: 3.5, delay: -1.6 },
  { d: 'M 986 626 C 1000 606 1018 602 1034 620', c: '#EBA73E', w: 6, dur: 4.0, delay: -2.2 },
  { d: 'M 1062 646 C 1076 624 1098 622 1114 642', c: '#2F86C6', w: 6, dur: 3.8, delay: -1.0 },
  { d: 'M 1100 628 C 1112 610 1130 606 1144 622', c: ICE, w: 6, dur: 4.2, delay: -2.4 },
]

const MEADOW_GRASS = [
  { d: 'M 34 728 C 56 708 86 708 108 728', c: ICE, w: 6, dur: 4.2, delay: 0 },
  { d: 'M 88 702 C 106 686 130 686 148 702', c: '#EBA73E', w: 6, dur: 3.7, delay: -1.2 },
  { d: 'M 1284 692 C 1306 674 1338 674 1360 692', c: '#EBA73E', w: 6, dur: 4.5, delay: -0.6 },
  { d: 'M 1330 664 C 1350 648 1374 648 1394 664', c: ICE, w: 6, dur: 3.9, delay: -1.8 },
  { d: 'M 46 848 C 78 822 124 822 158 848', c: ICE, w: 7, dur: 4.3, delay: -0.9 },
  { d: 'M 236 836 C 268 812 312 812 344 836', c: '#EBA73E', w: 7, dur: 3.6, delay: -2.1 },
  { d: 'M 372 864 C 404 840 448 840 480 864', c: '#2F86C6', w: 7, dur: 4.4, delay: -1.4 },
  { d: 'M 556 840 C 588 816 632 816 664 840', c: ICE, w: 7, dur: 3.8, delay: -0.4 },
]

export default function Reine() {
  return (
    <main className="th-ox-reliquary-reine ox-reliquary-reine">
      <svg
        className="ox-reliquary-reine-backdrop"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="1168" cy="232" r="186" fill="#E2472D" />
        <g className="ox-reliquary-reine-cloud ox-reliquary-reine-cloud-a">
          <path d={CLOUD_A} fill="#2F86C6" />
          <path d="M 606 112 H 716 M 648 126 H 752" fill="none" stroke={ICE} strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        </g>
        <g className="ox-reliquary-reine-cloud ox-reliquary-reine-cloud-b">
          <g transform="translate(54 -98)">
            <path d={CLOUD_B} fill="#EBA73E" />
            <path d="M 1170 408 H 1266 M 1208 424 H 1310" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          </g>
        </g>
        <g className="ox-reliquary-reine-cloud ox-reliquary-reine-cloud-c">
          <path d={CLOUD_C} fill="#1B2A4E" />
          <path d="M 1298 80 H 1376 M 1330 94 H 1410" fill="none" stroke={ICE} strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
        </g>

        <g fill="none" stroke="#2F86C6" strokeLinecap="round">
          <path d="M 700 160 C 760 132 832 130 894 154" strokeWidth="9" />
          <path d="M 734 186 C 786 162 844 160 896 178" strokeWidth="6" opacity="0.75" />
        </g>
        <g fill="none" stroke="#EBA73E" strokeLinecap="round">
          <path d="M 916 122 C 952 108 994 108 1028 122" strokeWidth="8" />
        </g>

        <path d="M 440 660 L 590 400 L 656 456 L 736 356 L 860 480 L 944 412 L 1080 650 Z" fill="#2F86C6" />
        <path d="M 590 400 L 626 444 L 604 434 L 590 456 L 572 432 L 554 440 Z" fill={ICE} />
        <path d="M 736 356 L 774 402 L 750 392 L 736 414 L 718 388 L 700 396 Z" fill={ICE} />
        <path d="M 944 412 L 974 446 L 954 438 L 942 456 L 926 436 L 912 442 Z" fill={ICE} />
        <g fill="none" stroke="#1B2A4E" strokeLinecap="round" opacity="0.75">
          <path d="M 590 444 L 618 580" strokeWidth="7" />
          <path d="M 610 480 L 584 600" strokeWidth="5" />
          <path d="M 736 402 L 784 560" strokeWidth="7" />
          <path d="M 764 458 L 800 590" strokeWidth="5" />
          <path d="M 944 446 L 990 590" strokeWidth="6" />
        </g>

        <path d="M -20 700 L 92 470 L 172 546 L 250 400 L 420 640 L 468 700 Z" fill="#1B2A4E" />
        <path d="M 250 400 L 288 448 L 264 438 L 250 460 L 232 434 L 214 442 Z" fill={ICE} />
        <path d="M 92 470 L 118 502 L 102 496 L 92 512 L 78 492 L 64 498 Z" fill={ICE} />
        <g fill="none" stroke="#2F86C6" strokeLinecap="round" opacity="0.85">
          <path d="M 250 454 L 282 610" strokeWidth="7" />
          <path d="M 232 492 L 178 620" strokeWidth="5" />
          <path d="M 92 506 L 64 640" strokeWidth="6" />
          <path d="M 330 480 L 392 660" strokeWidth="5" opacity="0.6" />
        </g>

        <path d="M 1000 660 L 1128 420 L 1224 500 L 1318 388 L 1440 540 L 1440 660 Z" fill="#1B2A4E" />
        <path d="M 1318 388 L 1356 434 L 1332 424 L 1318 446 L 1300 420 L 1282 428 Z" fill={ICE} />
        <path d="M 1128 420 L 1158 452 L 1138 444 L 1126 462 L 1110 442 L 1096 448 Z" fill={ICE} />
        <g fill="none" stroke="#2F86C6" strokeLinecap="round" opacity="0.85">
          <path d="M 1318 438 L 1370 600" strokeWidth="7" />
          <path d="M 1296 474 L 1236 630" strokeWidth="5" />
          <path d="M 1146 456 L 1196 620" strokeWidth="6" />
        </g>

        <path d="M 0 700 C 240 664 430 676 640 668 C 880 656 1160 630 1440 598 L 1440 900 L 0 900 Z" fill="#1B2A4E" />
        <path d="M 0 748 C 260 710 480 720 720 712 C 980 702 1220 674 1440 646 L 1440 682 C 1220 710 980 738 720 748 C 480 756 260 746 0 786 Z" fill="#2F86C6" />
        <path d="M 0 792 C 240 778 520 790 760 784 C 1000 778 1240 764 1440 748 L 1440 900 L 0 900 Z" fill="#14213D" />
        <g fill="none" strokeLinecap="round">
          <path d="M 0 768 C 260 730 480 740 720 732" stroke={ICE} strokeWidth="4" strokeDasharray="26 22" opacity="0.6" />
          <path d="M 980 724 C 1140 704 1300 686 1440 668" stroke={ICE} strokeWidth="4" strokeDasharray="26 22" opacity="0.6" />
        </g>
        {MEADOW_GRASS.map((t) => (
          <path
            key={t.d}
            className="ox-reliquary-reine-tuft"
            d={t.d}
            fill="none"
            stroke={t.c}
            strokeWidth={t.w}
            strokeLinecap="round"
            style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s` }}
          />
        ))}
      </svg>

      <div className="ox-reliquary-reine-inner">
        <motion.div
          className="ox-reliquary-reine-meta"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ox-reliquary-reine-chip">OX RELIQUARY · 05</span>
          <span className="ox-reliquary-reine-place">VALAIS · SWITZERLAND</span>
        </motion.div>

        <motion.header
          className="ox-reliquary-reine-head"
          initial={{ opacity: 0, x: -26 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="ox-reliquary-reine-kicker">
            <span className="ox-reliquary-reine-kicker-mark" aria-hidden="true" />
            HÉRENS CATTLE · COMBAT DE REINES
          </p>
          <h1 className="ox-reliquary-reine-title">
            <span className="ox-reliquary-reine-la" lang="fr">
              la
            </span>{' '}
            <span className="ox-reliquary-reine-word">REINE</span>
          </h1>
          <p className="ox-reliquary-reine-body">
            High in the Valais, the Hérens cows settle every quarrel with their horns. Two step forward, heads low,
            bells swinging, until one gives ground. The victor is crowned <span lang="fr">la reine</span> — queen of
            the herd.
          </p>
        </motion.header>

        <motion.div
          className="ox-reliquary-reine-art"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 0 1152 660" aria-hidden="true" focusable="false">
            <path
              d="M 0 566 C 170 542 356 548 576 558 C 780 568 976 542 1152 552 L 1152 660 L 0 660 Z"
              fill="#16233F"
            />
            <path
              d="M 0 600 C 180 576 366 582 576 592 C 780 602 976 576 1152 586 L 1152 610 C 976 600 780 626 576 616 C 366 606 180 600 0 624 Z"
              fill="#2F86C6"
            />
            <path
              d="M 0 636 C 200 618 380 624 576 632 C 800 640 976 618 1152 622 L 1152 660 L 0 660 Z"
              fill="#14213D"
            />
            {TUFTS.map((t) => (
              <path
                key={t.d}
                className="ox-reliquary-reine-tuft"
                d={t.d}
                fill="none"
                stroke={t.c}
                strokeWidth={t.w}
                strokeLinecap="round"
                style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s` }}
              />
            ))}

            <Cow c={RED} bellDelay="0s" tailDelay="0s" />
            <g transform="translate(1152 0) scale(-1 1)">
              <Cow c={BLUE} bellDelay="-1.1s" tailDelay="-1.7s" />
            </g>

            <g fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round">
              <path d="M 576 140 L 576 158" />
              <path d="M 548 148 L 560 164" />
              <path d="M 604 148 L 592 164" />
              <path d="M 526 174 L 548 174" />
              <path d="M 626 174 L 604 174" />
            </g>
            <g fill="none" stroke="#EBA73E" strokeWidth="5" strokeLinecap="round">
              <path d="M 562 126 L 566 138" />
              <path d="M 590 126 L 586 138" />
              <path d="M 512 156 L 530 162" />
              <path d="M 640 156 L 622 162" />
            </g>
          </svg>
        </motion.div>

        <motion.div
          className="ox-reliquary-reine-sig"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span>SET 6 · DESIGNED BY DEEPSEEK V4.1 FLASH</span>
        </motion.div>
      </div>
    </main>
  )
}

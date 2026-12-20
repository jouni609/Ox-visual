import './winter-bison.css'

function Fir({ x, y, scale, tilt }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}>
      <path d="M-5 10 L0 -221 L5 10Z" />
      {Array.from({ length: 10 }, (_, n) => (
        <path key={n} transform={`translate(0 ${-216 + n * 19}) scale(${.18 + n * .091} .68)`}
          d="M0 -8 Q-9 24 -41 37 L-29 36 L-54 52 L-32 48 L-39 56 L-10 45 L-17 58 L3 47 L20 54 L16 46 L55 61 L44 50 L64 52 L32 38 L48 39 Q15 27 0 -8" />
      ))}
    </g>
  )
}

function Forest({ count, base, size }) {
  return Array.from({ length: count }, (_, n) => (
    <Fir key={n} x={n * 1500 / count - 15} y={base - 55 * Math.cos(n / count * 5)}
      scale={size * (.72 + .24 * Math.sin(n * 15) + .22 * Math.cos(n * 9))} tilt={4 * Math.sin(n * 12)} />
  ))
}

function Branch() {
  return (
    <g fill="#283454" className="ox-echo-bough">
      <path d="M-14 3 L37 -16 L79 73 L119 98 L132 156 L116 138 L96 183 L128 198 L109 248 L130 296 L105 331 L151 403 L138 419 L170 473 L140 478 L214 603 L166 732 L135 759 L-54 762Z" />
      <path d="M22 482 L235 295 Q329 266 406 198 L457 107 L546 72 L501 110 L473 113 L442 174 L520 162 L591 105 L538 166 L447 205 L374 278 L247 326 L88 547Z M86 325 L149 180 L296 152 L326 118 L336 87 L338 127 L302 168 L187 190Z" />
      <path d="M182 40 L205 103 L316 153 L269 146 L184 114 L146 39 M289 290 L316 235 L296 204 L326 221 L355 199 L335 242 L300 307" />
      <path fill="#506082" d="M43 395 L96 314 L82 308 L95 248 L49 164 L89 276 L60 275 L58 323Z M21 590 L138 464 L114 522 L170 576 L128 554 L115 625 L85 579Z" />
      {[[158,54,1.3],[292,93,1.14],[391,40,1.12],[471,74,1],[553,72,.72],[608,85,.61],[523,145,.7],[334,210,.77],[251,263,.6],[49,191,1]].map(([x,y,k],i) => (
        <g transform={`translate(${x} ${y}) scale(${k}) rotate(${i % 2 ? 10 : -7})`} key={x}>
          <path d="M-105 32 L-72 19 L-96 15 L-79 9 L-62 -15 L-22 -35 L-7 -26 L20 -37 L39 -12 L55 -22 L78 -4 L92 17 L71 17 L107 32 L86 36 L96 45 L50 39 L60 48 L16 37 L32 51 L-10 34 L-44 47 L-35 33 L-86 46 L-75 34Z" />
          <path fill="#adc4d7" d="M-94 21 Q-79 -12 -47 -8 Q-29 -59 17 -38 Q56 -45 66 -21 Q96 -20 98 18 L86 31 L59 18 L31 33 L-27 21 L-39 31Z" />
          <path fill="var(--snow)" d="M-97 15 Q-89 -16 -53 -17 C-46 -60 -12 -44 18 -50 Q47 -56 66 -29 Q106 -22 100 17 Q101 26 86 26 L58 7 L31 22 L-12 9 L-37 18 L-54 9Z" />
        </g>
      ))}
    </g>
  )
}

function WinterRange() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="ox-echo-distance" aria-hidden="true">
      <defs>
        <linearGradient id="ox-echo-bank" x2=".3" y2="1">
          <stop stopColor="#e9f4f3" />
          <stop offset=".55" stopColor="#f4f6ed" />
          <stop offset="1" stopColor="#abc6db" />
        </linearGradient>
        <linearGradient id="ox-echo-fog" x2="0" y1="-201" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#536487" />
          <stop offset=".72" stopColor="#a1b5c8" />
          <stop offset="1" stopColor="#d8e6e9" />
        </linearGradient>
      </defs>
      <path fill="#f3eee1" opacity=".8" d="M353 267 Q632 250 871 272 L498 276Z M454 304 L881 277 L994 307Z" />
      <path fill="#a5adc2" d="M0 390 L289 295 L391 331 L563 286 L674 363 L742 329 L757 338 L830 281 L858 304 L884 292 L1006 348 L1157 320 L1258 370 L1349 312 L1440 345 V659 H0Z" />
      <path fill="#f3efe8" d="M285 360 L562 284 L665 349 L571 314 L569 328 L539 306 L507 324 L521 306 L422 341Z M741 352 L830 280 L861 299 L884 290 L997 344 L898 312 L934 342 L883 320 L879 331 L831 297 L821 322 L809 312Z M1006 350 L1155 317 L1239 359 L1175 343 L1162 354 L1140 337Z" />
      <path fill="#879db4" d="M0 413 Q212 301 366 347 T641 413 Q882 296 1026 402 Q1203 411 1440 331 V682 H0Z" />
      <g fill="#768ca8"><Forest count={80} base={488} size={.44} /></g>
      <path fill="var(--mist)" d="M0 480 Q490 450 930 497 T1440 479 V700 H0Z" />
      <g fill="url(#ox-echo-fog)"><Forest count={47} base={598} size={.92} /></g>
      <path fill="#dee9ea" d="M0 574 Q440 499 1305 552 L1440 512 V900 H0Z" />
      <path fill="#a5c0d8" d="M0 526 L1067 587 Q1199 542 1440 547 V900 H0Z" />
      <Branch />
      <path d="M0 713 Q207 640 417 670 Q803 608 1200 633 Q1306 625 1440 594 V900 H0Z" fill="url(#ox-echo-bank)" />
      <path fill="#9ebad3" d="M0 815 Q320 740 795 770 L634 790 L752 789 Q547 842 231 874 L340 848 L0 893Z M1440 652 L1440 718 L1229 744 L1230 717 L1044 694Z" />
    </svg>
  )
}

function Bison() {
  return (
    <svg className="ox-echo-bison" viewBox="0 0 1440 900" aria-hidden="true">
      <defs>
        <linearGradient id="ox-echo-pelt" x1=".2" x2=".35" y2=".86">
          <stop stopColor="#68465e" />
          <stop offset=".65" stopColor="#303653" />
          <stop offset="1" stopColor="#19253d" />
        </linearGradient>
        <linearGradient id="ox-echo-mane" x1=".7" x2=".42" y2="1">
          <stop stopColor="#422e48" />
          <stop offset="1" stopColor="#171d36" />
        </linearGradient>
        <pattern id="ox-echo-fibre" width="21" height="33" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
          <path fill="#becfe0" d="M3 0 Q7 9 2 26 L3 14Z M15 5 L20 24 L16 17Z" />
        </pattern>
      </defs>
      <path fill="#94aec8" d="M115 748 L489 687 L1086 695 L1197 731 Q784 739 380 817 L531 771 L276 788 L417 753Z" />
      <g fill="var(--indigo)">
        <path d="M426 496 L542 546 L509 656 L543 726 L494 739 L431 670 L451 621 L385 561Z M778 520 L895 554 L880 685 L935 736 L842 738 L792 676Z" />
        <path d="M366 416 Q317 433 306 504 L284 562 Q246 584 252 630 L262 622 L264 651 L277 622 L279 634 Q311 604 298 565 Q325 513 331 496 L375 444Z" />
        <path fill="url(#ox-echo-pelt)" d="M303 723 L344 624 Q329 571 326 512 C306 419 357 383 439 385 Q542 383 622 313 L641 313 L636 305 L665 299 L651 294 L688 289 L684 280 L723 286 L773 274 L770 282 L807 278 L799 287 L841 292 L838 299 L879 309 L871 313 Q930 327 1004 443 L1031 447 L1047 466 L1091 463 L1083 476 L1124 481 L1115 494 L1154 501 L1149 514 L1171 518 L1167 531 Q1204 550 1195 591 L1207 617 L1196 616 L1225 675 L1241 700 L1223 736 L1171 755 L1116 723 L1078 709 L1063 735 L1050 715 L1040 747 L1011 707 L1017 725 L980 688 L948 678 L949 695 L895 644 L862 621 L857 652 L829 625 L801 675 L792 723 L814 751 L738 755 L748 708 L729 642 L701 657 L705 636 L673 645 L671 630 L622 634 L630 619 L566 605 L480 564 L431 619 L394 654 L365 729Z" />
        <path d="M527 392 Q412 409 378 471 L397 462 L358 519 L369 506 L362 572 L401 516 L396 533 L449 472 L436 501 L493 480 L539 526 L530 498 L578 550 L563 449Z" fill="#865d6c" opacity=".69" />
        <path fill="#353851" d="M340 511 Q324 587 371 619 L366 659 L397 608 Q412 560 480 530 L432 525 L472 490 Q384 532 359 574Z" />
        <path fill="url(#ox-echo-mane)" d="M609 338 L586 379 L591 349 L550 424 L548 410 L519 482 L527 466 L523 542 L496 511 L545 600 L607 630 L584 606 L673 646 L646 607 L728 644 L846 605 L832 641 L860 620 L892 663 L886 637 L942 676 L934 641 L970 651 L938 561 L992 517 L952 500 L996 504 Q879 318 766 319Z" />
        <path fill="#503851" d="M608 357 Q766 195 935 385 L888 363 L911 390 L869 370 L881 400 L817 362 L840 409 L798 389 L817 434 L776 404 L791 458 L748 413 L755 465 L693 421 L710 453 L663 422 L688 470 L600 409 L615 438 L563 420Z" />
        <path fill="url(#ox-echo-fibre)" opacity=".34" d="M560 437 Q717 233 918 387 L860 576 L789 609 Q571 582 560 437Z" />
        <path fill="#151d33" d="M925 463 L996 449 L1037 484 L1076 479 L1074 509 L1136 516 L1178 588 L1170 607 L1216 688 L1191 729 L1133 719 L1159 744 L1084 710 L1072 739 L1057 715 L1057 758 L1033 731 L1021 751 L1000 709 L989 719 L981 683 L965 693 L958 657 L940 666 L944 571 L923 600 L937 531 L906 538Z" />
        <path d="M1087 491 Q1132 436 1101 395 Q1173 432 1140 520Z M944 530 Q860 435 984 494Z" fill="#1e243b" />
        <path d="M1131 500 Q1154 451 1116 413 Q1144 437 1131 500 M937 505 L918 487 L964 499Z" fill="#918295" />
        <path d="M996 566 Q935 532 987 476 Q1024 435 984 384 Q1045 410 1031 484 L1020 514 L1046 543Z" fill="#111a30" />
        <path d="M992 395 Q1030 428 1017 473 Q992 522 1015 546 Q941 519 1002 466 Q1017 443 992 395Z" fill="#b9acaa" />
        <path d="M992 395 Q1035 427 1018 481 L1014 505 Q1000 480 1009 461Z" fill="#f7edd1" />
        <path d="M1023 523 L1040 477 L1049 502 L1058 480 L1070 513 L1096 490 L1099 508 L1130 500 L1159 525 L1148 524 L1183 559 L1165 552 L1182 600 L1135 565 L1122 594 L1092 550 L1089 573 L1060 537 L1065 563Z" fill="#493952" />
        <path d="M1062 614 L1073 580 L1127 602 L1108 625 L1098 605 L1085 615Z M1131 605 L1160 596 L1206 676 L1175 662 L1182 685 L1148 655 L1155 650Z" fill="#575069" />
        <path d="M1071 597 Q1084 585 1108 608 Q1081 613 1071 597" fill="#f6ddbc" />
        <circle cx="1092" cy="601" r="8" fill="#111a30" />
        <circle cx="1094" cy="598" r="2" fill="white" />
        <path d="M1140 709 Q1163 662 1219 672 L1244 706 L1220 738 L1175 747Z" fill="#454765" />
        <path d="M1158 703 Q1175 673 1203 694 L1176 699 L1170 713Z M1214 692 L1231 708 L1217 716Z M1131 708 L1163 738 L1212 734 L1173 758Z" fill="#121a2d" />
        <path fill="#b8cfe1" stroke="var(--indigo)" strokeWidth="5" paintOrder="stroke fill" d="M333 449 Q349 384 424 386 Q534 380 633 309 L654 309 Q761 243 893 322 L922 343 L896 338 L905 351 L850 326 L864 351 L827 334 L784 339 L786 326 L731 346 L715 337 L691 350 L691 338 L661 359 L651 351 L591 386 L603 367 L557 381 L532 399 L475 397 L436 413 L422 404 L389 423 L396 412Z M1110 482 L1149 495 L1143 503 L1176 520 L1165 526 L1193 552 L1168 545 L1157 529 L1112 511 L1136 510Z" />
        <path fill="var(--snow)" d="M340 429 Q360 387 424 387 Q537 378 633 310 Q774 238 900 334 L848 311 L877 334 L827 311 L791 319 L781 309 L760 322 L716 310 L656 335 L669 321 L601 358 L608 350 L579 367 L551 365 L520 388 L482 389 L465 397 L429 393 L372 409 L382 401Z M1038 463 L1098 464 L1136 488 L1126 490 L1155 501 L1134 508 L1096 482 L1103 497 L1071 482 L1062 494Z" />
      </g>
      <path fill="#eaf3f3" d="M124 768 L275 726 L311 706 L334 717 L405 710 L381 721 L506 700 L546 724 L724 738 L654 747 L776 717 L801 733 L891 697 L917 718 L1037 739 L1130 710 L1180 733 L1252 680 L1275 657 L1272 681 L1327 650 L1323 681 L1390 670 L1440 685 L1440 748 L1226 773 L1083 786 L1130 784 L925 767 L763 787 L829 764 L447 774 L476 737Z" />
      <path fill="var(--plum)" d="M1128 765 Q1264 733 1385 726 L1236 748 L1430 732 L1402 741 L1243 757 L1308 767Z" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} transform={`translate(${1167 + 10 * i} ${757 - i}) rotate(${26 * Math.cos(5 * i)}) scale(${.32 + .3 * Math.sin(i * 13)})`} d="M0 0 Q-6 -137 -49 -163 Q-9 -144 6 0 M2 -6 L28 -137 L8 -8Z" fill="#836452" />)}
      {Array.from({ length: 67 }, (_, i) => <circle key={i} cx={1270 + 100 * Math.sin(i * 7)} cy={678 + (i % 9) * 2 - 60 * Math.cos(i * 5)} r={2 + i % 5} fill="var(--snow)" />)}
    </svg>
  )
}

export default function WinterBison() {
  return (
    <main className="th-ox-echo-snowplow">
      <div className="ox-echo-print">
        <figure aria-label="An American bison lowers its massive head into a snowbank under a pale winter sun">
          <WinterRange />
          <Bison />
        </figure>
        <svg className="ox-echo-flakes" width="100%" height="100%" aria-hidden="true">
          {[0, 1, 2].map(layer => (
            <g key={layer}>
              {Array.from({ length: 68 }, (_, n) => (
                <circle key={n} cx={`${50 + 57 * Math.sin(n * 245 + layer * 17)}%`} cy={`${(n * 67 + layer * 18) % 120 - 20}%`} r={1 + layer + n % 3 * .55} />
              ))}
            </g>
          ))}
        </svg>
        <header className="ox-echo-winter">
          <h1>Snowplow</h1>
          <p>With a sweep of its heavy head, the bison clears a path through the snow. Beneath the crust, last summer’s grass.</p>
        </header>
        <div className="ox-echo-hanko">SET 7 · DESIGNED BY GPT 6.3 ASTRA</div>
      </div>
      <svg className="ox-echo-washi" width="100%" height="100%" aria-hidden="true">
        <filter id="ox-echo-mulberry">
          <feTurbulence baseFrequency=".48 .73" numOctaves="3" type="fractalNoise" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-echo-mulberry)" />
      </svg>
    </main>
  )
}

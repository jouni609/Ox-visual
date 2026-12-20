import './europa.css'

function Rider() {
  return (
    <g stroke="var(--char)" strokeWidth="4" strokeLinejoin="round">
      <path d="M845 307 Q736 292 702 209 Q671 132 523 133 Q683 197 643 277 Q654 247 688 251 Q661 342 832 362Z" />
      <path d="M584 148 Q662 159 679 213 Q704 301 786 301 M633 192 Q681 248 703 291 L771 327 M701 306 Q752 349 811 346" fill="none" stroke="var(--clay)" strokeWidth="3" />
      <path d="M863 289 C810 302 783 278 748 246 L683 228 Q656 203 643 211 L665 237 L739 266 L831 328Z" fill="var(--slip)" />
      <path d="M820 216 Q740 196 794 140 C831 98 893 124 892 174 Q880 217 820 216" />
      <path d="M842 230 L838 187 L866 148 L884 155 L881 170 L895 186 L885 188 L886 211 Q878 216 865 212 L870 237 L890 266 L814 268Z" fill="var(--slip)" />
      <path d="M887 156 Q854 147 852 192 Q835 212 782 225 Q787 192 775 188 Q751 163 781 145 Q788 109 828 122 Q870 112 887 156Z" />
      <path d="M875 171 L864 173 L875 177Z M885 197 L878 197 M866 166 L878 163" strokeWidth="2" />
      <circle cx="850" cy="189" r="6" fill="var(--slip)" strokeWidth="2" />
      <g fill="none" stroke="var(--clay)" strokeWidth="3">
        <path d="M797 136 Q833 147 829 208 M808 128 Q843 143 837 207 M818 134 Q846 123 864 139 M775 171 Q815 165 802 191 Q792 207 786 190 Q787 179 797 184" />
        <path d="M888 252 L901 307 L1064 235" stroke="var(--char)" strokeWidth="26" />
        <path d="M888 252 L901 307 L1064 235" stroke="var(--slip)" strokeWidth="18" />
      </g>
      <path d="M827 226 Q842 242 876 235 L902 286 L881 308 L888 345 C895 384 972 376 944 443 L884 552 L784 509 L813 430 Q748 396 784 329Z" />
      <path fill="var(--slip)" d="M824 519 L864 540 L814 600 L828 624 L780 605Z" />
      <g fill="none" stroke="var(--clay)" strokeWidth="3">
        <path d="M828 232 L803 325 L880 337 L886 301 M839 237 L817 314 L878 326 M876 241 L894 282 L872 307 L876 254 M853 246 L837 310 L867 317 L866 249" />
        <path d="M779 364 Q817 363 888 345 M782 373 Q862 366 892 354 M779 388 Q786 416 811 427 L775 511 L885 559 L954 422 M788 503 L880 544 L945 432 Q965 396 905 369 Q841 384 823 419Z" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${800 + i * 14} ${500 + i * 6} Q${863 + 14 * i} ${372 + i * 4} ${894 + 5 * i} ${383 + i * 3}`} />)}
      </g>
      <path d="M1052 244 Q1040 239 1046 220 L1064 216 L1072 234 Q1069 250 1052 244Z" fill="var(--slip)" />
    </g>
  )
}

function CretanBull() {
  return (
    <svg className="ox-echo-amphora" preserveAspectRatio="none" viewBox="0 0 1440 900" aria-hidden="true">
      <defs>
        <pattern id="ox-echo-vines" width="38" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 12 Q9 0 19 12 T38 12 M11 7 L8 0 M26 18 L30 24" fill="none" stroke="var(--clay)" strokeWidth="2" />
        </pattern>
        <g id="ox-echo-rosette">
          {Array.from({ length: 8 }, (_, i) => <ellipse key={i} rx="4" ry="9" cy="-15" transform={`rotate(${i * 45})`} />)}
          <circle r="4" />
        </g>
      </defs>
      <g fill="var(--char)">
        <use href="#ox-echo-rosette" transform="translate(122 535)" />
        <use href="#ox-echo-rosette" transform="translate(551 349) scale(.8)" />
        <use href="#ox-echo-rosette" transform="translate(1135 155) scale(1.3)" />
        <use href="#ox-echo-rosette" transform="translate(1348 330) scale(.7)" />
        <path d="M492 476 Q326 599 309 609 Q286 610 270 630 L188 678 L139 681 L91 718 Q143 728 174 711 L309 662 L494 613Z M944 550 L1022 651 L1137 631 L1217 663 L1260 692 L1301 682 L1262 639 L1223 632 L1139 582 L1012 510Z" />
        <path d="M454 448 Q545 402 654 422 Q742 432 816 386 Q925 319 1027 340 L1101 293 L1187 380 L1154 481 L1096 508 Q1060 591 961 604 Q896 645 746 609 Q638 578 548 598 Q493 639 416 626 L316 609 L249 639 L220 661 L162 660 Q182 629 220 617 L293 576 L320 564 L403 562 Q387 492 454 448Z" />
        <path d="M469 446 C369 465 369 548 282 521 S197 544 152 491 Q191 512 218 492 Q254 484 278 502 C369 540 358 451 469 446" />
        <path d="M972 517 L1105 575 Q1150 575 1162 606 L1182 667 L1211 695 L1210 736 Q1164 728 1151 697 L1112 639 L971 630 Q887 608 891 574Z" />
        <path d="M1103 306 Q1014 241 1049 127 Q1057 225 1166 263Z M1166 277 Q1281 262 1268 140 Q1329 240 1214 319Z" />
        <path d="M1092 289 Q1158 233 1230 296 L1256 335 L1326 287 Q1321 344 1264 378 L1272 444 Q1319 473 1298 510 L1270 543 L1212 543 Q1159 506 1133 437 L1067 378 Q1027 376 980 317 Q1046 308 1092 289Z" />
        <g fill="none" stroke="var(--clay)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M347 580 L412 577 L491 563 M128 688 L149 710 M191 633 L210 659 M217 622 L237 645 M290 602 L320 590 L423 589 Q478 600 542 557 M400 570 Q442 565 442 539 Q410 492 487 462 Q554 435 611 509 Q632 538 665 553 Q586 549 542 494 Q517 469 496 495 Q485 520 520 521" />
          <path d="M565 536 Q598 575 729 594 L812 607 M531 565 Q551 551 548 530 M621 447 Q705 488 781 427 M619 457 Q676 503 752 459 M130 702 L142 719" />
          <path d="M878 554 Q854 610 938 625 L1099 640 L1157 711 M985 612 L1124 621 L1161 681 M1152 695 L1184 675 M1171 718 L1199 690 M1226 663 L1239 637 M1242 677 L1263 642 M1094 574 Q1068 572 1055 551" />
          <path d="M1060 377 Q980 391 976 465 C966 536 1036 515 1023 480 Q1009 458 993 486 M1086 414 Q1050 425 1050 476 L1053 511 M1111 444 L1080 516 M968 540 Q962 563 1033 574 L1091 589" />
          <path d="M1080 332 Q1022 325 998 323 Q1028 358 1075 352 M1105 305 Q1120 355 1140 408 Q1175 471 1178 500 M1090 298 Q1122 256 1206 277 M1240 321 L1262 353 L1306 312 M1262 358 L1252 386 L1266 442" />
          <path d="M1071 246 Q1081 231 1104 240 M1081 259 L1114 245 M1093 271 L1129 254 M1239 284 L1222 267 M1252 270 L1237 258 M1263 253 L1248 246" />
          <path d="M1142 364 Q1158 338 1191 366 M1200 371 L1241 435 M1197 409 L1215 444 Q1180 470 1201 497 L1259 524 L1287 506 M1212 512 L1258 535 M1249 448 L1273 465" />
          <path d="M1130 283 Q1134 306 1151 296 T1173 302 T1196 310 T1221 316 M1127 302 Q1133 321 1154 314 T1178 320 T1206 329" />
          <path d="M1139 374 Q1167 350 1190 383 Q1157 398 1139 374 M1245 369 Q1230 379 1249 394 L1252 376Z M1214 478 Q1205 450 1230 463 L1241 485Z M1271 480 Q1276 463 1286 479 L1277 494Z" fill="var(--slip)" />
          <circle cx="1168" cy="375" r="10" stroke="none" fill="var(--char)" />
          <path d="M1188 405 Q1164 409 1150 394 M989 344 Q948 338 906 362 M960 354 L900 374" />
        </g>
        <path d="M530 436 Q625 438 689 467 L722 491 L650 465 L586 476Z M989 403 L938 473 L951 418Z" fill="var(--ochre)" />
        <path d="M1056 351 Q1038 430 1132 475 L1114 500 Q1016 460 1035 361Z" fill="var(--slip)" />
        {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={1105 - 60 * Math.sin(i * .262)} cy={482 - 106 * (1 - Math.cos(i * .262))} r="4" />)}
        <path d="M731 416 L902 385 L880 474 L736 490Z" fill="url(#ox-echo-vines)" />
        <Rider />
        <path d="M329 711 Q353 690 365 679 Q390 658 454 661 Q473 638 516 648 Q491 652 488 665 Q541 670 586 702 Q607 681 640 686 L609 706 L625 722 Q584 724 576 706 Q528 684 461 685 Q486 690 508 713 Q469 709 426 687 Q382 689 351 706Z" />
        <circle cx="387" cy="680" r="4" fill="var(--clay)" />
      </g>
    </svg>
  )
}

function Tide() {
  return (
    <svg className="ox-echo-tide" viewBox="0 0 1440 148" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="ox-echo-spindrift" width="120" height="90" patternUnits="userSpaceOnUse">
          <path fill="var(--char)" d="M0 55 Q25 60 50 30 C101 -34 150 66 91 61 C58 58 79 16 93 37 Q79 13 61 39 Q44 67 86 76 Q112 76 120 55 V90 H0Z" />
          <path fill="var(--slip)" d="M0 69 Q17 71 47 44 Q31 75 82 80 Q33 79 0 83Z" />
        </pattern>
      </defs>
      <path d="M-120 0 H1560 V90 H-120Z" className="ox-echo-swell" fill="url(#ox-echo-spindrift)" />
      <path d="M0 88 H1440 V148 H0Z" fill="var(--char)" />
    </svg>
  )
}

export default function Europa() {
  return (
    <main className="th-ox-echo-europa">
      <div className="ox-echo-krater">
        <svg className="ox-echo-meander" width="100%" aria-hidden="true">
          <pattern id="ox-echo-key" width="60" height="48" patternUnits="userSpaceOnUse">
            <path fill="none" stroke="var(--clay)" strokeWidth="6" d="M-1 6 H51 V30 H33 V18 H21 V42 H69 V6" />
          </pattern>
          <rect width="100%" height="48" fill="url(#ox-echo-key)" />
        </svg>
        <article className="ox-echo-myth">
          <h1>Europa</h1>
          <p>On the shore of Tyre, Zeus took the shape of a bull. With Europa on his back, he swam to Crete.</p>
        </article>
        <figure aria-label="Europa rides a horned bull across the sea, her mantle streaming behind her and a dolphin leaping below">
          <CretanBull />
        </figure>
        <Tide />
        <div className="ox-echo-inscription">
          <svg width="49" height="30" viewBox="0 0 60 36" aria-hidden="true">
            <path fill="var(--clay)" d="M8 5 H52 Q47 19 33 20 L32 28 L47 34 H13 L28 28 L27 20 Q12 19 8 5" />
            <path stroke="var(--clay)" fill="none" strokeWidth="3" d="M15 14 Q1 13 2 3 L7 4 M46 14 Q59 13 58 3 L53 4" />
          </svg>
          <span>SET 7 · DESIGNED BY GPT 6.3 ASTRA</span>
        </div>
      </div>
      <svg className="ox-echo-kiln" width="100%" height="100%" aria-hidden="true">
        <filter id="ox-echo-ceramic">
          <feTurbulence baseFrequency=".54" numOctaves="3" type="fractalNoise" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-echo-ceramic)" />
      </svg>
    </main>
  )
}

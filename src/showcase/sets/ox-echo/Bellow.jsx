import './bellow.css'

function CallingBull() {
  return (
    <svg className="ox-echo-call" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="ox-echo-screen" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <circle cx="3" cy="3" r="2.3" fill="var(--blue)" />
        </pattern>
        <filter id="ox-echo-rip" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".095" numOctaves="3" result="edge" />
          <feDisplacementMap in="SourceGraphic" in2="edge" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <circle cx="1186" cy="510" r="429" fill="var(--red)" />
      <g fill="var(--red)" className="ox-echo-rings">
        {[0, 1, 2, 3].map(i => (
          <path key={i} className="ox-echo-shout" d="M511 358 Q476 418 522 488 L502 495 Q450 431 495 354Z" />
        ))}
      </g>
      <g filter="url(#ox-echo-rip)" fill="var(--ink)">
        <path d="M1014 311 Q899 282 814 212 Q756 166 731 56 L751 82 Q823 170 968 186 L1069 226Z" />
        <path d="M751 86 Q810 163 967 187 L1008 215 L899 195 L915 206 Q805 178 751 86" fill="var(--blue)" />
        <path d="M606 299 L620 272 L652 258 L699 273 L730 288 Q854 294 914 256 L897 247 L968 238 L945 221 L1011 223 L1006 202 L1104 208 L1091 185 L1165 224 L1169 210 L1229 267 L1252 264 L1327 363 Q1380 452 1480 478 V942 L902 935 Q929 837 890 782 L873 797 L874 744 L852 749 L850 687 Q841 615 793 576 L720 558 Q666 548 662 515 L646 502 L657 477 L686 478 L755 459 L794 425 L728 421 Q635 446 601 407 L580 402 L573 364 L584 316Z" />
        <path d="M1128 275 Q920 224 896 17 L916 41 Q981 112 1087 111 L1192 153 L1198 219Z" />
        <path fill="var(--paper)" d="M1110 270 Q939 203 896 17 Q957 99 1086 114 L1150 142 L1180 166 L1155 228Z" />
        <path d="M896 17 Q976 111 1110 115 L1188 145 L1199 173 L1151 156 L1160 173 L1085 147 L1099 161 Q952 108 896 17 M1124 286 L1116 232 L1133 244 L1131 207 L1150 221 L1155 187 L1196 205 L1236 281Z" />
        <path d="M926 85 Q985 182 1115 204 L1101 229 L1056 206 L1068 222 Q974 178 926 85" fill="var(--blue)" />
        <path d="M1138 318 Q1220 238 1321 260 L1427 271 Q1390 389 1258 381 L1212 365Z" />
        <path d="M1194 318 Q1280 252 1399 282 L1325 290 L1340 297 L1289 298 L1300 309 L1256 308 L1216 339Z" fill="var(--paper)" />
        <path d="M1250 351 L1358 308 L1319 347 L1343 341 L1308 360Z" fill="var(--blue)" />
        <path fill="var(--blue)" d="M696 295 Q790 335 908 290 L899 307 L962 274 L948 295 L1000 263 L1044 265 L963 320 L933 326 L945 331 L874 354 L889 337 L777 365 L797 350 L717 351Z M1006 239 L1048 243 L1077 262 L1052 253 L1054 263Z M1109 318 L1168 289 L1118 372 L1123 346 L1100 366Z" />
        <path fill="var(--paper)" d="M723 301 Q790 316 879 291 L853 304 L897 296 L834 320 L841 313 L795 322Z M590 351 L610 292 L651 268 L692 286 L648 284 L666 290 L620 308Z" />
        <path fill="var(--blue)" d="M586 356 Q620 289 673 300 L707 320 L723 379 L696 405 L635 411 L603 393Z" />
        <path d="M595 362 Q624 305 681 329 L693 351 Q645 334 638 380 L612 387Z" />
        <path fill="var(--paper)" d="M597 355 Q625 289 682 326 Q629 313 597 355 M641 401 L685 392 L660 406Z M912 368 Q971 305 1036 347 L990 337 L1002 345 L961 344Z" />
        <path d="M922 392 Q957 344 1015 372 Q972 428 922 392Z" fill="var(--paper)" />
        <path d="M948 372 L979 362 Q1003 385 974 397 Q945 404 948 372" />
        <circle cx="975" cy="377" r="5" fill="var(--paper)" />
        <path fill="var(--blue)" d="M929 413 L974 418 L1020 390 L1001 416 L1037 393 L1012 427 L984 441Z M751 377 L869 368 L838 391 L792 397Z" />
        <path d="M651 482 Q708 415 779 431 L814 419 L758 465 L693 491Z" />
        <path fill="var(--red)" d="M668 472 Q725 418 800 438 L770 444 L794 445 L742 465 L754 455Z" />
        <path fill="var(--paper)" d="M666 492 L743 472 L830 415 L797 449 L820 437 L743 487 L677 512Z" />
        <path fill="var(--blue)" d="M678 519 L733 518 L828 457 L798 494 L926 442 L904 467 L959 455 L935 481 L978 477 L920 522 L918 509 L826 555 L853 526 L797 548 L808 535 L743 542Z M829 584 L918 559 L892 589 L998 519 L940 580 L964 578 L904 625 L905 604 L862 637Z" />
        <path fill="url(#ox-echo-screen)" d="M838 421 L909 367 L934 415 L777 510Z M1072 443 L1158 345 L1212 360 L1136 493 L1022 607 L947 586Z M896 746 L1034 605 L1116 540 L1033 775 L928 869Z M1260 516 L1481 624 L1481 942 L1080 924Z" />
        <path fill="var(--blue)" d="M1173 411 L1240 421 L1305 382 L1480 514 L1480 732 L1417 670 L1433 701 L1352 598 L1375 649 L1302 592 L1349 687 L1260 600 L1273 645 L1209 536 L1217 593 L1184 516 L1159 594 L1154 556 L1091 716 L1090 641 L998 819 L1037 675 L1007 706 L1086 553 L1050 573Z M1266 719 L1445 853 L1480 935 L1249 933 L1181 815 L1212 836 L1160 697 L1250 795 L1220 658Z M920 896 L938 794 L954 810 L981 746 L966 811 L1020 741 L962 911Z" />
        <path fill="var(--paper)" d="M1233 411 L1306 393 L1431 499 L1328 440 L1340 460 L1298 429Z M1071 569 L1161 444 L1111 530 L1129 519 L1044 616Z M895 663 L963 607 L919 669 L940 662 L895 720Z" />
      </g>
    </svg>
  )
}

export default function Bellow() {
  return (
    <main className="th-ox-echo-bellow">
      <div className="ox-echo-sleeve">
        <figure aria-label="A black and cobalt bull bellows into four arcs of red ink">
          <CallingBull />
        </figure>
        <header className="ox-echo-records">
          <span className="ox-echo-wax" aria-hidden="true" />
          Range Records
          <span className="ox-echo-mono">MONO</span>
        </header>
        <h1>Bellow</h1>
        <div className="ox-echo-notes">
          <h2>The voice of the bull</h2>
          <p>Head back, throat stretched wide. One long, low call carries across the pasture.</p>
        </div>
        <div className="ox-echo-liner">
          <b>RR–007</b>
          <span>SET 7 · DESIGNED BY GPT 6.3 ASTRA</span>
          <b>Side A</b>
        </div>
      </div>
      <svg className="ox-echo-stock" width="100%" height="100%" aria-hidden="true">
        <filter id="ox-echo-stock">
          <feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="4" intercept="-1.5" />
            <feFuncG type="linear" slope="4" intercept="-1.5" />
            <feFuncB type="linear" slope="4" intercept="-1.5" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-echo-stock)" />
      </svg>
    </main>
  )
}

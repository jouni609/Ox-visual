import './ankole.css'

function Aura() {
  return (
    <g className="ox-echo-aura" fill="none" stroke="var(--halo)">
      {Array.from({ length: 10 }, (_, n) => (
        <path key={n} strokeWidth={14 - n} opacity={1 - n * .075}
          transform={`translate(752 565) scale(${1 + n * .124})`}
          d="M0 -189 C78 -220 86 -139 142 -130 C229 -126 160 -38 214 10 C249 47 189 76 189 107 C195 185 132 185 90 207 C22 242 -8 181 -78 217 C-138 246 -146 153 -186 143 C-255 126 -204 59 -232 8 C-260 -57 -189 -42 -188 -97 C-184 -152 -113 -112 -96 -161 C-81 -205 -32 -177 0 -189Z" />
      ))}
    </g>
  )
}

function Starlight() {
  return (
    <g fill="var(--lime)">
      {[[170, 411, .8], [205, 462, .33], [280, 150, .39], [1237, 558, .91], [1320, 509, .37], [1284, 688, .51], [702, 237, .53], [813, 251, .22], [83, 311, .25], [1164, 157, .37]].map(([x, y, scale]) => (
        <path key={x} transform={`translate(${x} ${y}) scale(${scale})`}
          d="M0 -68 C4 -13 8 -6 49 0 Q7 5 0 68 Q-3 5 -49 0 C-8 -7 -5 -12 0 -68" />
      ))}
    </g>
  )
}

function Crown() {
  return (
    <g>
      <path fill="var(--pink)" stroke="var(--night)" strokeWidth="9" d="M623 451 C367 426 114 349 133 24 C163 126 222 183 378 215 C503 239 637 196 694 321Z" />
      <path fill="var(--night)" d="M600 430 Q153 378 139 57 C181 241 309 236 484 245 Q653 252 671 337Z" />
      <path fill="var(--peach)" d="M604 424 Q181 356 150 122 Q217 261 422 262 Q584 262 640 329Z" />
      <path fill="var(--night)" d="M607 411 Q262 367 182 192 Q278 287 437 281 Q534 276 623 332Z" />
      <path fill="var(--lime)" d="M588 399 Q330 366 226 248 Q308 309 445 303 Q544 298 609 345Z" />
      <path fill="var(--pink)" d="M576 388 Q403 364 302 303 Q350 323 446 321 Q550 316 593 361Z" />
      <path fill="var(--night)" d="M565 376 Q451 362 379 332 Q404 343 455 339 Q539 338 565 376Z" />
      <path d="M797 327 C915 195 1253 363 1368 6 C1407 282 1211 493 844 502Z" stroke="var(--night)" strokeWidth="13" fill="var(--lime)" />
      <path d="M822 333 C959 220 1247 361 1366 43 C1346 288 1211 465 853 480Z" fill="var(--night)" />
      <path d="M829 345 C942 248 1251 365 1361 94 Q1279 455 850 460Z" fill="var(--pink)" />
      <path d="M845 358 C983 274 1239 369 1344 154 Q1239 442 871 443Z" fill="var(--night)" />
      <path d="M836 368 C963 301 1227 377 1319 209 Q1209 427 872 427Z" fill="var(--peach)" />
      <path d="M848 378 C985 320 1196 391 1293 253 Q1175 425 872 409Z" fill="var(--night)" />
      <path d="M881 388 Q927 357 1041 356 Q1183 358 1246 301 Q1173 395 881 388Z" fill="var(--lime)" />
      <path fill="var(--night)" d="M981 375 Q1074 353 1185 343 Q1080 378 981 375" />
    </g>
  )
}

function Longhorn() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="ox-echo-crown" aria-hidden="true">
      <Aura />
      <path fill="var(--night)" stroke="var(--pink)" strokeWidth="10" d="M708 424 L867 440 Q939 572 1039 639 Q1191 709 1305 941 L624 924 L586 709Z" />
      <path fill="var(--pink)" d="M849 502 Q929 586 976 663 Q1015 721 1107 755 Q1196 787 1277 930 H712Z" />
      <path fill="var(--night)" d="M901 602 Q922 701 1054 752 Q1148 786 1242 933 H814Z" />
      <path fill="var(--violet)" d="M908 673 Q937 745 1014 758 Q1169 843 1176 938 H819Z" />
      <path fill="var(--night)" d="M892 680 Q942 798 1028 799 Q1117 857 1120 940 H712Z" />
      <path fill="var(--lime)" d="M829 586 Q821 738 969 818 L1054 943 L596 909Z" />
      <path fill="var(--night)" d="M815 649 Q820 760 942 823 L1014 926 H618Z" />
      <path fill="var(--peach)" d="M816 700 Q814 773 922 848 L974 926 H643Z" />
      <path fill="var(--night)" d="M801 729 Q818 815 918 881 L927 925 H668Z" />
      <path fill="var(--pink)" d="M747 720 Q797 845 888 913 H606Z" />
      <path fill="var(--night)" d="M732 765 Q775 868 849 915 H605Z" />
      <Crown />
      <g fill="var(--night)" stroke="var(--pink)" strokeWidth="11">
        <path d="M586 414 Q507 392 351 440 Q434 563 567 500Z" />
        <path d="M816 461 C898 398 990 437 1123 456 Q1027 611 849 555Z" stroke="var(--lime)" />
        <path d="M573 353 Q665 248 827 315 Q913 339 895 482 Q897 549 845 614 Q795 657 742 742 Q714 805 625 802 Q525 802 483 732 Q464 696 501 644 L535 537 Q494 468 573 353Z" />
      </g>
      <path fill="var(--peach)" d="M512 429 Q455 413 378 444 Q431 504 503 498 Q403 462 405 443Z M901 456 Q984 426 1095 464 Q1056 544 902 550 Q1018 518 1060 471Z" />
      <path fill="var(--pink)" d="M922 471 Q963 450 1034 483 Q982 525 900 531 L989 489Z" />
      <path fill="var(--pink)" d="M578 369 Q652 268 820 324 Q907 353 874 490 Q840 632 697 735 Q762 633 751 536 Q723 434 645 473 L531 634 L550 510 Q520 450 578 369Z" />
      <path fill="var(--night)" d="M572 407 Q620 316 717 319 C851 328 893 385 845 517 L755 639 L789 509 Q743 406 637 446 L532 569 L563 500Z" />
      <path fill="var(--peach)" d="M582 437 Q601 324 734 340 Q898 371 819 536 Q824 420 727 405 Q652 395 582 437" />
      <path fill="var(--night)" d="M618 404 Q666 331 769 372 Q815 385 832 444 Q776 347 618 404" />
      <path fill="var(--lime)" d="M575 407 Q599 392 629 409 Q586 437 571 488 L548 468Z" />
      <path d="M563 432 Q586 411 607 414 L563 461Z M733 450 Q773 402 842 470 L784 520Z" fill="var(--night)" />
      <path fill="var(--lime)" d="M756 453 Q787 427 850 479 Q810 469 761 498Z M736 550 Q808 558 856 494 Q844 558 795 590 L736 652Z" />
      <path fill="var(--night)" d="M751 570 Q790 569 829 549 L749 627Z" />
      <path fill="var(--peach)" d="M771 581 L810 566 L768 598Z M558 509 L585 492 L542 601Z" />
      <path fill="var(--lime)" d="M550 458 Q552 424 586 424 L570 470Z M747 504 Q780 466 831 497 Q797 545 747 504" />
      <ellipse cx="566" cy="447" rx="7" ry="13" fill="var(--night)" />
      <circle cx="568" cy="442" r="2" fill="var(--lime)" />
      <ellipse cx="785" cy="501" rx="20" ry="19" fill="var(--night)" />
      <circle cx="792" cy="496" r="6" fill="var(--lime)" />
      <path fill="var(--pink)" d="M687 433 Q716 441 719 496 L717 589 L685 681 L551 641 L597 520 Q649 464 687 433" />
      <path fill="var(--night)" d="M683 450 Q718 496 690 596 L655 660 L568 635 L613 528Z" />
      <path fill="var(--lime)" d="M676 479 Q699 514 661 613 L587 627Z" />
      <path fill="var(--night)" d="M673 507 L612 625 L639 622Z" />
      <path fill="var(--violet)" d="M753 508 Q778 536 825 527 Q778 555 753 508" />
      <path d="M487 657 Q506 616 561 614 Q692 610 726 679 Q751 776 649 789 Q554 792 503 739 Q464 707 487 657Z" fill="var(--night)" stroke="var(--pink)" strokeWidth="10" />
      <path fill="var(--pink)" d="M497 670 Q509 618 574 635 Q718 642 709 703 Q703 753 635 755 Q463 745 497 670" />
      <path fill="var(--night)" d="M505 679 Q510 649 545 652 C567 658 565 687 537 680 L517 702Z M597 698 C606 655 680 656 680 705 L659 728 Q644 692 627 707 Q601 729 597 698" />
      <path fill="var(--peach)" d="M506 709 Q554 736 637 736 Q566 749 506 709 M607 667 Q668 632 695 690 Q667 651 607 667" />
      <path fill="var(--lime)" d="M548 752 Q606 774 689 750 Q618 795 548 752" />
      <Starlight />
    </svg>
  )
}

export default function Ankole() {
  return (
    <main className="th-ox-echo-ankole">
      <div className="ox-echo-flock">
        <h1>Ankole</h1>
        <figure aria-label="An Ankole-Watusi turns its face to the left, its immense horns rippling with fluorescent stripes">
          <Longhorn />
        </figure>
        <div className="ox-echo-span">
          <p>Ankole-Watusi horns sweep up from broad bases. Between the tips, a whole armful of sky.</p>
          <div className="ox-echo-imprint">SET 7 · DESIGNED BY GPT 6.3 ASTRA</div>
        </div>
      </div>
    </main>
  )
}

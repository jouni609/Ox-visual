import './minotaur.css'

function MaskSide() {
  return (
    <g>
      <path d="M731 283L685 278 699 268 639 281 650 268 591 299 571 300 561 331 519 371 513 426 496 464 506 503 498 536 530 596 550 612 591 695 609 715 621 748 680 768 731 771Z"/>
      <path d="M606 306C420 333 233 299 202 108C167 184 184 295 247 354C322 427 454 436 548 404Z"/>
      <path fill="var(--oxide)" d="M203 176C227 319 416 347 561 326L518 391C321 420 203 312 203 176"/>
      <path fill="var(--fire)" d="M203 176Q249 326 508 341Q263 346 203 176M213 250Q263 373 469 395Q261 388 213 250"/>
      <path fill="var(--bone)" d="M204 184C227 274 324 326 458 331C327 340 226 291 204 184"/>
      <path d="M518 327L508 390 514 356 492 388 513 323 508 363 548 309 518 385 556 344 565 329 555 386 597 322 588 410 440 398Z"/>
      <path d="M550 417C473 452 409 399 314 441Q346 514 435 510L410 517 463 513 449 520 520 491Z"/>
      <path fill="var(--fire)" d="M330 444Q389 419 497 455Q403 428 372 454L407 464 385 466 458 488Q356 488 330 444"/>
      <path fill="var(--oxide)" d="M511 443L535 380 574 351 545 420 594 433 538 433 522 449 507 477 525 479 534 504 549 504 584 549 547 534 593 611 569 592 508 532 516 503 504 469Z"/>
      <path fill="var(--fire)" d="M514 434L553 379 538 421 579 430 533 426 510 461ZM575 436L651 474 593 455 554 454 590 465 549 464 526 472 536 443Z"/>
      <path fill="var(--bone)" d="M538 468Q566 454 606 480Q551 492 538 468"/>
      <path d="M563 461L577 485 588 485 583 464Z"/>
      <path fill="var(--fire)" d="M530 473L550 492 594 490 579 498 602 496 620 482 601 510 553 516 566 507 543 509Z"/>
      <path fill="var(--oxide)" d="M617 493L665 528 679 592 701 625 644 620 678 610 656 599 647 529ZM525 543L577 592 559 585 603 640 596 676 553 602 555 615Z"/>
      <path fill="var(--fire)" d="M635 517L656 543 661 589 649 548ZM513 515L538 567 513 540Z"/>
      <path fill="var(--oxide)" d="M728 638L683 629 636 632 607 650 597 680 620 708 689 720 725 713Z"/>
      <path fill="var(--fire)" d="M723 640L659 637 622 652 604 681 614 651 646 629 682 626ZM626 684Q634 648 666 655L691 687Q648 699 626 684"/>
      <path d="M630 682Q647 641 684 692Q667 682 659 693L661 701Z"/>
      <path fill="var(--bone)" d="M611 663L629 642 656 639 629 646Z"/>
      <path fill="var(--fire)" d="M617 705L681 721 727 717 704 728 653 724ZM639 742L684 751 723 748 721 756 666 755Z"/>
      <path fill="var(--oxide)" d="M506 571L541 639 516 620 586 726 568 715 637 804 602 783 533 703 555 744 472 657 528 690 450 589 478 614 461 566Z"/>
      <path fill="var(--fire)" d="M490 590L565 699 520 650ZM411 621L268 731 308 691 192 748 377 624 350 655Z"/>
    </g>
  )
}

export default function Minotaur() {
  return (
    <article className="th-ox-afterimage-minotaur">
      <header className="ox-afterimage-billing">
        <span>Knossos &nbsp; / &nbsp; Crete</span>
        <b><svg viewBox="0 0 42 23" aria-hidden="true">
          <path fillRule="evenodd" d="M0 12Q21 -11 42 12Q21 34 0 12M6 12Q21 27 36 12Q21 -3 6 12M13 12A8 8 0 1 1 29 12A8 8 0 1 1 13 12"/>
        </svg> Labyrinth Pictures</b>
        <span>A film in red</span>
      </header>
      <h1 aria-label="Minotaur">
        <svg viewBox="0 0 1400 300" preserveAspectRatio="none" aria-hidden="true">
          <text x="0" y="286" textLength="1400" lengthAdjust="spacingAndGlyphs">MINOTAUR</text>
        </svg>
      </h1>
      <svg className="ox-afterimage-mask" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-25 910L-18 833 97 764 120 733 287 650 267 650 452 561 513 514 915 507 1000 565 1092 606 1064 600 1312 713 1470 846V915Z"/>
        <defs>
          <clipPath id="ox-afterimage-half"><rect width="720" height="900"/></clipPath>
        </defs>
        <g clipPath="url(#ox-afterimage-half)"><MaskSide/></g>
        <g transform="translate(1440) scale(-1 1)" clipPath="url(#ox-afterimage-half)"><MaskSide/></g>
        <g fill="none" stroke="var(--fire)" strokeWidth="8">
          <path d="M616 396V318H824V396M638 340V405H682V430H638M660 340V382H706V454H669M686 318V360H724V382M708 317V338H752V407H728V449M774 339V384H802V340M752 450V430H780V406H802V430"/>
          <path className="ox-afterimage-thread" d="M593 394V297H847V458H777V477H705V509"/>
        </g>
        <path d="M720 792L714 788 712 781 715 777 725 777 729 787 724 792 744 810 734 815 726 806 738 838 726 835 722 862 719 862 717 833 707 856 702 855 710 827 699 829 711 799 696 815 692 811 707 793Z" fill="var(--bone)"/>
        <path d="M718 795L739 823 724 819 720 830 707 818Z" fill="var(--bone)"/>
        <path d="M742 809L777 778 746 814 750 821 735 807Z" fill="var(--bone)"/>
        <path className="ox-afterimage-thread" d="M692 811C611 829 741 853 614 868S425 918 397 938" stroke="var(--fire)" strokeWidth="4" fill="none"/>
      </svg>
      <p className="ox-afterimage-logline">A man goes in. <br/>A bull waits.</p>
      <div className="ox-afterimage-print">SET 5 · DESIGNED BY GPT 6.3 ASTRA</div>
      <svg className="ox-afterimage-grit" width="100%" height="100%" aria-hidden="true">
        <filter id="ox-afterimage-grain"><feTurbulence baseFrequency=".48" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix values="0 0 0 0 1 0 0 0 0 .87 0 0 0 0 .61 6 0 0 0 -3.8"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#ox-afterimage-grain)"/>
      </svg>
    </article>
  )
}

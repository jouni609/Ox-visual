import { Grain, Signature, series, noise } from './Print.jsx'
import './oops.css'

function Constellations() {
  return series(100, i => {
    const x = noise(i) * 1600
    const y = noise(i+134) * 920
    if (x < 480 && y > 743 || x < 620 && y < 390 || x > 272 && x < 1280 && y > 235 && y < 775) return null
    return <path key={i} transform={`translate(${x} ${y}) rotate(${i*57}) scale(${noise(i*11)**3 + .13})`}
      fill={['#fff6d8','#ff7454','#ffcb32','#9dc5ff'][i%4]}
      d={i%3 ? 'M0 -24Q1 -2 17 0Q1 2 0 24Q-2 2 -16 0Q-2 -2 0 -24' : 'M0 -26L8 -8 26 -6 12 6 16 24 0 12 -18 21 -12 4 -26 -8 -7 -10Z'} />
  })
}

export default function Oops() {
  return (
    <main className="th-ox-upturned-oops">
      <svg aria-hidden="true" viewBox="0 0 1600 920" overflow="visible">
        <defs>
          <filter id="ox-upturned-wax">
            <feTurbulence type="fractalNoise" baseFrequency=".053" numOctaves="3"/>
            <feDisplacementMap in="SourceGraphic" scale="6"/>
          </filter>
        </defs>
        <Constellations/>
        <g fill="#ffcf34">
          <path d="M574 310L584 341 618 337 591 361 600 393 570 373 543 388 557 358 536 333 565 340Z"/>
          <path d="M1362 522L1373 550 1408 552 1381 573 1387 604 1360 587 1337 603 1342 572 1315 555 1347 551Z"/>
        </g>
        <g transform="translate(356 281) rotate(-6 490 300)" filter="url(#ox-upturned-wax)">
          <g fill="none" strokeLinecap="round">
            {series(10, i => <path key={i} stroke={i%2 ? '#f68d94' : '#f85254'} strokeWidth={4+noise(i)*8}
              d={`M${-730+noise(i)*100} ${347+noise(i)*120}Q-180 ${370+i*10} ${154+i*7} ${252+i*12}`} />)}
            <path stroke="#fff6d8" strokeWidth="7" d="M-78 269L77 208M-86 341L120 251M28 528L106 467"/>
          </g>
          <path fill="#ffda40" stroke="#191633" strokeWidth="9" strokeLinejoin="round"
            d="M795 -190C659 -1 969 114 1065 -92C1064 197 605 138 738 -126Z"/>
          <g stroke="#191633" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="#fff6d8">
            <path fill="none" d="M288 292C88 230 239 86 83 118"/>
            <path fill="#191633" d="M116 112Q77 162 25 86L59 99 44 76Q93 78 116 112"/>
            <path d="M372 416L236 552 190 527 276 367M606 316L727 430 822 397 836 439 708 497 565 404"/>
            <path fill="#191633" d="M236 552L204 590 155 558 190 527ZM822 397L866 382 883 431 836 439Z"/>
            <path fill="#ff857b" d="M269 396Q289 501 400 466L414 492C434 505 446 487 436 461L429 449Q475 426 424 372Z"/>
            <path d="M258 263C346 162 515 193 593 149L720 236C726 309 675 399 530 424Q359 455 259 393L117 418 102 371 216 329Z"/>
            <path fill="#191633" stroke="none" d="M226 322Q272 205 423 191C455 322 309 251 323 347Q322 427 254 395L180 405Q208 353 226 322M418 432Q386 351 458 357C545 363 436 219 531 213S623 310 654 315L589 411Q506 439 418 432"/>
            <path d="M584 350Q613 334 656 345L767 360 868 300 888 338 789 426 632 417Q563 411 584 350Z"/>
            <path fill="#191633" d="M117 418L63 432 52 368 102 371ZM868 300L901 273 932 326 888 338Z"/>
            <g transform="rotate(-13 691 182)">
              <path fill="#ffc33a" d="M607 135Q523 107 550 17Q575 92 643 78M731 100Q818 90 831 35Q851 130 752 151"/>
              <path fill="#191633" d="M600 145Q512 88 466 125Q501 204 601 180M754 144Q790 91 865 130Q825 189 767 182"/>
              <path d="M571 162C550 38 731 38 761 127L804 242 634 280Q579 228 571 162Z"/>
              <path fill="#191633" stroke="none" d="M583 115C609 81 659 52 701 82Q653 109 670 162Q674 228 603 226Q560 173 583 115"/>
              <ellipse cx="631" cy="158" rx="34" ry="45"/>
              <ellipse cx="723" cy="149" rx="30" ry="43"/>
              <g fill="#191633"><ellipse cx="645" cy="139" rx="10" ry="16"/><ellipse cx="735" cy="129" rx="10" ry="16"/></g>
              <path fill="#ff9388" d="M621 236Q650 199 735 199C866 181 848 320 723 322Q569 337 621 236Z"/>
              <path fill="#191633" d="M659 250Q649 228 669 233Q682 235 683 258ZM774 247Q770 213 797 230Q803 246 778 247Z"/>
              <path fill="none" d="M712 295Q718 282 735 286M604 98Q610 81 624 85M705 87L719 82"/>
          </g></g>
          <path fill="#ffda40" d="M812 8Q928 76 1035 -36L996 45Q914 105 797 57Z"/>
          <path fill="none" stroke="#191633" strokeWidth="9" strokeLinecap="round" d="M812 13Q905 56 983 -5"/>
          <path fill="#191633" d="M841 48Q841 34 856 47Q853 77 841 48M935 43Q935 26 950 39Q947 69 935 43M880 75Q889 49 911 65Z"/>
          <g fill="none" strokeLinecap="round" strokeWidth="11">
            <path stroke="#ff744d" d="M677 -57L609 -103M683 -11L638 -6M720 -131L690 -184"/>
            <path stroke="#ffdad5" d="M636 288L650 270M656 288L670 271M781 256L793 244"/>
            <path stroke="#545077" d="M76 390L96 381M184 555L202 540M274 314L305 280M288 332L306 310"/>
          </g>
        </g>
        <path transform="translate(132 74) scale(.74)" fill="#ff7454" d="M0 621L40 648 86 639 76 685 104 723 53 717 18 748 10 700 -34 676 8 662Z"/>
      </svg>
      <h1>Oops<span>!</span></h1>
      <div className="ox-upturned-edition">
        <p>Little Dipper Books</p>
        <Signature/>
      </div>
      <Grain strength={.5} frequency={.43}/>
    </main>
  )
}

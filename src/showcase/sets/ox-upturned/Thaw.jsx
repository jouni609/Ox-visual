import { Grain, Signature, series, noise } from './Print.jsx'
import './thaw.css'

function Fleece() {
  return (
    <>
      <path d="M197 175Q99 164 83 263L57 378 19 432 48 423 42 443Q97 414 87 372L118 263 158 235Z"/>
      <path d="M267 363L229 488 272 555 273 575 310 605 313 611 253 611 240 584 162 498 185 374M543 382L532 460 610 505 719 550 750 545 779 599 723 590 703 576 592 552 534 543 454 429Z"/>
      <path d="M78 590L91 553 73 465 116 357Q90 245 125 202Q156 157 260 155C403 151 419 -7 564 42L550 24 604 45 608 33 664 76 658 62 750 151 750 135 787 172Q869 154 904 198L927 220 917 217 951 277 1003 330Q1026 379 965 380L889 372 872 458 854 418 837 487Q842 424 808 399L780 381 756 425 749 403 714 455 718 430 680 498 673 475 648 525 645 494 617 500 604 555 609 589 645 622 573 622 578 604 561 592 569 552 551 474 522 488 531 467 477 474 488 454Q360 444 275 395L215 371 126 470 119 498 133 578 169 620 88 620Z"/>
    </>
  )
}

function Engraving() {
  return (
    <g fill="#ffeaca">
      {series(19, i => <path key={i} transform={`translate(${109+i*4} ${165+i*10}) rotate(${-i*.56})`}
        d={`M0 26Q${70+i} -26 244 -3Q90 -17 0 26`} />)}
      {series(12, i => <path key={i} transform={`translate(${88+i*7} ${205+i*8})`}
        d="M51 0Q-10 38 22 161Q-18 50 51 0"/> )}
      {series(32, i => {
        const y = 30 + .35 * Math.abs(i-11)**2
        return <g key={i} transform={`translate(${384+i*12} ${y}) rotate(${27-i*1.35})`}>
          {series(4, j => <path key={j} transform={`translate(${j%2*4} ${j*85 + noise(i*3+j)*46}) scale(${1-j*.16} ${noise(i+j)*.5+.78})`}
            d="M0 0Q36 41 2 118Q23 50 0 0"/>)}
        </g>
      })}
      {series(13, i => <path key={i} transform={`translate(${784+i*6} ${170+i*.9})`}
        d="M0 0Q32 17 42 74Q28 25 0 0"/>)}
      {series(12, i => <path key={i} transform={`translate(${790+i*6} ${288+i*5}) rotate(-14)`}
        d="M0 0Q38 16 24 98Q28 30 0 0"/>)}
      {series(6, i => <path key={i} transform={`translate(${i*7} ${i*3})`}
        d="M78 454L99 547 86 478 134 385ZM559 450L582 565 565 461ZM159 495L226 576 171 498Z"/>)}
      <path d="M106 620L108 599 117 620M592 622L596 604 601 622M940 305Q914 310 917 348Q909 309 940 305M840 254Q869 230 907 266Q872 240 840 254Z"/>
    </g>
  )
}

function Wool({ x, y, size }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill="#ffeaca">
      <path d="M-112 29Q-98 -2 -67 4C-77 -22 -23 -40 -9 -28Q27 -77 66 -21Q116 -23 115 4L158 21 81 30Z"/>
      {series(7, i => <path key={i} fill="#b53b22" transform={`translate(${i*10-45} ${i*5-22})`}
        d="M-43 54Q-45 26 -18 29Q7 -19 58 16Q12 -11 -15 34Q-37 28 -43 54"/>)}
    </g>
  )
}

export default function Thaw() {
  return (
    <main className="th-ox-upturned-thaw">
      <div className="ox-upturned-stamp">
        <div className="ox-upturned-print">
          <div className="ox-upturned-value">32</div>
          <div className="ox-upturned-post">Canada</div>
          <svg aria-hidden="true" viewBox="0 0 1420 820" preserveAspectRatio="none">
            <rect width="1420" height="820" fill="#b53b22"/>
            <g fill="#ffeaca">
              {series(52, i => <rect key={i} y={176+i*10} height={.45+i*.152} width="1420"/>)}
              <circle cx="1124" cy="399" r="141"/>
              <path d="M0 571L170 481 374 573 752 441 1132 547 1305 477 1420 512V820H0Z"/>
            </g>
            <g fill="#102f2c">
              <path d="M0 633L224 688 458 696 793 701 1173 680 1420 592V820H0Z"/>
              {series(115, i => <path key={i} transform={`translate(${i*13} ${690+noise(i)*21}) scale(1 ${.3+noise(i)*.32})`}
                d="M0 25L-12 -89 2 -19 16 -106 9 -26 29 -68 6 24Z"/>)}
              {series(8, i => <path key={i} transform={`translate(0 ${i*8})`} fill="#ffeaca"
                d="M0 641L301 703 0 646M1420 607L1084 698 1420 613Z"/>)}
            </g>
            <path fill="#102f2c" d="M258 689Q695 678 1051 687L980 703 283 702Z"/>
            <Wool x={405} y={105} size={1.43}/>
            <Wool x={693} y={104} size={.74}/>
            <Wool x={817} y={139} size={.39}/>
            <Wool x={769} y={178} size={.29}/>
            <g transform="translate(203 175) scale(.96 .835)">
              <g fill="#102f2c"><Fleece/></g>
              <clipPath id="ox-upturned-hide"><Fleece/></clipPath>
              <g clipPath="url(#ox-upturned-hide)"><Engraving/></g>
              <g fill="#ffeaca">
                <path d="M789 238Q749 190 809 115Q712 143 726 225Z" stroke="#102f2c" strokeWidth="9"/>
                <path d="M752 236L678 212Q709 256 752 236M855 269L883 259 898 271 879 283Z"/>
                <path d="M967 314Q925 330 943 355L950 330 983 337ZM886 351Q940 380 978 361Q931 368 886 351"/>
                <circle cx="879" cy="271" r="7" fill="#102f2c"/>
              </g>
            </g>
          </svg>
          <h1>First Thaw</h1>
          <Signature/>
        </div>
      </div>
      <Grain strength={.48}/>
    </main>
  )
}

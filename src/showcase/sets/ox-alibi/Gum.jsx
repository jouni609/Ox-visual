import * as S from './swiss.js'
import './gum.css'

const INK = '#3a0f2e'
const SPLAT = 'M720 560 C750 520 780 552 806 536 C820 566 858 560 850 596 C884 618 846 640 856 668 C826 666 830 702 796 690 C780 718 754 694 736 712 C730 682 696 690 704 660 C672 644 708 624 692 598 C722 596 706 566 720 560Z'
const CLOVER = 'M0 0 C-4 -10 -24 -8 -20 -22 C-18 -32 -4 -30 -2 -20 C-4 -38 14 -42 16 -30 C18 -20 8 -18 4 -16 C16 -26 30 -14 22 -6 C16 2 6 -4 0 0Z'
const TUFTS = [[96, 952, 1.2], [420, 968, 0.9], [700, 958, 1.3], [1010, 970, 1], [1180, 950, 0.8], [1440, 966, 1.2]]

const teeth = (side) => {
  let d = side === 'left' ? 'M0 0' : 'M40 0'
  for (let i = 0; i < 30; i += 1) {
    d += side === 'left' ? ` L34 ${i * 40 + 20} L0 ${i * 40 + 40}` : ` L6 ${i * 40 + 20} L40 ${i * 40 + 40}`
  }
  return `${d}Z`
}

function Print({ d, fill, width = 9, shift = true }) {
  return (
    <>
      <path d={d} fill={fill} transform={shift ? 'translate(7 5)' : undefined} />
      <path d={d} fill="none" stroke={INK} strokeWidth={width} strokeLinejoin="round" />
    </>
  )
}

export default function Gum() {
  return (
    <div className="th-ox-alibi-gum">
      {['left', 'right'].map((side) => (
        <svg key={side} className={`ox-alibi-gum-teeth ox-alibi-gum-teeth-${side}`} viewBox="0 0 40 1200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <path d={teeth(side)} fill="#e8357a" />
        </svg>
      ))}
      <header className="ox-alibi-gum-brand">
        <p className="ox-alibi-gum-kind">Original chewing gum</p>
        <h1><span>Bubble</span> <span className="ox-alibi-gum-cud">Cud</span></h1>
        <p className="ox-alibi-gum-flavour">Clover flavour</p>
      </header>
      <p className="ox-alibi-gum-price">1¢</p>
      <svg className="ox-alibi-gum-cow" viewBox="60 140 1480 850" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
        <defs>
          <pattern id="ox-alibi-gum-dots" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="8" cy="8" r="4.8" fill="#6f4338" />
          </pattern>
          <pattern id="ox-alibi-gum-rose" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="6" cy="6" r="3.4" fill="#d92e6e" />
          </pattern>
          <clipPath id="ox-alibi-gum-body"><path d={S.BODY} /></clipPath>
        </defs>
        <path d="M-700 930 Q-300 890 100 920 T900 915 T1700 918 T2500 905 L2500 1700 L-700 1700Z" fill="#3fae58" stroke={INK} strokeWidth="9" />
        <Print d={S.FAR_EAR} fill="#8a634f" />
        <Print d={S.FAR_HORN} fill="#fff1c4" />
        <Print d={S.BODY} fill="#bd9477" width={12} />
        <g clipPath="url(#ox-alibi-gum-body)">
          <path d="M100 800 C300 900 600 880 800 830 C900 800 950 740 980 680 L1010 700 L960 960 L100 960Z" fill="url(#ox-alibi-gum-dots)" opacity="0.65" />
          <path d="M930 660 C1000 640 1070 660 1120 640 L1110 700 L930 720Z" fill="url(#ox-alibi-gum-dots)" opacity="0.55" />
          <path d="M240 610 C360 640 520 640 640 606 C560 660 380 672 250 640Z" fill="#f1ddc6" opacity="0.7" />
          <path d="M760 520 C820 420 880 360 940 342 C900 390 850 460 830 560Z" fill="#f1ddc6" opacity="0.7" />
          <ellipse cx="1000" cy="446" rx="86" ry="72" fill="#8e6450" opacity="0.5" />
          <path d={S.MUZZLE} fill="#fbeedb" stroke={INK} strokeWidth="9" />
          <ellipse cx="1218" cy="552" rx="56" ry="84" fill="#7c5a57" />
          <ellipse cx="1218" cy="552" rx="56" ry="84" fill="url(#ox-alibi-gum-rose)" opacity="0.35" />
        </g>
        <path d={S.BODY} fill="none" stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <path d="M988 694 C958 752 936 814 884 866 M946 700 C930 744 912 782 884 812 M782 500 C800 560 790 620 750 660" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <Print d={S.TAIL} fill="#a47a62" width={9} />
        <Print d={S.TUFT} fill="#e4c7a6" width={7} />
        <Print d={S.HAUNCH} fill="#b0886c" width={10} />
        <Print d={S.HIND_HOOF} fill="#5a3a44" width={8} />
        <Print d={S.SHOULDER} fill="#b0886c" width={10} />
        <Print d={S.FRONT_HOOF} fill="#5a3a44" width={8} />
        {TUFTS.map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-40 14 Q-30 -20 -34 -38 Q-14 -18 -12 6 Q-6 -34 8 -52 Q10 -20 14 2 Q22 -28 42 -38 Q28 -10 36 16Z" fill="#2c8a45" stroke={INK} strokeWidth="4" />
            <path d={CLOVER} transform="translate(56 4) scale(1.3)" fill="#8ee06f" stroke={INK} strokeWidth="4" />
          </g>
        ))}
        <path d={S.NOSTRIL} fill={INK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M1214 622 C1178 634 1136 636 1100 614" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <Print d={S.HORN} fill="#fff1c4" width={10} />
        <Print d={S.EAR} fill="#a47a62" width={10} />
        <Print d={S.EAR_INNER} fill="#ff9bb6" width={4} />
        <Print d={S.FORELOCK} fill="#e4c7a6" width={6} />

        <circle cx={S.EYE[0]} cy={S.EYE[1]} r="44" fill="#fff" stroke={INK} strokeWidth="9" />
        <g className="ox-alibi-gum-pupil">
          <circle cx={S.EYE[0] + 5} cy={S.EYE[1] + 2} r="22" fill={INK} />
          <circle cx={S.EYE[0] + 12} cy={S.EYE[1] - 7} r="7" fill="#fff" />
        </g>
        <g className="ox-alibi-gum-lid">
          <circle cx={S.EYE[0]} cy={S.EYE[1]} r="46" fill="#bd9477" />
          <path d={`M${S.EYE[0] - 40} ${S.EYE[1] + 6} q40 30 80 0`} fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        </g>
        <path d="M958 386 C988 366 1038 372 1062 396" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />

        <g transform="translate(1166 634)">
          <g className="ox-alibi-gum-bubble">
            <g transform="translate(-1166 -634)">
              <path d="M1150 622 C1190 626 1214 650 1224 690 L1200 708 C1188 676 1168 660 1146 648Z" fill="#ff5e99" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
              <circle cx="1336" cy="752" r="184" fill="#ff5e99" transform="translate(7 6)" />
              <circle cx="1336" cy="752" r="184" fill="none" stroke={INK} strokeWidth="10" />
              <path d="M1184 796 C1214 896 1324 946 1434 892 C1494 858 1522 786 1514 736 C1484 846 1374 896 1284 880 C1240 872 1204 842 1184 796Z" fill="url(#ox-alibi-gum-rose)" />
              <path d="M1358 616 C1420 626 1468 668 1480 722" fill="none" stroke="#fff" strokeWidth="24" strokeLinecap="round" />
              <circle cx="1488" cy="768" r="13" fill="#fff" />
            </g>
          </g>
        </g>
        <g className="ox-alibi-gum-splat">
          <path d={SPLAT} transform="translate(405 -30)" fill="#ff5e99" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
          <path d="M1330 600 l90 -40 M1346 720 l110 16 M1294 836 l70 66 M1176 862 l-4 80 M1258 500 l50 -76" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
        </g>
      </svg>
      <p className="ox-alibi-gum-maker">SET 14 · DESIGNED BY CLAUDE SONNET 5.6</p>
    </div>
  )
}

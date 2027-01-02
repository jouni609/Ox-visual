export function PodiumOxArt({ id, nod }) {
  switch (id) {
    case 'ox-hide':
      return <HighlandChampionOx nod={nod} />
    case 'ox-stance':
      return <RodeoBrahmaOx nod={nod} />
    case 'ox-waymark':
      return <ChangtangYakOx nod={nod} />
    case 'exhibit-still-water':
      return <StillWaterBuffaloOx nod={nod} />
    case 'exhibit-taurine':
      return <TaurineBlueprintOx nod={nod} />
    case 'exhibit-taurus':
      return <TaurusPlanisphereOx nod={nod} />
    case 'shame-haven':
      return <HavenIglooOx nod={nod} />
    case 'shame-lantern':
      return <LanternToasterOx nod={nod} />
    case 'shame-mythos':
      return <MythosRabbitOx nod={nod} />
    default:
      return <HighlandChampionOx nod={nod} />
  }
}

function HighlandChampionOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <defs>
        <linearGradient id="s1-hide-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e87b44" />
          <stop offset="100%" stopColor="#a6431e" />
        </linearGradient>
        <linearGradient id="s1-hide-horn" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f5e6c8" />
          <stop offset="78%" stopColor="#e5cfa4" />
          <stop offset="100%" stopColor="#3c2618" />
        </linearGradient>
      </defs>
      <ellipse cx="122" cy="178" rx="68" ry="8" fill="rgba(0,0,0,0.34)" />
      <path d="M174 106 Q198 112 195 144 Q194 152 200 156" fill="none" stroke="#9e3f1b" strokeWidth="6" strokeLinecap="round" />
      <path d="M196 151 C206 154 208 166 196 168 C188 167 188 156 196 151 Z" fill="#6b2810" />
      <rect x="86" y="138" width="16" height="36" rx="6" fill="#8b3516" />
      <rect x="148" y="138" width="16" height="36" rx="6" fill="#8b3516" />
      <path d="M84 167 H104 V176 H84 Z M146 167 H166 V176 H146 Z" fill="#2d1c15" />
      <path
        d="M66 102 C66 72 94 64 134 66 C168 68 184 86 184 114 C184 136 168 148 152 146 L144 152 L132 145 L118 153 L104 146 L90 152 L76 142 C66 134 66 118 66 102 Z"
        fill="url(#s1-hide-coat)"
      />
      <rect x="74" y="140" width="18" height="36" rx="7" fill="#b84c23" />
      <rect x="158" y="140" width="18" height="36" rx="7" fill="#b84c23" />
      <path d="M72 169 H94 V178 H72 Z M156 169 H178 V178 H156 Z" fill="#251610" />
      <path d="M68 128 Q84 138 98 126 Q112 138 128 127 Q144 138 160 126 Q172 135 182 124" fill="none" stroke="#f59a62" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '81px 94px' }}>
        <path d="M58 76 C30 70 16 48 24 22 C31 44 45 55 68 60 Z" fill="url(#s1-hide-horn)" stroke="#4c2c18" strokeWidth="2" />
        <path d="M104 76 C132 70 146 48 138 22 C131 44 117 55 94 60 Z" fill="url(#s1-hide-horn)" stroke="#4c2c18" strokeWidth="2" />
        <ellipse cx="47" cy="83" rx="13" ry="7" transform="rotate(-18 47 83)" fill="#b84c23" />
        <ellipse cx="115" cy="83" rx="13" ry="7" transform="rotate(18 115 83)" fill="#b84c23" />
        <path d="M52 72 C52 54 110 54 110 72 L114 106 C114 126 48 126 48 106 Z" fill="#d96732" />
        <path d="M48 78 C58 58 104 58 114 78 L108 98 L96 86 L86 102 L76 86 L64 100 L54 88 Z" fill="#f38b4a" />
        <ellipse cx="81" cy="112" rx="28" ry="17" fill="#ffb8c9" />
        <ellipse cx="70" cy="110" rx="4.5" ry="6" transform="rotate(-18 70 110)" fill="#5c2835" />
        <ellipse cx="92" cy="110" rx="4.5" ry="6" transform="rotate(18 92 110)" fill="#5c2835" />
        <path d="M72 120 Q81 126 90 120" fill="none" stroke="#5c2835" strokeWidth="2.5" strokeLinecap="round" />
        <g transform="translate(103 69)">
          <ellipse cx="0" cy="-6" rx="2.6" ry="4.5" fill="#ffffff" />
          <ellipse cx="5.2" cy="-3" rx="2.6" ry="4.5" transform="rotate(60 5.2 -3)" fill="#ffffff" />
          <ellipse cx="5.2" cy="3" rx="2.6" ry="4.5" transform="rotate(120 5.2 3)" fill="#ffffff" />
          <ellipse cx="0" cy="6" rx="2.6" ry="4.5" fill="#ffffff" />
          <ellipse cx="-5.2" cy="3" rx="2.6" ry="4.5" transform="rotate(60 -5.2 3)" fill="#ffffff" />
          <ellipse cx="-5.2" cy="-3" rx="2.6" ry="4.5" transform="rotate(120 -5.2 -3)" fill="#ffffff" />
          <circle cx="0" cy="0" r="3.4" fill="#f5c23b" />
        </g>
      </g>
    </svg>
  )
}

function RodeoBrahmaOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <defs>
        <linearGradient id="s1-stance-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3c4456" />
          <stop offset="100%" stopColor="#1b202b" />
        </linearGradient>
      </defs>
      <circle cx="122" cy="95" r="68" fill="rgba(244, 196, 48, 0.14)" />
      <ellipse cx="118" cy="178" rx="60" ry="7" fill="rgba(0,0,0,0.38)" />
      <path d="M174 84 C194 74 202 90 190 104 C204 110 202 124 190 128" fill="none" stroke="#6f7c96" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M188 124 C198 128 197 139 187 139 C180 137 181 128 188 124 Z" fill="#f4c430" />
      <path d="M150 112 L182 140 L196 126" fill="none" stroke="#707d96" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 112 L182 140 L196 126" fill="none" stroke="#2c3342" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M192 121 L202 131" stroke="#efe3c6" strokeWidth="7" strokeLinecap="round" />
      <path d="M138 118 L156 154 L148 174" fill="none" stroke="#66738a" strokeWidth="15.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M138 118 L156 154 L148 174" fill="none" stroke="#252b38" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M142 174 H158" stroke="#efe3c6" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M66 106 C64 74 84 54 108 58 C122 60 128 74 148 76 C172 78 186 92 182 114 C178 132 154 138 132 134 C112 130 92 144 74 132 Z"
        fill="url(#s1-stance-body)"
        stroke="#7887a3"
        strokeWidth="2.2"
      />
      <path d="M142 76 L132 134" stroke="#d93829" strokeWidth="9" strokeLinecap="round" />
      <path d="M142 76 L132 134" stroke="#f4c430" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M84 128 L76 158 L64 173" fill="none" stroke="#6d7a92" strokeWidth="15.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M84 128 L76 158 L64 173" fill="none" stroke="#282f3d" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 130 L108 158 L104 174" fill="none" stroke="#5d6980" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 130 L108 158 L104 174" fill="none" stroke="#1f2531" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 174 H74 M98 175 H114" stroke="#efe3c6" strokeWidth="6" strokeLinecap="round" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '66px 96px' }}>
        <path d="M58 76 C36 66 28 46 42 28 C44 48 54 58 70 64 Z" fill="#efe2c2" stroke="#1e222a" strokeWidth="2" />
        <path d="M82 70 C94 54 98 38 86 24 C86 40 78 52 70 60 Z" fill="#d9caa6" stroke="#1e222a" strokeWidth="2" />
        <ellipse cx="76" cy="84" rx="11" ry="6" transform="rotate(24 76 84)" fill="#363e4f" />
        <path d="M44 82 C46 66 74 64 78 82 L70 116 C64 126 42 122 38 110 Z" fill="#2c3342" stroke="#7d8ca8" strokeWidth="1.8" />
        <path d="M36 106 C38 98 62 98 66 108 C66 120 40 124 36 106 Z" fill="#596275" />
        <circle cx="46" cy="110" r="2.8" fill="#10131a" />
        <circle cx="57" cy="111" r="2.8" fill="#10131a" />
        <circle cx="56" cy="88" r="3.4" fill="#f4c430" />
      </g>
    </svg>
  )
}

function ChangtangYakOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <defs>
        <linearGradient id="s1-yak-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c2a21" />
          <stop offset="100%" stopColor="#1b120e" />
        </linearGradient>
      </defs>
      <ellipse cx="122" cy="178" rx="68" ry="7" fill="rgba(0,0,0,0.36)" />
      <path d="M174 102 C202 104 214 124 206 150 C196 154 188 144 186 126" fill="#2c1e18" stroke="#6c5446" strokeWidth="1.5" />
      <rect x="86" y="144" width="15" height="32" rx="5" fill="#1e1510" />
      <rect x="148" y="144" width="15" height="32" rx="5" fill="#1e1510" />
      <path
        d="M62 110 C62 72 86 48 118 54 C138 58 148 70 166 74 C184 78 190 96 186 122 L182 152 L166 144 L152 156 L136 144 L120 156 L104 144 L88 156 L72 144 L62 150 Z"
        fill="url(#s1-yak-coat)"
        stroke="#786053"
        strokeWidth="1.8"
      />
      <path d="M74 68 C94 50 120 50 144 66 C132 72 112 72 96 78 C84 82 74 78 74 68 Z" fill="#eef5fa" opacity="0.92" />
      <rect x="74" y="144" width="16" height="33" rx="5" fill="#2d2019" />
      <rect x="158" y="144" width="16" height="33" rx="5" fill="#2d2019" />
      <path d="M72 172 H92 V178 H72 Z M156 172 H176 V178 H156 Z" fill="#cfd8e0" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '68px 94px' }}>
        <path d="M56 76 C30 68 18 42 32 18 C36 42 46 56 68 62 Z" fill="#dfd5c6" stroke="#362820" strokeWidth="2" />
        <path d="M84 70 C104 56 112 36 102 18 C98 38 88 52 72 60 Z" fill="#c6b9a6" stroke="#362820" strokeWidth="2" />
        <path d="M34 32 Q68 48 100 30" fill="none" stroke="#e2d9c8" strokeWidth="1.5" />
        <polygon points="44,36 53,39 50,49 41,46" fill="#2459a6" />
        <polygon points="56,40 65,42 63,52 54,50" fill="#f2f4f7" />
        <polygon points="68,42 77,42 77,52 68,52" fill="#c9302c" />
        <polygon points="80,40 89,37 91,47 82,50" fill="#2e8b57" />
        <polygon points="91,35 99,31 102,41 94,45" fill="#f2c230" />
        <path d="M42 84 C44 64 80 62 84 84 L78 122 C72 134 46 132 40 118 Z" fill="#2b1e17" stroke="#7b6355" strokeWidth="1.8" />
        <path d="M54 78 L64 78 L62 96 L56 96 Z" fill="#e6edf2" opacity="0.88" />
        <ellipse cx="56" cy="116" rx="18" ry="11" fill="#8b7d75" />
        <circle cx="49" cy="115" r="2.6" fill="#18120e" />
        <circle cx="62" cy="115" r="2.6" fill="#18120e" />
        <circle cx="52" cy="94" r="3" fill="#f2c230" />
      </g>
    </svg>
  )
}

function StillWaterBuffaloOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <defs>
        <radialGradient id="s1-pond-basin" cx="50%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#89ecef" />
          <stop offset="68%" stopColor="#3c9fc2" />
          <stop offset="100%" stopColor="#1b5d7a" />
        </radialGradient>
        <linearGradient id="s1-buff-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#527294" />
          <stop offset="100%" stopColor="#263b57" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="150" rx="108" ry="30" fill="url(#s1-pond-basin)" stroke="rgba(189, 250, 252, 0.45)" strokeWidth="1.6" />
      <ellipse cx="120" cy="148" rx="84" ry="17" fill="none" stroke="#d9ffff" strokeWidth="2" opacity="0.72" />
      <ellipse cx="120" cy="152" rx="60" ry="11" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.58" />
      <ellipse cx="48" cy="153" rx="20" ry="8" fill="#2c8f78" />
      <ellipse cx="192" cy="151" rx="22" ry="9" fill="#2c8f78" />
      <path d="M192 147 L183 132 L190 137 L192 126 L196 137 L203 132 Z" fill="#ff9cc2" />
      <path d="M64 132 C66 98 92 84 120 84 C148 84 174 98 176 132 Z" fill="#324c6b" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '120px 104px' }}>
        <path d="M90 88 C58 84 26 70 22 36 C32 54 58 62 96 66 Z" fill="#2d3b4d" stroke="#9ec0dc" strokeWidth="2" />
        <path d="M150 88 C182 84 214 70 218 36 C208 54 182 62 144 66 Z" fill="#2d3b4d" stroke="#9ec0dc" strokeWidth="2" />
        <path d="M40 54 L46 66 M56 62 L60 74 M72 68 L74 80 M200 54 L194 66 M184 62 L180 74 M168 68 L166 80" stroke="#7c9cb8" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="76" cy="96" rx="16" ry="7" transform="rotate(-14 76 96)" fill="#3b5675" />
        <ellipse cx="164" cy="96" rx="16" ry="7" transform="rotate(14 164 96)" fill="#3b5675" />
        <path d="M84 82 C84 62 156 62 156 82 L152 128 C148 144 92 144 88 128 Z" fill="url(#s1-buff-skin)" stroke="#92b9d8" strokeWidth="1.8" />
        <circle cx="101" cy="100" r="5" fill="#131f33" />
        <circle cx="139" cy="100" r="5" fill="#131f33" />
        <circle cx="101" cy="99" r="2.2" fill="#f5b841" />
        <circle cx="139" cy="99" r="2.2" fill="#f5b841" />
        <ellipse cx="120" cy="126" rx="28" ry="15" fill="#233752" stroke="#85adc9" strokeWidth="1.4" />
        <ellipse cx="108" cy="125" rx="4.5" ry="6" transform="rotate(-20 108 125)" fill="#0d1726" />
        <ellipse cx="132" cy="125" rx="4.5" ry="6" transform="rotate(20 132 125)" fill="#0d1726" />
      </g>
      <path d="M78 139 Q120 147 162 139" fill="none" stroke="#e1ffff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function TaurineBlueprintOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <rect x="20" y="18" width="200" height="158" rx="10" fill="#0b2545" stroke="#3898e8" strokeWidth="2" />
      <path
        d="M20 50 H220 M20 82 H220 M20 114 H220 M20 146 H220 M60 18 V176 M100 18 V176 M140 18 V176 M180 18 V176"
        stroke="rgba(56, 152, 232, 0.24)"
        strokeWidth="1"
      />
      <path d="M182 96 Q200 102 198 134" fill="none" stroke="#5cc0ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M198 134 L203 144 L193 144 Z" fill="#5cc0ff" />
      <path
        d="M72 98 C72 68 96 58 130 62 C164 66 184 82 184 108 C184 126 168 136 146 134 L94 134 C78 134 72 120 72 98 Z"
        fill="#133a69"
        stroke="#70ceff"
        strokeWidth="2.4"
      />
      <path d="M84 132 L80 149 L83 164 M98 134 L102 149 L99 164 M156 132 L150 148 L155 164 M170 132 L177 148 L173 164" fill="none" stroke="#70ceff" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="80" cy="149" r="3" fill="#0b2545" stroke="#f5a623" strokeWidth="1.5" />
      <circle cx="150" cy="148" r="3" fill="#0b2545" stroke="#f5a623" strokeWidth="1.5" />
      <path d="M77 166 H89 M94 166 H105 M149 166 H161 M168 166 H179" stroke="#f5a623" strokeWidth="4" strokeLinecap="round" />
      <path d="M98 70 L102 90 M108 68 L112 90 M118 68 L120 90 M128 70 L128 90 M138 72 L136 90 M148 76 L144 92" stroke="#eef8ff" strokeWidth="3" strokeLinecap="round" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '78px 82px' }}>
        <path d="M62 78 Q94 56 134 72" fill="none" stroke="#f5a623" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="98" cy="68" r="3.6" fill="#f5a623" />
        <circle cx="134" cy="72" r="3.6" fill="#f5a623" />
        <path d="M56 76 C36 66 30 46 42 30 C44 48 54 58 68 64 Z" fill="#dff3ff" stroke="#3898e8" strokeWidth="2" />
        <path d="M76 72 C88 58 90 42 80 30 C80 44 74 54 66 62 Z" fill="#9bd2f5" stroke="#3898e8" strokeWidth="2" />
        <path d="M40 82 C44 66 74 66 78 84 L70 116 C64 124 44 122 38 110 Z" fill="#164275" stroke="#70ceff" strokeWidth="2.2" />
        <circle cx="52" cy="92" r="3" fill="#f5a623" />
        <ellipse cx="48" cy="110" rx="11" ry="7" fill="#0b2545" stroke="#70ceff" strokeWidth="1.6" />
      </g>
      <text x="160" y="38" fill="#8bd6ff" fontSize="11" fontFamily="'DM Mono', monospace" fontWeight="500">T1–T6</text>
    </svg>
  )
}

function TaurusPlanisphereOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <defs>
        <radialGradient id="s1-taurus-sky" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#20457a" />
          <stop offset="100%" stopColor="#0b1d38" />
        </radialGradient>
        <linearGradient id="s1-taurus-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#efe3c6" stopOpacity="0.98" />
          <stop offset="56%" stopColor="#efe3c6" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#efe3c6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="98" r="78" fill="url(#s1-taurus-sky)" stroke="#f2bd45" strokeWidth="2.5" />
      <circle cx="120" cy="98" r="68" fill="none" stroke="rgba(242, 189, 69, 0.35)" strokeWidth="1.2" strokeDasharray="4 5" />
      <circle cx="62" cy="54" r="2" fill="#f1e6c8" />
      <circle cx="176" cy="52" r="2.2" fill="#f2bd45" />
      <circle cx="182" cy="126" r="1.8" fill="#f1e6c8" />
      <circle cx="54" cy="130" r="1.6" fill="#f1e6c8" />
      <path d="M56 102 L82 94 L112 106 L154 88" fill="none" stroke="rgba(242, 189, 69, 0.45)" strokeWidth="1.3" strokeDasharray="3 4" />
      <path d="M84 114 C86 78 118 66 156 74 C174 78 186 96 178 118 C166 134 136 138 106 132 Z" fill="url(#s1-taurus-fade)" />
      <path d="M98 124 L76 146 L94 156" fill="none" stroke="#efe3c6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M118 126 L106 152 L124 158" fill="none" stroke="#d9c69f" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M90 156 H102 M120 158 H132" stroke="#f2bd45" strokeWidth="5" strokeLinecap="round" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '88px 98px' }}>
        <path d="M74 82 C44 74 32 48 48 24 C50 48 64 60 88 68 Z" fill="#f2bd45" stroke="#0e2444" strokeWidth="2" />
        <path d="M104 74 C124 58 130 38 116 20 C114 40 104 54 90 64 Z" fill="#df9f2b" stroke="#0e2444" strokeWidth="2" />
        <ellipse cx="96" cy="86" rx="11" ry="5.5" transform="rotate(20 96 86)" fill="#d6c29a" />
        <path d="M58 88 C62 70 96 70 100 88 L90 122 C84 132 62 128 56 116 Z" fill="#efe3c6" stroke="#bfa97e" strokeWidth="1.6" />
        <path d="M62 88 Q74 84 86 92" fill="none" stroke="#bfa97e" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="68" cy="116" rx="14" ry="9" fill="#bfa97e" />
        <circle cx="62" cy="115" r="2.3" fill="#0e2444" />
        <circle cx="74" cy="115" r="2.3" fill="#0e2444" />
        <circle cx="78" cy="96" r="4.6" fill="#ea7f68" />
        <circle cx="78" cy="96" r="2" fill="#fff6d6" />
      </g>
    </svg>
  )
}

function HavenIglooOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <ellipse cx="120" cy="177" rx="76" ry="7" fill="rgba(0,0,0,0.34)" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '120px 140px' }}>
        <path d="M44 174 C48 76 192 76 196 174 Z" fill="#182742" stroke="#627eb0" strokeWidth="2.2" />
        <path d="M74 174 C76 146 96 146 98 174 M142 174 C144 146 164 146 166 174" fill="none" stroke="#2c436b" strokeWidth="2" />
        <polygon points="56,64 78,86 44,90" fill="#d4bf92" stroke="#182742" strokeWidth="1.5" />
        <polygon points="88,52 108,76 76,78" fill="#bfa878" stroke="#182742" strokeWidth="1.5" />
        <polygon points="118,122 128,136 108,136" fill="#0b111d" stroke="#536d99" strokeWidth="1.2" />
        <path d="M138 112 H172 M144 122 H168" stroke="#5c76a3" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
      </g>
    </svg>
  )
}

function LanternToasterOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <ellipse cx="120" cy="177" rx="64" ry="7" fill="rgba(0,0,0,0.34)" />
      <line x1="74" y1="142" x2="74" y2="176" stroke="#b993d6" strokeWidth="4" strokeLinecap="round" />
      <line x1="100" y1="142" x2="100" y2="176" stroke="#9e78bd" strokeWidth="4" strokeLinecap="round" />
      <line x1="142" y1="142" x2="142" y2="176" stroke="#9e78bd" strokeWidth="4" strokeLinecap="round" />
      <line x1="166" y1="142" x2="166" y2="176" stroke="#b993d6" strokeWidth="4" strokeLinecap="round" />
      <path d="M178 106 Q198 102 194 124 Q190 134 202 136" fill="none" stroke="#b993d6" strokeWidth="3" strokeLinecap="round" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '118px 118px' }}>
        <path d="M98 76 C102 52 138 52 142 76 Z" fill="#774799" stroke="#caa7e6" strokeWidth="1.8" />
        <path d="M58 142 V92 C58 68 182 68 182 92 V142 Z" fill="#4f2c69" stroke="#c39de0" strokeWidth="2.2" />
        <path d="M50 104 Q32 98 42 86 M50 118 Q30 118 40 108" fill="none" stroke="#f0d78c" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="76" cy="64" rx="8" ry="18" transform="rotate(-14 76 64)" fill="#8c58b3" stroke="#d5b8ed" strokeWidth="1.6" />
        <circle cx="78" cy="102" r="4" fill="#f0d78c" />
        <rect x="134" y="96" width="24" height="6" rx="3" fill="#2c163d" />
      </g>
    </svg>
  )
}

function MythosRabbitOx({ nod }) {
  return (
    <svg viewBox="0 0 240 190" className="s1-ox-svg" aria-hidden="true">
      <ellipse cx="122" cy="177" rx="64" ry="7" fill="rgba(0,0,0,0.34)" />
      <rect x="86" y="138" width="10" height="38" rx="4" fill="#262838" stroke="#62698a" strokeWidth="1.4" />
      <rect x="108" y="138" width="10" height="38" rx="4" fill="#1e202e" stroke="#62698a" strokeWidth="1.4" />
      <rect x="148" y="138" width="10" height="38" rx="4" fill="#1e202e" stroke="#62698a" strokeWidth="1.4" />
      <rect x="166" y="138" width="10" height="38" rx="4" fill="#262838" stroke="#62698a" strokeWidth="1.4" />
      <path d="M180 112 Q200 118 196 146" fill="none" stroke="#62698a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="132" cy="116" rx="54" ry="30" fill="#212333" stroke="#6a7194" strokeWidth="2" />
      <g className={nod ? 's1-nod' : ''} style={{ transformOrigin: '76px 104px' }}>
        <ellipse cx="64" cy="48" rx="10" ry="28" transform="rotate(-14 64 48)" fill="#e6b85c" stroke="#423215" strokeWidth="2" />
        <ellipse cx="88" cy="48" rx="10" ry="28" transform="rotate(14 88 48)" fill="#e6b85c" stroke="#423215" strokeWidth="2" />
        <circle cx="76" cy="54" r="10" fill="#f5d57a" opacity="0.88" />
        <ellipse cx="76" cy="100" rx="28" ry="24" fill="#282b3d" stroke="#757da3" strokeWidth="2" />
        <polygon points="76,84 82,94 70,94" fill="#e6b85c" opacity="0.8" />
        <circle cx="66" cy="100" r="2.8" fill="#f4f2ee" />
        <circle cx="86" cy="100" r="2.8" fill="#f4f2ee" />
        <ellipse cx="76" cy="113" rx="10" ry="6" fill="#4f546e" />
      </g>
    </svg>
  )
}

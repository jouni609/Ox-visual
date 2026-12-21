import './copper.css'

function copper() {
  let seed = 92
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const inks = ['#713429','#bd6036','#ec9553','#ffcf85','#ffe8b5']
  const dark = '#170f14'
  const out = []
  const pen = (d, fill, stroke='none', width=1) => {
    out.push(<path key={out.length} d={d} fill={fill} stroke={stroke} strokeWidth={width}/>)
  }
  function locks(n, a, b, strength=1, weight=1.5, fringe=n>80 ? 54 : 10) {
    for(let i=0;i<n;i++) {
      const t = (i+rand())/n
      const curl = (rand()-.5)*38
      const q = a.map((v, k) => {
        const base = v + (b[k] - v) * t + rand() * 5
        const bend = k === 2 ? curl : k === 4 ? -curl : 0
        return Math.round(base + bend + (k > 5 && fringe ? rand() * fringe : 0))
      })
      const j = Math.floor(Math.min(4,rand()*3.8*strength))
      pen('M'+q.slice(0,2)+'C'+q.slice(2), 'none',rand()<.22?dark:inks[j], (.45+rand()*weight).toFixed(2))
    }
  }
  pen('M201 258Q95 234 154 126Q147 213 259 187Z',dark,inks[2],3)
  pen('M151 146Q147 203 205 201L183 225Q140 208 151 146',inks[1])
  pen('M154 126Q124 202 186 219Q125 211 154 126',inks[3])
  pen('M62 485L115 396Q94 314 167 237Q208 136 355 167C488 -10 641 5 743 114L911 291L842 316L814 391L732 404L741 431L652 439L636 500L569 484L530 553L494 518L445 590L421 528L371 561L350 515L262 638L225 560Q182 581 113 565L78 548L49 521Z',dark,inks[1],3)
  locks(210,[331,207,530,-79,686,50,912,281],[397,296,530,51,588,431,750,411],1.18,2)
  locks(125,[384,209,563,65,557,356,825,361],[373,341,506,320,558,471,638,486],.76)
  locks(72,[496,137,608,104,660,291,794,257],[512,166,605,168,597,300,770,323],.96,1.5,41)
  locks(135,[305,196,573,159,447,441,633,460],[272,285,520,292,339,466,442,575],.82,2)
  locks(75,[336,266,442,268,389,519,518,532],[302,309,473,361,301,399,358,535],.95)
  locks(138,[149,493,263,495,177,554,240,629],[323,365,254,456,380,530,280,621],.98)
  locks(89,[239,412,257,566,334,430,330,549],[333,316,291,397,420,427,391,521],.83)
  pen('M165 427Q78 385 131 282Q142 185 265 156Q372 121 411 228L334 342L281 410Z',dark)
  locks(102,[365,161,179,128,136,188,115,346],[342,219,207,188,127,392,155,402],1.26,1.5,44)
  locks(125,[344,177,416,288,207,223,99,357],[386,232,374,382,236,237,196,405],.94)
  locks(48,[169,242,126,259,92,371,125,381],[207,236,144,335,189,365,124,413],.67)
  locks(42,[294,279,324,374,243,430,240,468],[338,286,395,327,317,445,297,451],.69)
  locks(36,[332,162,200,130,165,227,150,260],[335,200,231,202,195,265,131,299],.93,1.1,29)
  pen('M370 262Q442 214 520 259Q459 333 366 285Z',dark,inks[2],3)
  locks(28,[387,265,430,235,477,250,493,257],[386,265,441,277,443,297,483,252],.85)
  pen('M302 298C248 232 413 247 401 78C458 191 419 311 302 298Z',dark,inks[3],3)
  locks(70,[307,280,286,232,422,238,398,83],[304,285,391,327,481,179,397,91],1.22,1,0)
  pen('M296 289Q403 267 402 94Q407 247 296 289',inks[4])
  pen('M292 284C317 324 459 281 403 80', 'none', dark, 6)
  pen('M296 289C333 320 454 271 403 80', 'none', inks[3], 2)
  pen('M181 377Q215 321 287 353Q236 348 208 396Z',dark)
  pen('M188 376Q222 322 272 349Q222 342 188 376M201 380Q234 347 252 366Q224 394 201 380',inks[3])
  pen('M212 372Q233 360 242 371Q226 381 212 372',dark)
  pen('M216 368l9 -2l-4 6Z',inks[4])
  locks(24,[205,399,233,398,272,385,276,361],[202,403,205,410,262,401,267,381],.8,1)
  pen('M124 384Q148 395 181 388L166 448Q239 471 211 522L178 542L91 557L50 522L60 481Z',dark)
  locks(52,[133,391,66,485,84,451,56,475],[162,412,165,453,159,418,164,459],.98)
  pen('M54 490Q127 417 185 470L185 513L75 538Z',dark)
  pen('M59 486Q129 414 195 477Q137 438 59 486M46 497L63 530Q127 551 195 522Q147 553 67 539M79 552Q152 563 193 539Q160 567 79 552',inks[2])
  pen('M90 505Q120 449 160 476Q131 466 113 508L145 492Z',inks[3])
  pen('M64 479Q82 455 111 451L78 465Z',inks[4])
  return out
}

const coat = copper()

export default function Copper() {
  return (
    <main className="th-ox-telltale-copper">
      <svg aria-hidden="true" className="ox-telltale-plains" viewBox="0 0 1440 900" preserveAspectRatio="none">
        {Array.from({ length: 44 }, (_,i) => {
        const x = (i*227)%1490
        const h = (x>490 && x<1060 ? 20 : 80)+Math.max(0,Math.abs(x-719)-155)*(.17+.49*(i%7)/6)
        return <g key={i} transform={`translate(${x} 930) scale(${h/290}) rotate(${(i%8)*3-22})`} stroke={i%4?'#6c422c':'#d18a51'} strokeWidth="1.25" fill="none">
          <path d="M0 0Q-16 -179 33 -278M-2 -34Q33 -156 91 -165Q46 -152 -2 -34M2 -96Q0 -171 -29 -206Q-5 -161 2 -96"/>
          {Array.from({ length: 9 }, (_,j) => <path key={j} transform={`translate(${14+j*2.7} ${-232-j*6}) rotate(23)`} d="M0 0Q-11 -7 -12 -32ZM0 0Q12 -11 8 -34Z" />)}
        </g>
        })}
      </svg>
      <svg aria-hidden="true" className="ox-telltale-inlay" viewBox="0 0 980 704">
        <defs>
          <linearGradient id="ox-telltale-gold">
            <stop stopColor="#fce4a7" stopOpacity="0"/>
            <stop offset=".48" stopColor="#ffe7bc" stopOpacity=".73"/>
            <stop offset="1" stopColor="#ffd898" stopOpacity="0"/>
          </linearGradient>
          <mask id="ox-telltale-polish">
            <use href="#ox-telltale-metal"/>
          </mask>
        </defs>
        <g id="ox-telltale-metal">{coat}</g>
        <g mask="url(#ox-telltale-polish)">
          <path className="ox-telltale-shine" d="M-430 0H-95L-330 710H-665Z" fill="url(#ox-telltale-gold)"/>
        </g>
      </svg>
      <header className="ox-telltale-etch">
        <h1>Copperhead</h1>
        <small>SET 12 · DESIGNED BY GPT 6.3 ASTRA</small>
      </header>
    </main>
  )
}

import './windproof.css'

function Rosette({ x, y, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[0, 90, 180, 270].map(angle =>
        <path key={angle} transform={`rotate(${angle})`} d="M-5 -43H5V-33H14V-23H6V-12H-6V-23H-14V-33H-5ZM16 -16V-29H30V-16Z"/>
      )}
      <path d="M-8 -8H8V8H-8Z" fill="var(--gold)"/>
    </g>
  )
}

function LoomBorder() {
  return (
    <svg className="ox-afterimage-brocade" aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="ox-afterimage-knot" width="112" height="62" patternUnits="userSpaceOnUse">
          <path fill="var(--indigo)" d="M0 0H112V62H0Z"/>
          <path fill="var(--brick)" d="M0 6H112V56H0Z"/>
          <path fill="var(--oat)" d="M0 25H19V18H28V11H46V18H35V25H26V37H35V44H46V51H28V44H19V37H0ZM112 25H93V18H84V11H66V18H77V25H86V37H77V44H66V51H84V44H93V37H112Z"/>
          <path fill="var(--gold)" d="M48 20H64V26H72V36H64V42H48V36H40V26H48Z"/>
        </pattern>
      </defs>
      <rect width="100%" height="62" fill="url(#ox-afterimage-knot)"/>
      <rect y="100%" transform="translate(0 -62)" width="100%" height="62" fill="url(#ox-afterimage-knot)"/>
    </svg>
  )
}

function Yak() {
  return (
    <svg className="ox-afterimage-yak" viewBox="0 0 1200 520" aria-hidden="true">
      <defs>
        <pattern id="ox-afterimage-chevron" width="54" height="32" patternUnits="userSpaceOnUse">
          <path fill="var(--blue)" d="M0 0H9V8H18V16H27V8H36V0H45V16H36V24H27V32H18V24H9V16H0Z"/>
        </pattern>
      </defs>
      <g fill="var(--brick)">
        <Rosette x={126} y={112}/><Rosette x={1080} y={416} size={.85}/>
        <Rosette x={361} y={52} size={.54}/><Rosette x={979} y={60} size={.67}/>
        <Rosette x={30} y={228} size={.38}/>
      </g>
      <path fill="var(--gold)" d="M4 297H28V277H43V260H64V280H84V301H4ZM895 474H928V453H946V430H981V453H1000V475H1027V496H895Z"/>
      <path fill="var(--blue)" d="M323 378H418V410H380V451H396V475H342V455H330ZM647 346H727V411H703V451H723V475H634V443H620Z"/>
      <path fill="var(--indigo)" d="M222 331H299V417H266V465H290V495H209V479H221ZM711 373H809V413H783V462H811V492H740V475H725Z"/>
      <path fill="var(--brick)" d="M204 499H417V507H204ZM638 499H823V507H638Z"/>
      <path fill="var(--indigo)" d="M229 180H176V198H148V222H121V263H106V300H90V345H80V377H65V414H46V440H103V424H135V402H159V374H179V333H207V271H220Z"/>
      <path fill="var(--indigo)" d="M166 398H178V351H193V216H207V181H222V161H247V146H285V133H441V144H520V131H556V111H586V88H618V72H656V55H730V69H765V83H795V102H822V128H851V152H900V138H970V151H1012V184H1034V225H1055V246H1084V267H1100V313H1082V335H1041V350H988V339H957V358H938V387H916V413H892V429H837V414H805V401H701V415H416V407H335V397Z"/>
      <path fill="var(--indigo)" d="M974 159H1028V145H1065V129H1086V107H1100V76H1112V28H1124V47H1138V116H1126V156H1112V178H1094V203H1061V218H1003ZM927 203H867V187H834V168H814V126H824V151H850V166H897Z"/>
      <path fill="var(--blue)" d="M214 232V194H232V172H267V161H430V171H510V188H540V218H498V199H349V187H295V202H251V232ZM527 157H567V133H599V115H632V89H663V78H720V90H750V114H776V139H800V165H778V148H740V131H700V116H650V136H624V157H592V180H554Z"/>
      <path fill="url(#ox-afterimage-chevron)" d="M252 256V221H506V238H547V211H581V192H611V177H655V157H733V183H762V200H798V228H822V304H767V279H720V264H661V280H604V303H350V281H292V256Z"/>
      <path fill="var(--brick)" d="M283 247H329V262H369V276H547V259H600V240H629V224H684V211H725V225H760V242H794V263H751V248H712V233H671V244H642V263H610V279H567V299H357V283H321V269H283Z"/>
      <path fill="var(--gold)" d="M373 233H393V252H373ZM427 233H447V252H427ZM481 233H501V252H481ZM672 176H692V195H672Z"/>
      <path fill="var(--blue)" d="M131 289H146V257H161V322H147V362H130V389H103V407H88V382H106V354H120V319H131ZM833 274H858V306H877V340H894V378H863V347H849V318H833Z"/>
      <g className="ox-afterimage-fringe">
        {Array.from({ length: 31 }, (_, i) =>
          <g key={i} transform={`translate(${173 + i * 22} ${380 + Math.round(14 * Math.sin(i * 2.2) + 10 * Math.sin(i * .6))})`}>
            <path fill="var(--indigo)" d="M0 -40H24V22H16V51H4V64H-8V28H0Z"/>
            <path fill={i % 5 === 2 ? 'var(--brick)' : 'var(--blue)'} d="M9 -43H16V-3H9V17H2V-10H9Z"/>
          </g>
        )}
      </g>
      <path fill="var(--indigo)" d="M955 147H929V130H905V109H882V81H866V53H852V12H840V27H829V96H840V126H850V152H871V183H890V199H925V217H957Z"/>
      <path fill="var(--brick)" d="M847 58H856V95H872V122H893V144H919V158H941V171H902V158H880V142H863V123H847ZM1029 171H1062V157H1084V142H1099V117H1115V148H1099V174H1071V191H1030ZM912 217H861V206H830V221H843V235H856V245H899V235H912Z"/>
      <path fill="var(--blue)" d="M940 182H997V205H1014V227H994V217H963V205H940ZM932 273H974V289H994V306H955V291H932ZM898 262H918V288H932V313H916V336H903V307H890Z"/>
      <path fill="var(--oat)" d="M955 232H995V248H982V258H955Z"/>
      <path fill="var(--indigo)" d="M970 238H986V249H970Z"/>
      <path fill="var(--brick)" d="M1013 290H1032V274H1084V282H1090V307H1078V318H1027V307H1013Z"/>
      <path fill="var(--indigo)" d="M1059 284H1079V298H1059Z"/>
      <path fill="var(--oat)" d="M1026 329H1070V335H1026Z"/>
      <g fill="var(--brick)">
        <path d="M30 475H104V461H122V448H138V461H152V475H182V489H30ZM1112 362H1140V346H1156V367H1180V380H1112Z"/>
      </g>
    </svg>
  )
}

export default function Windproof() {
  return (
    <article className="th-ox-afterimage-wind">
      <LoomBorder/>
      <section className="ox-afterimage-throw">
        <h1>Windproof</h1>
        <Yak/>
        <p>Long hair for the mountain wind.<br/>Soft down for the cold beneath.</p>
        <span>SET 5 · DESIGNED BY GPT 6.3 ASTRA</span>
      </section>
    </article>
  )
}

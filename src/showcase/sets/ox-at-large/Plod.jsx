import './plod.css'

const C = 'ox-at-large-plod'
const FRAMES = 10
const RADIUS = 1000
const PLANTS = 21
const BIRDS = 19
const STRIDE = (2 * Math.PI * RADIUS * (360 / FRAMES - 720 / PLANTS) * FRAMES) / 360
const DUTY = 0.64
const REACH = STRIDE * DUTY

const n1 = (v) => Math.round(v * 10) / 10
const rad = (deg) => (deg * Math.PI) / 180
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => t * t * (3 - 2 * t)
const drop = (x) => RADIUS - Math.sqrt(RADIUS * RADIUS - x * x)

function turn([x, y], a, [cx, cy] = [0, 0]) {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]
}

function curve(points, closed = true) {
  const n = points.length
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))])
  let d = `M${n1(points[0][0])} ${n1(points[0][1])}`
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const a = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const b = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${n1(a[0])} ${n1(a[1])} ${n1(b[0])} ${n1(b[1])} ${n1(p2[0])} ${n1(p2[1])}`
  }
  return closed ? `${d}Z` : d
}

function trace(points, steps) {
  const at = (i) => points[Math.max(0, Math.min(points.length - 1, i))]
  const out = []
  for (let i = 0; i < points.length - 1; i++) {
    const q = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let s = 0; s < steps; s++) {
      const t = s / steps
      out.push(
        q[1].map(
          (_, j) =>
            0.5 *
            (2 * q[1][j] +
              (q[2][j] - q[0][j]) * t +
              (2 * q[0][j] - 5 * q[1][j] + 4 * q[2][j] - q[3][j]) * t * t +
              (3 * q[1][j] - q[0][j] - 3 * q[2][j] + q[3][j]) * t * t * t),
        ),
      )
    }
  }
  return [...out, points[points.length - 1]]
}

function edges(spine) {
  const left = []
  const right = []
  spine.forEach(([x, y, w], i) => {
    const a = spine[Math.max(0, i - 1)]
    const b = spine[Math.min(spine.length - 1, i + 1)]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const nx = (-(b[1] - a[1]) / l) * (w / 2)
    const ny = ((b[0] - a[0]) / l) * (w / 2)
    left.push([x + nx, y + ny])
    right.push([x - nx, y - ny])
  })
  return [left, right]
}

function ribbon(joints, steps = 5) {
  const [left, right] = edges(trace(joints, steps))
  const cap = (list) => list.map((p, i) => (i === 0 || i === list.length - 1 ? [...p, 1] : p))
  return { left, right, d: curve([...cap(left), ...cap(right.reverse())]), back: right }
}

function nib(points, width = 5) {
  const spine = trace(
    points.map(([x, y], i) => [x, y, i === 0 || i === points.length - 1 ? 0.8 : width]),
    4,
  )
  const [left, right] = edges(spine)
  return curve([...left, ...right.reverse()])
}

function stride(phase, lift) {
  const p = ((phase % 1) + 1) % 1
  if (p < DUTY) {
    const u = p / DUTY
    return { x: REACH / 2 - REACH * u, y: 0, a: u > 0.78 ? ((u - 0.78) / 0.22) * 24 : 0 }
  }
  const u = (p - DUTY) / (1 - DUTY)
  return {
    x: -REACH / 2 + REACH * ease(u),
    y: lift * Math.sin(Math.PI * u) ** 0.85,
    a: u < 0.45 ? mix(24, 66, u / 0.45) : mix(66, -10, (u - 0.45) / 0.55),
  }
}

function joint(a, f, upper, lower, side) {
  const reach = Math.hypot(f[0] - a[0], f[1] - a[1])
  const k = Math.max(1, reach / (upper + lower - 1))
  const cosine = ((upper * k) ** 2 + reach ** 2 - (lower * k) ** 2) / (2 * upper * k * reach)
  const angle = Math.atan2(f[1] - a[1], f[0] - a[0]) + side * Math.acos(Math.max(-1, Math.min(1, cosine)))
  return [a[0] + Math.cos(angle) * upper * k, a[1] + Math.sin(angle) * upper * k]
}

function limb(hind, phase) {
  const f = stride(phase, hind ? 30 : 42)
  const x = (hind ? -186 : 150) + f.x
  const toe = [x + 20, drop(x) - f.y]
  const a = rad(f.a) + Math.asin(x / RADIUS)
  const place = (p) => {
    const q = turn(p, a)
    return p[2] ? [toe[0] + q[0], toe[1] + q[1], 1] : [toe[0] + q[0], toe[1] + q[1]]
  }
  const fet = place([-26, -42])
  const cor = place([-12, -23])
  let spine
  if (hind) {
    const stifle = [-126 + 0.36 * f.x, -190 - f.y * 0.25]
    const hock = joint(stifle, fet, 108, 86, 1)
    spine = [
      [-182 + f.x * 0.08, -266, 160],
      [mix(-176, stifle[0], 0.75), mix(-262, stifle[1], 0.7), 148],
      [stifle[0] - 14, stifle[1] + 12, 104],
      [mix(stifle[0], hock[0], 0.62), mix(stifle[1], hock[1], 0.62), 63],
      [...hock, 49],
      [mix(hock[0], fet[0], 0.5), mix(hock[1], fet[1], 0.5), 35],
      [...fet, 38],
      [...cor, 36],
    ]
  } else {
    const elbow = [130 + 0.44 * f.x, -184 - f.y * 0.22]
    const knee = joint(elbow, fet, 98, 64, -1)
    spine = [
      [158 + f.x * 0.06, -280, 104],
      [mix(158, elbow[0], 0.7), mix(-280, elbow[1], 0.7), 100],
      [elbow[0] + 2, elbow[1] + 6, 78],
      [mix(elbow[0], knee[0], 0.6), mix(elbow[1], knee[1], 0.6), 56],
      [...knee, 47],
      [mix(knee[0], fet[0], 0.5), mix(knee[1], fet[1], 0.5), 33],
      [...fet, 38],
      [...cor, 36],
    ]
  }
  const body = ribbon(spine)
  const keep = (list, from) => list.slice(Math.floor(list.length * from)).filter((_, i, l) => i % 2 === 0 || i === l.length - 1)
  return {
    skin: body.d,
    hoof: curve([[-37, -15, 1], [-16, -30], [7, -24, 1], [19, 0, 1], [-32, 1, 1]].map(place)),
    cleft: `M${place([-4, -20]).slice(0, 2).map(n1).join(' ')}L${place([-2, 0]).slice(0, 2).map(n1).join(' ')}`,
    claw: curve([[-38, -46], [-45, -37], [-37, -32]].map(place)),
    lines: [nib(keep(body.left, hind ? 0.34 : 0.24), 5.6), nib(keep(body.back.slice().reverse(), hind ? 0.4 : 0.3), 5.6)],
  }
}

function horn(points, widths) {
  const spine = trace(points.map(([x, y], k) => [x, y, widths[k]]), 5)
  const outline = (list) => {
    const [left, right] = edges(list)
    return curve([[...left[0], 1], ...left.slice(1), ...right.reverse().slice(0, -1), [...right[right.length - 1], 1]])
  }
  return { d: outline(spine), tip: outline(spine.slice(-11)) }
}

function pose(i) {
  const p = i / FRAMES
  const t = p * Math.PI * 2
  const bob = 4 * Math.sin(2 * t + 0.6)
  const nod = rad(3.6 * Math.sin(2 * t - 0.4))
  const quiver = (x, y) => 1.5 * Math.sin(i * 7.3 + x * 0.071 + y * 0.053)
  const shift = ([x, y, corner]) => {
    const q = [x + quiver(x, y), y + bob + quiver(y, x)]
    return corner ? [...q, 1] : q
  }
  const H = (list) => list.map((q) => shift(q[2] ? [...turn(q, nod, [190, -300]), 1] : turn(q, nod, [190, -300])))
  const W = (list) => list.map(shift)
  const s = 20 * Math.sin(t + 1)
  const ring = 9 * Math.sin(2 * t + 1.9)
  return {
    trunk: curve([
      ...H([[264, -402], [238, -392]]),
      ...W([[200, -374], [156, -360], [108, -350], [40, -330], [-60, -322], [-146, -336], [-206, -332], [-242, -304], [-256, -258], [-250, -206], [-228, -172], [-166, -154], [-112, -156], [-40, -128], [50, -118], [120, -124], [172, -132], [206, -140], [230, -164], [246, -206]]),
      ...H([[266, -250], [270, -292]]),
    ]),
    shade: curve(W([[-112, -155], [-40, -126], [50, -116], [120, -122], [172, -130], [208, -139], [232, -164], [246, -206], [226, -214], [186, -186], [120, -172], [40, -168], [-40, -176], [-96, -184]])),
    cape: curve(W([[214, -366], [172, -362], [136, -338], [116, -294], [124, -246], [150, -216], [188, -202], [224, -214], [246, -250], [252, -300], [240, -346]])),
    rump: curve(W([[-150, -332], [-202, -328], [-236, -302], [-250, -256], [-244, -212], [-224, -206], [-210, -238], [-202, -276], [-180, -306]])),
    folds: [W([[236, -300], [230, -256], [238, -214], [226, -176]]), W([[190, -316], [182, -268], [188, -224]]), W([[118, -330], [98, -290], [102, -244], [124, -214]]), W([[-128, -306], [-146, -268], [-136, -226], [-112, -196]])],
    ribs: [W([[40, -280], [28, -236], [40, -196]]), W([[0, -278], [-12, -236], [0, -194]]), W([[-40, -280], [-52, -240], [-42, -202]])],
    hatch: Array.from({ length: 19 }, (_, k) => {
      const x = -96 + k * 15.4
      const sag = x < 50 ? 36 * ((x - 50) / 162) ** 2 : 13 * ((x - 50) / 122) ** 2
      const long = 20 + 11 * Math.abs(Math.sin(k * 2.1))
      return `M${n1(x)} ${n1(-127 - sag + bob)}l${n1(long * 0.62)} ${n1(-long)}`
    }).join(''),
    head: curve(H([[262, -406], [300, -400], [331, -380], [357, -344], [380, -308], [403, -285], [421, -262], [425, -237], [414, -212], [390, -200], [360, -199], [334, -211], [308, -233], [282, -258], [262, -288], [250, -328], [248, -374]])),
    cheek: curve(H([[254, -330], [262, -288], [282, -258], [308, -233], [334, -211, 1], [332, -238], [308, -264], [292, -298], [286, -332, 1]])),
    blaze: curve(H([[376, -313], [403, -285], [421, -262], [425, -237], [414, -212], [390, -200], [360, -199], [340, -208, 1], [343, -240], [356, -278]])),
    nose: curve(H([[391, -297], [408, -280], [423, -260], [425, -237], [413, -224], [393, -228], [380, -245], [379, -273]])),
    nostril: curve(H([[400, -268], [413, -264], [415, -250], [405, -246], [398, -255]])),
    mouth: nib(H([[414, -221], [391, -222], [368, -218], [352, -208]]), 4.6),
    patch: curve(H([[302, -352], [318, -368], [340, -360], [346, -342], [328, -332], [308, -336]])),
    eye: curve(H([[311, -347], [323, -358], [338, -349], [327, -340]])),
    glint: H([[320, -351]])[0],
    poll: curve(H([[249, -388], [255, -407], [274, -417], [297, -413], [312, -398], [320, -381], [304, -383], [294, -367], [282, -380], [268, -366], [259, -380]])),
    tuft: [H([[268, -410], [272, -394], [270, -378]]), H([[286, -411], [292, -396], [292, -380]])],
    ear: curve(H([[262, -376, 1], [232, -402], [190, -406], [160, -388, 1], [186, -366], [232, -358]])),
    inner: curve(H([[248, -378], [222, -394], [186, -394], [172, -387, 1], [196, -376], [226, -368]])),
    far: horn(H([[284, -392], [324, -414], [351, -446], [351, -484], [337, -512], [343, -540]]), [33, 32, 28, 21, 13, 1.6]),
    near: horn(H([[267, -398], [238, -415], [215, -447], [217, -486], [235, -514], [233, -543]]), [35, 34, 30, 22, 14, 1.6]),
    rings: [H([[233, -432], [246, -404]]), H([[219, -446], [236, -422]]), H([[311, -424], [318, -398]]), H([[330, -432], [340, -408]])].map(([a, b]) => `M${a.map(n1).join(' ')}L${b.map(n1).join(' ')}`),
    tail: ribbon(W([[-206, -316], [-246, -318], [-274, -282], [-282 + s * 0.2, -220], [-278 + s * 0.7, -160], [-276 + s, -118]]).map((q, k) => [q[0], q[1], [30, 24, 17, 14, 12, 11][k]])),
    brush: curve(W([[-284 + s, -128], [-302 + s * 1.1, -92], [-296 + s * 1.3, -46], [-280 + s * 1.5, -20, 1], [-266 + s * 1.2, -56], [-264 + s, -100], [-270 + s, -128]])),
    strap: ribbon(W([[170, -366], [212, -318], [238, -254], [237, -190]]).map((q) => [q[0], q[1], 21])),
    bell: `translate(${n1(238)} ${n1(-186 + bob)}) rotate(${n1(ring)})`,
    nearHind: limb(true, p),
    nearFore: limb(false, p + 0.75),
    farHind: limb(true, p + 0.5),
    farFore: limb(false, p + 0.25),
  }
}

const POSES = Array.from({ length: FRAMES }, (_, i) => pose(i))

function Leg({ parts, far }) {
  return (
    <g>
      <path d={parts.skin} className={far ? `${C}-umber` : `${C}-fawn`} />
      {parts.lines.map((d) => (
        <path key={d} d={d} className={`${C}-ink`} />
      ))}
      <path d={parts.claw} className={`${C}-ink`} />
      <path d={parts.hoof} className={`${C}-ink`} />
      <path d={parts.cleft} className={`${C}-scratch`} />
    </g>
  )
}

function Ox({ parts }) {
  return (
    <g>
      <Leg parts={parts.farHind} far />
      <Leg parts={parts.farFore} far />
      <path d={parts.tail.d} className={`${C}-fawn ${C}-line`} />
      <path d={parts.brush} className={`${C}-ink`} />
      <path d={parts.far.d} className={`${C}-bone ${C}-line`} />
      <path d={parts.far.tip} className={`${C}-ink`} />
      <g transform="translate(4 3)">
        <path d={parts.trunk} className={`${C}-fawn`} />
        <path d={parts.shade} className={`${C}-wash`} />
      </g>
      <path d={parts.trunk} className={`${C}-line`} />
      <path d={parts.hatch} className={`${C}-hatch`} />
      {parts.ribs.map((list, i) => (
        <path key={i} d={nib(list, 3.4)} className={`${C}-ink`} />
      ))}
      <Leg parts={parts.nearHind} />
      <Leg parts={parts.nearFore} />
      <g transform="translate(4 3)">
        <path d={parts.cape} className={`${C}-wash`} />
        <path d={parts.rump} className={`${C}-wash`} />
      </g>
      {parts.folds.map((list, i) => (
        <path key={i} d={nib(list, 4.6)} className={`${C}-ink`} />
      ))}
      <path d={parts.strap.d} className={`${C}-madder ${C}-line`} />
      <g transform={parts.bell}>
        <path d="M-17 0C-18 26 -26 34 -28 48H28C26 34 18 26 17 0C10 -8 -10 -8 -17 0Z" className={`${C}-brass ${C}-line`} />
        <path d="M-24 38H24" className={`${C}-hatch`} />
        <circle cy="54" r="7" className={`${C}-ink`} />
      </g>
      <g transform="translate(3 2)">
        <path d={parts.head} className={`${C}-fawn`} />
        <path d={parts.cheek} className={`${C}-wash`} />
      </g>
      <path d={parts.blaze} className={`${C}-bone`} />
      <path d={parts.head} className={`${C}-line`} />
      <path d={parts.nose} className={`${C}-ink`} />
      <path d={parts.nostril} className={`${C}-grey`} />
      <path d={parts.mouth} className={`${C}-ink`} />
      <path d={parts.patch} className={`${C}-bone`} />
      <path d={parts.eye} className={`${C}-ink`} />
      <circle cx={parts.glint[0]} cy={parts.glint[1]} r="2.6" className={`${C}-bone`} />
      <path d={parts.near.d} className={`${C}-bone ${C}-line`} />
      <path d={parts.near.tip} className={`${C}-ink`} />
      {parts.rings.map((d) => (
        <path key={d} d={d} className={`${C}-hatch`} />
      ))}
      <path d={parts.poll} className={`${C}-umber ${C}-line`} />
      {parts.tuft.map((list, i) => (
        <path key={i} d={nib(list, 3.2)} className={`${C}-ink`} />
      ))}
      <path d={parts.ear} className={`${C}-fawn ${C}-line`} />
      <path d={parts.inner} className={`${C}-rose`} />
    </g>
  )
}

function Gentian() {
  return (
    <g>
      <path d="M0 8C-3 -30 2 -62 0 -104" className={`${C}-stem`} />
      <path d="M0 -6C-30 -10 -44 -28 -48 -46C-24 -42 -6 -28 0 -6ZM0 -6C30 -10 44 -28 48 -46C24 -42 6 -28 0 -6ZM0 -44C-20 -48 -30 -58 -32 -70C-16 -68 -4 -58 0 -44ZM0 -44C20 -48 30 -58 32 -70C16 -68 4 -58 0 -44Z" className={`${C}-leaf`} />
      <path d="M-18 -74L-8 -84L-12 -70L0 -82L12 -70L8 -84L18 -74L10 -62H-10ZM-14 -108L-6 -116L-8 -104L0 -118L8 -104L6 -116L14 -108L8 -96H-8Z" className={`${C}-bloom`} />
    </g>
  )
}

function Swallow({ beat }) {
  const w = Math.sin(beat * Math.PI * 2)
  const up = 0.82 + 0.3 * w
  const low = 0.78 - 0.34 * w
  return (
    <g className={`${C}-slate`}>
      <path d={`M14 1C15 ${n1(14 * low)} 4 ${n1(30 * low)} -18 ${n1(42 * low)}C-10 ${n1(26 * low)} -10 ${n1(12 * low)} -8 2Z`} />
      <path d="M35 -3C25 -10 9 -8 -10 -4L-45 -15L-27 -1L-48 9L-9 5C8 9 24 6 35 -3Z" />
      <path d={`M18 -4C14 ${n1(-26 * up)} -6 ${n1(-48 * up)} -38 ${n1(-58 * up)}C-22 ${n1(-38 * up)} -14 ${n1(-18 * up)} -9 0Z`} />
    </g>
  )
}

const spokes = (count, inner, outer, offset = 0) =>
  Array.from({ length: count }, (_, i) => {
    const a = ((i + offset) / count) * Math.PI * 2
    return `M${n1(Math.sin(a) * inner)} ${n1(-Math.cos(a) * inner)}L${n1(Math.sin(a) * outer)} ${n1(-Math.cos(a) * outer)}`
  }).join('')

const GRASS = Array.from({ length: PLANTS * 12 }, (_, i) => {
  const k = i % 12
  const a = ((i + [0.1, -0.2, 0.25, 0, -0.1, 0.3, -0.25, 0.15, 0, 0.2, -0.15, 0.1][k]) / (PLANTS * 12)) * Math.PI * 2
  const h = [26, 14, 20, 34, 16, 22, 12, 30, 18, 24, 13, 20][k]
  const lean = [0.004, -0.005, 0.006, -0.003, 0.005, -0.006, 0.003, 0.005, -0.004, 0.006, -0.002, 0.004][k]
  const p = (r, t) => `${n1(Math.sin(t) * r)} ${n1(-Math.cos(t) * r)}`
  return `M${p(RADIUS - 6, a)}Q${p(RADIUS + h * 0.6, a)} ${p(RADIUS + h, a + lean)}`
}).join('')

function Disc() {
  return (
    <svg className={`${C}-disc`} viewBox="-760 -1570 1520 950" aria-hidden="true">
      <g className={`${C}-spin`}>
        <circle r="1568" className={`${C}-card`} />
        <circle r="1474" className={`${C}-sky`} />
        <circle r="1474" className={`${C}-line`} />
        <circle r="1486" className={`${C}-hair`} />
        <circle r="1560" className={`${C}-hair`} />
        <path d={spokes(FRAMES, 1496, 1552, 0.5)} className={`${C}-slot`} />
        {Array.from({ length: BIRDS }, (_, i) => (
          <g key={i} transform={`rotate(${n1((i * 360) / BIRDS + 5)}) translate(0 -1404)`}>
            <Swallow beat={((i * 3) % BIRDS) / BIRDS} />
          </g>
        ))}
        <circle r={RADIUS} className={`${C}-turf`} />
        {Array.from({ length: PLANTS }, (_, i) => (
          <g key={i} transform={`rotate(${(i * 360) / PLANTS + 8}) translate(0 -${RADIUS})`}>
            <Gentian />
          </g>
        ))}
        {POSES.map((parts, i) => (
          <g key={i} transform={`rotate(${(i * 360) / FRAMES}) translate(-40 -${RADIUS})`}>
            <Ox parts={parts} />
          </g>
        ))}
        <path d={GRASS} className={`${C}-blade`} />
      </g>
      <defs>
        <path id={`${C}-arc`} d="M-680 -672A956 956 0 0 1 680 -672" />
      </defs>
      <text className={`${C}-imprint`} textAnchor="middle">
        <textPath href={`#${C}-arc`} startOffset="50%">
          SET 8 · DESIGNED BY CLAUDE OPUS 5.5
        </textPath>
      </text>
    </svg>
  )
}

export default function Plod() {
  return (
    <main className="th-ox-at-large-plod">
      <Disc />
      <svg className={`${C}-grain`} aria-hidden="true">
        <filter id={`${C}-tooth`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="4" />
          <feColorMatrix values="0 0 0 0 0.32  0 0 0 0 0.22  0 0 0 0 0.14  0 0 0 1.5 -0.62" />
        </filter>
        <filter id={`${C}-pool`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.009 0.013" numOctaves="4" seed="21" />
          <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.3  0 0 0 0 0.18  0 2.6 0 0 -1.16" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${C}-pool)`} opacity="0.2" />
        <rect width="100%" height="100%" filter={`url(#${C}-tooth)`} opacity="0.42" />
      </svg>
      <div className={`${C}-block`}>
        <h1 className={`${C}-title`}>Plod</h1>
        <p className={`${C}-copy`}>
          In 1833 a spinning disc taught drawings to walk. These ten show one Aubrac ox, a tenth of a stride apart. He does two
          miles an hour, all day, and never leaves the top of the page.
        </p>
      </div>
    </main>
  )
}

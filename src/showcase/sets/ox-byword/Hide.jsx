import { useView } from './useView.js'
import { cloud, cowherd, joints, magpie, ox, wing } from './puppet.js'
import './hide.css'

const Raw = ({ html, className }) => <g className={className} dangerouslySetInnerHTML={{ __html: html }} />
const Pivot = ({ at, name, html }) => (
  <g transform={`translate(${at[0]} ${at[1]})`}>
    <g className={`ox-byword-swing ox-byword-${name}`}>
      <g transform={`translate(${-at[0]} ${-at[1]})`} dangerouslySetInnerHTML={{ __html: html }} />
    </g>
  </g>
)
const Magpie = ({ x, y, s, late }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="ox-byword-rod" d="M0 10L-60 2200" />
    <Raw html={magpie} />
    <g className={`ox-byword-swing ox-byword-wing${late ? ' ox-byword-late' : ''}`}><Raw html={wing} /></g>
  </g>
)

export default function Hide() {
  const { w, h, tall } = useView()
  const s = tall ? Math.min(w / 1330, h / 2500) : Math.min(h / 1420, w / 2080)
  const x = tall ? w / 2 - 735 * s : Math.max(w * 0.615 - 720 * s, 250)
  const y = tall ? h * 0.4 : h * 0.5 - 445 * s
  const birds = tall ? [[1230, -560, 1.25, 0], [800, -700, 1.05, 1]] : [[1452, -40, 0.95, 0], [1290, -160, 0.75, 1], [330, -110, 0.72, 0]]
  const clouds = tall ? [[250, 1050, 1], [1130, 990, -0.9]] : [[330, 1080, 0.85], [1330, 1020, -0.95]]
  return (
    <main className="th-ox-byword-hide">
      <div className="ox-byword-lamp" aria-hidden="true" />
      <svg className="ox-byword-screen" width={w} height={h} aria-hidden="true">
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          {clouds.map(([a, b, k]) => <g key={a} transform={`translate(${a} ${b}) scale(${k} ${Math.abs(k)})`}><Raw html={cloud} className="ox-byword-drift" /></g>)}
          {birds.map(([a, b, k, l]) => <Magpie key={a} x={a} y={b} s={k} late={l} />)}
          <g transform="translate(735 460)">
            <g className="ox-byword-swing ox-byword-flight">
              <g transform="translate(-735 -460)">
                <Raw html={ox.rod} />
                <Pivot at={joints.farFore} name="farfore" html={ox.farFore} />
                <Pivot at={joints.farHind} name="farhind" html={ox.farHind} />
                <Pivot at={joints.tail} name="tail" html={ox.tail} />
                <Pivot at={joints.nearHind} name="nearhind" html={ox.nearHind} />
                <Pivot at={joints.nearFore} name="nearfore" html={ox.nearFore} />
                <Raw html={ox.torso} />
                <g transform="translate(620 296) rotate(4) scale(1.12)">
                  <Raw html={cowherd.body} />
                  <g transform="translate(0 -240)"><g className="ox-byword-swing ox-byword-pole"><g transform="translate(0 240)" dangerouslySetInnerHTML={{ __html: cowherd.pole }} /></g></g>
                  <Raw html={cowherd.arm} />
                </g>
                <g transform="translate(1092 240) scale(1.13) translate(-1092 -240)"><Pivot at={joints.head} name="nod" html={ox.head} /></g>
              </g>
            </g>
          </g>
        </g>
      </svg>
      <div className="ox-byword-cloth" aria-hidden="true" />
      <h1 className="ox-byword-hidetitle"><span lang="zh">牛皮</span><small>Hide</small></h1>
      <p className="ox-byword-hidesign">SET 13 · DESIGNED BY CLAUDE OPUS 5.6</p>
    </main>
  )
}

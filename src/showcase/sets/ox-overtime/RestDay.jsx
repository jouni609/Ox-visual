import useStage from './useStage.js'
import { marquetry } from './straw.js'
import './rest-day.css'

const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,-p.y)*.5+.5;gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D hi;
uniform sampler2D info;
uniform float light;
void main(){
  vec3 c=texture2D(hi,v).rgb;
  vec3 d=texture2D(info,v).rgb;
  float a=d.r*3.14159265;
  float l=light+(v.x-.5)*.7+(v.y-.5)*.35;
  float s=pow(abs(sin(a-l)),1.7);
  float k=mix(d.g,1.,s)*(.34+.86*d.b);
  vec3 o=c*k;
  o+=c*vec3(1.,.86,.6)*pow(s,14.)*d.b*.34;
  o*=1.-.32*smoothstep(.45,.95,distance(v,vec2(.5,.45)));
  gl_FragColor=vec4(o,1.);
}`

const lightAt = (t) => 0.95 + Math.sin(t * 0.42) * 0.62

const soft = (el, art) => {
  const c = el.getContext('2d'), W = el.width, H = el.height
  const a = art.hi.getContext('2d').getImageData(0, 0, W, H), b = art.data.getContext('2d').getImageData(0, 0, W, H).data
  for (let i = 0; i < a.data.length; i += 4) {
    const x = (i / 4 % W) / W, y = (i / 4 / W) / H
    const s = Math.abs(Math.sin(b[i] / 255 * Math.PI - lightAt(0) - (x - 0.5) * 0.7 - (y - 0.5) * 0.35)) ** 1.7
    const g = b[i + 1] / 255, k = (g + (1 - g) * s) * (0.34 + 0.86 * b[i + 2] / 255)
    a.data[i] *= k; a.data[i + 1] *= k; a.data[i + 2] *= k
  }
  return { still: true, draw: () => c.putImageData(a, 0, 0) }
}

const setup = (el, w, h, dpr) => {
  const art = marquetry(w, h, dpr)
  const gl = el.getContext('webgl', { antialias: false })
  if (!gl) return soft(el, art)
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s }
  const prog = gl.createProgram()
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  const textures = [art.hi, art.data].map((image, i) => {
    const t = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(gl.TEXTURE_2D, t)
    for (const [k, q] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST]]) gl.texParameteri(gl.TEXTURE_2D, k, q)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    return t
  })
  gl.uniform1i(gl.getUniformLocation(prog, 'hi'), 0)
  gl.uniform1i(gl.getUniformLocation(prog, 'info'), 1)
  const u = gl.getUniformLocation(prog, 'light')
  return {
    draw: (t) => {
      gl.viewport(0, 0, el.width, el.height)
      gl.uniform1f(u, lightAt(t))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose: () => { textures.forEach((t) => gl.deleteTexture(t)); gl.deleteProgram(prog) },
  }
}

export default function RestDay() {
  const ref = useStage(setup, 1.5)
  return (
    <main className="th-ox-overtime-rest">
      <canvas ref={ref} className="ox-overtime-rest-art" aria-hidden="true" />
      <div className="ox-overtime-rest-frame" aria-hidden="true" />
      <div className="ox-overtime-rest-plate">
        <h1 className="ox-overtime-rest-name">Rest Day</h1>
        <p className="ox-overtime-rest-sign">SET 16 · DESIGNED BY CLAUDE OPUS 5.6</p>
      </div>
    </main>
  )
}

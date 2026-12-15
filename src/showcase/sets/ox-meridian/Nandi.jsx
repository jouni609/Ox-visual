import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './nandi.css'

const PRESETS = [
  {
    id: 'diya',
    label: 'Sanctum Diya',
    lightX: 0.28,
    lightY: 0.36,
    color: [1.0, 0.78, 0.44],
    ambient: 0.36,
    note: 'Ghee-lamp glow grazing the granite hump and bronze bell collar.',
  },
  {
    id: 'dawn',
    label: 'Dawn Puja',
    lightX: 0.16,
    lightY: 0.22,
    color: [1.0, 0.68, 0.56],
    ambient: 0.44,
    note: 'First east-facing rays entering the Brihadisvara mandapa.',
  },
  {
    id: 'noon',
    label: 'Noon Sun',
    lightX: 0.5,
    lightY: 0.14,
    color: [0.98, 0.94, 0.84],
    ambient: 0.52,
    note: 'Overhead zenith light carving deep relief beneath the dewlap.',
  },
  {
    id: 'midnight',
    label: 'Midnight',
    lightX: 0.68,
    lightY: 0.38,
    color: [0.84, 0.74, 0.58],
    ambient: 0.28,
    note: 'Quiet sanctum watch beside a single flickering wick.',
  },
]

function buildNandiHeightCanvas() {
  const w = 1024
  const h = 640
  const off = document.createElement('canvas')
  off.width = w
  off.height = h
  const ctx = off.getContext('2d')

  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, w, h)

  ctx.fillStyle = 'rgb(28, 12, 0)'
  ctx.beginPath()
  ctx.moveTo(88, 640)
  ctx.lineTo(88, 252)
  ctx.bezierCurveTo(88, 70, 290, 24, 512, 24)
  ctx.bezierCurveTo(734, 24, 936, 70, 936, 252)
  ctx.lineTo(936, 640)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = 'rgb(140, 80, 0)'
  ctx.lineWidth = 14
  ctx.beginPath()
  ctx.moveTo(106, 636)
  ctx.lineTo(106, 254)
  ctx.bezierCurveTo(106, 86, 298, 42, 512, 42)
  ctx.bezierCurveTo(726, 42, 918, 86, 918, 254)
  ctx.lineTo(918, 636)
  ctx.stroke()

  ctx.fillStyle = 'rgb(165, 110, 0)'
  ctx.fillRect(142, 496, 740, 44)
  ctx.fillStyle = 'rgb(210, 128, 0)'
  ctx.fillRect(164, 474, 696, 24)
  ctx.fillStyle = 'rgb(145, 96, 0)'
  ctx.fillRect(120, 540, 784, 34)

  for (let i = 0; i < 15; i++) {
    const px = 192 + i * 46
    ctx.fillStyle = 'rgb(215, 150, 0)'
    ctx.beginPath()
    ctx.ellipse(px, 516, 16, 10, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  const bodyGrad = ctx.createRadialGradient(485, 310, 35, 510, 350, 280)
  bodyGrad.addColorStop(0, 'rgb(252, 130, 0)')
  bodyGrad.addColorStop(0.55, 'rgb(218, 126, 0)')
  bodyGrad.addColorStop(1, 'rgb(142, 118, 0)')
  ctx.fillStyle = bodyGrad
  ctx.beginPath()
  ctx.moveTo(312, 314)
  ctx.bezierCurveTo(336, 248, 378, 162, 434, 158)
  ctx.bezierCurveTo(486, 154, 514, 212, 566, 224)
  ctx.bezierCurveTo(646, 242, 742, 246, 786, 304)
  ctx.bezierCurveTo(818, 348, 810, 424, 766, 466)
  ctx.bezierCurveTo(730, 482, 326, 482, 294, 466)
  ctx.bezierCurveTo(266, 434, 282, 360, 312, 314)
  ctx.closePath()
  ctx.fill()

  const humpGrad = ctx.createRadialGradient(432, 206, 12, 432, 220, 78)
  humpGrad.addColorStop(0, 'rgb(255, 136, 0)')
  humpGrad.addColorStop(1, 'rgb(185, 124, 0)')
  ctx.fillStyle = humpGrad
  ctx.beginPath()
  ctx.ellipse(434, 222, 62, 58, -0.18, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = 'rgb(232, 132, 0)'
  ctx.beginPath()
  ctx.moveTo(298, 412)
  ctx.bezierCurveTo(246, 418, 222, 444, 236, 472)
  ctx.bezierCurveTo(250, 486, 336, 484, 418, 476)
  ctx.bezierCurveTo(436, 462, 422, 430, 384, 420)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = 'rgb(224, 128, 0)'
  ctx.beginPath()
  ctx.moveTo(646, 396)
  ctx.bezierCurveTo(724, 384, 796, 408, 796, 464)
  ctx.bezierCurveTo(784, 484, 672, 484, 608, 474)
  ctx.bezierCurveTo(596, 446, 610, 412, 646, 396)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = 'rgb(194, 120, 0)'
  ctx.beginPath()
  ctx.moveTo(278, 334)
  ctx.bezierCurveTo(298, 378, 326, 416, 368, 426)
  ctx.bezierCurveTo(382, 406, 378, 368, 358, 336)
  ctx.closePath()
  ctx.fill()

  const headGrad = ctx.createRadialGradient(268, 276, 14, 276, 294, 110)
  headGrad.addColorStop(0, 'rgb(252, 134, 0)')
  headGrad.addColorStop(0.7, 'rgb(208, 126, 0)')
  headGrad.addColorStop(1, 'rgb(142, 114, 0)')
  ctx.fillStyle = headGrad
  ctx.beginPath()
  ctx.moveTo(354, 226)
  ctx.bezierCurveTo(312, 206, 260, 214, 224, 250)
  ctx.bezierCurveTo(192, 282, 178, 316, 186, 340)
  ctx.bezierCurveTo(194, 360, 224, 362, 254, 352)
  ctx.bezierCurveTo(294, 338, 332, 314, 358, 282)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = 'rgb(212, 126, 0)'
  ctx.beginPath()
  ctx.moveTo(332, 248)
  ctx.bezierCurveTo(358, 236, 384, 246, 382, 264)
  ctx.bezierCurveTo(380, 280, 354, 282, 330, 270)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = 'rgb(112, 80, 0)'
  ctx.beginPath()
  ctx.ellipse(252, 274, 11, 7, -0.15, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgb(245, 220, 0)'
  ctx.beginPath()
  ctx.arc(250, 274, 4, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = 'rgb(96, 64, 0)'
  ctx.beginPath()
  ctx.ellipse(202, 334, 8, 5, -0.35, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = 'rgb(212, 148, 0)'
  ctx.beginPath()
  ctx.moveTo(270, 226)
  ctx.bezierCurveTo(222, 208, 182, 162, 198, 102)
  ctx.bezierCurveTo(202, 90, 216, 92, 218, 106)
  ctx.bezierCurveTo(216, 152, 248, 184, 294, 204)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = 'rgb(248, 176, 0)'
  ctx.beginPath()
  ctx.moveTo(318, 224)
  ctx.bezierCurveTo(272, 204, 234, 154, 266, 86)
  ctx.bezierCurveTo(272, 74, 288, 78, 288, 94)
  ctx.bezierCurveTo(278, 144, 306, 182, 348, 204)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = 'rgb(255, 248, 0)'
  ctx.lineWidth = 10
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(324, 294)
  ctx.quadraticCurveTo(372, 362, 434, 346)
  ctx.stroke()

  const bells = [
    [342, 326],
    [368, 346],
    [398, 354],
    [426, 348],
  ]
  bells.forEach(([bx, by]) => {
    ctx.fillStyle = 'rgb(255, 255, 0)'
    ctx.beginPath()
    ctx.arc(bx, by, 10, 0, Math.PI * 2)
    ctx.fill()
  })

  ctx.strokeStyle = 'rgb(255, 245, 0)'
  ctx.lineWidth = 9
  ctx.beginPath()
  ctx.moveTo(492, 218)
  ctx.quadraticCurveTo(598, 254, 654, 358)
  ctx.stroke()

  return off
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform vec2 u_light;
  uniform vec3 u_lightColor;
  uniform float u_ambient;
  uniform float u_time;
  varying vec2 v_uv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 px = vec2(1.0 / 1024.0, 1.0 / 640.0);
    vec4 center = texture2D(u_tex, v_uv);
    float h = center.r;
    float mat = center.g;

    float hL = texture2D(u_tex, v_uv - vec2(px.x * 2.5, 0.0)).r;
    float hR = texture2D(u_tex, v_uv + vec2(px.x * 2.5, 0.0)).r;
    float hU = texture2D(u_tex, v_uv - vec2(0.0, px.y * 2.5)).r;
    float hD = texture2D(u_tex, v_uv + vec2(0.0, px.y * 2.5)).r;

    vec3 normal = normalize(vec3((hL - hR) * 3.8, (hU - hD) * 3.8, 0.65));
    float flicker = 0.96 + 0.04 * sin(u_time * 5.2) * cos(u_time * 3.1);
    vec3 lightDir = normalize(vec3(u_light.x - v_uv.x, u_light.y - v_uv.y, 0.48));
    float dist = distance(v_uv, u_light);
    float atten = 1.0 / (1.0 + dist * dist * 1.45);

    float diff = max(dot(normal, lightDir), 0.0);
    vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(normal, halfVec), 0.0), mat > 0.72 ? 28.0 : 12.0);

    float grain = (hash(floor(v_uv * vec2(520.0, 340.0))) - 0.5) * 0.045;

    vec3 bgCol = vec3(0.075, 0.058, 0.082);
    vec3 stoneCol = vec3(0.84, 0.71, 0.53) + grain;
    vec3 goldCol = vec3(0.95, 0.74, 0.28);
    vec3 baseCol = mix(stoneCol, goldCol, smoothstep(0.68, 0.92, mat));

    float isSculpture = smoothstep(0.18, 0.34, h);
    vec3 litStone = baseCol * (u_ambient + diff * 1.12 * atten * flicker) * u_lightColor
                  + u_lightColor * spec * (mat > 0.72 ? 0.65 : 0.22) * atten;

    float lampHalo = exp(-dist * 4.2) * 0.22 * flicker;
    vec3 litBg = bgCol + u_lightColor * lampHalo * (0.45 + h * 1.6);

    vec3 finalCol = mix(litBg, litStone, isSculpture);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`

export default function Nandi() {
  const canvasRef = useRef(null)
  const [presetId, setPresetId] = useState('diya')
  const [pointerLight, setPointerLight] = useState(null)

  const activePreset = PRESETS.find((p) => p.id === presetId) || PRESETS[0]
  const lightRef = useRef({
    x: activePreset.lightX,
    y: activePreset.lightY,
    color: activePreset.color,
    ambient: activePreset.ambient,
  })

  useEffect(() => {
    lightRef.current = {
      x: pointerLight ? pointerLight.x : activePreset.lightX,
      y: pointerLight ? pointerLight.y : activePreset.lightY,
      color: activePreset.color,
      ambient: activePreset.ambient,
    }
  }, [activePreset, pointerLight])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const heightCanvas = buildNandiHeightCanvas()
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')

    if (!gl) {
      const ctx2d = canvas.getContext('2d')
      if (ctx2d) {
        canvas.width = 1024
        canvas.height = 640
        ctx2d.drawImage(heightCanvas, 0, 0)
      }
      return
    }

    canvas.width = 1024
    canvas.height = 640
    gl.viewport(0, 0, 1024, 640)

    const compile = (type, src) => {
      const sh = gl.createShader(type)
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      return sh
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC)
    const prog = gl.createProgram()
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )
    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, heightCanvas)

    const uLight = gl.getUniformLocation(prog, 'u_light')
    const uLightColor = gl.getUniformLocation(prog, 'u_lightColor')
    const uAmbient = gl.getUniformLocation(prog, 'u_ambient')
    const uTime = gl.getUniformLocation(prog, 'u_time')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0
    const start = performance.now()

    const draw = (t) => {
      const cur = lightRef.current
      gl.uniform2f(uLight, cur.x, cur.y)
      gl.uniform3f(uLightColor, cur.color[0], cur.color[1], cur.color[2])
      gl.uniform1f(uAmbient, cur.ambient)
      gl.uniform1f(uTime, reducedMotion ? 0 : t)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    draw(0)

    if (!reducedMotion) {
      const tick = (now) => {
        draw((now - start) / 1000)
        frameId = requestAnimationFrame(tick)
      }
      frameId = requestAnimationFrame(tick)
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.min(0.92, Math.max(0.08, (e.clientX - rect.left) / rect.width))
    const y = Math.min(0.85, Math.max(0.08, (e.clientY - rect.top) / rect.height))
    setPointerLight({ x, y })
  }

  return (
    <main className="th-ox-meridian-nandi ox-meridian-nandi-root">
      <div className="ox-meridian-nandi-shell">
        <header className="ox-meridian-nandi-header">
          <p className="ox-meridian-nandi-kicker">
            <span lang="sa">NANDI</span> · VAHANA OF SHIVA · <span lang="la">Bos indicus</span>
          </p>
          <motion.h1
            className="ox-meridian-nandi-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            NANDI
          </motion.h1>
          <p className="ox-meridian-nandi-sub">
            Carved from a single block of Chola granite at Thanjavur, the recumbent Zebu bull
            keeps eternal watch before the inner sanctum. Move across the relief or choose a ritual
            hour to shift the oil-lamp light.
          </p>
        </header>

        <section className="ox-meridian-nandi-stage-grid">
          <div className="ox-meridian-nandi-controls-col">
            <div className="ox-meridian-nandi-presets" role="group" aria-label="Sanctum lighting hour">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`ox-meridian-nandi-btn ${presetId === p.id ? 'is-active' : ''}`}
                  aria-pressed={presetId === p.id}
                  onClick={() => {
                    setPresetId(p.id)
                    setPointerLight(null)
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p className="ox-meridian-nandi-note">{activePreset.note}</p>

            <dl className="ox-meridian-nandi-facts">
              <div>
                <dt>Monolith Mass</dt>
                <dd>25 tonnes</dd>
              </div>
              <div>
                <dt>Iconography</dt>
                <dd>High Zebu Hump &amp; Bell Collar</dd>
              </div>
              <div>
                <dt>Renderer</dt>
                <dd>WebGL Normal-Mapped Relief</dd>
              </div>
            </dl>

            <div className="ox-meridian-nandi-plinth-sig">
              SET 3 · DESIGNED BY GEMINI 4 NEON
            </div>
          </div>

          <div
            className="ox-meridian-nandi-canvas-frame"
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setPointerLight(null)}
          >
            <canvas
              ref={canvasRef}
              className="ox-meridian-nandi-canvas"
              aria-hidden="true"
            />
            <span className="ox-meridian-nandi-hint">
              Move pointer over granite relief to guide the sanctum lamp
            </span>
          </div>
        </section>
      </div>
    </main>
  )
}

export function Grain({ strength = 0.3, frequency = 0.62, mode = 'overlay' }) {
  return (
    <svg aria-hidden="true" width="100%" height="100%"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: mode, opacity: strength }}>
      <filter id="ox-upturned-grain">
        <feTurbulence type="fractalNoise" baseFrequency={frequency} numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#ox-upturned-grain)" />
    </svg>
  )
}

export function Signature() {
  return <small data-blind-text="">SET 15 · DESIGNED BY GPT-6 (CODEX)</small>
}

export function series(count, draw) {
  return Array.from({ length: count }, (_, i) => draw(i))
}

export function noise(i) {
  const x = Math.sin(i * 35.17 + 1.5) * 9731
  return x - Math.floor(x)
}

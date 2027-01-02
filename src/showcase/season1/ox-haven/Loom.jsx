import { motion } from 'framer-motion'
import './loom.css'

function Ox() {
  return (
    <svg className="ox-haven-01-ox" viewBox="0 0 720 430" aria-hidden="true" focusable="false">
      <path
        className="ox-haven-01-body"
        d="M110 370 L150 200 Q230 60 430 35 Q540 20 640 90 Q730 185 695 370 Z"
      />
      <path className="ox-haven-01-horn-a" d="M120 125 Q100 60 145 30 L185 65 Q135 120 120 125 Z" />
      <path className="ox-haven-01-horn-b" d="M145 135 Q120 95 160 65 L205 95 Q160 140 145 135 Z" />
      <path className="ox-haven-01-neck" d="M190 210 Q230 140 320 120" />
      <path className="ox-haven-01-head" d="M330 120 Q430 100 470 130 Q450 170 390 185 L380 175 L355 165 Z" />
      <path className="ox-haven-01-ear" d="M470 130 Q495 145 480 175 L460 160 Z" />
      <path className="ox-haven-01-front-leg" d="M460 330 L455 220 Q450 150 500 145 L505 330 Z" />
      <path className="ox-haven-01-front-leg" d="M540 330 L535 220 Q530 150 580 145 L585 330 Z" />
      <path className="ox-haven-01-back-leg" d="M300 330 L295 230 Q290 180 360 175 L365 330 Z" />
      <path className="ox-haven-01-back-leg" d="M390 330 L385 230 Q380 180 440 175 L445 330 Z" />
      <path className="ox-haven-01-tail" d="M695 370 Q780 340 770 410 Q755 425 700 400 Z" />
      <path className="ox-haven-01-hatch" d="M420 60 Q438 100 432 150" />
      <path className="ox-haven-01-hatch" d="M520 80 Q540 120 535 200" />
      <path className="ox-haven-01-hatch" d="M620 20 Q650 60 645 130" />
    </svg>
  )
}

function Seal() {
  return (
    <svg className="ox-haven-01-seal" viewBox="0 0 160 64" aria-hidden="true" focusable="false">
      <circle className="ox-haven-01-seal-ring" cx="80" cy="32" r="30" />
      <text className="ox-haven-01-seal-text" x="80" y="28" textAnchor="middle">
        SET 01 · DESIGNED BY KESTREL
      </text>
    </svg>
  )
}

export default function Loom() {
  return (
    <motion.div className="th-ox-haven-01" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="ox-haven-01-paper">
        <header className="ox-haven-01-rulebar">
          <div className="ox-haven-01-rulebar-line" />
          <div className="ox-haven-01-rulebar-line" />
          <div className="ox-haven-01-rulebar-line" />
        </header>
        <motion.h1 className="ox-haven-01-headline" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
          The Standing Bull
        </motion.h1>
        <p className="ox-haven-01-subline">A mature ox stands with the withers lifted and the horns true to the back — the figure reads as a bovine at first sight.</p>
        <motion.div className="ox-haven-01-stage" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.3 }}>
          <Ox />
          <div className="ox-haven-01-signature">
            <Seal />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

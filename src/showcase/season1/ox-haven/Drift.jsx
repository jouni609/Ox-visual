import { motion } from 'framer-motion'
import './drift.css'

function Bison() {
  return (
    <svg className="ox-haven-05-bison" viewBox="0 0 900 430" aria-hidden="true" focusable="false">
      <path
        className="ox-haven-05-sil"
        d="M80 360 L120 220 L190 100 Q310 50 520 40 Q640 20 720 90 Q820 170 780 360 Z"
      />
      <path className="ox-haven-05-hump" d="M320 95 Q470 60 610 40" />
      <path className="ox-haven-05-leg" d="M110 350 L135 230 Q150 120 230 60 L250 350" />
      <path className="ox-haven-05-leg" d="M260 350 L285 230 Q300 130 360 80 L380 350" />
      <path className="ox-haven-05-backleg" d="M790 360 L770 240 Q760 130 830 70 L845 360" />
      <path className="ox-haven-05-backleg" d="M710 360 L695 240 Q685 130 740 80 L755 360" />
      <circle className="ox-haven-05-eye" cx="600" cy="110" r="4" />
      <path className="ox-haven-05-tail" d="M790 360 Q835 320 818 290" />
    </svg>
  )
}

function Waves() {
  return (
    <svg className="ox-haven-05-waves" viewBox="0 0 900 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="ox-haven-05-wave" d="M0 80 Q120 40 240 70 Q400 20 560 60 Q720 45 880 75 L900 90 L0 90 Z" />
      <path className="ox-haven-05-wave" d="M0 55 Q120 20 240 40 Q400 10 560 35 Q720 30 880 50 L900 65 L0 65 Z" />
    </svg>
  )
}

function Birds() {
  return (
    <svg className="ox-haven-05-birds" viewBox="0 0 900 160" aria-hidden="true" focusable="false">
      <path className="ox-haven-05-bird" d="M100 120 Q130 110 165 125 Q130 115 100 120 Z" />
      <path className="ox-haven-05-bird" d="M300 95 Q330 80 360 90 Q330 75 300 95 Z" />
      <path className="ox-haven-05-bird" d="M600 70 Q630 55 670 65 Q640 48 600 70 Z" />
      <path className="ox-haven-05-bird" d="M760 150 Q800 135 850 150 Q810 140 780 150 Z" />
    </svg>
  )
}

export default function Drift() {
  return (
    <motion.div className="th-ox-haven-05" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <Waves />
      <motion.h1 className="ox-haven-05-headline" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
        Drift Bison
      </motion.h1>
      <p className="ox-haven-05-subline">The bison of the beach, waiting low as the tide rolls in.</p>
      <motion.div className="ox-haven-05-stage" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.4 }}>
        <Bison />
        <Birds />
        <div className="ox-haven-05-signature">
        <span className="ox-haven-05-signature-text">SET 05 · DESIGNED BY KESTREL</span>
      </div>
      </motion.div>
    </motion.div>
  )
}

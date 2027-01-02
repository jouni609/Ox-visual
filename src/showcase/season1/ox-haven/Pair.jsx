import { motion } from 'framer-motion'
import './pair.css'

function Oxen() {
  return (
    <svg className="ox-haven-03-oxen" viewBox="0 0 900 430" aria-hidden="true" focusable="false">
      <path
        className="ox-haven-03-ox"
        d="M110 380 L160 230 Q260 80 430 50 Q560 20 700 70 Q830 150 790 380 Z"
      />
      <path
        className="ox-haven-03-ox"
        d="M140 390 L190 260 Q290 120 480 95 Q610 65 750 130 Q890 210 830 390 Z"
      />
      <path className="ox-haven-03-leg" d="M170 378 L200 250 Q215 170 290 160 L312 378" />
      <path className="ox-haven-03-leg" d="M460 400 L490 280 Q510 190 585 180 L605 400" />
      <path className="ox-haven-03-horn" d="M700 70 Q660 30 720 -20 L770 30 Q710 60 700 70 Z" />
      <path className="ox-haven-03-horn" d="M760 90 Q800 20 850 0 L830 50 Q790 90 760 90 Z" />
    </svg>
  )
}

function Plough() {
  return (
    <svg className="ox-haven-03-plough" viewBox="0 0 900 430" aria-hidden="true" focusable="false">
      <path className="ox-haven-03-beam" d="M110 380 Q80 300 100 240 L650 200 Q720 240 710 380 Z" />
      <path className="ox-haven-03-share" d="M650 200 Q640 150 690 120 Q710 150 680 200 Z" />
      <path className="ox-haven-03-furrow" d="M150 320 Q140 260 200 220 L660 260 Q700 280 660 320" />
      <path className="ox-haven-03-furrow" d="M300 330 Q290 280 340 240 L640 240" />
    </svg>
  )
}

function Stamp() {
  return (
    <svg className="ox-haven-03-stamp" viewBox="0 0 170 60" aria-hidden="true" focusable="false">
      <circle className="ox-haven-03-stamp-ring" cx="85" cy="30" r="28" />
      <text className="ox-haven-03-stamp-text" x="85" y="28" textAnchor="middle">
        SET 03 · DESIGNED BY KESTREL
      </text>
    </svg>
  )
}

export default function Pair() {
  return (
    <motion.div className="th-ox-haven-03" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <motion.h1 className="ox-haven-03-headline" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
        The Plough Pair
      </motion.h1>
      <p className="ox-haven-03-subline">Two oxen walk the beam together, yoked, with furrows scrolling behind the share.</p>
      <motion.div className="ox-haven-03-stage" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.35 }}>
        <Plough />
        <Oxen />
        <div className="ox-haven-03-signature">
          <Stamp />
        </div>
      </motion.div>
    </motion.div>
  )
}

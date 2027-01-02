import { motion } from 'framer-motion'
import './apis.css'

function Bull() {
  return (
    <svg className="ox-haven-04-bull" viewBox="0 0 900 430" aria-hidden="true" focusable="false">
      <path
        className="ox-haven-04-body"
        d="M110 400 L150 250 Q270 60 480 40 Q620 15 710 90 Q800 175 740 400 Z"
      />
      <path
        className="ox-haven-04-horn"
        d="M170 90 Q140 60 190 30 L245 70 Q195 130 170 90 Z"
      />
      <path
        className="ox-haven-04-horn"
        d="M380 80 Q430 20 545 10 L530 90 Q460 130 380 80 Z"
      />
      <circle className="ox-haven-04-disk" cx="300" cy="175" r="52" />
      <path className="ox-haven-04-face" d="M120 200 L200 100 Q260 60 300 110 L340 60 Q400 90 350 180 L200 220 Z" />
      <path className="ox-haven-04-frontleg" d="M330 400 L350 260 Q365 160 440 150 L455 400" />
      <path className="ox-haven-04-frontleg" d="M390 400 L410 280 Q425 180 490 170 L505 400" />
      <path className="ox-haven-04-backleg" d="M700 400 L680 260 Q670 130 730 110 L750 400" />
      <path className="ox-haven-04-eye" d="M300 100 Q320 115 305 130" />
      <path className="ox-haven-04-star" d="M130 260 L140 285 L165 285 L147 298 L153 323 L130 310 L107 298 L113 323 L95 310 L120 298 L102 285 L127 285 Z" />
      <path className="ox-haven-04-star" d="M780 120 L795 125 L800 142 L810 135 L822 142 L820 125 L832 110 L815 105 L800 115 L786 100 L790 115 Z" />
    </svg>
  )
}

function Hanko() {
  return (
    <div className="ox-haven-04-signature">
      <svg className="ox-haven-04-hanko" viewBox="0 0 90 130" aria-hidden="true" focusable="false">
        <path className="ox-haven-04-hanko-seal" d="M45 15 L70 30 L55 55 L60 85 L45 70 L30 85 L35 55 L20 30 L40 15 Z" />
        <text className="ox-haven-04-hanko-text" x="45" y="72" textAnchor="middle">SET 04 · DESIGNED BY KESTREL</text>
      </svg>
    </div>
  )
}

export default function Apis() {
  return (
    <motion.div className="th-ox-haven-04" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="ox-haven-04-arch">
        <svg className="ox-haven-04-arch-svg" viewBox="0 0 900 130" aria-hidden="true" focusable="false">
          <path className="ox-haven-04-arch-path" d="M60 130 Q450 20 830 130 Z" />
        </svg>
      </div>
      <motion.h1 className="ox-haven-04-headline" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
        Apis of the Sun
      </motion.h1>
      <p className="ox-haven-04-subline">The sacred black bull stands framed by an arch of stars, its face lifted toward the disk between the horns.</p>
      <motion.div className="ox-haven-04-stage" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.4 }}>
        <Bull />
        <Hanko />
      </motion.div>
    </motion.div>
  )
}

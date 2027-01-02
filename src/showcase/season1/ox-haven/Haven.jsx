import { motion } from 'framer-motion'
import './haven.css'

function Yak() {
  return (
    <svg className="ox-haven-02-yak" viewBox="0 0 800 430" aria-hidden="true" focusable="false">
      <path
        className="ox-haven-02-sil"
        d="M60 380 L100 240 L130 110 L290 90 Q430 60 640 50 Q720 20 780 100 Q810 160 790 380 Z"
      />
      <path className="ox-haven-02-horn" d="M150 105 Q125 72 160 42 L200 75 Q155 120 150 105 Z" />
      <path className="ox-haven-02-horn" d="M190 122 Q155 92 185 62 L225 98 Q180 138 190 122 Z" />
      <path className="ox-haven-02-leg" d="M110 358 L135 248 Q150 180 220 170 L245 358" />
      <path className="ox-haven-02-leg" d="M252 358 L277 248 Q292 180 352 170 L377 358" />
      <path className="ox-haven-02-backleg" d="M700 358 L690 238 Q680 130 758 122 L782 358" />
      <path className="ox-haven-02-backleg" d="M610 358 L600 238 Q590 130 648 122 L672 358" />
      <circle className="ox-haven-02-eye" cx="470" cy="118" r="4.5" />
      <path className="ox-haven-02-tail" d="M778 370 Q805 340 788 312" />
    </svg>
  )
}

function Badge() {
  return (
    <svg className="ox-haven-02-badge" viewBox="0 0 130 40" aria-hidden="true" focusable="false">
      <path className="ox-haven-02-rope" d="M4 20 Q30 12 65 18 Q105 14 127 20" />
      <circle className="ox-haven-02-badge-ring" cx="65" cy="20" r="24" />
      <text className="ox-haven-02-badge-text" x="65" y="27" textAnchor="middle">
        SET 02 · DESIGNED BY KESTREL
      </text>
    </svg>
  )
}

export default function Haven() {
  return (
    <motion.div className="th-ox-haven-02" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
      <div className="ox-haven-02-sky">
        <svg className="ox-haven-02-mountains" viewBox="0 0 800 430" aria-hidden="true" focusable="false">
          <path className="ox-haven-02-mountain-a" d="M620 380 L640 90 L720 60 L800 380 Z" />
          <path className="ox-haven-02-mountain-b" d="M400 380 L420 120 L520 80 L600 380 Z" />
          <path className="ox-haven-02-mountain-c" d="M130 380 L150 150 L270 110 L340 380 Z" />
        </svg>
      </div>
      <motion.h1 className="ox-haven-02-headline" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
        Haven Yak
      </motion.h1>
      <p className="ox-haven-02-subline">The yak of the high meadows — hump in the back, horns curling past the ridge.</p>
      <motion.div className="ox-haven-02-stage" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}>
        <Yak />
      </motion.div>
      <div className="ox-haven-02-signature">
        <Badge />
      </div>
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import './range.css'

export default function Range() {
  return <main className="th-ox-hide-range">
    <header><span>GRASSLANDS &nbsp; / &nbsp; 02</span><strong>SET 39 · DESIGNED BY GPT 6.3 ASTRA</strong></header>
    <h1>OPEN RANGE</h1>
    <svg className="ox-hide-land" viewBox="0 0 1440 620" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#d95f36" d="M0 126L54 153 145 146 216 185 265 183 303 204 418 222 531 244 758 216 937 236 1145 181 1210 177 1301 129 1356 141 1440 99V620H0Z"/>
      <path fill="#a9382a" d="M0 229Q180 185 385 278T830 291Q1036 219 1130 250T1440 198V620H0Z"/>
      <path fill="#622635" d="M0 290Q244 254 512 351T1077 322L1440 242V620H0Z"/>
      <path fill="#291829" d="M0 398Q314 382 738 389T1440 365V620H0Z"/>
      {Array.from({ length: 330 },(_, i) => <path key={i} transform={`translate(${i*4.4} ${400-26*(i/330)**3}) scale(1 ${.4+Math.sin(i*484)**2})`} fill="#291829" d="M0 10L-6-21 2-6 7-15 6 10Z"/>)}
    </svg>
    <svg className="ox-hide-bison" viewBox="0 0 800 520" role="img" aria-label="American bison grazing against the setting sun">
      <motion.circle cx="385" cy="253" r="232" fill="#ffdf91" initial={{ y:80 }} animate={{ y:0 }} transition={{ duration:2.2 }}/>
      <motion.path initial={{ x:-70, y:95 }} animate={{ x:0, y:95 }} transition={{ duration:4 }} fill="currentColor" d="M21 136q19-7 32 7 11-21 33-16-19 2-32 26-14-16-33-17M85 88q16-2 23 5 10-13 25-11-15 4-24 18-11-10-24-12M644 74q23-7 39 5 15-24 44-17-26 2-42 28-14-15-41-16"/>
      <path fill="#602134" d="M242 312L340 317 302 384 276 410 259 490 260 516H215L227 496 248 399 241 363ZM505 302L589 296Q585 361 555 388L550 420 532 492 535 515H488L502 490 513 416 492 376ZM134 276Q97 263 102 225Q114 246 155 241"/>
      <path fill="currentColor" d="M97 470L63 456Q49 443 69 415L86 372Q60 335 92 288L83 291 115 256 106 255Q135 224 171 218L157 214 197 201Q229 135 291 116L278 112 320 107 311 101Q362 95 401 128Q444 159 521 161L604 166Q657 165 677 204Q697 241 690 292Q714 319 695 354L680 313 682 279 665 226Q675 294 638 353L665 412 657 431 666 491 678 517H628L634 490 623 431Q579 381 567 333Q483 369 376 347L349 390 340 424 328 486 333 517H281L296 491 303 416 280 387 265 405 263 386 242 410 241 389 222 402 205 379 185 419 182 406 162 457 156 439 136 470 132 450Q121 464 97 470Z"/>
      <path fill="#8b3831" d="M121 312Q155 245 225 246L213 237Q247 180 311 158L287 160Q327 121 392 146Q327 116 279 146L295 130Q224 159 206 217ZM408 153Q484 185 576 180Q640 173 650 222L613 201Q585 224 569 265L574 224Q502 201 457 242L466 215 435 243 440 210 411 237 425 188ZM245 320L239 358 261 342 260 362Q296 340 302 266L270 319 277 289Z"/>
      <path fill="#fcb563" d="M144 303Q106 273 140 228Q129 263 174 276Q174 297 144 303M103 340L129 333Q116 351 103 340M70 432Q74 419 86 431L81 439Z"/>
      <path fill="#ab4b34" d="M175 305Q192 271 224 285Q210 308 175 305M92 454L127 438Q118 456 92 454"/>
    </svg>
    <p>A bison crops the prairie close. Behind that lowered head, a ridge of muscle rises high above the shoulders.</p>
  </main>
}

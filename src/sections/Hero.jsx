import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../gsap.js'
import { BusArt } from '../components/Icons.jsx'
import { defaultMessage, school, whatsappLink } from '../school.js'

const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-4 0v-46h8V0z" fill="#3b2a20" />
    <circle cx="0" cy="-66" r="32" fill="#0f6d60" />
    <circle cx="-20" cy="-48" r="21" fill="#0c5a51" />
    <circle cx="20" cy="-50" r="22" fill="#17806f" />
  </g>
)

const Windows = ({ x, y, cols, rows, gapX, gapY }) =>
  Array.from({ length: cols * rows }, (_, i) => (
    <rect key={i} className="win" x={x + (i % cols) * gapX} y={y + Math.floor(i / cols) * gapY} width="20" height="28" rx="2" fill="#ffd27a" />
  ))

export default function Hero() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.sun', { y: 330, duration: 2.2 }, 0)
        .from('.hero h1 .line > span', { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.2)
        .from('.win', { fill: '#0b4a4d', duration: 0.3, stagger: { each: 0.035, from: 'random' } }, 0.9)
        .from('.bus-in', { x: -520, duration: 2.4 }, 0.5)

      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 } })
        .to('.hills', { y: 50, ease: 'none' }, 0)
        .to('.bus-drive', { x: 1000, ease: 'none' }, 0)
    })
  }, { scope: root })

  return (
    <section className="hero-wrap" id="top" ref={root}>
      <div className="hero">
        <div className="hero-copy">
          <h1>
            <span className="line"><span>A whole childhood,</span></span>
            <span className="line"><span>and a clear road to IIT.</span></span>
          </h1>
          <p>General academics and IIT-JEE preparation, with labs, playgrounds and cultural activities.</p>
          <div className="actions">
            {school.whatsapp && <a className="btn btn-gold" href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer">Ask about admission</a>}
            <a className={`btn ${school.whatsapp ? 'btn-line' : 'btn-gold'}`} href="#iit">See the road to IIT</a>
          </div>
        </div>

        <svg className="scene" viewBox="0 0 1440 620" role="img" aria-label="The school at sunrise with a yellow school bus arriving">
          <g className="sun">
            <circle cx="900" cy="300" r="290" fill="#0b4d51" />
            <circle cx="900" cy="300" r="225" fill="#1b6160" />
            <circle cx="900" cy="300" r="160" fill="#f5a81c" />
          </g>
          <g className="hills">
            <path d="M-20 430Q180 300 420 400T860 380T1240 350T1470 400V700H-20z" fill="#0a4a4b" />
            <path d="M-20 480Q240 390 520 460T1060 440T1470 460V700H-20z" fill="#0a5a55" />
          </g>
          <g>
            <path d="M640 330h520v190H640z" fill="#f4efe6" />
            <path d="M628 318h544v16H628z" fill="#d9452b" />
            <path d="M830 270h140v250H830z" fill="#fffaf0" />
            <path d="M816 272l84-54 84 54z" fill="#d9452b" />
            {/* The flag flies above the sun so its saffron stripe stays visible */}
            <path d="M900 220V84" stroke="#f4efe6" strokeWidth="4" strokeLinecap="round" />
            <path d="M902 88h54v12h-54z" fill="#ff9933" /><path d="M902 100h54v12h-54z" fill="#fff" /><path d="M902 112h54v12h-54z" fill="#138808" />
            <circle cx="929" cy="106" r="4.5" fill="none" stroke="#000080" strokeWidth="1.5" /><circle cx="929" cy="106" r="1.2" fill="#000080" />
            <circle cx="900" cy="306" r="19" fill="#053b3f" />
            <path d="M900 294v12l8 5" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
            <Windows x={662} y={358} cols={5} rows={2} gapX={32} gapY={62} />
            <Windows x={990} y={358} cols={5} rows={2} gapX={32} gapY={62} />
            <Windows x={850} y={348} cols={3} rows={1} gapX={40} gapY={0} />
            <path d="M868 520v-70a32 32 0 0 1 64 0v70z" fill="#053b3f" />
          </g>
          <Tree x={590} y={522} s={1.15} /><Tree x={1215} y={522} s={1.3} /><Tree x={1330} y={526} s={0.95} />
          <Tree x={160} y={526} s={1.2} /><Tree x={300} y={524} s={0.9} />
          <path d="M-20 518h1480v30H-20z" fill="#0d6b58" />
          <path d="M-20 546h1480v80H-20z" fill="#14211f" />
          <path d="M0 588h1440" stroke="#f5a81c" strokeWidth="4" strokeDasharray="46 34" />
          <g className="bus-drive"><g className="bus-in"><g transform="translate(470 490) scale(1.5)"><BusArt /></g></g></g>
        </svg>
      </div>
    </section>
  )
}

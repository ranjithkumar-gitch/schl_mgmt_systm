import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../gsap.js'
import { culture } from '../school.js'

const ring = (n, draw) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i})`}>{draw(i)}</g>)

export default function Culture() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      // The rangoli is drawn from the centre outwards as the section scrolls in.
      gsap.timeline({ scrollTrigger: { trigger: '.rangoli', start: 'top 85%', end: 'center 45%', scrub: 0.6 } })
        .from('.r1 path, .r1 circle', { drawSVG: '50% 50%', stagger: 0.03 })
        .from('.r2 path', { drawSVG: '50% 50%', stagger: 0.03 }, '-=0.3')
        .from('.r3 path', { drawSVG: '50% 50%', stagger: 0.02 }, '-=0.3')
        .from('.dot', { scale: 0, transformOrigin: '50% 50%', stagger: 0.01 }, '-=0.3')
      gsap.to('.rangoli-spin', { rotation: 40, svgOrigin: '0 0', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }, { scope: root })

  return (
    <section className="section culture" id="culture" ref={root}>
      <div className="wrap culture-grid">
        <svg className="rangoli" viewBox="-300 -300 600 600" aria-hidden="true">
          <g className="rangoli-spin" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <g className="r1" stroke="#f5a81c">
              <circle r="26" />
              {ring(8, () => <path d="M0-34C34-62 30-104 0-128C-30-104-34-62 0-34" />)}
            </g>
            <g className="r2" stroke="#fff">{ring(8, () => <path d="M-48-116C-52-170-22-196 0-216C22-196 52-170 48-116" />)}</g>
            <g className="r3" stroke="#ffc9b8">{ring(16, () => <path d="M-42-210C-40-262-14-268 0-284C14-268 40-262 42-210" />)}</g>
            <g fill="#f5a81c" stroke="none">{ring(16, (i) => <circle className="dot" cy={i % 2 ? -176 : -150} cx={i % 2 ? 0 : 0} r="8" />)}</g>
          </g>
        </svg>
        <div>
          <h2>Everyone gets a turn on stage</h2>
          <ul className="culture-list">
            {culture.map(([name, text]) => (
              <li key={name}><h3>{name}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

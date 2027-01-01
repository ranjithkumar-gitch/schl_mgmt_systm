import { useRef, useState } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../gsap.js'
import { sports } from '../school.js'

export default function Playground() {
  const root = useRef(null)
  const [active, setActive] = useState('field')

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('.chalk', {
        drawSVG: 0, duration: 1.6, stagger: 0.05, ease: 'power2.inOut',
        scrollTrigger: { trigger: '.ground', start: 'top 70%' },
      })
    })
  }, { scope: root })

  const zone = (id) => ({ className: `zone ${active === id ? 'is-on' : ''}`, onMouseEnter: () => setActive(id), onClick: () => setActive(id) })

  return (
    <section className="section" id="playground" ref={root}>
      <div className="wrap ground-grid">
        <div>
          <h2>Room to run</h2>
          <p className="lead">Games are on the timetable every week, for every class. Pick a sport to find it on the ground.</p>
          <ul className="sports">
            {sports.map((s) => (
              <li key={s.id}>
                <button aria-pressed={active === s.id} onClick={() => setActive(s.id)} onMouseEnter={() => setActive(s.id)}>
                  <strong>{s.name}</strong>
                  <span>{s.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <svg className="ground" viewBox="0 0 640 720" role="img" aria-label="Plan of the school grounds seen from above">
          <rect width="640" height="720" rx="18" fill="#0d6b58" />
          <g {...zone('track')}>
            <rect className="fill" x="40" y="40" width="560" height="360" rx="180" fill="#b8452f" />
            <rect className="chalk" x="54" y="54" width="532" height="332" rx="166" />
            <rect className="chalk" x="68" y="68" width="504" height="304" rx="152" />
          </g>
          <g {...zone('field')}>
            <rect className="fill" x="84" y="84" width="472" height="272" rx="136" fill="#1f8a63" />
            <circle className="chalk" cx="320" cy="220" r="52" />
            <path className="chalk" d="M320 88v264M150 160h48v120h-48M490 160h-48v120h48" />
            <rect x="308" y="186" width="24" height="68" fill="#d9b982" />
          </g>
          <g {...zone('basketball')}>
            <rect className="fill" x="40" y="430" width="270" height="124" rx="6" fill="#1f6f8b" />
            <path className="chalk" d="M50 440h250v104H50zM175 440v104M50 468h42v48H50M300 468h-42v48h42" />
            <circle className="chalk" cx="175" cy="492" r="19" />
          </g>
          <g {...zone('volleyball')}>
            <rect className="fill" x="330" y="430" width="270" height="124" rx="6" fill="#d98a1f" />
            <path className="chalk" d="M350 448h230v88H350zM465 438v108M427 448v88M503 448v88" />
          </g>
          <g {...zone('kabaddi')}>
            <rect className="fill" x="40" y="574" width="330" height="106" rx="6" fill="#a8683c" />
            <path className="chalk" d="M54 588h302v78H54zM205 588v78M130 588v78M280 588v78" />
          </g>
          <g {...zone('kids')}>
            <rect className="fill" x="390" y="574" width="210" height="106" rx="30" fill="#e9c983" />
            <circle cx="432" cy="627" r="20" fill="#d9452b" /><path d="M418 613l28 28M446 613l-28 28" stroke="#fff" strokeWidth="3" />
            <path d="M478 600l44 52" stroke="#1f6f8b" strokeWidth="13" strokeLinecap="round" />
            <path d="M545 598v58M578 598v58M545 627h33" stroke="#053b3f" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </section>
  )
}

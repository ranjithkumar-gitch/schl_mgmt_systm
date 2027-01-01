import { useRef, useState } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../gsap.js'
import { confirmed, iitRoad, iitStages } from '../school.js'

export default function Iit() {
  const root = useRef(null)
  const tabs = useRef([])
  const first = useRef(true)
  const [active, setActive] = useState(2)
  const stage = iitStages[active]

  useGSAP(() => {
    const draw = (from) => () => {
      gsap.from('.road-fill', { ...from, ease: 'none', scrollTrigger: { trigger: '.road', start: 'top 75%', end: 'bottom 60%', scrub: 0.5 } })
    }
    // The road runs across on wide screens and down on phones.
    gsap.matchMedia()
      .add(`(min-width: 900px) and ${MOTION_OK}`, draw({ scaleX: 0 }))
      .add(`(max-width: 899px) and ${MOTION_OK}`, draw({ scaleY: 0 }))
  }, { scope: root })

  useGSAP(() => {
    if (first.current) { first.current = false; return }
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('.stage-panel > *', { x: 24, autoAlpha: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' })
    })
  }, { scope: root, dependencies: [active] })

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + iitStages.length) % iitStages.length
    setActive(next)
    tabs.current[next].focus()
  }

  return (
    <section className="section dark" id="iit" ref={root}>
      <div className="wrap">
        {confirmed.iitProgramme ? (
          <>
        <h2 className="h-wide">IIT-JEE, taught inside school</h2>
        <p className="lead">One timetable, one set of teachers, and evenings at home. Pick your child’s class to see how the programme works.</p>

        <div className="iit-grid">
          <div className="tabs" role="tablist" aria-label="Class group" onKeyDown={onKey}>
            {iitStages.map((s, i) => (
              <button key={s.label} ref={(el) => { tabs.current[i] = el }} role="tab" id={`tab-${i}`} aria-controls="iit-panel"
                aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
                {s.label}
              </button>
            ))}
          </div>
          <div className="stage-panel" role="tabpanel" id="iit-panel" aria-labelledby={`tab-${active}`}>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
            <dl>
              {stage.points.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
            <h3 className="road-title">How a student gets into an IIT</h3>
          </>
        ) : (
          <>
            <h2 className="h-wide">How a student gets into an IIT</h2>
            <p className="lead">Four steps, from Class 12 boards to a seat. Details of our own IIT-JEE programme will be added soon.</p>
          </>
        )}
        <div className="road-wrap">
        <div className="road-line" aria-hidden="true"><div className="road-fill" /></div>
        <ol className="road">
          {iitRoad.map((r, i) => (
            <li key={r.title}>
              <b aria-hidden="true">{i + 1}</b>
              <h4>{r.title}</h4>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
        </div>
        <p className="note">
          Rules can change each year. Check <a href="https://jeemain.nta.nic.in" target="_blank" rel="noreferrer">JEE Main</a>, <a href="https://jeeadv.ac.in" target="_blank" rel="noreferrer">JEE Advanced</a> and <a href="https://josaa.nic.in" target="_blank" rel="noreferrer">JoSAA</a> for the latest.
        </p>
      </div>
    </section>
  )
}

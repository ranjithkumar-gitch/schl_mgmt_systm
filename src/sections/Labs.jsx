import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../gsap.js'
import LabArt from '../components/LabArt.jsx'
import { labs } from '../school.js'

export default function Labs() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(() => {
    // Wide screens: the lab corridor slides sideways while you scroll.
    // Phones and reduced motion: a normal swipeable row (see styles.css).
    gsap.matchMedia().add(`(min-width: 900px) and (min-height: 600px) and ${MOTION_OK}`, () => {
      const distance = () => track.current.scrollWidth - document.documentElement.clientWidth
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true },
      })
    })
  }, { scope: root })

  return (
    <section className="labs" id="labs" ref={root}>
      <div className="labs-track" ref={track} tabIndex={0} role="region" aria-label="School labs">
        <div className="labs-intro">
          <h2>Five labs, and the doors stay open</h2>
          <p className="lead">Students handle the equipment themselves. Walk down the corridor.</p>
        </div>
        {labs.map((l) => (
          <article key={l.id} className={`lab lab-${l.id}`}>
            <LabArt id={l.id} />
            <h3>{l.name}</h3>
            <p>{l.text}</p>
            <p className="kit">{l.kit}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../gsap.js'
import { BusArt } from '../components/Icons.jsx'
import { busRoutes, busSafety } from '../school.js'

const toPath = (stops) => 'M' + stops.map((s) => `${s.x} ${s.y}`).join('L')

export default function Transport() {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const route = busRoutes[active]
  const end = route.stops.at(-1)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline({ scrollTrigger: { trigger: '.map', start: 'top 70%' }, defaults: { duration: 3.2, ease: 'power1.inOut' } })
        .fromTo('.route-live', { drawSVG: '0%' }, { drawSVG: '100%' }, 0)
        .fromTo('.map-bus',
          { x: route.stops[0].x, y: route.stops[0].y },
          { motionPath: { path: route.stops.map(({ x, y }) => ({ x, y })), curviness: 0 } }, 0)
    })
  }, { scope: root, dependencies: [active], revertOnUpdate: true })

  return (
    <section className="section" id="transport" ref={root}>
      <div className="wrap">
        <h2>The bus comes to you</h2>
        <p className="lead">Choose a route to see morning pick-up times. Buses return along the same stops after school.</p>
        <div className="filters" role="group" aria-label="Bus route">
          {busRoutes.map((r, i) => (
            <button key={r.name} aria-pressed={i === active} onClick={() => setActive(i)}>{r.name}, {r.area}</button>
          ))}
        </div>
        <div className="bus-grid">
          <svg className="map" viewBox="0 0 600 400" role="img" aria-label={`${route.name} map from ${route.stops[0].name} to school`}>
            <rect width="600" height="400" rx="18" fill="#d5e6e1" />
            <path d="M600 300Q500 290 470 400H600z" fill="#9fd0d6" />
            <rect x="230" y="255" width="110" height="80" rx="14" fill="#b4d8c2" />
            <rect x="330" y="20" width="80" height="60" rx="14" fill="#b4d8c2" />
            {busRoutes.map((r) => <path key={r.name} d={toPath(r.stops)} className="route-base" />)}
            <path d={toPath(route.stops)} className="route-live" />
            {route.stops.slice(0, -1).map((s) => <circle key={s.name} cx={s.x} cy={s.y} r="8" fill="#fff" stroke="#053b3f" strokeWidth="4" />)}
            <g transform={`translate(${end.x} ${end.y})`}>
              <circle r="30" fill="#053b3f" />
              <path d="M-15 12V-3L0-14 15-3V12z" fill="#fff" /><path d="M-4 12V2h8v10z" fill="#d9452b" />
            </g>
            <g className="map-bus" transform={`translate(${end.x} ${end.y})`}><g transform="translate(-33 -48) scale(.55)"><BusArt /></g></g>
          </svg>
          <div>
            <ol className="stops">
              {route.stops.map((s) => <li key={s.name}><span>{s.name}</span><time>{s.time} am</time></li>)}
            </ol>
            <ul className="safety">{busSafety.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}

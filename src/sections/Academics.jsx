import { stages } from '../school.js'

export default function Academics() {
  return (
    <section className="section" id="academics">
      <div className="wrap split">
        <div>
          <h2>School first</h2>
          <p className="lead">Every child gets the full general curriculum. IIT preparation is a choice families can make from Class 6, and not the only good one.</p>
        </div>
        <ul className="stages">
          {stages.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <span>{s.classes}</span>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

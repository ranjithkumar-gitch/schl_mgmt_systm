import { useState } from 'react'
import { confirmed, events as allEvents } from '../school.js'

const events = allEvents.filter((e) => !e.sample || confirmed.schoolEvents)

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const kinds = ['All', ...new Set(events.map((e) => e.kind))]

// Days from today until the event next comes round (month-only events count to month end).
function daysAway({ month, day }) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const on = (y) => (day ? new Date(y, month - 1, day) : new Date(y, month, 0))
  const date = on(today.getFullYear()) < today ? on(today.getFullYear() + 1) : on(today.getFullYear())
  return Math.round((date - today) / 864e5)
}

export default function Events() {
  const [kind, setKind] = useState('All')
  const sorted = [...events].sort((a, b) => daysAway(a) - daysAway(b))
  const next = sorted[0]
  const shown = sorted.filter((e) => kind === 'All' || e.kind === kind)

  return (
    <section className="section tint" id="events">
      <div className="wrap">
        <div className="events-head">
          <h2>{confirmed.schoolEvents ? 'The school year' : 'Important days'}</h2>
          <div className="filters" role="group" aria-label="Filter events">
            {kinds.map((k) => (
              <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>
            ))}
          </div>
        </div>
        <ul className="events">
          {shown.map((e) => (
            <li key={e.name} className={e === next ? 'is-next' : ''}>
              <time>{e.day && <b>{e.day}</b>}<span className={e.day ? '' : 'only'}>{months[e.month - 1]}</span></time>
              <div>
                <h3>{e.name}{e === next && <em>Next event</em>}</h3>
                <p>{e.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

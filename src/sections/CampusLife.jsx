import LabArt from '../components/LabArt.jsx'
import { BusArt } from '../components/Icons.jsx'

const Book = () => (
  <svg viewBox="0 0 400 320" className="lab-art" aria-hidden="true">
    <path d="M200 90Q130 50 50 70V250Q130 230 200 270Q270 230 350 250V70Q270 50 200 90z" fill="#fff" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
    <path d="M200 90v180M85 115q45-7 82 12M85 155q45-7 82 12M233 127q37-19 82-12M233 167q37-19 82-12" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
  </svg>
)
const Ball = () => (
  <svg viewBox="0 0 400 320" className="lab-art" aria-hidden="true">
    <circle cx="200" cy="160" r="100" fill="var(--marigold)" stroke="currentColor" strokeWidth="7" />
    <path d="M200 60v200M100 160h200M130 89q62 71 0 142M270 89q-62 71 0 142" fill="none" stroke="currentColor" strokeWidth="6" />
  </svg>
)
const Flower = () => (
  <svg viewBox="-200 -160 400 320" className="lab-art" aria-hidden="true">
    <g fill="none" strokeWidth="7" strokeLinejoin="round">
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path d="M0-28C30-54 26-88 0-108C-26-88-30-54 0-28" stroke="var(--marigold)" />
          <path d="M-40-97C-40-125-18-138 0-146C18-138 40-125 40-97" stroke="currentColor" />
        </g>
      ))}
      <circle r="16" stroke="currentColor" />
    </g>
  </svg>
)
const Bus = () => (
  <svg viewBox="0 0 400 320" className="lab-art" aria-hidden="true">
    <path d="M30 246h340" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
    <g transform="translate(38 96) scale(2.7)"><BusArt /></g>
  </svg>
)

const items = [
  ['Academics', 'general', Book],
  ['Labs', 'physics', () => <LabArt id="physics" />],
  ['Playground', 'field', Ball],
  ['Cultural activities', 'culture', Flower],
  ['Bus transport', 'bus', Bus],
]

// Stands in for the detailed sections that are still switched off in school.js.
export default function CampusLife({ hide }) {
  return (
    <section className="section" id="campus">
      <div className="wrap">
        <h2>Life at school</h2>
        <p className="lead">Full details of each of these will be added here soon.</p>
        <ul className="campus">
          {items.filter(([name]) => !hide.includes(name)).map(([name, tone, Art]) => (
            <li key={name} className={`tone-${tone}`}><Art /><h3>{name}</h3></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

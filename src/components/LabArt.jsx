const Physics = () => (
  <>
    <path d="M60 40h280" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
    <path d="M90 190a150 150 0 0 0 220 0" stroke="currentColor" strokeWidth="2" strokeDasharray="3 9" fill="none" />
    <g className="swing">
      <path d="M200 40v170" stroke="currentColor" strokeWidth="3" />
      <circle cx="200" cy="232" r="30" fill="var(--marigold)" />
    </g>
  </>
)
const Chemistry = () => (
  <>
    <path d="M172 50v70L92 250q-12 30 20 30h176q32 0 20-30l-80-130V50" fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
    <path d="M126 205h148l28 47q8 20-14 20H112q-22 0-14-20z" fill="var(--marigold)" />
    <path d="M160 48h80" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
    {[[160, 0], [205, 0.9], [240, 1.7], [185, 2.3]].map(([x, d]) => (
      <circle key={x} className="bubble" cx={x} cy="245" r="9" fill="#fff" style={{ animationDelay: `-${d}s` }} />
    ))}
  </>
)
const Biology = () => (
  <>
    {Array.from({ length: 13 }, (_, i) => {
      const x = 44 + i * 26
      const a = 75
      return (
        <g key={i} className="rung" style={{ '--d': `${-i * 0.4}s` }}>
          <path d={`M${x} ${160 - a}V${160 + a}`} stroke="currentColor" strokeWidth="3" />
          <circle className="ball-a" cx={x} cy={160 - a} r="10" fill="var(--marigold)" />
          <circle className="ball-b" cx={x} cy={160 + a} r="10" fill="currentColor" />
        </g>
      )
    })}
  </>
)
const Computer = () => (
  <>
    <rect x="50" y="45" width="300" height="190" rx="12" fill="var(--peacock-900)" />
    <path d="M150 275h100M200 237v36" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
    <g fontFamily="ui-monospace, Menlo, monospace" fontSize="17" fill="#dff1ee">
      <text x="74" y="88">for planet in sky:</text>
      <text x="74" y="118" fill="#f5a81c">{'    draw(planet)'}</text>
      <text x="74" y="148">{'    wait(1)'}</text>
      <text x="74" y="188" fill="#7fd1c4">&gt; 8 planets</text>
    </g>
    <rect className="cursor" x="190" y="174" width="10" height="18" fill="#f5a81c" />
  </>
)
const Robotics = () => (
  <>
    <path d="M120 280h160" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
    <path d="M165 278l12-50h46l12 50z" fill="currentColor" />
    <g className="arm-a">
      <path d="M200 225L150 130" stroke="var(--marigold)" strokeWidth="24" strokeLinecap="round" />
      <g className="arm-b">
        <path d="M150 130l110-50" stroke="currentColor" strokeWidth="17" strokeLinecap="round" />
        <path d="M260 80l34 2M260 80l20 28" stroke="var(--marigold)" strokeWidth="9" strokeLinecap="round" />
        <circle cx="150" cy="130" r="13" fill="#fff" />
      </g>
      <circle cx="200" cy="225" r="13" fill="#fff" />
    </g>
  </>
)
const art = { physics: Physics, chemistry: Chemistry, biology: Biology, computer: Computer, robotics: Robotics }

export default function LabArt({ id }) {
  const Art = art[id]
  return <svg viewBox="0 0 400 320" className="lab-art" aria-hidden="true">{Art && <Art />}</svg>
}

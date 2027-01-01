export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M3.2 20.8l1.3-4.6a9 9 0 1 1 3.4 3.3z" />
    <path d="M9 7.8c-.9.5-1.2 1.5-.8 2.6.9 2.5 2.9 4.5 5.4 5.4 1.1.4 2.1.1 2.6-.8l-.1-1.1-1.9-1-1.1.9c-1.2-.5-2.1-1.4-2.7-2.7l.9-1.1-1-1.9z" fill="currentColor" stroke="none" />
  </svg>
)
export const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)
export const Logo = () => (
  <svg viewBox="0 0 32 24" width="34" height="26" aria-hidden="true">
    <path d="M5 17a11 11 0 0 1 22 0z" fill="var(--marigold)" />
    <path d="M2 21.5h28" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)
// Side view of the school bus, 120 × 56, facing right.
export const BusArt = () => (
  <>
    <path d="M4 8q0-6 6-6h84q7 0 10 7l6 15 6 3q3 1 3 5v14H4z" fill="var(--marigold)" />
    <path d="M4 30h115v5H4z" fill="var(--peacock-900)" />
    {[11, 31, 51, 71].map((x) => <rect key={x} x={x} y="9" width="15" height="14" rx="2" fill="#dff1ee" />)}
    <path d="M92 9h4q3 0 4 3l5 12H92z" fill="#dff1ee" />
    <circle cx="116" cy="39" r="2.5" fill="#fff" />
    {[28, 94].map((x) => (
      <g key={x}>
        <circle cx={x} cy="46" r="9" fill="#14211f" />
        <circle cx={x} cy="46" r="3.5" fill="#c9d6d3" />
      </g>
    ))}
  </>
)

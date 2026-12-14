import { useId } from 'react'

// Simple drawn phone case, colored from a [from, to] pair. Used when a product has no photo.
export function PhoneCaseArt({ colors, className = 'w-28 h-56' }) {
  const id = useId()
  return (
    <svg viewBox="0 0 120 240" className={className} role="img" aria-label="Phone case">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset="1" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="112" height="232" rx="24" fill={`url(#${id})`} />
      <rect x="4" y="4" width="112" height="232" rx="24" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="2" />
      <rect x="14" y="14" width="50" height="50" rx="14" fill="rgba(0,0,0,0.25)" />
      <circle cx="30" cy="30" r="9" fill="rgba(255,255,255,0.35)" />
      <circle cx="48" cy="48" r="9" fill="rgba(255,255,255,0.35)" />
      <rect x="40" y="218" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
    </svg>
  )
}

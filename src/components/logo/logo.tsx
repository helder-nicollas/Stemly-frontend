import './logo.css'

/** Com `isCompact`, mostra só o símbolo. */
export function Logo({ isCompact = false }: { isCompact?: boolean }) {
  return (
    <span className="logo">
      <svg viewBox="0 0 26 22" width="26" height="22" aria-hidden="true">
        <rect width="16" height="4" rx="2" fill="var(--vocals)" />
        <rect y="6" width="26" height="4" rx="2" fill="var(--drums)" />
        <rect y="12" width="11" height="4" rx="2" fill="var(--bass)" />
        <rect y="18" width="20" height="4" rx="2" fill="var(--other)" />
      </svg>
      {!isCompact && 'Stemly'}
    </span>
  )
}

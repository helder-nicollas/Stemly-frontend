import './logo.css'

type Props = {
  /** Mostra só o símbolo. */
  isCompact?: boolean
  /** Move as faixas do símbolo, como se tocassem. */
  isPlaying?: boolean
}

export function Logo({ isCompact = false, isPlaying = false }: Props) {
  return (
    <span className={isPlaying ? 'logo logo-playing' : 'logo'}>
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

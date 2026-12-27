import { useId } from 'react'
import { Logo } from '@/components/logo'
import './loading.css'

type Props = {
  label: string
  /** De 0 a 1. */
  progress: number
}

/** Uma espera longa, no centro do container. */
export function Loading({ label, progress }: Props) {
  const labelId = useId()
  return (
    <div className="loading">
      <Logo isCompact isPlaying />
      <progress value={progress} aria-labelledby={labelId} />
      <p id={labelId}>{label}</p>
    </div>
  )
}

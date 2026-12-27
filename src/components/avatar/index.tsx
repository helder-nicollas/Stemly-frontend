import { formatInitials } from '@/helpers/format'
import './avatar.css'

/** Mostra as iniciais. O nome completo deve estar no texto acessível de quem o usa. */
export function Avatar({ name, size = 'small' }: { name: string; size?: 'small' | 'large' }) {
  return (
    <span className={`avatar avatar-${size}`} aria-hidden="true">
      {formatInitials(name)}
    </span>
  )
}

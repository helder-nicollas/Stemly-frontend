import { formatInitials } from '../../helpers/format'
import './avatar.css'

/** Mostra as iniciais. O nome completo deve estar no texto acessível de quem o usa. */
export function Avatar({ name }: { name: string }) {
  return (
    <span className="avatar" aria-hidden="true">
      {formatInitials(name)}
    </span>
  )
}

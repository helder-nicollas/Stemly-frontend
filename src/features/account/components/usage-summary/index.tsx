import { Message } from '@/components/message'
import { useUsage } from '../../hooks/use-account'
import { formatBytes } from '../../utils/format-bytes'
import './usage-summary.css'

export function UsageSummary() {
  const { data: usage, error } = useUsage()

  if (error) return <Message>Não foi possível carregar o seu uso. {error.message}</Message>

  return (
    <dl className="usage" aria-busy={!usage}>
      <div>
        <dt>Músicas</dt>
        <dd>{usage?.musics_count ?? '–'}</dd>
      </div>
      <div>
        <dt>Espaço usado</dt>
        <dd>{usage ? formatBytes(usage.storage_bytes) : '–'}</dd>
      </div>
    </dl>
  )
}

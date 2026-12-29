import { ChevronRight, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { formatDate, formatDuration } from '@/helpers/format'
import type { SeparationStatus } from '@/shared/schemas'
import { arrangeMusics, type MusicOrder } from '../../utils/arrange-musics'
import type { MusicSummary } from '../../utils/schemas'
import { DeleteMusicButton } from '../delete-music-button'
import './music-list.css'

const STATUS: Record<SeparationStatus, string> = {
  queued: 'Na fila',
  processing: 'Separando…',
  completed: 'Pronta',
  failed: 'Falhou',
}

const ORDERS: Record<MusicOrder, string> = {
  newest: 'Mais recentes',
  oldest: 'Mais antigas',
  'title-asc': 'Título (A–Z)',
  'title-desc': 'Título (Z–A)',
}

export function MusicList({ musics }: { musics: MusicSummary[] }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState<MusicOrder>('newest')
  const visible = arrangeMusics(musics, search, order)
  return (
    <>
      <div className="musics-controls">
        <Input
          label="Buscar pelo título"
          type="search"
          icon={Search}
          autoComplete="off"
          placeholder="Ex. Minha música"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select label="Ordenar por" options={ORDERS} value={order} onChange={setOrder} />
      </div>
      <p className="musics-none" role="status">
        {visible.length === 0 && 'Nenhuma música com esse título.'}
      </p>
      {/* A key recria a lista ao trocar a ordem, para ela voltar ao topo. */}
      <ul key={order} className="musics">
        {visible.map((music) => (
          <li key={music.id}>
            <MusicRow music={music} />
            <DeleteMusicButton music={music} />
          </li>
        ))}
      </ul>
    </>
  )
}

function MusicRow({ music }: { music: MusicSummary }) {
  const isReady = music.status === 'completed'
  const content = (
    <>
      <span className="music-title">{music.title}</span>
      <span className="music-meta">
        {formatDuration(music.duration_seconds)} · {formatDate(music.created_at)}
      </span>
      {music.status && (
        <span className="music-status" data-status={music.status}>
          {STATUS[music.status]}
        </span>
      )}
      {music.error_message && <span className="music-error">{music.error_message}</span>}
      {isReady && <ChevronRight size={22} aria-hidden="true" />}
    </>
  )
  return isReady ? (
    <Link className="music" to={`/musics/${music.id}`}>
      {content}
    </Link>
  ) : (
    <div className="music">{content}</div>
  )
}

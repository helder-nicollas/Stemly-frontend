import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { formatDate, formatDuration } from '../../helpers/format'
import { DeleteMusicButton } from './delete-music-button'
import type { MusicSummary, SeparationStatus } from './schemas'

const STATUS: Record<SeparationStatus, string> = {
  queued: 'Na fila',
  processing: 'Separando…',
  completed: 'Pronta',
  failed: 'Não deu certo. Envie de novo',
}

export function MusicList({ musics }: { musics: MusicSummary[] }) {
  return (
    <ul className="musics">
      {musics.map((music) => (
        <li key={music.id}>
          <MusicRow music={music} />
          <DeleteMusicButton music={music} />
        </li>
      ))}
    </ul>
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

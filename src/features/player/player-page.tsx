import { ArrowLeft } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { Message } from '../../components/message/message'
import { sortStems } from './stems'
import { Deck } from './deck'
import './player.css'
import { type Rhythm, type Separation, useMusic } from './use-music'
import { useStemPlayer } from './use-stem-player'

export function PlayerPage() {
  const { musicId = '' } = useParams()
  const { data: music, error } = useMusic(musicId)
  const separation = music?.separations.find(({ status }) => status === 'completed')

  return (
    <main>
      <div className="player-heading">
        <Link to="/">
          <ArrowLeft size={20} aria-hidden="true" />
          Suas músicas
        </Link>
        {music && <h1>{music.title}</h1>}
        {error && <Message>{error.message}</Message>}
        {music && !separation && <Message>Esta música ainda não foi separada.</Message>}
      </div>
      {music && separation && (
        <SeparationPlayer key={separation.id} separation={separation} rhythm={music} />
      )}
    </main>
  )
}

type SeparationPlayerProps = { separation: Separation; rhythm: Rhythm }

function SeparationPlayer({ separation, rhythm }: SeparationPlayerProps) {
  const stems = useMemo(() => sortStems(separation.stems), [separation.stems])
  const { progress, loaded, error } = useStemPlayer(separation.id, stems)

  if (error) {
    return (
      <div className="player-heading">
        <Message>{error.message}</Message>
      </div>
    )
  }
  if (!loaded) {
    return (
      <div className="player-loading">
        <p>{progress < 1 ? 'Carregando as faixas…' : 'Preparando o som…'}</p>
        <progress value={progress} aria-label="Progresso do carregamento" />
      </div>
    )
  }
  return <Deck {...loaded} separationId={separation.id} stems={stems} rhythm={rhythm} />
}

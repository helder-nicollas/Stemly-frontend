import { useMemo } from 'react'
import { useParams } from 'react-router'
import { Message } from '../../components/message/message'
import { PageHeader } from '../../components/page-header/page-header'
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
    <>
      <PageHeader
        title={music?.title ?? (error ? 'Música' : 'Carregando…')}
        back={{ to: '/', label: 'Voltar para suas músicas' }}
      />
      <main>
        {error && <PlayerNotice text={error.message} />}
        {music && !separation && <PlayerNotice text="Esta música ainda não foi separada." />}
        {music && separation && (
          <SeparationPlayer key={separation.id} separation={separation} rhythm={music} />
        )}
      </main>
    </>
  )
}

function PlayerNotice({ text }: { text: string }) {
  return (
    <div className="player-notice">
      <Message>{text}</Message>
    </div>
  )
}

type SeparationPlayerProps = { separation: Separation; rhythm: Rhythm }

function SeparationPlayer({ separation, rhythm }: SeparationPlayerProps) {
  const stems = useMemo(() => sortStems(separation.stems), [separation.stems])
  const { progress, loaded, error } = useStemPlayer(separation.id, stems)

  if (error) return <PlayerNotice text={error.message} />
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

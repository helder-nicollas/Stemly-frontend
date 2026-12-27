import { useMemo } from 'react'
import { useParams } from 'react-router'
import { Message } from '../../components/message/message'
import { PageHeader } from '../../components/page-header/page-header'
import { Deck } from './components/deck'
import { useMusic } from './hooks/use-music'
import { useStemPlayer } from './hooks/use-stem-player'
import type { Music, Separation } from './utils/schemas'
import { sortStems } from './utils/stems'
import './player-page.css'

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
          <SeparationPlayer key={separation.id} separation={separation} music={music} />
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

type SeparationPlayerProps = { separation: Separation; music: Music }

function SeparationPlayer({ separation, music }: SeparationPlayerProps) {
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
  return <Deck {...loaded} separationId={separation.id} stems={stems} music={music} />
}

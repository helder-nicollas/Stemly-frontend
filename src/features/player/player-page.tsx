import { useMemo } from 'react'
import { useParams } from 'react-router'
import { Loading } from '@/components/loading'
import { Message } from '@/components/message'
import { PageHeader } from '@/components/page-header'
import { Deck } from './components/deck'
import { useMusic } from './hooks/use-music'
import { useStemPlayer } from './hooks/use-stem-player'
import { sortStems } from './utils/stems'
import './player-page.css'

export function PlayerPage() {
  const { musicId = '' } = useParams()
  const { data: music, error: musicError } = useMusic(musicId)
  const separation = music?.separations.find(({ status }) => status === 'completed')
  const stems = useMemo(() => sortStems(separation?.stems ?? []), [separation?.stems])
  const { progress, loaded, error: stemsError } = useStemPlayer(separation?.id, stems)

  const error = musicError ?? stemsError
  const isUnseparated = music !== undefined && !separation
  const notice = isUnseparated ? 'Esta música ainda não foi separada.' : error?.message

  return (
    <>
      <PageHeader
        title={music?.title ?? (error ? 'Música' : 'Carregando…')}
        back={{ to: '/', label: 'Voltar para suas músicas' }}
      />
      <main>
        {notice && (
          <div className="player-notice">
            <Message>{notice}</Message>
          </div>
        )}
        {!notice && !loaded && <Loading label="Preparando a música" progress={progress} />}
        {music && separation && loaded && (
          <Deck
            key={separation.id}
            {...loaded}
            separationId={separation.id}
            stems={stems}
            music={music}
          />
        )}
      </main>
    </>
  )
}

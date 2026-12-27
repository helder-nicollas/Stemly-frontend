import { Message } from '../../components/message/message'
import { PageHeader } from '../../components/page-header/page-header'
import './library.css'
import { MusicList } from './music-list'
import { UploadArea } from './upload-area'
import { useMusics } from './use-musics'

export function LibraryPage() {
  const { data: musics, error } = useMusics()
  return (
    <>
      <PageHeader title="Suas músicas" />
      <main className="page library">
        <UploadArea />
        {error && <Message>{error.message}</Message>}
        {musics && musics.length > 0 && <MusicList musics={musics} />}
        {musics?.length === 0 && (
          <p className="empty">
            Envie a primeira música. Ela volta dividida em voz, bateria, baixo e outros
            instrumentos.
          </p>
        )}
      </main>
    </>
  )
}

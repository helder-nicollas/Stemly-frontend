import { Message } from '../../components/message/message'
import './library.css'
import { MusicList } from './music-list'
import { UploadArea } from './upload-area'
import { useMusics } from './use-musics'

export function LibraryPage() {
  const { data: musics, error } = useMusics()
  return (
    <main className="page">
      <h1>Suas músicas</h1>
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
  )
}

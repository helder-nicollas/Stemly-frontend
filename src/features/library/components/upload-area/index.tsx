import { Upload } from 'lucide-react'
import { type ChangeEvent, type DragEvent, useState } from 'react'
import { Message } from '../../../../components/message/message'
import { useUploadMusic } from '../../hooks/use-musics'
import { audioFileSchema, MAX_SIZE_MB } from '../../utils/schemas'
import './upload-area.css'

export function UploadArea() {
  const upload = useUploadMusic()
  const [isDragging, setIsDragging] = useState(false)
  const [fileError, setFileError] = useState<string>()

  function send(file: File | undefined) {
    if (!file || upload.isPending) return
    const result = audioFileSchema.safeParse(file)
    setFileError(result.error?.issues[0].message)
    if (result.success) upload.mutate(file)
    else upload.reset()
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    send(event.target.files?.[0])
    // Permite escolher o mesmo arquivo de novo depois de um erro.
    event.target.value = ''
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault()
    setIsDragging(false)
    send(event.dataTransfer.files[0])
  }

  const error = fileError ?? upload.error?.message
  const percent = Math.round(upload.progress * 100)

  return (
    <>
      <label
        className="upload"
        data-dragging={isDragging || undefined}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept=".mp3,.wav,.flac"
          onChange={handleChange}
          disabled={upload.isPending}
        />
        <Upload size={26} aria-hidden="true" />
        {upload.isPending ? (
          <>
            <strong>{percent < 100 ? `Enviando, ${percent}%` : 'Conferindo o áudio…'}</strong>
            <progress value={upload.progress} aria-label="Progresso do envio" />
          </>
        ) : (
          <>
            <strong>Escolha uma música ou solte o arquivo aqui</strong>
            <span>MP3, WAV ou FLAC, até {MAX_SIZE_MB} MB</span>
          </>
        )}
      </label>
      {error && <Message>{error}</Message>}
    </>
  )
}

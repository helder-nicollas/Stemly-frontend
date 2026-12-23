import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { api, uploadFile } from '../../shared/api'
import { type MusicSummary, musicListSchema, uploadedSchema } from './schemas'

const MUSICS_KEY = ['musics']
const POLL_MS = 2000

const isRunning = (music: MusicSummary) =>
  music.status === 'queued' || music.status === 'processing'

export function useMusics() {
  return useQuery({
    queryKey: MUSICS_KEY,
    queryFn: () => api('/musics', musicListSchema),
    // Só pergunta de novo enquanto houver música na fila ou sendo separada.
    refetchInterval: (query) => (query.state.data?.some(isRunning) ? POLL_MS : false),
  })
}

export function useUploadMusic() {
  const client = useQueryClient()
  const [progress, setProgress] = useState(0)
  const mutation = useMutation({
    mutationFn: (file: File) => uploadFile('/musics/separate', uploadedSchema, file, setProgress),
    onMutate: () => setProgress(0),
    onSuccess: () => client.invalidateQueries({ queryKey: MUSICS_KEY }),
  })
  return { ...mutation, progress }
}

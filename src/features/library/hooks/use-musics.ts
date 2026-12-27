import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { z } from 'zod'
import { api, uploadFile } from '@/shared/api'
import { type MusicSummary, musicListSchema, uploadedSchema } from '../utils/schemas'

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

export function useDeleteMusic() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id }: MusicSummary) =>
      api(`/musics/${encodeURIComponent(id)}`, z.void(), { method: 'DELETE' }),
    onSuccess: async (_, music) => {
      // Uma consulta que já estava a caminho traria a música apagada de volta.
      await client.cancelQueries({ queryKey: MUSICS_KEY })
      client.setQueryData<MusicSummary[]>(MUSICS_KEY, (musics) =>
        musics?.filter(({ id }) => id !== music.id),
      )
      client.removeQueries({ queryKey: [...MUSICS_KEY, music.id] })
      toast.success('Música apagada', { description: music.title })
    },
    // A recusa indica que a lista na tela está desatualizada.
    onError: () => client.invalidateQueries({ queryKey: MUSICS_KEY }),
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

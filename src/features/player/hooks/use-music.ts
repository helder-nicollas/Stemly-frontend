import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api'
import { changedSchema, type Music, musicSchema } from '../utils/schemas'

const musicKey = (musicId: string) => ['musics', musicId]
const musicPath = (musicId: string) => `/musics/${encodeURIComponent(musicId)}`

export function useMusic(musicId: string) {
  return useQuery({
    queryKey: musicKey(musicId),
    queryFn: () => api(musicPath(musicId), musicSchema),
  })
}

/** Corrige os tempos por compasso. A API responde com os novos tempos fortes. */
export function useChangeBeatsPerBar(musicId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (beatsPerBar: number) =>
      api(`${musicPath(musicId)}/beats-per-bar`, changedSchema, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ beats_per_bar: beatsPerBar }),
      }),
    onSuccess: async (changes) => {
      // Uma consulta que já estava a caminho traria a contagem antiga de volta.
      await client.cancelQueries({ queryKey: musicKey(musicId) })
      client.setQueryData<Music>(musicKey(musicId), (music) => music && { ...music, ...changes })
    },
  })
}

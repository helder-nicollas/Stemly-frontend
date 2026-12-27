import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../../../shared/api'
import { changedSchema, type Music, musicSchema, type TimeSignature } from '../utils/schemas'

const musicKey = (musicId: string) => ['musics', musicId]
const musicPath = (musicId: string) => `/musics/${encodeURIComponent(musicId)}`

export function useMusic(musicId: string) {
  return useQuery({
    queryKey: musicKey(musicId),
    queryFn: () => api(musicPath(musicId), musicSchema),
  })
}

/** Corrige a fórmula. A API responde com os novos tempos fortes. */
export function useChangeTimeSignature(musicId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (signature: TimeSignature) =>
      api(`${musicPath(musicId)}/time-signature`, changedSchema, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ time_signature: signature }),
      }),
    onSuccess: async (changes) => {
      // Uma consulta que já estava a caminho traria a fórmula antiga de volta.
      await client.cancelQueries({ queryKey: musicKey(musicId) })
      client.setQueryData<Music>(musicKey(musicId), (music) => music && { ...music, ...changes })
    },
  })
}

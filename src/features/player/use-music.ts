import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { api } from '../../shared/api'
import { separationStatus } from '../library/schemas'

const separationSchema = z.object({
  id: z.uuid(),
  status: separationStatus,
  stems: z.array(z.string()),
})

export const TIME_SIGNATURES = ['2/4', '3/4', '4/4', '5/4', '6/4', '6/8', '7/8', '12/8'] as const

const timeSignature = z.enum(TIME_SIGNATURES)

const musicSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  // Segundos de cada batida. null: sem análise. Lista vazia: música sem batida.
  beats: z.array(z.number()).nullable(),
  downbeats: z.array(z.number()).nullable(),
  time_signature: timeSignature.nullable(),
  separations: z.array(separationSchema),
})

const changedSchema = z.object({
  time_signature: timeSignature,
  downbeats: z.array(z.number()),
})

export type Music = z.infer<typeof musicSchema>
export type TimeSignature = z.infer<typeof timeSignature>
export type Separation = z.infer<typeof separationSchema>
export type Rhythm = Pick<Music, 'beats' | 'downbeats'>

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

export function stemUrl(separationId: string, type: string): string {
  return `/api/separations/${separationId}/stems/${encodeURIComponent(type)}`
}

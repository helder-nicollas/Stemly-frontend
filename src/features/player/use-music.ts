import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { api } from '../../shared/api'
import { separationStatus } from '../library/schemas'

const separationSchema = z.object({
  id: z.uuid(),
  status: separationStatus,
  stems: z.array(z.string()),
})

const musicSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  // Segundos de cada batida. null: sem análise. Lista vazia: música sem batida.
  beats: z.array(z.number()).nullable(),
  downbeats: z.array(z.number()).nullable(),
  separations: z.array(separationSchema),
})

export type Separation = z.infer<typeof separationSchema>
export type Rhythm = Pick<z.infer<typeof musicSchema>, 'beats' | 'downbeats'>

export function useMusic(musicId: string) {
  return useQuery({
    queryKey: ['musics', musicId],
    queryFn: () => api(`/musics/${encodeURIComponent(musicId)}`, musicSchema),
  })
}

export function stemUrl(separationId: string, type: string): string {
  return `/api/separations/${separationId}/stems/${encodeURIComponent(type)}`
}

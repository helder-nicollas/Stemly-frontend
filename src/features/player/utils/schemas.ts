import { z } from 'zod'
import { separationStatus } from '@/shared/schemas'

const separationSchema = z.object({
  id: z.uuid(),
  status: separationStatus,
  stems: z.array(z.string()),
})

export const musicSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  // Segundos de cada batida. null: sem análise. Lista vazia: música sem batida.
  beats: z.array(z.number()).nullable(),
  downbeats: z.array(z.number()).nullable(),
  /** Quantos tempos há em cada compasso. */
  beats_per_bar: z.number().nullable(),
  separations: z.array(separationSchema),
})

export const changedSchema = z.object({
  beats_per_bar: z.number(),
  downbeats: z.array(z.number()),
})

export type Music = z.infer<typeof musicSchema>
export type Separation = z.infer<typeof separationSchema>
export type Rhythm = Pick<Music, 'beats' | 'downbeats'>

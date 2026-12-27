import { z } from 'zod'
import { separationStatus } from '../../../shared/schemas'

const separationSchema = z.object({
  id: z.uuid(),
  status: separationStatus,
  stems: z.array(z.string()),
})

export const TIME_SIGNATURES = ['2/4', '3/4', '4/4', '5/4', '6/4', '6/8', '7/8', '12/8'] as const

const timeSignature = z.enum(TIME_SIGNATURES)

export const musicSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  // Segundos de cada batida. null: sem análise. Lista vazia: música sem batida.
  beats: z.array(z.number()).nullable(),
  downbeats: z.array(z.number()).nullable(),
  time_signature: timeSignature.nullable(),
  separations: z.array(separationSchema),
})

export const changedSchema = z.object({
  time_signature: timeSignature,
  downbeats: z.array(z.number()),
})

export type Music = z.infer<typeof musicSchema>
export type TimeSignature = z.infer<typeof timeSignature>
export type Separation = z.infer<typeof separationSchema>
export type Rhythm = Pick<Music, 'beats' | 'downbeats'>

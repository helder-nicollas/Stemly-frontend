import { z } from 'zod'
import { CLICK_SOUNDS } from '@/shared/click-track'
import { MAX_BPM, MIN_BPM } from './tempo'

const ACCENTS = ['strong', 'normal', 'mute'] as const

/** Como um tempo soa. */
export type Accent = (typeof ACCENTS)[number]

export const SUBDIVISIONS = ['1', '2', '3', '4'] as const

/** Quantas notas cabem em um tempo. */
export type Subdivision = (typeof SUBDIVISIONS)[number]

export const MAX_BEATS = 12

const DEFAULT_ACCENTS: Accent[] = ['strong', 'normal', 'normal', 'normal']

// Um valor ausente ou inválido volta ao padrão, sem perder os outros.
const settingsSchema = z.object({
  bpm: z.number().int().min(MIN_BPM).max(MAX_BPM).catch(100),
  /** Um para cada tempo. O tamanho da lista é a quantidade de tempos. */
  accents: z.array(z.enum(ACCENTS)).min(1).max(MAX_BEATS).catch(DEFAULT_ACCENTS),
  subdivision: z.enum(SUBDIVISIONS).catch('1'),
  sound: z.enum(CLICK_SOUNDS).catch('wood'),
  volume: z.number().min(0).max(1).catch(0.7),
})

export type MetronomeSettings = z.infer<typeof settingsSchema>

export function parseSettings(text: string | null): MetronomeSettings {
  try {
    return settingsSchema.parse(JSON.parse(text ?? '{}'))
  } catch {
    return settingsSchema.parse({})
  }
}

/** Muda a quantidade de tempos. Os que ficam mantêm a força, e os novos são normais. */
export function resizeAccents(accents: Accent[], count: number): Accent[] {
  return Array.from({ length: count }, (_, i) => accents[i] ?? 'normal')
}

/** Forte, normal, mudo e forte de novo. */
export function nextAccent(accent: Accent): Accent {
  return ACCENTS[(ACCENTS.indexOf(accent) + 1) % ACCENTS.length]
}

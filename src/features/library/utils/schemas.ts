import { z } from 'zod'
import { separationStatus } from '../../../shared/schemas'

export const MAX_SIZE_MB = 100

export const musicListSchema = z.array(
  z.object({
    id: z.uuid(),
    title: z.string(),
    duration_seconds: z.number(),
    created_at: z.string(),
    status: separationStatus.nullable(),
  }),
)

export const uploadedSchema = z.object({
  separation_id: z.uuid(),
  music_id: z.uuid(),
  status: separationStatus,
})

// Recusa o arquivo errado na hora, sem gastar tempo enviando.
export const audioFileSchema = z
  .file()
  .max(MAX_SIZE_MB * 1024 * 1024, `O limite é de ${MAX_SIZE_MB} MB`)
  .refine(({ name }) => /\.(mp3|wav|flac)$/i.test(name), 'Use um arquivo MP3, WAV ou FLAC')

export type MusicSummary = z.infer<typeof musicListSchema>[number]

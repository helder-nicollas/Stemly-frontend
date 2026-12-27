import { z } from 'zod'

// O que mais de uma feature usa. O resto fica no schemas.ts de cada uma.

export const emailSchema = z.email('Digite um e-mail válido')

export const userSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
})

export const separationStatus = z.enum(['queued', 'processing', 'completed', 'failed'])

export type User = z.infer<typeof userSchema>
export type SeparationStatus = z.infer<typeof separationStatus>

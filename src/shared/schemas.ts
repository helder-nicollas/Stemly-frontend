import { z } from 'zod'

// O que mais de uma feature usa. O resto fica no schemas.ts de cada uma.

export const emailSchema = z.email('Digite um e-mail válido')

// A mesma regra do backend, para avisar antes de enviar. O backend confere de novo.
export const nameSchema = z
  .string()
  .trim()
  .min(1, 'Digite seu nome')
  .max(100, 'Use no máximo 100 caracteres')

export const userSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  // Opcional até o backend enviar a data.
  created_at: z.string().optional(),
})

export const separationStatus = z.enum(['queued', 'processing', 'completed', 'failed'])

export type User = z.infer<typeof userSchema>
export type SeparationStatus = z.infer<typeof separationStatus>

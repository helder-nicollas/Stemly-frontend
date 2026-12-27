import { z } from 'zod'
import { emailSchema } from '../../../shared/schemas'

// As mesmas regras do backend, para avisar antes de enviar. O backend confere de novo.
export const signupSchema = z.object({
  name: z.string().trim().min(1, 'Digite seu nome').max(100, 'Use no máximo 100 caracteres'),
  email: emailSchema,
  password: z
    .string()
    .min(8, 'Use pelo menos 8 caracteres')
    .max(128, 'Use no máximo 128 caracteres'),
})

export type SignupData = z.infer<typeof signupSchema>

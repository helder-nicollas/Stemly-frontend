import { z } from 'zod'
import { emailSchema } from '../../../shared/schemas'

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Digite sua senha'),
})

export type LoginData = z.infer<typeof loginSchema>

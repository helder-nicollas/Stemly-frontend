import { z } from 'zod'
import { emailSchema } from '@/shared/schemas'

export const linkSchema = z.object({ email: z.string() })

export const confirmSchema = z.object({
  password: z.string().min(1, 'Digite sua senha'),
})

export const newLinkSchema = z.object({ email: emailSchema })

export type ConfirmData = z.infer<typeof confirmSchema>
export type NewLinkData = z.infer<typeof newLinkSchema>

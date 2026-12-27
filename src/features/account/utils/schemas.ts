import { z } from 'zod'
import { nameSchema } from '@/shared/schemas'

export const profileSchema = z.object({ name: nameSchema })

export const deleteAccountSchema = z.object({
  password: z.string().min(1, 'Digite sua senha'),
})

export const usageSchema = z.object({
  musics_count: z.number(),
  storage_bytes: z.number(),
})

export type ProfileData = z.infer<typeof profileSchema>
export type DeleteAccountData = z.infer<typeof deleteAccountSchema>

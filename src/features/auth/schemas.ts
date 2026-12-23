import { z } from 'zod'

const email = z.email('Digite um e-mail válido')

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Digite sua senha'),
})

// As mesmas regras do backend, para avisar antes de enviar. O backend confere de novo.
export const signupSchema = z.object({
  name: z.string().trim().min(1, 'Digite seu nome').max(100, 'Use no máximo 100 caracteres'),
  email,
  password: z
    .string()
    .min(8, 'Use pelo menos 8 caracteres')
    .max(128, 'Use no máximo 128 caracteres'),
})

export const userSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
})

export type LoginData = z.infer<typeof loginSchema>
export type SignupData = z.infer<typeof signupSchema>
export type User = z.infer<typeof userSchema>

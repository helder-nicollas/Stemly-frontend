import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { postJson } from '@/shared/api'
import type { SignupData } from '../utils/schemas'

/** Cria a conta, mas não entra: antes, a pessoa confirma o e-mail pelo link. */
export function useSignup() {
  return useMutation({
    // A resposta não é usada.
    mutationFn: (data: SignupData) => postJson('/auth/register', z.unknown(), data),
  })
}

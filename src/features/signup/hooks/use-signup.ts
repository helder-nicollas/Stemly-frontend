import { useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { postJson } from '@/shared/api'
import { USER_KEY } from '@/shared/query-client'
import { startSession } from '@/shared/session'
import type { SignupData } from '../utils/schemas'

export function useSignup() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ name, email, password }: SignupData) => {
      // A resposta não é usada: quem entrou vem do login, logo abaixo.
      await postJson('/auth/register', z.unknown(), { name, email, password })
      return startSession({ email, password })
    },
    onSuccess: (user) => client.setQueryData(USER_KEY, user),
  })
}

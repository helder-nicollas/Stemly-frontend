import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { postJson } from '@/shared/api'

/** Pede outro link. A API responde igual quando o e-mail não tem cadastro pendente. */
export function useRequestConfirmation() {
  return useMutation({
    mutationFn: (email: string) => postJson('/auth/confirmation-email', z.unknown(), { email }),
  })
}

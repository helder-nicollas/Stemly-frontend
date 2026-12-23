import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { ApiError, api, postJson } from '../../shared/api'
import { USER_KEY, forgetUser } from '../../shared/query-client'
import { type LoginData, type SignupData, type User, userSchema } from './schemas'

async function fetchUser(): Promise<User | null> {
  try {
    return await api('/auth/me', userSchema)
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null
    throw error
  }
}

/** O JavaScript não lê o cookie de login, então pergunta à API quem está logado. */
export function useUser() {
  return useQuery({ queryKey: USER_KEY, queryFn: fetchUser, staleTime: Infinity })
}

export function useLogin() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (data: LoginData) => {
      await postJson('/auth/login', z.void(), data)
      return fetchUser()
    },
    onSuccess: (user) => client.setQueryData(USER_KEY, user),
  })
}

export function useSignup() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ name, email, password }: SignupData) => {
      await postJson('/auth/register', userSchema, { name, email, password })
      await postJson('/auth/login', z.void(), { email, password })
      return fetchUser()
    },
    onSuccess: (user) => client.setQueryData(USER_KEY, user),
  })
}

export function useLogout() {
  return useMutation({
    mutationFn: () => postJson('/auth/logout', z.void()),
    onSuccess: forgetUser,
  })
}

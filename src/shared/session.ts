import { z } from 'zod'
import { ApiError, api, postJson } from './api'
import { type User, userSchema } from './schemas'

type Credentials = { email: string; password: string }

/** O JavaScript não lê o cookie de login, então pergunta à API quem está logado. */
export async function fetchUser(): Promise<User | null> {
  try {
    return await api('/auth/me', userSchema)
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null
    throw error
  }
}

/** Entra na conta e devolve quem entrou. */
export async function startSession({ email, password }: Credentials): Promise<User | null> {
  await postJson('/auth/login', z.void(), { email, password })
  return fetchUser()
}

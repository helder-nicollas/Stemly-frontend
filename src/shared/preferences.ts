import { z } from 'zod'
import { CLICK_SOUNDS } from './click-track'
import { THEMES } from './theme'

// O index.html usa a mesma chave, para aplicar o tema antes de a tela aparecer.
const STORAGE_KEY = 'stemly-preferences'

// Um valor ausente ou inválido volta ao padrão, sem perder os outros.
const preferencesSchema = z.object({
  theme: z.enum(THEMES).catch('dark'),
  clickVolume: z.number().min(0).max(1).catch(0.5),
  clickSound: z.enum(CLICK_SOUNDS).catch('beep'),
  isDownbeatAccented: z.boolean().catch(true),
})

export type Preferences = z.infer<typeof preferencesSchema>

const listeners = new Set<() => void>()
let preferences = parse(readStorage())

// Dispara quando outra aba muda as preferências. Sem chave, tudo foi apagado.
window.addEventListener('storage', ({ key, newValue }) => {
  if (key === STORAGE_KEY || key === null) replace(parse(newValue))
})

export function getPreferences(): Preferences {
  return preferences
}

export function changePreferences(change: Partial<Preferences>): void {
  replace({ ...preferences, ...change })
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
  } catch {
    // Com o armazenamento bloqueado, a escolha vale até a página fechar.
  }
}

export function subscribePreferences(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function replace(next: Preferences): void {
  preferences = next
  for (const listener of listeners) listener()
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function parse(text: string | null): Preferences {
  try {
    return preferencesSchema.parse(JSON.parse(text ?? '{}'))
  } catch {
    return preferencesSchema.parse({})
  }
}

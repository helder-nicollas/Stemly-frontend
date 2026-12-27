import { Monitor, Moon, Sun } from 'lucide-react'
import { Segmented } from '@/components/segmented'
import { usePreferences } from '@/hooks/use-preferences'
import { changePreferences } from '@/shared/preferences'

export function AppearancePreferences() {
  const { theme } = usePreferences()
  return (
    <Segmented
      label="Tema"
      options={[
        { value: 'light', label: 'Claro', icon: Sun },
        { value: 'dark', label: 'Escuro', icon: Moon },
        { value: 'system', label: 'Sistema', icon: Monitor },
      ]}
      value={theme}
      onChange={(next) => changePreferences({ theme: next })}
    />
  )
}

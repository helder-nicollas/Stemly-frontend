import { useSyncExternalStore } from 'react'
import { getPreferences, type Preferences, subscribePreferences } from '@/shared/preferences'

/** As escolhas da pessoa neste navegador. Para mudar uma, use o `changePreferences`. */
export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribePreferences, getPreferences)
}

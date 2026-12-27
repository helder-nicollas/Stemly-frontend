import '@fontsource-variable/figtree'
import { QueryClientProvider } from '@tanstack/react-query'
import { Tooltip } from 'radix-ui'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Toaster } from '@/components/toaster'
import { getPreferences, subscribePreferences } from '@/shared/preferences'
import { queryClient } from '@/shared/query-client'
import { applyTheme } from '@/shared/theme'
import { App } from './app'
import './index.css'

applyTheme(getPreferences().theme)
subscribePreferences(() => applyTheme(getPreferences().theme))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Tooltip.Provider delayDuration={400}>
          <App />
        </Tooltip.Provider>
        <Toaster />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)

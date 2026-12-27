import { PageHeader } from '@/components/page-header'
import { PageSection } from '@/components/page-section'
import { AppearancePreferences } from './components/appearance-preferences'
import { MetronomePreferences } from './components/metronome-preferences'

export function PreferencesPage() {
  return (
    <>
      <PageHeader title="Preferências" />
      <main className="page">
        <div className="page-narrow">
          <PageSection title="Metrônomo" subtitle="Vale para todas as músicas.">
            <MetronomePreferences />
          </PageSection>
          <hr />
          <PageSection title="Aparência" subtitle="As cores do app neste navegador.">
            <AppearancePreferences />
          </PageSection>
        </div>
      </main>
    </>
  )
}

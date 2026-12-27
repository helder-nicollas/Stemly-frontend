import { PageHeader } from '@/components/page-header'
import { PageSection } from '@/components/page-section'
import type { User } from '@/shared/schemas'
import { AccountIdentity } from './components/account-identity'
import { DeleteAccount } from './components/delete-account'
import { ProfileForm } from './components/profile-form'
import { UsageSummary } from './components/usage-summary'

export function AccountPage({ user }: { user: User }) {
  return (
    <>
      <PageHeader title="Minha conta" />
      <main className="page">
        <div className="page-narrow">
          <AccountIdentity user={user} />
          <hr />
          <PageSection title="Dados pessoais" subtitle="Como você aparece na Stemly.">
            <ProfileForm user={user} />
          </PageSection>
          <hr />
          <PageSection
            title="Seu uso"
            subtitle="As músicas que você enviou e as faixas separadas."
          >
            <UsageSummary />
          </PageSection>
          <hr />
          <PageSection title="Danger zone" subtitle="Ações que não dá para desfazer.">
            <DeleteAccount />
          </PageSection>
        </div>
      </main>
    </>
  )
}

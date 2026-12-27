import { PageHeader } from '@/components/page-header'
import type { User } from '@/shared/schemas'
import { AccountIdentity } from './components/account-identity'
import { AccountSection } from './components/account-section'
import { DeleteAccount } from './components/delete-account'
import { ProfileForm } from './components/profile-form'
import { UsageSummary } from './components/usage-summary'
import './account-page.css'

export function AccountPage({ user }: { user: User }) {
  return (
    <>
      <PageHeader title="Minha conta" />
      <main className="page">
        <div className="account">
          <AccountIdentity user={user} />
          <hr />
          <AccountSection title="Dados pessoais" subtitle="Como você aparece na Stemly.">
            <ProfileForm user={user} />
          </AccountSection>
          <hr />
          <AccountSection
            title="Seu uso"
            subtitle="As músicas que você enviou e as faixas separadas."
          >
            <UsageSummary />
          </AccountSection>
          <hr />
          <AccountSection title="Danger zone" subtitle="Ações que não dá para desfazer.">
            <DeleteAccount />
          </AccountSection>
        </div>
      </main>
    </>
  )
}

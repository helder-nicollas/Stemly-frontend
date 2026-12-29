import { Navigate, Route, Routes } from 'react-router'
import { Message } from '@/components/message'
import { AccountPage } from '@/features/account/account-page'
import { CheckEmailPage } from '@/features/check-email/check-email-page'
import { ConfirmEmailPage } from '@/features/confirm-email/confirm-email-page'
import { LibraryPage } from '@/features/library/library-page'
import { LoginPage } from '@/features/login/login-page'
import { MetronomePage } from '@/features/metronome/metronome-page'
import { PlayerPage } from '@/features/player/player-page'
import { PreferencesPage } from '@/features/preferences/preferences-page'
import { SignupPage } from '@/features/signup/signup-page'
import { SubscriptionsPage } from '@/features/subscriptions/subscriptions-page'
import { useUser } from '@/hooks/use-session'
import { Layout } from './layout'

export function App() {
  const { data: user, error, isPending } = useUser()

  if (isPending) return null
  if (error) return <Message>{error.message}</Message>

  if (!user) {
    return (
      <Routes>
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/check-email" element={<CheckEmailPage />} />
        <Route path="/confirm-email" element={<ConfirmEmailPage />} />
        <Route path="*" element={<LoginPage />} />
      </Routes>
    )
  }

  return (
    <Routes>
      {/* Também com login: quem abre o link pode estar em outra conta neste navegador. */}
      <Route path="/confirm-email" element={<ConfirmEmailPage />} />
      <Route element={<Layout user={user} />}>
        <Route index element={<LibraryPage />} />
        <Route path="/musics/:musicId" element={<PlayerPage />} />
        <Route path="/metronome" element={<MetronomePage />} />
        <Route path="/account" element={<AccountPage user={user} />} />
        <Route path="/preferences" element={<PreferencesPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

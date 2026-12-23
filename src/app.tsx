import { Navigate, Route, Routes } from 'react-router'
import { AccountPage } from './features/account/account-page'
import { LoginPage } from './features/auth/login-page'
import { SignupPage } from './features/auth/signup-page'
import { useUser } from './features/auth/use-auth'
import { LibraryPage } from './features/library/library-page'
import { PlayerPage } from './features/player/player-page'
import { SubscriptionsPage } from './features/subscriptions/subscriptions-page'
import { Layout } from './layout'
import { Message } from './components/message/message'

export function App() {
  const { data: user, error, isPending } = useUser()

  if (isPending) return null
  if (error) return <Message>{error.message}</Message>

  if (!user) {
    return (
      <Routes>
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<LoginPage />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route element={<Layout user={user} />}>
        <Route index element={<LibraryPage />} />
        <Route path="/musics/:musicId" element={<PlayerPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

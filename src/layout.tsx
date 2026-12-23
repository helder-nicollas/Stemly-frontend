import { LogOut } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import { Button } from './components/button/button'
import { Logo } from './components/logo/logo'
import type { User } from './features/auth/schemas'
import { useLogout } from './features/auth/use-auth'
import './layout.css'

export function Layout({ user }: { user: User }) {
  const logout = useLogout()
  return (
    <>
      <header className="topbar">
        <Link to="/" aria-label="Stemly, suas músicas">
          <Logo />
        </Link>
        <span className="topbar-user">{user.name}</span>
        <Button variant="quiet" onClick={() => logout.mutate()} disabled={logout.isPending}>
          <LogOut size={18} aria-hidden="true" />
          Sair
        </Button>
      </header>
      <Outlet />
    </>
  )
}

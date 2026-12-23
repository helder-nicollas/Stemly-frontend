import { ChevronDown, CreditCard, LogOut, User as UserIcon } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import { Avatar } from './components/avatar/avatar'
import { Button } from './components/button/button'
import { Dropdown, DropdownItem, DropdownSeparator } from './components/dropdown/dropdown'
import { Logo } from './components/logo/logo'
import type { User } from './features/auth/schemas'
import { useLogout } from './features/auth/use-auth'
import './layout.css'

export function Layout({ user }: { user: User }) {
  return (
    <>
      <header className="topbar">
        <Link to="/" aria-label="Stemly, suas músicas">
          <Logo />
        </Link>
        <UserMenu user={user} />
      </header>
      <Outlet />
    </>
  )
}

function UserMenu({ user }: { user: User }) {
  const logout = useLogout()
  return (
    <Dropdown
      trigger={
        <Button variant="ghost" aria-label={`Menu de ${user.name}`} isLoading={logout.isPending}>
          <Avatar name={user.name} />
          <ChevronDown size={18} aria-hidden="true" />
        </Button>
      }
    >
      <DropdownItem asChild>
        <Link to="/account">
          <UserIcon size={18} aria-hidden="true" />
          Minha conta
        </Link>
      </DropdownItem>
      <DropdownItem asChild>
        <Link to="/subscriptions">
          <CreditCard size={18} aria-hidden="true" />
          Assinaturas
        </Link>
      </DropdownItem>
      <DropdownSeparator />
      <DropdownItem onSelect={() => logout.mutate()}>
        <LogOut size={18} aria-hidden="true" />
        Sair
      </DropdownItem>
    </Dropdown>
  )
}

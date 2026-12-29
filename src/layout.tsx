import {
  ChevronsUpDown,
  CreditCard,
  ListMusic,
  LogOut,
  Metronome,
  SlidersHorizontal,
  User as UserIcon,
} from 'lucide-react'
import { Link, Outlet } from 'react-router'
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'
import { Dropdown, DropdownItem, DropdownSeparator } from '@/components/dropdown'
import { Sidebar, type SidebarItem } from '@/components/sidebar'
import { useLogout } from '@/hooks/use-session'
import type { User } from '@/shared/schemas'
import './layout.css'

// Uma nova funcionalidade entra no menu com mais uma linha aqui.
const FEATURES: SidebarItem[] = [
  { label: 'Suas músicas', to: '/', icon: ListMusic, childPaths: ['/musics/'] },
  { label: 'Metrônomo', to: '/metronome', icon: Metronome },
]

/** Cada tela traz o seu `PageHeader`, com o título e as ações dela. */
export function Layout({ user }: { user: User }) {
  return (
    <div className="layout">
      <Sidebar items={FEATURES} footer={<UserMenu user={user} />} />
      <div className="layout-content">
        <Outlet />
      </div>
    </div>
  )
}

function UserMenu({ user }: { user: User }) {
  const logout = useLogout()
  return (
    <Dropdown
      side="top"
      align="start"
      trigger={
        <Button variant="ghost" aria-label={`Menu de ${user.name}`} isLoading={logout.isPending}>
          <Avatar name={user.name} />
          <ChevronsUpDown size={16} aria-hidden="true" />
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
        <Link to="/preferences">
          <SlidersHorizontal size={18} aria-hidden="true" />
          Preferências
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

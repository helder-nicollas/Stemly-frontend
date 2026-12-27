import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { Logo } from '@/components/logo'
import { Tooltip } from '@/components/tooltip'
import './sidebar.css'

export type SidebarItem = {
  label: string
  to: string
  icon: LucideIcon
  /** Começo dos endereços das telas de dentro, que também marcam o item como ativo. */
  childPaths?: string[]
}

type Props = {
  items: SidebarItem[]
  /** Fica no rodapé. No celular, a barra é horizontal, e ele fica no fim dela. */
  footer: ReactNode
}

export function Sidebar({ items, footer }: Props) {
  const { pathname } = useLocation()

  function currentFor({ to, childPaths = [] }: SidebarItem) {
    if (pathname === to) return 'page'
    return childPaths.some((path) => pathname.startsWith(path)) || undefined
  }

  return (
    <div className="sidebar">
      <Link className="sidebar-logo" to="/" aria-label="Stemly, início">
        <Logo isCompact />
      </Link>
      <nav aria-label="Principal">
        <ul>
          {items.map((item) => (
            <li key={item.to}>
              <Tooltip text={item.label} side="right">
                <Link
                  className="sidebar-item"
                  to={item.to}
                  aria-label={item.label}
                  aria-current={currentFor(item)}
                >
                  <item.icon size={20} aria-hidden="true" />
                </Link>
              </Tooltip>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer">{footer}</div>
    </div>
  )
}

import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/button'
import './page-header.css'

type Props = {
  title: string
  /** Mostra a seta de voltar. */
  back?: { to: string; label: string }
  /** Ações da tela, à direita. */
  children?: ReactNode
}

/** O cabeçalho de cada tela. Forma uma moldura só com a Sidebar. */
export function PageHeader({ title, back, children }: Props) {
  return (
    <header className="page-header">
      {back && (
        <Button asChild variant="icon" tooltip={back.label}>
          <Link to={back.to} aria-label={back.label}>
            <ArrowLeft size={20} aria-hidden="true" />
          </Link>
        </Button>
      )}
      <h1 title={title}>{title}</h1>
      {children}
    </header>
  )
}

import { type ReactNode, useId } from 'react'
import './page-section.css'

type Props = {
  title: string
  subtitle: string
  children: ReactNode
}

export function PageSection({ title, subtitle, children }: Props) {
  const titleId = useId()
  return (
    <section className="page-section" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      <p>{subtitle}</p>
      {children}
    </section>
  )
}

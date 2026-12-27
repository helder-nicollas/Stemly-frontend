import { type ReactNode, useId } from 'react'
import './account-section.css'

type Props = {
  title: string
  subtitle: string
  children: ReactNode
}

export function AccountSection({ title, subtitle, children }: Props) {
  const titleId = useId()
  return (
    <section className="account-section" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      <p>{subtitle}</p>
      {children}
    </section>
  )
}

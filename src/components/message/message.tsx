import type { ReactNode } from 'react'
import './message.css'

export function Message({ children }: { children: ReactNode }) {
  return (
    <p className="message" role="alert">
      {children}
    </p>
  )
}

import type { ReactNode } from 'react'
import { Logo } from '../../components/logo/logo'
import './auth.css'

const LANES = [
  { color: 'var(--vocals)', seed: 1 },
  { color: 'var(--drums)', seed: 5 },
  { color: 'var(--bass)', seed: 9 },
  { color: 'var(--other)', seed: 14 },
]

function bars(seed: number) {
  return Array.from({ length: 56 }, (_, i) => {
    const wave = Math.sin(i * 0.31 + seed) * Math.sin(i * 0.083 * seed + 1)
    return 14 + Math.abs(wave) * 66 + ((i * seed * 7) % 13)
  })
}

export function AuthScreen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="auth">
      <div className="auth-art" aria-hidden="true">
        {LANES.map(({ color, seed }) => (
          <svg
            key={seed}
            viewBox="0 0 560 100"
            preserveAspectRatio="none"
            style={{ background: color }}
          >
            {bars(seed).map((height, i) => (
              <rect key={i} x={i * 10 + 2} y={50 - height / 2} width="5" height={height} rx="2.5" />
            ))}
          </svg>
        ))}
      </div>
      <section className="auth-panel">
        <Logo />
        <h1>{title}</h1>
        {children}
      </section>
    </main>
  )
}

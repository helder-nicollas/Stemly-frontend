import { type ReactNode, useMemo, useRef } from 'react'
import { BarGrid } from './bar-grid'
import { type Bar, layoutBars } from './bars'
import { Ruler } from './ruler'
import { fillLooseStretches, type TempoSection } from './tempo'
import { TempoHeader } from './tempo-header'
import './timeline.css'
import { useWidth } from './use-width'

type Props = {
  sections: TempoSection[]
  bars: Bar[]
  duration: number
  onSeek: (fraction: number) => void
  /** As faixas, que ficam embaixo da régua e recebem a grade. */
  children: ReactNode
}

/** Mostra onde o andamento muda e onde cai cada compasso, alinhado às ondas. */
export function Timeline({ sections, bars, duration, onSeek, children }: Props) {
  const headRef = useRef<HTMLDivElement>(null)
  const width = useWidth(headRef)
  const stretches = useMemo(() => fillLooseStretches(sections, duration), [sections, duration])
  const layout = useMemo(() => layoutBars(bars, width / duration), [bars, width, duration])
  // Sem nenhum trecho fixo, só o cabeçalho tem algo a dizer.
  const hasBars = bars.length > 0

  return (
    <div className="timeline">
      <div className="timeline-head" ref={headRef}>
        <TempoHeader stretches={stretches} duration={duration} onSeek={onSeek} />
        {hasBars && <Ruler layout={layout} duration={duration} />}
      </div>
      <div className="timeline-body">
        {children}
        {hasBars && <BarGrid lines={layout.lines} stretches={stretches} duration={duration} />}
      </div>
    </div>
  )
}

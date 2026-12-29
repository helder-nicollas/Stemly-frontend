import { Pointer, Play, Square } from 'lucide-react'
import { type MouseEvent, useCallback } from 'react'
import { Button } from '@/components/button'
import { PageHeader } from '@/components/page-header'
import { BeatPads } from './components/beat-pads'
import { MetronomeOptions } from './components/metronome-options'
import { TempoControl } from './components/tempo-control'
import { useMetronome } from './hooks/use-metronome'
import { useSettings } from './hooks/use-settings'
import { useShortcuts } from './hooks/use-shortcuts'
import { useTapTempo } from './hooks/use-tap-tempo'
import { useWakeLock } from './hooks/use-wake-lock'
import './metronome-page.css'

export function MetronomePage() {
  const { settings, change } = useSettings()
  const { engine, isPlaying, toggle } = useMetronome(settings)
  const changeBpm = useCallback((bpm: number) => change({ bpm }), [change])
  const tap = useTapTempo(changeBpm)
  useShortcuts({ onToggle: toggle, onTap: tap })
  useWakeLock(isPlaying)

  return (
    <>
      <PageHeader title="Metrônomo" />
      <main>
        <div className="metronome-page" onMouseDown={keepFocus}>
          <BeatPads
            engine={engine}
            isPlaying={isPlaying}
            accents={settings.accents}
            onChange={(accents) => change({ accents })}
          />
          <TempoControl bpm={settings.bpm} onChange={changeBpm} />
          <div className="metronome-actions">
            <Button onClick={toggle}>
              {isPlaying ? (
                <Square size={18} fill="currentColor" aria-hidden="true" />
              ) : (
                <Play size={18} fill="currentColor" aria-hidden="true" />
              )}
              {isPlaying ? 'Parar' : 'Iniciar'}
              <kbd aria-hidden="true">espaço</kbd>
            </Button>
            <Button
              variant="quiet"
              tooltip="Toque no ritmo para descobrir o andamento"
              // O toque conta quando o dedo encosta. O clique só sai quando ele levanta.
              onPointerDown={tap}
              // Sem ponteiro, o clique veio do teclado.
              onClick={(event) => event.detail === 0 && tap()}
            >
              <Pointer size={20} aria-hidden="true" />
              Tap
              <kbd aria-hidden="true">T</kbd>
            </Button>
          </div>
          <MetronomeOptions settings={settings} onChange={change} />
        </div>
      </main>
    </>
  )
}

/** Com o mouse, os botões não ficam com o foco. Assim, o espaço sempre inicia e para. */
function keepFocus(event: MouseEvent) {
  if ((event.target as HTMLElement).closest('button')) event.preventDefault()
}

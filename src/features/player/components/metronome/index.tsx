import { Metronome as MetronomeIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/button'
import { Message } from '@/components/message'
import { Popover } from '@/components/popover'
import { Select } from '@/components/select'
import { Slider } from '@/components/slider'
import { Switch } from '@/components/switch'
import { formatDuration } from '@/helpers/format'
import { getPreferences } from '@/shared/preferences'
import { useChangeBeatsPerBar } from '../../hooks/use-music'
import type { StemPlayer } from '../../services/stem-player'
import type { Music } from '../../utils/schemas'
import { findSection, type TempoSection } from '../../utils/tempo'
import './metronome.css'

// O mesmo limite da API. Com 1, todo clique é forte.
const MAX_BEATS = 12

const BEATS_OPTIONS = Object.fromEntries(
  Array.from({ length: MAX_BEATS }, (_, i) => [i + 1, String(i + 1)]),
) as Record<string, string>

type Props = {
  player: StemPlayer
  music: Music
  /** Os trechos de andamento fixo. Fora deles, o BPM é indefinido e não há clique. */
  sections: TempoSection[]
}

/**
 * Botão da barra de tocar. O estado fica aqui, para não se perder quando a caixa fecha. O
 * volume começa no das preferências, e mudar aqui vale só para esta música.
 */
export function Metronome({ player, music, sections }: Props) {
  const [isOn, setIsOn] = useState(false)
  const [volume, setVolume] = useState(() => getPreferences().clickVolume)

  useEffect(() => player.setMetronomeVolume(isOn ? volume : 0), [player, isOn, volume])

  const current = useCurrentSection(player, sections)
  const tempo = current ? `${current.bpm} BPM` : 'BPM indefinido'
  const count = music.beats_per_bar
  const beats = count && `${count} ${count === 1 ? 'tempo' : 'tempos'}`
  const summary = [beats, tempo].filter(Boolean).join(' · ')
  const percent = `${Math.round(volume * 100)}%`
  const name = ['Metrônomo', music.beats?.length && summary, isOn && 'ligado']
    .filter(Boolean)
    .join(', ')

  return (
    <Popover
      label="Metrônomo"
      trigger={
        <Button variant="quiet" aria-label={name} tooltip="Metrônomo">
          <span className="metronome-icon" data-on={isOn || undefined}>
            <MetronomeIcon size={20} aria-hidden="true" />
          </span>
          {music.beats?.length ? <span className="transport-label">{summary}</span> : null}
        </Button>
      }
    >
      {sections.length ? (
        <div className="metronome">
          <Switch
            label={
              <>
                Metrônomo <small>{tempo}</small>
              </>
            }
            checked={isOn}
            onCheckedChange={setIsOn}
          />
          <div className="metronome-volume">
            <Slider
              label="Volume do metrônomo"
              value={volume}
              max={1}
              step={0.01}
              valueText={percent}
              onChange={setVolume}
            />
            <span aria-hidden="true">{percent}</span>
          </div>
          {music.beats_per_bar && (
            <BeatsPerBarSelect musicId={music.id} value={music.beats_per_bar} />
          )}
          <p className="metronome-note">O clique toca nestes trechos:</p>
          <ul className="metronome-sections">
            {sections.map((section) => (
              <li key={section.start}>
                <button
                  type="button"
                  aria-current={section === current || undefined}
                  onClick={() => player.seek(section.start)}
                >
                  <span>
                    {formatDuration(section.start)} a {formatDuration(section.end)}
                  </span>
                  <span>{section.bpm} BPM</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="metronome-note">{explainSilence(music.beats)}</p>
      )}
    </Popover>
  )
}

/** A quantidade vem sugerida pela análise. Corrigir muda onde cai o clique forte. */
function BeatsPerBarSelect({ musicId, value }: { musicId: string; value: number }) {
  const change = useChangeBeatsPerBar(musicId)
  return (
    <div className="metronome-beats">
      <Select
        label="Tempos por compasso"
        options={BEATS_OPTIONS}
        value={String(change.isPending ? change.variables : value)}
        onChange={(beats) => change.mutate(Number(beats))}
      />
      {change.error && <Message>{change.error.message}</Message>}
    </div>
  )
}

/** Olha a posição a cada quadro, mas só renderiza de novo quando o trecho muda. */
function useCurrentSection(
  player: StemPlayer,
  sections: TempoSection[],
): TempoSection | undefined {
  const [current, setCurrent] = useState<TempoSection>()

  useEffect(() => {
    let frame = 0
    function update() {
      setCurrent(findSection(sections, player.currentTime))
      frame = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(frame)
  }, [player, sections])

  return current
}

function explainSilence(beats: number[] | null): string {
  if (!beats) return 'Sem metrônomo: as batidas desta música não foram analisadas.'
  if (!beats.length) return 'Sem metrônomo: não encontramos uma batida nesta música.'
  return 'Sem metrônomo: o andamento desta música varia, e o clique sairia do tempo.'
}

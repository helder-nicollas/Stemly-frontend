import { Metronome as MetronomeIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '../../components/button/button'
import { Popover } from '../../components/popover/popover'
import { Slider } from '../../components/slider/slider'
import { Switch } from '../../components/switch/switch'
import type { StemPlayer } from './stem-player'
import type { Rhythm } from './use-music'

type Props = { player: StemPlayer; rhythm: Rhythm }

/** Botão da barra de tocar. O estado fica aqui, para não se perder quando a caixa fecha. */
export function Metronome({ player, rhythm }: Props) {
  const [isOn, setIsOn] = useState(false)
  const [volume, setVolume] = useState(0.5)

  useEffect(() => player.setMetronomeVolume(isOn ? volume : 0), [player, isOn, volume])

  const bpm = rhythm.beats?.length ? `${beatsPerMinute(rhythm.beats)} BPM` : undefined
  const percent = `${Math.round(volume * 100)}%`
  const name = ['Metrônomo', bpm, isOn && 'ligado'].filter(Boolean).join(', ')

  return (
    <Popover
      label="Metrônomo"
      trigger={
        <Button variant="quiet" aria-label={name} tooltip="Metrônomo">
          <span className="metronome-icon" data-on={isOn || undefined}>
            <MetronomeIcon size={20} aria-hidden="true" />
          </span>
          {bpm && <span className="transport-label">{bpm}</span>}
        </Button>
      }
    >
      {bpm ? (
        <div className="metronome">
          <Switch
            label={
              <>
                Metrônomo <small>{bpm}</small>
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
        </div>
      ) : (
        <p className="metronome-empty">
          {rhythm.beats
            ? 'Sem metrônomo: não encontramos uma batida nesta música.'
            : 'Sem metrônomo: as batidas desta música não foram analisadas.'}
        </p>
      )}
    </Popover>
  )
}

/** O intervalo do meio, para um trecho mais lento ou mais rápido não pesar. */
function beatsPerMinute(beats: number[]): number {
  const gaps = beats.slice(1).map((beat, i) => beat - beats[i])
  const median = gaps.toSorted((a, b) => a - b)[Math.floor(gaps.length / 2)]
  return Math.round(60 / median)
}

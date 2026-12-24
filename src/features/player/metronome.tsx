import { Metronome as MetronomeIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Slider } from '../../components/slider/slider'
import { Toggle } from '../../components/toggle/toggle'
import type { StemPlayer } from './stem-player'
import type { Rhythm } from './use-music'

type Props = { player: StemPlayer; rhythm: Rhythm }

export function Metronome({ player, rhythm }: Props) {
  const [isOn, setIsOn] = useState(false)
  const [volume, setVolume] = useState(0.5)

  useEffect(() => player.setMetronomeVolume(isOn ? volume : 0), [player, isOn, volume])

  if (!rhythm.beats?.length) {
    return (
      <section className="metronome" aria-label="Metrônomo">
        <p>
          {rhythm.beats
            ? 'Sem metrônomo: não encontramos uma batida nesta música.'
            : 'Sem metrônomo: as batidas desta música não foram analisadas.'}
        </p>
      </section>
    )
  }

  const percent = `${Math.round(volume * 100)}%`
  return (
    <section className="metronome" aria-label="Metrônomo">
      <Toggle pressed={isOn} onPressedChange={setIsOn}>
        <MetronomeIcon size={20} aria-hidden="true" />
        Metrônomo
      </Toggle>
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
      <p>{beatsPerMinute(rhythm.beats)} BPM</p>
    </section>
  )
}

/** O intervalo do meio, para um trecho mais lento ou mais rápido não pesar. */
function beatsPerMinute(beats: number[]): number {
  const gaps = beats.slice(1).map((beat, i) => beat - beats[i])
  const median = gaps.toSorted((a, b) => a - b)[Math.floor(gaps.length / 2)]
  return Math.round(60 / median)
}

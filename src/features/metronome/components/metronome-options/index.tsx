import { Segmented } from '@/components/segmented'
import { Select } from '@/components/select'
import { Slider } from '@/components/slider'
import { CLICK_SOUND_NAMES } from '@/shared/click-track'
import {
  MAX_BEATS,
  type MetronomeSettings,
  resizeAccents,
  SUBDIVISIONS,
  type Subdivision,
} from '../../utils/settings'
import { NoteGroup } from '../note-group'
import './metronome-options.css'

const BEAT_OPTIONS = Object.fromEntries(
  Array.from({ length: MAX_BEATS }, (_, i) => [i + 1, String(i + 1)]),
) as Record<string, string>

// O desenho trata cada tempo como uma semínima, o caso mais comum.
const NOTE_NAMES: Record<Subdivision, string> = {
  1: 'Semínimas',
  2: 'Colcheias',
  3: 'Tercinas',
  4: 'Semicolcheias',
}
const BEAMS: Record<Subdivision, number> = { 1: 0, 2: 1, 3: 1, 4: 2 }

type Props = {
  settings: MetronomeSettings
  onChange: (change: Partial<MetronomeSettings>) => void
}

export function MetronomeOptions({ settings, onChange }: Props) {
  const { accents, subdivision, sound, volume } = settings
  return (
    <div className="metronome-options">
      <Select
        label="Tempos"
        options={BEAT_OPTIONS}
        value={String(accents.length)}
        onChange={(next) => onChange({ accents: resizeAccents(accents, Number(next)) })}
      />
      <Segmented
        label="Subdivisão"
        options={SUBDIVISIONS.map((value) => ({
          value,
          label: NOTE_NAMES[value],
          content: <NoteGroup count={Number(value)} beams={BEAMS[value]} />,
        }))}
        value={subdivision}
        onChange={(next) => onChange({ subdivision: next })}
      />
      <Select
        label="Som"
        options={CLICK_SOUND_NAMES}
        value={sound}
        onChange={(next) => onChange({ sound: next })}
      />
      <div className="metronome-options-volume">
        <span aria-hidden="true">Volume</span>
        <Slider
          label="Volume"
          value={volume}
          max={1}
          step={0.01}
          valueText={`${Math.round(volume * 100)}%`}
          onChange={(next) => onChange({ volume: next })}
        />
      </div>
    </div>
  )
}

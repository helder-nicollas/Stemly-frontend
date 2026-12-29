import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/button'
import { Slider } from '@/components/slider'
import { clampBpm, MAX_BPM, MIN_BPM, nameTempo } from '../../utils/tempo'
import './tempo-control.css'

type Props = { bpm: number; onChange: (bpm: number) => void }

export function TempoControl({ bpm, onChange }: Props) {
  const name = nameTempo(bpm)
  return (
    <div className="tempo-control">
      <div className="tempo-value">
        <Button
          variant="round"
          aria-label="Diminuir 1 BPM"
          onClick={() => onChange(clampBpm(bpm - 1))}
        >
          <Minus aria-hidden="true" />
        </Button>
        <p>
          <strong>{bpm}</strong>
          BPM · {name}
        </p>
        <Button
          variant="round"
          aria-label="Aumentar 1 BPM"
          onClick={() => onChange(clampBpm(bpm + 1))}
        >
          <Plus aria-hidden="true" />
        </Button>
      </div>
      <div className="tempo-range">
        <span aria-hidden="true">{MIN_BPM}</span>
        <Slider
          label="Andamento"
          value={bpm}
          min={MIN_BPM}
          max={MAX_BPM}
          step={1}
          valueText={`${bpm} BPM, ${name}`}
          onChange={onChange}
        />
        <span aria-hidden="true">{MAX_BPM}</span>
      </div>
    </div>
  )
}

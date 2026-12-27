import { Play } from 'lucide-react'
import { Button } from '@/components/button'
import { Segmented } from '@/components/segmented'
import { Slider } from '@/components/slider'
import { Switch } from '@/components/switch'
import { usePreferences } from '@/hooks/use-preferences'
import { changePreferences } from '@/shared/preferences'
import { useClickPreview } from '../../hooks/use-click-preview'
import './metronome-preferences.css'

export function MetronomePreferences() {
  const { clickVolume, clickSound, isDownbeatAccented } = usePreferences()
  const playPreview = useClickPreview()
  const percent = `${Math.round(clickVolume * 100)}%`
  return (
    <div className="metronome-preferences">
      <div>
        <span className="metronome-preferences-label">Volume inicial</span>
        <div className="metronome-preferences-volume">
          <Slider
            label="Volume inicial"
            value={clickVolume}
            max={1}
            step={0.01}
            valueText={percent}
            onChange={(next) => changePreferences({ clickVolume: next })}
          />
          <span aria-hidden="true">{percent}</span>
        </div>
        <small>Dá para mudar em cada música, no player.</small>
      </div>
      <div className="metronome-preferences-sound">
        <Segmented
          label="Som do clique"
          options={[
            { value: 'beep', label: 'Bipe' },
            { value: 'wood', label: 'Madeira' },
            { value: 'hat', label: 'Chimbal' },
          ]}
          value={clickSound}
          onChange={(next) => changePreferences({ clickSound: next })}
        />
        <Button
          variant="quiet"
          onClick={() => playPreview({ sound: clickSound, isDownbeatAccented }, clickVolume)}
        >
          <Play size={18} aria-hidden="true" />
          Ouvir
        </Button>
      </div>
      <div>
        <Switch
          label="Destacar o primeiro tempo"
          checked={isDownbeatAccented}
          onCheckedChange={(next) => changePreferences({ isDownbeatAccented: next })}
        />
        <small>O tempo 1 de cada compasso soa mais agudo e mais forte.</small>
      </div>
    </div>
  )
}

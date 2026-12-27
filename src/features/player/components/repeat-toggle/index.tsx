import { Repeat } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Toggle } from '../../../../components/toggle/toggle'
import { Tooltip } from '../../../../components/tooltip/tooltip'
import type { StemPlayer } from '../../services/stem-player'

const LABEL = 'Repetir a música'

export function RepeatToggle({ player }: { player: StemPlayer }) {
  const [isOn, setIsOn] = useState(false)

  useEffect(() => player.setLooping(isOn), [player, isOn])

  return (
    <Tooltip text={LABEL}>
      <Toggle aria-label={LABEL} pressed={isOn} onPressedChange={setIsOn}>
        <Repeat size={20} aria-hidden="true" />
      </Toggle>
    </Tooltip>
  )
}

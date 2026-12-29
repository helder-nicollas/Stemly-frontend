import { Slider as RadixSlider } from 'radix-ui'
import './slider.css'

type Props = {
  label: string
  value: number
  min?: number
  max: number
  step: number
  /** O valor em palavras, para leitores de tela. */
  valueText: string
  onChange: (value: number) => void
}

/** A cor vem do texto em volta. Setas mudam um passo, e Shift com setas muda dez. */
export function Slider({ label, value, min = 0, max, step, valueText, onChange }: Props) {
  return (
    <RadixSlider.Root
      className="slider"
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={([next]) => onChange(next)}
    >
      <RadixSlider.Track className="slider-track">
        <RadixSlider.Range className="slider-range" />
      </RadixSlider.Track>
      <RadixSlider.Thumb
        className="slider-thumb"
        aria-label={label}
        aria-valuetext={valueText}
      />
    </RadixSlider.Root>
  )
}

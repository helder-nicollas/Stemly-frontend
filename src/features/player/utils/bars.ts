import { findSection, type TempoSection } from './tempo'

export type Bar = { number: number; time: number }

export type BarLayout = {
  /** Os traços curtos da régua. */
  ticks: Bar[]
  /** Os traços longos, que continuam sobre as ondas. */
  lines: Bar[]
  /** Os compassos com número. */
  labels: Bar[]
}

// De quantos em quantos compassos desenhar. Cada passo cabe no seguinte, para um número
// sempre cair sobre uma linha, e uma linha sobre um traço.
const STEPS = [1, 2, 4, 8, 16, 32, 64, 128, 256]
// Distância mínima, em pixels, para o desenho não virar um borrão.
const MIN_GAP = { ticks: 4, lines: 40, labels: 72 }

/** Numera os compassos e deixa só os de trechos fixos. Nos soltos, eles não são confiáveis. */
export function findSteadyBars(downbeats: number[], sections: TempoSection[]): Bar[] {
  return downbeats
    .map((time, i) => ({ number: i + 1, time }))
    .filter(({ time }) => findSection(sections, time))
}

/** Escolhe o que cabe na tela. A escala é de pixels por segundo. */
export function layoutBars(bars: Bar[], scale: number): BarLayout {
  const barWidth = typicalDuration(bars) * scale
  const pick = (minGap: number) => {
    const step = STEPS.find((step) => step * barWidth >= minGap) ?? STEPS[STEPS.length - 1]
    return bars.filter(({ number }) => (number - 1) % step === 0)
  }
  return {
    ticks: pick(MIN_GAP.ticks),
    lines: pick(MIN_GAP.lines),
    labels: pick(MIN_GAP.labels),
  }
}

/** A duração do meio, que não muda com um salto entre dois trechos. */
function typicalDuration(bars: Bar[]): number {
  const durations = bars
    .slice(1)
    .map(({ time }, i) => time - bars[i].time)
    .sort((a, b) => a - b)
  return durations[Math.floor(durations.length / 2)] ?? 0
}

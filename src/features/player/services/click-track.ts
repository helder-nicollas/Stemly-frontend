import type { Rhythm } from '../utils/schemas'

// Metade da taxa da música já basta para o som do clique, e usa menos memória.
const SAMPLE_RATE = 22050
const CLICK_SECONDS = 0.04
const DECAY = 90

const DOWNBEAT = { frequency: 1800, volume: 1 }
const BEAT = { frequency: 1000, volume: 0.65 }

/**
 * Uma faixa de áudio só com os cliques, do tamanho da música. Tocar os cliques como mais
 * uma faixa garante a sincronia, mesmo ao pausar ou mudar de posição.
 */
export function createClickTrack(
  context: BaseAudioContext,
  { beats, downbeats }: Rhythm,
  duration: number,
): AudioBuffer | null {
  if (!beats?.length) return null
  const buffer = context.createBuffer(1, Math.ceil(duration * SAMPLE_RATE), SAMPLE_RATE)
  const samples = buffer.getChannelData(0)
  const strong = renderClick(DOWNBEAT)
  const weak = renderClick(BEAT)
  const opensBar = new Set(downbeats)

  for (const beat of beats) {
    const start = Math.round(beat * SAMPLE_RATE)
    const click = opensBar.has(beat) ? strong : weak
    // Um clique bem no fim é cortado, para caber na música.
    if (start < samples.length) samples.set(click.subarray(0, samples.length - start), start)
  }
  return buffer
}

function renderClick({ frequency, volume }: typeof BEAT): Float32Array {
  return Float32Array.from({ length: CLICK_SECONDS * SAMPLE_RATE }, (_, i) => {
    const time = i / SAMPLE_RATE
    return volume * Math.sin(2 * Math.PI * frequency * time) * Math.exp(-DECAY * time)
  })
}

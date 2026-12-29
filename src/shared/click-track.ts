export const CLICK_SOUNDS = ['beep', 'wood', 'hat'] as const

export type ClickSound = (typeof CLICK_SOUNDS)[number]

export const CLICK_SOUND_NAMES: Record<ClickSound, string> = {
  beep: 'Bipe',
  wood: 'Madeira',
  hat: 'Chimbal',
}

/** light é a subdivisão, mais fraca do que um tempo. */
export type ClickStrength = 'strong' | 'normal' | 'light'

export type ClickStyle = {
  sound: ClickSound
  /** O tempo 1 de cada compasso soa mais agudo e mais forte. */
  isDownbeatAccented: boolean
}

type Beats = { beats: number[] | null; downbeats: number[] | null }

type Timbre = {
  frequency: number
  downbeatFrequency: number
  /** Quanto maior, mais seco é o som. */
  decay: number
  /** A onda, entre -1 e 1, sem o volume. */
  wave: (frequency: number, time: number) => number
}

// Metade da taxa da música já basta para o som do clique, e usa menos memória.
const SAMPLE_RATE = 22050
const CLICK_SECONDS = 0.04
const DOWNBEAT_VOLUME = 1
const BEAT_VOLUME = 0.65
const SUBDIVISION_VOLUME = 0.3

// Tons que não combinam entre si soam como metal.
const METAL_RATIOS = [1, 1.34, 1.52, 1.87, 2.3]

const TIMBRES: Record<ClickSound, Timbre> = {
  beep: { frequency: 1000, downbeatFrequency: 1800, decay: 90, wave: sine },
  wood: {
    frequency: 800,
    downbeatFrequency: 1200,
    decay: 160,
    wave: (frequency, time) =>
      0.7 * sine(frequency, time) + 0.3 * sine(frequency * 2.7, time),
  },
  hat: {
    frequency: 2600,
    downbeatFrequency: 3600,
    decay: 130,
    wave: (frequency, time) =>
      METAL_RATIOS.reduce((sum, ratio) => sum + Math.sign(sine(frequency * ratio, time)), 0) /
      METAL_RATIOS.length,
  },
}

/**
 * Uma faixa de áudio só com os cliques, do tamanho da música. Tocar os cliques como mais
 * uma faixa garante a sincronia, mesmo ao pausar ou mudar de posição.
 */
export function createClickTrack(
  context: BaseAudioContext,
  { beats, downbeats }: Beats,
  duration: number,
  { sound, isDownbeatAccented }: ClickStyle,
): AudioBuffer | null {
  if (!beats?.length) return null
  const buffer = context.createBuffer(1, Math.ceil(duration * SAMPLE_RATE), SAMPLE_RATE)
  const samples = buffer.getChannelData(0)
  const timbre = TIMBRES[sound]
  const weak = renderStrength(timbre, 'normal')
  const strong = isDownbeatAccented ? renderStrength(timbre, 'strong') : weak
  const opensBar = new Set(downbeats)

  for (const beat of beats) {
    const start = Math.round(beat * SAMPLE_RATE)
    const click = opensBar.has(beat) ? strong : weak
    // Um clique bem no fim é cortado, para caber na música.
    if (start < samples.length) samples.set(click.subarray(0, samples.length - start), start)
  }
  return buffer
}

/** Um clique só, para quem agenda cada um na hora, como o metrônomo sem música. */
export function createClick(
  context: BaseAudioContext,
  sound: ClickSound,
  strength: ClickStrength,
): AudioBuffer {
  const samples = renderStrength(TIMBRES[sound], strength)
  const buffer = context.createBuffer(1, samples.length, SAMPLE_RATE)
  buffer.getChannelData(0).set(samples)
  return buffer
}

function renderStrength(timbre: Timbre, strength: ClickStrength): Float32Array {
  if (strength === 'strong') {
    return renderClick(timbre, timbre.downbeatFrequency, DOWNBEAT_VOLUME)
  }
  const volume = strength === 'normal' ? BEAT_VOLUME : SUBDIVISION_VOLUME
  return renderClick(timbre, timbre.frequency, volume)
}

function renderClick({ wave, decay }: Timbre, frequency: number, volume: number): Float32Array {
  return Float32Array.from({ length: CLICK_SECONDS * SAMPLE_RATE }, (_, i) => {
    const time = i / SAMPLE_RATE
    return volume * wave(frequency, time) * Math.exp(-decay * time)
  })
}

function sine(frequency: number, time: number): number {
  return Math.sin(2 * Math.PI * frequency * time)
}

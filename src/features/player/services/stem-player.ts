import { ApiError } from '@/shared/api'
import { type ClickStyle, createClickTrack } from '@/shared/click-track'
import type { Rhythm } from '../utils/schemas'

const SAMPLE_RATE = 44100
const START_DELAY = 0.05
// O MP3 começa com 1105 amostras de silêncio, que o navegador não remove. Sem pular esse
// trecho, as faixas tocariam 25 ms depois dos cliques.
const MP3_SILENCE = 1105 / SAMPLE_RATE
const FADE = 0.015
const PEAK_DELAY_MS = 150
// A busca do pico pula amostras e erra até 5%. A folga cobre esse erro.
const SAFE_PEAK = 0.95
const PEAK_STEP = 8

/**
 * Toca várias faixas em sincronia exata. Quatro <audio> separados se desencontram aos
 * poucos. Aqui todas as faixas seguem o mesmo relógio, o do AudioContext.
 */
export class StemPlayer {
  duration = 0
  isPlaying = false

  private context = new AudioContext({ sampleRate: SAMPLE_RATE })
  private buffers = new Map<string, AudioBuffer>()
  private gains = new Map<string, GainNode>()
  private master = this.context.createGain()
  private peakTimer = 0
  private mixPeak = 0
  private clickTrack: AudioBuffer | null = null
  private metronome = this.context.createGain()
  private metronomeVolume = 0
  private sources: AudioBufferSourceNode[] = []
  private startedAt = 0
  private offset = 0
  private isLooping = false
  private handleEnd = () => {}

  constructor() {
    this.master.connect(this.context.destination)
    this.metronome.gain.value = 0
    this.metronome.connect(this.master)
  }

  async load(
    urls: Record<string, string>,
    signal: AbortSignal,
    onProgress: (fraction: number) => void,
  ): Promise<void> {
    const types = Object.keys(urls)
    const fractions = types.map(() => 0)

    await Promise.all(
      types.map(async (type, index) => {
        const data = await download(urls[type], signal, (fraction) => {
          fractions[index] = fraction
          onProgress(fractions.reduce((sum, value) => sum + value, 0) / types.length)
        })
        const buffer = await this.context.decodeAudioData(data)
        signal.throwIfAborted()

        const gain = this.context.createGain()
        gain.connect(this.master)
        this.buffers.set(type, buffer)
        this.gains.set(type, gain)
        this.duration = Math.max(this.duration, buffer.duration - MP3_SILENCE)
      }),
    )
  }

  onEnd(handler: () => void): void {
    this.handleEnd = handler
  }

  get currentTime(): number {
    if (!this.isPlaying) return this.offset
    const elapsed = Math.max(0, this.context.currentTime - this.startedAt)
    const time = this.offset + elapsed
    // Repetindo, o relógio segue em frente e passa da duração a cada volta.
    return this.isLooping ? time % this.duration : Math.min(time, this.duration)
  }

  async play(): Promise<void> {
    if (this.isPlaying) return
    // O navegador só libera o som depois de um clique da pessoa.
    await this.context.resume()
    this.start()
  }

  pause(): void {
    this.offset = this.currentTime
    this.stop()
  }

  seek(time: number): void {
    const wasPlaying = this.isPlaying
    this.stop()
    this.offset = Math.min(Math.max(time, 0), this.duration)
    if (!wasPlaying) return
    // No fim não há mais o que tocar, a não ser repetindo: o start() recomeça do zero.
    if (this.isLooping || this.offset < this.duration) this.start()
    else this.handleEnd()
  }

  /** Repete a música toda. Vale na hora, sem interromper o som. */
  setLooping(isLooping: boolean): void {
    if (this.isPlaying) {
      // Recomeça a contagem daqui, para as voltas já dadas não entrarem na conta.
      this.offset = this.currentTime
      this.startedAt = Math.max(this.startedAt, this.context.currentTime)
    }
    this.isLooping = isLooping
    for (const source of this.sources) source.loop = isLooping
  }

  setVolumes(volumes: Record<string, number>): void {
    for (const [type, gain] of this.gains) this.fade(gain, volumes[type])

    // A soma das faixas pode passar do volume máximo e distorcer. Como no arquivo
    // baixado, tudo abaixa por igual. A conta espera a pessoa parar de mexer.
    clearTimeout(this.peakTimer)
    this.peakTimer = window.setTimeout(() => {
      this.mixPeak = findMixPeak(this.buffers, volumes)
      this.limitPeak()
    }, PEAK_DELAY_MS)
  }

  /** Prepara os cliques. Se a música está tocando, recomeça do mesmo ponto com eles. */
  setRhythm(rhythm: Rhythm, click: ClickStyle): void {
    this.clickTrack = createClickTrack(this.context, rhythm, this.duration, click)
    if (this.isPlaying) this.seek(this.currentTime)
  }

  /** O clique toca sempre, junto com as faixas. Desligar é deixar o volume em 0. */
  setMetronomeVolume(volume: number): void {
    this.metronomeVolume = volume
    this.fade(this.metronome, volume)
    this.limitPeak()
  }

  /** Os picos de volume de cada faixa, na mesma escala, para desenhar as ondas. */
  peaks(count: number): Record<string, number[]> {
    const all = [...this.buffers].map(([type, buffer]) => [type, findPeaks(buffer, count)] as const)
    const loudest = Math.max(...all.flatMap(([, peaks]) => peaks), 0.001)
    return Object.fromEntries(
      all.map(([type, peaks]) => [type, peaks.map((peak) => peak / loudest)]),
    )
  }

  dispose(): void {
    this.stop()
    clearTimeout(this.peakTimer)
    this.buffers.clear()
    void this.context.close()
  }

  /** Conta o pior caso: um clique no ponto mais alto da música. */
  private limitPeak(): void {
    const peak = this.mixPeak + this.metronomeVolume
    this.fade(this.master, SAFE_PEAK / Math.max(peak, SAFE_PEAK))
  }

  private fade(node: GainNode, volume: number): void {
    // Uma transição curta evita o estalo de uma mudança brusca de volume.
    node.gain.setTargetAtTime(volume, this.context.currentTime, FADE)
  }

  private start(): void {
    if (this.isPlaying) return
    if (this.offset >= this.duration) this.offset = 0
    this.startedAt = this.context.currentTime + START_DELAY
    const play = (buffer: AudioBuffer, output: GainNode, skip: number) => {
      // O próprio navegador volta ao começo, no mesmo instante em todas as faixas e nos
      // cliques. Reiniciar por aqui deixaria uma pausa a cada volta.
      const source = new AudioBufferSourceNode(this.context, {
        buffer,
        loop: this.isLooping,
        loopStart: skip,
        loopEnd: skip + this.duration,
      })
      source.connect(output)
      source.start(this.startedAt, this.offset + skip)
      return source
    }
    const sources = [...this.buffers].map(([type, buffer]) =>
      play(buffer, this.gains.get(type)!, MP3_SILENCE),
    )
    if (this.clickTrack) sources.push(play(this.clickTrack, this.metronome, 0))
    sources[0].onended = () => {
      // Este evento também dispara no stop(), que troca a lista antes.
      if (this.sources !== sources) return
      this.stop()
      this.offset = 0
      this.handleEnd()
    }
    this.sources = sources
    this.isPlaying = true
  }

  private stop(): void {
    const sources = this.sources
    this.sources = []
    this.isPlaying = false
    for (const source of sources) source.stop()
  }
}

async function download(
  url: string,
  signal: AbortSignal,
  onProgress: (fraction: number) => void,
): Promise<ArrayBuffer> {
  const response = await fetch(url, { signal })
  if (!response.ok || !response.body) {
    throw new ApiError(response.status, {
      detail: 'Não foi possível carregar as faixas',
      errors: [],
    })
  }
  const total = Number(response.headers.get('Content-Length'))
  let received = 0
  const counter = new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
    transform(chunk, controller) {
      received += chunk.length
      if (total) onProgress(received / total)
      controller.enqueue(chunk)
    },
  })
  return new Response(response.body.pipeThrough(counter)).arrayBuffer()
}

function findPeaks(buffer: AudioBuffer, count: number): number[] {
  const samples = buffer.getChannelData(0)
  const size = Math.floor(samples.length / count)
  return Array.from({ length: count }, (_, bar) => {
    let peak = 0
    // Olhar 1 a cada 8 amostras já dá o mesmo desenho, bem mais rápido.
    for (let i = bar * size; i < (bar + 1) * size; i += 8) {
      peak = Math.max(peak, Math.abs(samples[i]))
    }
    return peak
  })
}

function findMixPeak(
  buffers: Map<string, AudioBuffer>,
  volumes: Record<string, number>,
): number {
  const audible = [...buffers].filter(([type]) => volumes[type] > 0)
  let peak = 0
  for (const channel of [0, 1]) {
    const stems = audible.map(([type, buffer]) => ({
      samples: buffer.getChannelData(Math.min(channel, buffer.numberOfChannels - 1)),
      volume: volumes[type],
    }))
    const length = Math.max(0, ...stems.map(({ samples }) => samples.length))
    for (let i = 0; i < length; i += PEAK_STEP) {
      let sum = 0
      for (const { samples, volume } of stems) sum += (samples[i] ?? 0) * volume
      peak = Math.max(peak, Math.abs(sum))
    }
  }
  return peak
}

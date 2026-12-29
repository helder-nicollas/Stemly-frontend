import { type ClickSound, type ClickStrength, createClick } from '@/shared/click-track'
import type { MetronomeSettings } from '../utils/settings'

// De quanto em quanto tempo procurar cliques para agendar, em milissegundos.
const CHECK_INTERVAL = 25
// Com quantos segundos de folga agendar. Uma folga curta deixa as mudanças quase imediatas.
const LOOKAHEAD = 0.12
// Com a aba escondida, o navegador pode acordar a página só uma vez por segundo.
const HIDDEN_LOOKAHEAD = 1.5
// O primeiro clique espera um pouco, para não sair cortado.
const START_DELAY = 0.06

type Clicks = Record<ClickStrength, AudioBuffer>

/** O tempo que está sendo agendado. O andamento não muda no meio dele. */
type Beat = { index: number; start: number; period: number; subdivision: number; note: number }

/**
 * Toca o clique sem música. O setInterval só decide quando agendar. Quem marca o instante é o
 * relógio do áudio, que não atrasa quando a página está ocupada.
 */
export class MetronomeEngine {
  private context: AudioContext | null = null
  private output: GainNode | null = null
  /** Liga os cliques de uma execução. Soltá-lo cala os que já foram agendados. */
  private run: GainNode | null = null
  private clicks: Clicks | null = null
  private clickSound: ClickSound | null = null
  private settings: MetronomeSettings
  private beat: Beat | null = null
  private timer = 0
  /** Os tempos agendados que ainda não soaram. Um null apaga o que estava aceso. */
  private upcoming: { index: number | null; time: number }[] = []
  private heardBeat: number | null = null

  constructor(settings: MetronomeSettings) {
    this.settings = settings
  }

  /** Uma mudança de andamento, subdivisão ou quantidade de tempos vale a partir do próximo tempo. */
  configure(settings: MetronomeSettings): void {
    this.settings = settings
    if (!this.context || !this.output) return
    this.output.gain.setTargetAtTime(settings.volume, this.context.currentTime, 0.01)
    this.loadClicks(this.context)
  }

  start(): void {
    this.stop()
    // O navegador só libera o som depois de um clique ou de uma tecla.
    const context = this.open()
    void context.resume()
    this.run = new GainNode(context)
    this.run.connect(this.output!)
    this.beat = this.createBeat(0, context.currentTime + START_DELAY)
    this.schedule()
    this.timer = window.setInterval(this.schedule, CHECK_INTERVAL)
    document.addEventListener('visibilitychange', this.schedule)
  }

  stop(): void {
    window.clearInterval(this.timer)
    document.removeEventListener('visibilitychange', this.schedule)
    this.run?.disconnect()
    this.run = null
    this.beat = null
    this.upcoming = []
    this.heardBeat = null
  }

  close(): void {
    this.stop()
    void this.context?.close()
    this.context = null
    this.output = null
    this.clicks = null
    this.clickSound = null
  }

  get isRunning(): boolean {
    return this.beat !== null
  }

  /** O tempo que se ouve agora, a partir de zero, ou null com o metrônomo parado. */
  get currentBeat(): number | null {
    if (!this.context) return null
    // O som leva um instante para sair, principalmente em um fone sem fio.
    const heard = this.context.currentTime - (this.context.outputLatency || 0)
    while (this.upcoming.length && this.upcoming[0].time <= heard) {
      this.heardBeat = this.upcoming.shift()!.index
    }
    return this.heardBeat
  }

  private open(): AudioContext {
    if (this.context) return this.context
    this.context = new AudioContext()
    this.output = new GainNode(this.context, { gain: this.settings.volume })
    this.output.connect(this.context.destination)
    this.loadClicks(this.context)
    return this.context
  }

  private loadClicks(context: AudioContext): void {
    const { sound } = this.settings
    if (sound === this.clickSound) return
    this.clickSound = sound
    this.clicks = {
      strong: createClick(context, sound, 'strong'),
      normal: createClick(context, sound, 'normal'),
      light: createClick(context, sound, 'light'),
    }
  }

  private schedule = (): void => {
    if (!this.context || !this.beat) return
    const now = this.context.currentTime
    const end = now + (document.hidden ? HIDDEN_LOOKAHEAD : LOOKAHEAD)

    for (;;) {
      const { index, start, period, subdivision, note } = this.beat
      const time = start + (note * period) / subdivision
      if (time >= end) return
      if (time < now) {
        // A página travou. Recomeçar o tempo agora evita uma rajada de cliques atrasados.
        this.beat = this.createBeat(index, now + START_DELAY)
        continue
      }
      // Refeito na hora de tocar, para seguir uma mudança que chegou durante o tempo anterior.
      if (note === 0) this.beat = this.createBeat(index, start)
      this.playNote(this.beat, time)
      this.advance(this.beat)
    }
  }

  private advance(beat: Beat): void {
    if (beat.note + 1 < beat.subdivision) beat.note++
    else this.beat = this.createBeat(beat.index + 1, beat.start + beat.period)
  }

  private playNote({ index, note, period }: Beat, time: number): void {
    const { accents } = this.settings
    if (note === 0) {
      this.upcoming.push({ index, time })
      // Com um tempo só, ele precisa apagar no meio para piscar a cada clique.
      if (accents.length === 1) this.upcoming.push({ index: null, time: time + period / 2 })
    }
    const accent = accents[index]
    // Um tempo mudo cala também as subdivisões dele.
    if (accent === 'mute' || accent === undefined) return
    const source = new AudioBufferSourceNode(this.context!, {
      buffer: this.clicks![note === 0 ? accent : 'light'],
    })
    source.connect(this.run!)
    source.start(time)
  }

  private createBeat(index: number, start: number): Beat {
    const { accents, bpm, subdivision } = this.settings
    return {
      // Com menos tempos, um que não existe mais volta ao 1.
      index: index < accents.length ? index : 0,
      start,
      period: 60 / bpm,
      subdivision: Number(subdivision),
      note: 0,
    }
  }
}

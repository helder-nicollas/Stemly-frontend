/** Um trecho em que as batidas seguem um andamento fixo, como em uma gravação com click. */
export type TempoSection = { start: number; end: number; bpm: number }

/** Um pedaço da música. Sem BPM, o andamento é solto. */
export type TempoStretch = { start: number; end: number; bpm: number | null }

// Um trecho mais curto não prova que o andamento é fixo: uma banda firme também o segura.
const MIN_BEATS = 128
// Quanto uma batida pode fugir, em segundos, de onde um click constante cairia.
const TOLERANCE = 0.03
// Quantas das primeiras batidas podem fugir. É o erro normal da detecção.
const MAX_OFF = 0.1
// O trecho acaba depois de tantas batidas seguidas fora do lugar.
const LOST_BEATS = 8

/** Procura cada trecho fixo. O que sobra é solto, e nele não há BPM nem click. */
export function findTempoSections(beats: number[], duration: number): TempoSection[] {
  const sections: TempoSection[] = []
  let first = 0
  while (first + MIN_BEATS <= beats.length) {
    const grid = new Grid(beats[first])
    for (let i = 0; i < MIN_BEATS; i++) grid.add(i, beats[first + i])

    const opening = beats.slice(first, first + MIN_BEATS)
    const off = opening.filter((beat, i) => !grid.fits(i, beat)).length
    if (off > MIN_BEATS * MAX_OFF) {
      first++
      continue
    }

    let last = first + MIN_BEATS - 1
    for (let i = last + 1; i < beats.length && i - last <= LOST_BEATS; i++) {
      if (!grid.fits(i - first, beats[i])) continue
      grid.add(i - first, beats[i])
      last = i
    }
    // Em uma troca direta de andamento, não há parte solta entre os dois trechos.
    const previous = sections.at(-1)
    if (previous && beats[first] - previous.end < 2 * grid.period) previous.end = beats[first]
    sections.push({
      // O silêncio antes da primeira batida já faz parte do trecho.
      start: beats[first] < 2 * grid.period ? 0 : beats[first],
      end: beats[last],
      bpm: Math.round(60 / grid.period),
    })
    first = last + 1
  }
  // O silêncio depois da última batida também faz parte do trecho.
  const final = sections.at(-1)
  if (final && final.end === beats.at(-1)) final.end = duration
  return sections
}

/** Completa os trechos fixos com os soltos, para cobrir a música inteira. */
export function fillLooseStretches(sections: TempoSection[], duration: number): TempoStretch[] {
  const stretches: TempoStretch[] = []
  let covered = 0
  for (const section of sections) {
    if (section.start > covered) {
      stretches.push({ start: covered, end: section.start, bpm: null })
    }
    stretches.push(section)
    covered = section.end
  }
  if (covered < duration) stretches.push({ start: covered, end: duration, bpm: null })
  return stretches
}

/** Só os tempos dentro de um trecho fixo, para o metrônomo ficar mudo no resto. */
export function keepSteady(times: number[], sections: TempoSection[]): number[] {
  return times.filter((time) => findSection(sections, time))
}

export function findSection(
  sections: TempoSection[],
  time: number,
): TempoSection | undefined {
  // O último, porque dois trechos vizinhos dividem o mesmo instante.
  return sections.findLast(({ start, end }) => time >= start && time <= end)
}

/** A reta que passa mais perto das batidas (mínimos quadrados): um click constante. */
class Grid {
  period = 0
  private zero = 0
  private count = 0
  private sumX = 0
  private sumY = 0
  private sumXX = 0
  private sumXY = 0
  private origin: number

  constructor(origin: number) {
    this.origin = origin
  }

  add(index: number, time: number): void {
    const y = time - this.origin
    this.count++
    this.sumX += index
    this.sumY += y
    this.sumXX += index * index
    this.sumXY += index * y
    if (this.count < 2) return
    this.period =
      (this.count * this.sumXY - this.sumX * this.sumY) /
      (this.count * this.sumXX - this.sumX ** 2)
    this.zero = (this.sumY - this.period * this.sumX) / this.count
  }

  fits(index: number, time: number): boolean {
    const expected = this.origin + this.zero + this.period * index
    return Math.abs(time - expected) <= TOLERANCE
  }
}

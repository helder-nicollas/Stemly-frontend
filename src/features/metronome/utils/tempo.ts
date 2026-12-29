export const MIN_BPM = 30
export const MAX_BPM = 250

// Onde cada andamento termina, como nos metrônomos de corda. Os livros variam um pouco.
const TEMPO_NAMES: [limit: number, name: string][] = [
  [40, 'Grave'],
  [60, 'Largo'],
  [66, 'Larghetto'],
  [76, 'Adagio'],
  [108, 'Andante'],
  [120, 'Moderato'],
  [168, 'Allegro'],
  [200, 'Presto'],
  [Infinity, 'Prestissimo'],
]

export function clampBpm(bpm: number): number {
  return Math.min(Math.max(Math.round(bpm), MIN_BPM), MAX_BPM)
}

export function nameTempo(bpm: number): string {
  return TEMPO_NAMES.find(([limit]) => bpm < limit)?.[1] ?? ''
}

// Uma pausa maior do que a do andamento mais lento começa uma nova contagem.
const MAX_GAP = (60_000 / MIN_BPM) * 1.1
// Mais toques deixam a média firme, mas ela demora mais a seguir uma mudança.
const MAX_TAPS = 8

/** Junta um toque aos anteriores. Os instantes são em milissegundos. */
export function addTap(taps: number[], now: number): number[] {
  const last = taps.at(-1)
  if (last === undefined || now - last > MAX_GAP) return [now]
  return [...taps, now].slice(-MAX_TAPS)
}

/** O andamento médio dos toques, ou null com menos de dois. */
export function measureBpm(taps: number[]): number | null {
  const elapsed = taps[taps.length - 1] - taps[0]
  return elapsed > 0 ? clampBpm((60_000 * (taps.length - 1)) / elapsed) : null
}

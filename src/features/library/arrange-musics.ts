import type { MusicSummary } from './schemas'

export type MusicOrder = 'newest' | 'oldest' | 'title-asc' | 'title-desc'

const byDate = (a: MusicSummary, b: MusicSummary) =>
  Date.parse(a.created_at) - Date.parse(b.created_at)
// numeric: "Faixa 2" vem antes de "Faixa 10".
const byTitle = (a: MusicSummary, b: MusicSummary) =>
  a.title.localeCompare(b.title, 'pt-BR', { numeric: true })

const COMPARE: Record<MusicOrder, typeof byDate> = {
  newest: (a, b) => byDate(b, a),
  oldest: byDate,
  'title-asc': byTitle,
  'title-desc': (a, b) => byTitle(b, a),
}

/** Filtra pelo título e devolve uma lista nova, na ordem pedida. */
export function arrangeMusics(
  musics: MusicSummary[],
  search: string,
  order: MusicOrder,
): MusicSummary[] {
  const wanted = simplify(search.trim())
  return musics.filter(({ title }) => simplify(title).includes(wanted)).sort(COMPARE[order])
}

/** "Coração" vira "coracao": separa os acentos das letras e os remove. */
function simplify(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

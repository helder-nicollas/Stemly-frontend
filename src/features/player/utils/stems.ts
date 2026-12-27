const STEMS: Record<string, { label: string; color: string }> = {
  vocals: { label: 'Voz', color: 'var(--track-vocals)' },
  drums: { label: 'Bateria', color: 'var(--track-drums)' },
  bass: { label: 'Baixo', color: 'var(--track-bass)' },
  other: { label: 'Outros', color: 'var(--track-other)' },
}

const ORDER = Object.keys(STEMS)

export function stemInfo(type: string) {
  return STEMS[type] ?? { label: type, color: 'var(--track-other)' }
}

export function sortStems(types: string[]): string[] {
  const position = (type: string) => (type in STEMS ? ORDER.indexOf(type) : ORDER.length)
  return types.toSorted((a, b) => position(a) - position(b))
}

export function stemUrl(separationId: string, type: string): string {
  return `/api/separations/${separationId}/stems/${encodeURIComponent(type)}`
}

const STEMS: Record<string, { label: string; color: string }> = {
  vocals: { label: 'Voz', color: 'var(--vocals)' },
  drums: { label: 'Bateria', color: 'var(--drums)' },
  bass: { label: 'Baixo', color: 'var(--bass)' },
  other: { label: 'Outros', color: 'var(--other)' },
}

const ORDER = Object.keys(STEMS)

export function stemInfo(type: string) {
  return STEMS[type] ?? { label: type, color: 'var(--other)' }
}

export function sortStems(types: string[]): string[] {
  const position = (type: string) => (type in STEMS ? ORDER.indexOf(type) : ORDER.length)
  return types.toSorted((a, b) => position(a) - position(b))
}

export function formatDuration(seconds: number): string {
  const total = Math.floor(seconds)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium' })

export function formatDate(iso: string): string {
  return dateFormat.format(new Date(iso))
}

/** "Ana Maria Souza" vira "AS". */
export function formatInitials(name: string): string {
  const words = name.trim().split(/\s+/)
  const ends = words.length > 1 ? [words[0], words[words.length - 1]] : words
  return ends.map((word) => word.charAt(0).toUpperCase()).join('')
}

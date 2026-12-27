const MB = 1_000_000
const GB = 1_000 * MB

const format = (unit: string, digits: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'unit', unit, maximumFractionDigits: digits })

const megabytes = format('megabyte', 0)
const gigabytes = format('gigabyte', 1)

/** "380 MB" ou "3,4 GB", com a mesma conta que o Finder faz. */
export function formatBytes(bytes: number): string {
  return bytes < GB ? megabytes.format(bytes / MB) : gigabytes.format(bytes / GB)
}

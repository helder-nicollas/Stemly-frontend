export const THEMES = ['light', 'dark', 'system'] as const

export type Theme = (typeof THEMES)[number]

/** As cores dos dois temas ficam no index.css. Em "system", o navegador escolhe entre eles. */
export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme

  // A barra do navegador no celular usa a cor de uma destas tags, uma por tema.
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    const scheme = meta.dataset.scheme
    if (theme === 'system') meta.media = `(prefers-color-scheme: ${scheme})`
    else meta.media = theme === scheme ? 'all' : 'not all'
  }
}

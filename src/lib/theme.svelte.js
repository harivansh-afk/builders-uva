const root = document.documentElement

export const theme = $state({ dark: root.dataset.theme === 'dark' })

export function toggleTheme() {
  theme.dark = !theme.dark
  if (theme.dark) root.dataset.theme = 'dark'
  else delete root.dataset.theme
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme.dark ? '#0d0d0b' : '#f8f7f3')
  try { localStorage.setItem('theme', theme.dark ? 'dark' : 'light') } catch {}
}

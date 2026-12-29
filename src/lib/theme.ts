/** localStorage key shared with the inline bootstrap script in index.html. */
export const THEME_STORAGE_KEY = 'portfolio-theme'

export type Theme = 'light' | 'dark'

/** Stored choice if the visitor made one, otherwise the OS colour scheme. */
export function getPreferredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // localStorage can be blocked (private mode, embedded webviews): fall back.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Apply a theme on the <html> element (the `.dark` class drives every token). */
export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
}

/** Remember an explicit choice; failures (storage blocked) are ignored. */
export function storeTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // storage blocked: the theme still switches for this session
  }
}

/** True when the visitor has picked a theme explicitly. */
export function hasStoredTheme(): boolean {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) !== null
  } catch {
    return true
  }
}

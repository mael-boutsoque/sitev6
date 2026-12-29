import { createContext, useContext } from 'react'

import type { Theme } from '@/lib/theme'

export type ThemeContextValue = {
  /** Active theme (`light` or `dark`). */
  theme: Theme
  /** Switch to a given theme and remember the choice. */
  setTheme: (theme: Theme) => void
  /** Flip between light and dark and remember the choice. */
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

/** Read / change the active theme. Must be used inside `<ThemeProvider>`. */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>')
  return context
}

import { Moon, Sun } from 'lucide-react'

import { SidebarMenuButton } from '@/components/ui/sidebar'
import { useTheme } from '@/hooks/use-theme'

/**
 * Light / dark toggle for the sidebar (a `SidebarMenuButton`, so it collapses
 * to its icon with a tooltip like the other entries, and works in the mobile
 * sheet). The choice is stored in localStorage; until the visitor picks one,
 * the toggle follows the system colour scheme.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'
  // The label names the action a click will perform.
  const label = isDark ? 'Mode clair' : 'Mode sombre'

  return (
    <SidebarMenuButton
      type="button"
      tooltip={label}
      aria-label={label}
      onClick={toggleTheme}
      data-theme-toggle
    >
      {isDark ? <Sun /> : <Moon />}
      <span>{label}</span>
    </SidebarMenuButton>
  )
}

/**
 * Badge colour palettes usable from the workbook (column "Style").
 * Full class strings are listed literally so Tailwind can detect them.
 */
export const badgeStyles = {
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  amber: 'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  blue: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300',
  rose: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  teal: 'border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300',
  slate: 'border-slate-500/25 bg-slate-500/10 text-slate-700 dark:text-slate-300',
  red: 'border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300',
  orange: 'border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300',
  green: 'border-green-500/25 bg-green-500/10 text-green-700 dark:text-green-300',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  indigo: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  pink: 'border-pink-500/25 bg-pink-500/10 text-pink-700 dark:text-pink-300',
  fuchsia: 'border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300',
  lime: 'border-lime-500/25 bg-lime-500/10 text-lime-700 dark:text-lime-300',
  yellow: 'border-yellow-500/25 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300',
} as const

export type BadgeStyleKey = keyof typeof badgeStyles

/** Resolves a style key from the workbook, falling back to neutral slate. */
export function badgeClassName(style: string | undefined): string {
  return badgeStyles[style as BadgeStyleKey] ?? badgeStyles.slate
}

import { cn } from '@/lib/utils'

/**
 * Centre line of the M-shaped body, in the 2048-unit space of the reference
 * artwork: two vertical bars (round caps at the bottom), rounded top corners,
 * two diagonals meeting at a sharp, round-joined apex in the middle.
 */
const BODY =
  'M530.5 1204 V791.5 A70 70 0 0 1 600.5 721.5 H794.3 A70 70 0 0 1 858.5 763.6 L990 1066.1 L1121.5 763.6 A70 70 0 0 1 1185.7 721.5 H1379.5 A70 70 0 0 1 1449.5 791.5 V1204'
const BODY_STROKE = 115

/** The two inner dots ("eyes") and the two dots under the bars ("feet"). */
const DOTS = [
  { cx: 730, cy: 920, className: 'logo-eye logo-eye-left' },
  { cx: 1250, cy: 920, className: 'logo-eye logo-eye-right' },
  { cx: 528, cy: 1365, className: 'logo-foot logo-foot-left' },
  { cx: 1452, cy: 1365, className: 'logo-foot logo-foot-right' },
] as const
const DOT_RADIUS = 58

type AnimatedLogoProps = {
  /** Size and colour classes (`text-*` sets the mark colour: it uses currentColor). */
  className?: string
  /** Accessible name; when omitted the logo is purely decorative. */
  title?: string
}

/**
 * Animated brand mark: the M-shaped logo (rounded bars, inner "eyes" and two
 * feet dots) with eyes that blink, feet that tap alternately and a very slow
 * breathing scale. Drawn inline with `currentColor`, so the same component
 * renders the black mark on light backgrounds and the white mark on dark ones
 * (sidebar and footer follow the light / dark theme through their text colour).
 *
 * The geometry comes from the reference artwork (2048-unit space, viewBox
 * cropped around the mark). Animations live in index.css (`logo-breathe`,
 * `logo-blink`, `logo-tap`) and run regardless of `prefers-reduced-motion`,
 * like the hero waves.
 */
export function AnimatedLogo({ className, title }: AnimatedLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="440 493 1100 1100"
      preserveAspectRatio="xMidYMid meet"
      fill="currentColor"
      className={cn('animated-logo overflow-visible', className)}
      data-animated-logo
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      <path
        d={BODY}
        fill="none"
        stroke="currentColor"
        strokeWidth={BODY_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {DOTS.map((dot) => (
        <circle
          key={dot.className}
          className={dot.className}
          cx={dot.cx}
          cy={dot.cy}
          r={DOT_RADIUS}
        />
      ))}
    </svg>
  )
}

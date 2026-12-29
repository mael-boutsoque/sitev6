import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, Download, Pause, Play } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { DotWave } from '@/components/dot-wave'
import { getText } from '@/data/content'
import { useTheme } from '@/hooks/use-theme'

/** Placeholder of the rotating word in the hero title template. */
const ROLE_TOKEN = '{role}'
/** Time each word of the rotation stays on screen (seconds). */
const ROLE_STEP_SECONDS = 3

function RotatingRole({ roles }: { roles: string[] }) {
  const count = roles.length
  const animated = count > 1
  const measureRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [widths, setWidths] = useState<number[]>([])
  const [active, setActive] = useState(0)

  // Measure every word (hidden copies) so the slot can follow the width of the
  // word on screen: "engineer" keeps a normal space after it and glides to its
  // new position during the cross-fade instead of jumping.
  useLayoutEffect(() => {
    if (!animated) return
    const measure = () => {
      setWidths(
        measureRefs.current
          .slice(0, count)
          .map((element) => (element ? element.getBoundingClientRect().width : 0)),
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    for (const element of measureRefs.current.slice(0, count)) {
      if (element) observer.observe(element)
    }
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) measure()
    })
    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [animated, count])

  // Same cadence as the CSS cycle: word i takes over at i * ROLE_STEP_SECONDS.
  // The parent remounts this component (key) when the list of words changes.
  useEffect(() => {
    if (!animated) return
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % count)
    }, ROLE_STEP_SECONDS * 1000)
    return () => window.clearInterval(timer)
  }, [animated, count])

  if (!animated) return <>{roles[0] ?? ''}</>

  const activeWidth = widths[active]

  return (
    <span
      className="role-rotator relative inline-block text-left align-baseline transition-[width] duration-300 ease-out"
      style={activeWidth ? { width: `${activeWidth}px` } : undefined}
    >
      <span className="sr-only">{roles[0]}</span>
      {/* In-flow placeholder: gives the slot its line height and baseline. */}
      <span aria-hidden="true" className="invisible whitespace-nowrap">
        {roles[0]}
      </span>
      {roles.map((role, index) => (
        <span
          key={`measure-${role}`}
          ref={(element) => {
            measureRefs.current[index] = element
          }}
          aria-hidden="true"
          className="pointer-events-none invisible absolute top-0 left-0 whitespace-nowrap"
        >
          {role}
        </span>
      ))}
      {roles.map((role, index) => (
        <span
          key={role}
          aria-hidden="true"
          className="role-word"
          style={{ animationDelay: `${index * ROLE_STEP_SECONDS}s` }}
        >
          {role}
        </span>
      ))}
    </span>
  )
}

function HeroTitle({ template, roles }: { template: string; roles: string[] }) {
  return (
    <>
      {template.split('\n').map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.split(ROLE_TOKEN).map((part, index, parts) => (
            <span key={index}>
              {part}
              {index < parts.length - 1 ? (
                <RotatingRole key={roles.join('\u0000')} roles={roles} />
              ) : null}
            </span>
          ))}
        </span>
      ))}
    </>
  )
}

/**
 * Full-width, full-viewport hero: an animated wave made of dots (in the
 * spirit of asciiwave.com, without characters) behind the intro. Every text
 * comes from the « Textes » sheet of the workbook; an action is hidden when
 * its label or link is empty. The main title (`hero.title`) accepts line
 * breaks and a `{role}` token, replaced by the words of `hero.roles` (comma
 * separated) shown one after the other at the same spot; `hero.subtitle` is
 * the smaller secondary title above it (the name).
 *
 * The hero follows the light / dark theme: near-black background with light
 * dots in dark mode, near-white background with dark dots in light mode. The
 * waves animate for everyone (they do not depend on the OS "reduce motion"
 * flag, which is off on many Windows machines); a small Pause / Animer
 * control at the bottom lets the visitor freeze them instead.
 */
export function HeroSection() {
  const { theme } = useTheme()
  const [paused, setPaused] = useState(false)

  const titleTemplate = getText('hero.title', '{role} engineer')
  const subtitle = getText('hero.subtitle', 'Boutsoque Maël')
  const roles = getText('hero.roles', 'Hardware, Embedded, Software')
    .split(/[,;\n]/)
    .map((role) => role.trim())
    .filter(Boolean)
  const description = getText(
    'hero.description',
    'Ingénieur en électronique embarquée — compétences, expériences et formation, de la porte logique au tableau de bord.',
  )
  const primaryLabel = getText('hero.cta', 'Télécharger le CV')
  const primaryHref = getText('hero.cta.href', 'CV_mael.pdf')
  const secondaryLabel = getText('hero.cta.secondary', 'Voir mon parcours')
  const secondaryHref = getText('hero.cta.secondary.href', '#experiences')
  const scrollLabel = getText('hero.scroll', 'Faire défiler')

  const showPrimary = Boolean(primaryLabel && primaryHref)
  const showSecondary = Boolean(secondaryLabel && secondaryHref)
  // An anchor scrolls inside the page; anything else (a file such as the CV
  // PDF placed in public/, or an external URL) opens in a new tab, and a
  // same-origin file is offered for download thanks to the `download` flag.
  const primaryIsAnchor = primaryHref.startsWith('#')

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[#f4f4f5] text-zinc-950 dark:bg-[#050507] dark:text-white"
    >
      <DotWave paused={paused} theme={theme} />

      {/* Legibility veils: strong behind the copy (left on desktop, bottom on phones). */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f4f4f5] from-6% via-[#f4f4f5]/92 via-58% to-[#f4f4f5]/20 sm:bg-gradient-to-r sm:from-[#f4f4f5] sm:from-8% sm:via-[#f4f4f5]/92 sm:via-60% sm:to-transparent dark:from-[#050507] dark:via-[#050507]/92 dark:to-[#050507]/20 dark:sm:from-[#050507] dark:sm:via-[#050507]/92 dark:sm:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f4f4f5]/85 to-transparent dark:from-[#050507]/85" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f4f4f5] to-transparent dark:from-[#050507]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-24 pb-28 sm:px-10 sm:pt-28">
        <div className="flex flex-col gap-2 sm:gap-3">
          {subtitle ? (
            <p className="text-xl font-medium tracking-tight whitespace-pre-line text-foreground/80 sm:text-2xl">
              {subtitle}
            </p>
          ) : null}
          <h1
            id="hero-title"
            className="max-w-4xl text-[2rem] leading-[1.06] font-semibold tracking-tight sm:text-6xl lg:text-7xl"
          >
            <HeroTitle template={titleTemplate} roles={roles} />
          </h1>
        </div>
        {description ? (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/70 sm:text-lg">
            {description}
          </p>
        ) : null}
        {showPrimary || showSecondary ? (
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {showPrimary ? (
              <Button
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={primaryHref}
                    {...(primaryIsAnchor
                      ? {}
                      : { download: '', target: '_blank', rel: 'noreferrer' })}
                  />
                }
                className="h-11 rounded-xl px-5 text-[0.95rem]"
              >
                {primaryLabel}
                <Download />
              </Button>
            ) : null}
            {showSecondary ? (
              <Button
                size="lg"
                variant="ghost"
                nativeButton={false}
                render={<a href={secondaryHref} />}
                className="h-11 rounded-xl px-5 text-[0.95rem] text-foreground hover:bg-foreground/10 hover:text-foreground"
              >
                {secondaryLabel}
                <ArrowDown />
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 pb-6 font-mono text-[11px] tracking-[0.18em] text-foreground/45 uppercase sm:px-10">
          {scrollLabel ? (
            <span className="flex items-center gap-2">
              <ArrowDown className="size-3.5 motion-safe:animate-bounce" aria-hidden="true" />
              {scrollLabel}
            </span>
          ) : (
            <span />
          )}
          <span className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
              className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 tracking-[0.18em] uppercase transition-colors hover:text-foreground/85"
            >
              {paused ? (
                <Play className="size-3" aria-hidden="true" />
              ) : (
                <Pause className="size-3" aria-hidden="true" />
              )}
              {paused ? 'Animer' : 'Pause'}
            </button>
          </span>
        </div>
      </div>
    </section>
  )
}

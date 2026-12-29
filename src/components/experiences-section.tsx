import { useEffect, useRef, useState } from 'react'
import { CalendarDays, MapPin } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress, ProgressIndicator, ProgressTrack } from '@/components/ui/progress'
import { experiences, getText } from '@/data/content'
import { cn } from '@/lib/utils'

export function ExperiencesSection() {
  const listRef = useRef<HTMLOListElement>(null)
  const [railProgress, setRailProgress] = useState(0)
  const [reachedCount, setReachedCount] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const list = listRef.current
      if (!list) return

      const rect = list.getBoundingClientRect()
      const focal = window.innerHeight * 0.55
      const scrolled = focal - rect.top
      const ratio = Math.min(1, Math.max(0, scrolled / rect.height))

      setRailProgress(Math.round(ratio * 100))

      const items = Array.from(
        list.querySelectorAll<HTMLElement>('[data-timeline-item]'),
      )
      setReachedCount(
        items.filter((item) => item.getBoundingClientRect().top + 24 <= focal).length,
      )
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="experiences" className="mx-auto w-full max-w-4xl px-6 py-20 sm:py-28">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {getText('experiences.eyebrow', 'Parcours')}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {getText('experiences.title', 'Expériences & formation')}
        </h2>
        <p className="mt-4 text-muted-foreground">
          {getText('experiences.intro')}
        </p>
      </header>

      <div className="relative">
        <Progress
          value={railProgress}
          aria-label="Progression du parcours"
          className="absolute left-[7px] top-0 z-0 hidden h-full w-1.5 -translate-x-1/2 flex-col flex-nowrap gap-0 sm:left-[calc(9rem+1.25rem+7px)] sm:flex"
        >
          <ProgressTrack className="h-full items-start rounded-full">
            <ProgressIndicator
              style={{ width: '100%', height: `${railProgress}%` }}
              className="w-full rounded-full"
            />
          </ProgressTrack>
        </Progress>

        <ol
          ref={listRef}
          aria-label="Expériences et formation"
          className="relative flex flex-col gap-8"
        >
          {experiences.map((experience, index) => {
            const isReached = index < reachedCount

            return (
              <li
                key={`${experience.role}-${index}`}
                id={`etape-${index + 1}`}
                data-timeline-item
                className="grid scroll-mt-24 grid-cols-1 sm:grid-cols-[9rem_14px_1fr] sm:gap-x-5"
              >
                <div className="hidden items-start justify-end gap-1.5 pt-[19px] text-xs font-medium text-muted-foreground sm:flex">
                  <CalendarDays className="mt-px size-3.5 shrink-0" />
                  <span className="tabular-nums">{experience.period}</span>
                </div>

                <div className="hidden justify-center sm:flex">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative z-10 mt-5 size-3.5 rounded-full border-2 border-background transition-all duration-300',
                      isReached
                        ? 'scale-110 bg-primary ring-4 ring-primary/15'
                        : 'bg-muted-foreground/30',
                    )}
                  />
                </div>

                <div className="min-w-0">
                  <Card className="transition-shadow hover:shadow-md">
                    <img
                      src={experience.logo}
                      alt={experience.logoAlt}
                      className="h-36 w-full bg-white object-contain px-8 py-4"
                    />
                    <CardHeader>
                      <CardAction>
                        <Badge variant="outline" className={experience.typeClassName}>
                          {experience.type}
                        </Badge>
                      </CardAction>
                      <CardTitle className="text-lg text-balance">{experience.role}</CardTitle>
                      <CardDescription className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-medium text-foreground">{experience.org}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" />
                          {experience.location}
                        </span>
                      </CardDescription>
                      <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:hidden">
                        <CalendarDays className="size-3.5 shrink-0" />
                        <span className="tabular-nums">{experience.period}</span>
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {experience.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {experience.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

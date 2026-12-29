import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { carouselSlides, getText } from '@/data/content'
import { cn } from '@/lib/utils'

/**
 * Horizontal Embla carousel of the highlights: the viewport is always
 * full-bleed; on desktop a 24 px inset is added inside it, before the first
 * card and after the last one. One card fills all of the carousel on phones
 * and half of it on desktop.
 * Its card content comes from the dedicated « Carrousel » sheet of the
 * workbook, independently of the experiences sheet.
 * It only moves through its own controls (dots and previous / next arrows);
 * the page scroll is never intercepted or locked.
 */
export function CarouselSection() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [snapCount, setSnapCount] = useState(0)
  const label = getText('carousel.label', 'Parcours en images')
  const defaultButtonLabel = getText('carousel.button', 'Voir l’étape')

  useEffect(() => {
    if (!api) return
    const onSelect = () => {
      setCurrent(api.selectedScrollSnap())
      setSnapCount(api.scrollSnapList().length)
    }
    onSelect()
    api.on('select', onSelect)
    api.on('reInit', onSelect)
    return () => {
      api.off('select', onSelect)
      api.off('reInit', onSelect)
    }
  }, [api])

  const goTo = useCallback(
    (index: number) => {
      if (!api) return
      const snaps = api.scrollSnapList().length
      if (!snaps) return
      const clamped = Math.min(snaps - 1, Math.max(0, index))
      api.scrollTo(clamped)
    },
    [api],
  )

  return (
    <section
      id="parcours-en-images"
      aria-label={label}
      className="w-full py-20 sm:py-28"
    >
      <Carousel
        orientation="horizontal"
        opts={{ align: 'start', containScroll: 'trimSnaps' }}
        setApi={setApi}
        aria-label={label}
        className="w-full"
      >
        <CarouselContent viewportClassName="sm:px-6">
          {carouselSlides.map((slide, index) => (
            <CarouselItem
              key={`${slide.title}-${index}`}
              aria-label={`${index + 1} sur ${carouselSlides.length} : ${slide.title}`}
              className="basis-full sm:basis-1/2"
            >
              <Card className="relative h-full w-full pt-0">
                {slide.image ? (
                  <>
                    <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      className="relative z-20 aspect-video w-full bg-white object-contain p-6 brightness-60 grayscale dark:brightness-40"
                    />
                  </>
                ) : null}
                <CardHeader>
                  {slide.badge ? (
                    <CardAction>
                      <Badge variant="secondary">{slide.badge}</Badge>
                    </CardAction>
                  ) : null}
                  <CardTitle>{slide.title}</CardTitle>
                  {slide.subtitle || slide.description ? (
                    <CardDescription className="space-y-2">
                      {slide.subtitle ? (
                        <span className="block font-medium text-foreground">
                          {slide.subtitle}
                        </span>
                      ) : null}
                      {slide.description ? (
                        <span className="block">{slide.description}</span>
                      ) : null}
                    </CardDescription>
                  ) : null}
                </CardHeader>
                {slide.href ? (
                  <CardFooter className="mt-auto">
                    <Button
                      className="w-full"
                      nativeButton={false}
                      render={<a href={slide.href} />}
                    >
                      {slide.button || defaultButtonLabel}
                    </Button>
                  </CardFooter>
                ) : null}
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="mx-auto mt-6 flex w-full max-w-4xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: snapCount || 1 }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Aller à la vue ${index + 1}`}
              aria-current={current === index ? 'true' : undefined}
              className={cn(
                'h-1.5 rounded-full transition-all',
                current === index
                  ? 'w-6 bg-primary'
                  : 'w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50',
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            aria-label="Vue précédente"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => goTo(current + 1)}
            disabled={current >= snapCount - 1}
            aria-label="Vue suivante"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </section>
  )
}

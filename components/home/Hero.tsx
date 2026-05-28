'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Link from 'next/link'
import type { Route } from 'next'
import {
  ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles,
} from 'lucide-react'
import type { NewsItem } from '@/lib/types'
import { cn } from '@/lib/utils/cn'

interface HeroProps {
  items?: NewsItem[]
}

const AUTOPLAY_INTERVAL_MS = 7000

// Brand-color cycle for slide backgrounds (since we don't have real photos yet)
const SLIDE_BG_VARIANTS = [
  { bg: 'bg-brand-yellow',  text: 'text-brand-black', eyebrow: 'text-brand-red',     accent: 'bg-brand-red',    cta: 'btn-primary' },
  { bg: 'bg-brand-blue',    text: 'text-white',       eyebrow: 'text-brand-yellow',  accent: 'bg-brand-yellow', cta: 'btn-secondary' },
  { bg: 'bg-brand-orange',  text: 'text-white',       eyebrow: 'text-brand-yellow',  accent: 'bg-brand-yellow', cta: 'btn-secondary' },
] as const

const CATEGORY_LABELS: Record<NewsItem['category'], string> = {
  promotion:    'Limited-Time',
  event:        'Event',
  'new-item':   'Now Serving',
  'giving-back':'Giving Back',
  announcement: 'Announcement',
}

export default function Hero({ items = [] }: HeroProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo   = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    onSelect()
    return () => { emblaApi.off('select', onSelect) }
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi || !isPlaying || isHovered) return
    const t = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_INTERVAL_MS)
    return () => clearInterval(t)
  }, [emblaApi, isPlaying, isHovered])

  if (items.length === 0) {
    return <DefaultHero />
  }

  return (
    <section
      aria-label="Featured promos"
      className="relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex-[0_0_100%] min-w-0"
            >
              <HeroSlide
                item={item}
                variant={SLIDE_BG_VARIANTS[idx % SLIDE_BG_VARIANTS.length]}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Controls overlay */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8 lg:bottom-10 z-20 pointer-events-none">
        <div className="container-page flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 pointer-events-auto">
            <CarouselBtn onClick={scrollPrev} label="Previous slide">
              <ChevronLeft size={20} aria-hidden="true" />
            </CarouselBtn>
            <CarouselBtn onClick={scrollNext} label="Next slide">
              <ChevronRight size={20} aria-hidden="true" />
            </CarouselBtn>
            <CarouselBtn
              onClick={() => setIsPlaying((p) => !p)}
              label={isPlaying ? 'Pause autoplay' : 'Resume autoplay'}
            >
              {isPlaying
                ? <Pause size={18} aria-hidden="true" />
                : <Play  size={18} aria-hidden="true" />}
            </CarouselBtn>
          </div>

          <div
            role="tablist"
            aria-label="Hero slides"
            className="flex items-center gap-2 pointer-events-auto bg-black/30 backdrop-blur-sm rounded-full px-3 py-2"
          >
            {items.map((_, index) => (
              <button
                key={index}
                role="tab"
                aria-selected={index === selectedIndex}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => scrollTo(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  index === selectedIndex
                    ? 'bg-white w-8'
                    : 'bg-white/40 hover:bg-white/70 w-2',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Slide ─────────────────────────────────────────────────────────────── */

interface SlideVariant {
  bg:      string
  text:    string
  eyebrow: string
  accent:  string
  cta:     string
}

function HeroSlide({
  item,
  variant,
}: {
  item:    NewsItem
  variant: SlideVariant
}) {
  return (
    <article
      className={cn(
        'relative w-full overflow-hidden',
        'min-h-[520px] sm:min-h-[560px] lg:min-h-[640px]',
        variant.bg,
        variant.text,
      )}
    >
      {/* Decorative grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-multiply pointer-events-none bg-yellow-grain"
        aria-hidden="true"
      />

      <div className="container-page relative z-10 h-full py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[440px] lg:min-h-[520px]">

          {/* Copy column */}
          <div className="lg:col-span-7 max-w-2xl animate-slide-up">
            <p className={cn('eyebrow flex items-center gap-2', variant.eyebrow)}>
              <Sparkles size={14} aria-hidden="true" />
              {CATEGORY_LABELS[item.category]}
            </p>

            <h1 className="heading-hero mt-4">
              {item.title}
            </h1>

            <p className={cn(
              'mt-6 text-lg sm:text-xl leading-relaxed max-w-xl',
              variant.text === 'text-white' ? 'text-white/85' : 'text-brand-black/80',
            )}>
              {item.summary}
            </p>

            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
              {item.link ? (
                <Link
                  href={item.link as Route}
                  className={variant.cta}
                  {...(item.link.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  Learn More
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ) : null}
              <Link
                href={'/menu' as Route}
                className={cn(
                  variant.text === 'text-white'
                    ? 'btn-outline-white'
                    : 'btn-outline',
                )}
              >
                See the Menu
              </Link>
            </div>
          </div>

          {/* Photo frame column (placeholder until photos uploaded) */}
          <div className="lg:col-span-5 relative">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              {/* Main frame */}
              <div className="photo-frame aspect-[4/5] rotate-[-2deg] shadow-card-lift">
                <div className="text-center px-6">
                  <p className="font-display text-2xl uppercase text-brand-gray-dark mb-2">
                    Photo
                  </p>
                  <p className="text-xs text-brand-gray uppercase tracking-widest">
                    {item.id}
                  </p>
                </div>
              </div>

              {/* Decorative offset frame */}
              <div
                className={cn(
                  'absolute -bottom-5 -right-3 sm:-right-5 w-2/5 aspect-square rounded-2xl ring-1 ring-black/5 rotate-[6deg] shadow-card-lift',
                  variant.accent,
                )}
                aria-hidden="true"
              />

              {/* Sparkle accent */}
              <div
                className={cn(
                  'hidden sm:flex items-center justify-center absolute -top-4 -left-4 w-16 h-16 rounded-full',
                  variant.accent,
                  'shadow-card text-white -rotate-12',
                )}
                aria-hidden="true"
              >
                <Sparkles size={28} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

/* ─── Fallback (no featured items) ──────────────────────────────────────── */

function DefaultHero() {
  return (
    <section
      aria-labelledby="hero-default-heading"
      className="relative overflow-hidden bg-brand-yellow text-brand-black min-h-[520px] flex items-center"
    >
      <div className="absolute inset-0 bg-yellow-grain opacity-30 pointer-events-none" aria-hidden="true" />
      <div className="container-page relative z-10 py-20">
        <p className="eyebrow text-brand-red">Texas&apos;s Favorite Wing Bar</p>
        <h1 id="hero-default-heading" className="heading-hero mt-4 max-w-3xl">
          Wings worth waiting for.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-brand-black/80 max-w-xl leading-relaxed">
          Buffalo wings, frozen margaritas, and fried pickles — served loud,
          fresh, and with 25+ house-made sauces.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href={'/menu' as Route} className="btn-primary">
            See the Menu
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href={'/locations' as Route} className="btn-outline">
            Find a Location
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Carousel button ───────────────────────────────────────────────────── */

function CarouselBtn({
  onClick,
  label,
  children,
}: {
  onClick:  () => void
  label:    string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-11 h-11 flex items-center justify-center rounded-full
                 bg-black/30 backdrop-blur-sm text-white
                 hover:bg-black/50 transition-colors
                 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-0"
    >
      {children}
    </button>
  )
}

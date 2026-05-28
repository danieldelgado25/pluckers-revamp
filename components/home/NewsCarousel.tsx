'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Link from 'next/link'
import type { Route } from 'next'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { NewsItem } from '@/lib/types'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import { cn } from '@/lib/utils/cn'

interface NewsCarouselProps {
  items: NewsItem[]
}

const AUTOPLAY_INTERVAL_MS = 6000

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function NewsCarousel({ items }: NewsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo   = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    onSelect()

    return () => { emblaApi.off('select', onSelect) }
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi || !isPlaying || isHovered) return

    const timer = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [emblaApi, isPlaying, isHovered])

  if (items.length === 0) return null

  return (
    <section
      aria-labelledby="news-carousel-heading"
      className="py-16 bg-brand-off-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h2 id="news-carousel-heading" className="heading-section text-brand-black">
              What&apos;s Happening
            </h2>
            <p className="mt-2 text-brand-gray text-lg leading-relaxed">
              Promotions, new menu items, and events — updated regularly.
            </p>
          </div>
          <Link
            href={'/news' as Route}
            className="text-brand-blue font-semibold text-sm hover:underline min-h-[44px] flex items-center"
          >
            See all news →
          </Link>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex-[0_0_100%] sm:flex-[0_0_calc(50%-8px)] lg:flex-[0_0_calc(33.333%-11px)] min-w-0"
                >
                  <NewsCard item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              onClick={scrollPrev}
              className="p-2 rounded-full bg-white shadow-card hover:shadow-card-hover text-brand-blue transition-shadow"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="News slides">
              {items.map((_, index) => (
                <button
                  key={index}
                  role="tab"
                  aria-selected={index === selectedIndex}
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => scrollTo(index)}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-all duration-200 min-h-0 min-w-0',
                    index === selectedIndex
                      ? 'bg-brand-blue w-6'
                      : 'bg-brand-gray/30 hover:bg-brand-gray/50',
                  )}
                />
              ))}
            </div>

            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="p-2 rounded-full bg-white shadow-card hover:shadow-card-hover text-brand-blue transition-shadow"
              aria-label={isPlaying ? 'Pause autoplay' : 'Resume autoplay'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

            <button
              onClick={scrollNext}
              className="p-2 rounded-full bg-white shadow-card hover:shadow-card-hover text-brand-blue transition-shadow"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function NewsCard({ item }: { item: NewsItem }) {
  const content = (
    <Card className="h-full p-6 flex flex-col gap-3" hover>
      <div className="flex items-center justify-between gap-2">
        <Badge variant="category" category={item.category} />
        <time dateTime={item.date} className="text-xs text-brand-gray">
          {formatDate(item.date)}
        </time>
      </div>
      <h3 className="text-lg font-bold text-brand-black leading-snug">
        {item.title}
      </h3>
      <p className="text-sm text-brand-gray leading-relaxed flex-1">
        {item.summary}
      </p>
      {item.link && (
        <span className="text-brand-blue text-sm font-semibold mt-auto">
          Learn more →
        </span>
      )}
    </Card>
  )

  if (item.link) {
    return (
      <Link href={item.link as Route} className="block h-full">
        {content}
      </Link>
    )
  }

  return content
}

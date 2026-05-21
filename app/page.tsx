import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import NewsCarousel from '@/components/home/NewsCarousel'
import ClubPromo from '@/components/home/ClubPromo'
import LocationFinder from '@/components/home/LocationFinder'
import { getFeaturedNews } from '@/lib/data/news'

export const metadata: Metadata = {
  title: 'Pluckers Wing Bar — Best Wings in Texas',
  description:
    'Buffalo wings, frozen margaritas, and fried pickles. Order online or find a Pluckers location near you.',
}

export default function HomePage() {
  const featuredNews = getFeaturedNews()

  return (
    <>
      <Hero />
      <NewsCarousel items={featuredNews} />
      <ClubPromo />
      <LocationFinder />
    </>
  )
}

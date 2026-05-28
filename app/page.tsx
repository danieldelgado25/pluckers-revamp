import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import QuickLinksStrip from '@/components/home/QuickLinksStrip'
import HomeStoreCTA from '@/components/home-store/HomeStoreCTA'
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
      <Hero items={featuredNews} />
      <QuickLinksStrip />
      <HomeStoreCTA />
      <ClubPromo />
      <LocationFinder />
    </>
  )
}

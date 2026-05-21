import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'

export const metadata: Metadata = {
  title: 'Pluckers Wing Bar — Best Wings in Texas',
  description:
    'Buffalo wings, frozen margaritas, and fried pickles. Order online or find a Pluckers location near you.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      {/*
        TODO — next sections:
        <NewsCarousel />
        <ClubPromo />
        <LocationFinder />
      */}
    </>
  )
}

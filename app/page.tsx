import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pluckers Wing Bar — Best Wings in Texas',
}

export default function HomePage() {
  return (
    <>
      {/*
        TODO — build in this order:

        1. <Hero />
           - Full-width, high-energy headline + CTA
           - "Order Online" and "Find a Location" buttons
           - Background: video or high-quality food photography

        2. <NewsCarousel />
           - Rotating cards: promotions, events, new items
           - Auto-plays, pausable on hover
           - "See all news →" link

        3. <ClubPromo />
           - Quick Pluckers Club callout section
           - Teaser of top 3 benefits
           - "Join free →" CTA

        4. <LocationFinder />
           - Inline location search / city selector
           - Links to /locations

        5. <SauceQuizTeaser />
           - "Don't know what sauce to order?"
           - CTA into the interactive quiz on /club or /menu
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="section-heading text-5xl">Welcome to Pluckers</h1>
        <p className="section-subheading text-xl mt-4">Homepage components coming soon.</p>
      </div>
    </>
  )
}

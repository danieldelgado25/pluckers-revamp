import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'News',
  description: 'The latest from Pluckers Wing Bar — promotions, new items, events, and giving back.',
}

export default function NewsPage() {
  return (
    <div className="bg-cream-texture min-h-screen">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <p className="eyebrow">What&apos;s happening</p>
        <h1 className="heading-section mt-3 text-brand-black">News</h1>
        <p className="mt-4 text-brand-gray text-lg leading-relaxed max-w-xl">
          This page is under construction. News components coming soon.
        </p>
      </div>
      {/*
        TODO:
        - Two-column layout: News (left) | Giving Back (right)
        - <NewsGrid />       — card grid, large featured card at top
        - <GivingBackFeed /> — right rail
        - <NewsArchive />    — accordion or separate /news/archive route
      */}
    </div>
  )
}

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'News',
  description: 'The latest from Pluckers Wing Bar — promotions, new items, events, and giving back.',
}

export default function NewsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="section-heading">News</h1>
      <p className="section-subheading">
        This page is under construction. News components coming soon.
      </p>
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

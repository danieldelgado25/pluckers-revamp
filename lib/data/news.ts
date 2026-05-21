import type { NewsItem } from '@/lib/types'

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'grad-meal-2026',
    title: 'Free Meal for Grads — 2026',
    summary: "Graduating this spring? Come celebrate with a free meal on us. Show your diploma or degree at any Pluckers location through June 30th.",
    date: '2026-05-01',
    category: 'promotion',
    featured: true,
    link: '/news/free-meal-for-grads-2026',
  },
  {
    id: 'korean-bbq-sauce',
    title: 'New Sauce: Korean BBQ',
    summary: "We've been working on this one for a while. Sweet, savory, smoky — our new Korean BBQ sauce is now available at all locations.",
    date: '2026-04-15',
    category: 'new-item',
    featured: true,
  },
  {
    id: 'giving-back-spring-2026',
    title: 'Pluckers Gives Back — Spring 2026',
    summary: "This spring we're partnering with local food banks across Texas. A portion of every Pluckers Club order through May goes directly to the cause.",
    date: '2026-03-20',
    category: 'giving-back',
  },
  {
    id: 'pickleball-college-station',
    title: 'Pickleball Courts Now Open in College Station',
    summary: "Our College Station location just got a whole lot more fun. Courts are open daily — reserve a spot through the app or walk in.",
    date: '2026-02-10',
    category: 'announcement',
  },
  {
    id: 'pluckers-club-milestones',
    title: 'Pluckers Club Hits 500K Members',
    summary: "Half a million members and counting. To celebrate, we're doing double points weekends through the end of the month.",
    date: '2026-01-28',
    category: 'announcement',
  },
]

// Only current/active news (last 90 days from a given date)
export const getActiveNews = (asOf = new Date()): NewsItem[] => {
  const cutoff = new Date(asOf)
  cutoff.setDate(cutoff.getDate() - 90)
  return NEWS_ITEMS.filter((item) => new Date(item.date) >= cutoff)
}

// Archive = everything older than 90 days
export const getArchivedNews = (asOf = new Date()): NewsItem[] => {
  const cutoff = new Date(asOf)
  cutoff.setDate(cutoff.getDate() - 90)
  return NEWS_ITEMS.filter((item) => new Date(item.date) < cutoff)
}

export const getFeaturedNews = (): NewsItem[] =>
  NEWS_ITEMS.filter((item) => item.featured)

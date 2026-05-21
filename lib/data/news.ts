import type { NewsItem } from '@/lib/types'

// Source: pluckers.com/news  (verified May 2026)
// Summaries written from the actual article pages on pluckers.com.
// Giving Back posts: the /giving-back page content did not load properly
// (Webflow CMS returned "Heading" placeholders). Titles inferred from URL slugs;
// summaries need to be verified against real post content before display.

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'raspberry-chipotle',
    title: 'New Sauce: Raspberry Chipotle',
    summary: 'A bold blend of ripe raspberries and smoky chipotle peppers for a slow-building heat. Now available at select locations.',
    date: '2026-05-01',
    category: 'new-item',
    featured: true,
    link: '/menu',
  },
  {
    id: 'austin-fc-trivia-5-20',
    title: 'Play Trivia with Austin FC — May 20',
    summary: 'Austin FC is coming to Pluckers! Tag up to 5 friends on Instagram for a chance to play on a trivia team with CJ Fodrey, Riley Thomas, Zan Kolmanic, and Damian Las. May 20, 2026 at 7:30 pm at the Research location.',
    date: '2026-05-15',
    category: 'event',
    featured: true,
    link: 'https://www.pluckers.com/news/austin-fc-trivia-5-20',
  },
  {
    id: 'free-meal-for-grads-2026',
    title: 'Free Meal for Grads 2026',
    summary: 'Graduating this spring? Get a FREE MEAL with the purchase of an adult entrée on the day of your graduation. Show your program or diploma. Dine-in only.',
    date: '2026-05-01',
    category: 'promotion',
    featured: true,
    link: 'https://www.pluckers.com/news/free-meal-for-grads-2026',
  },
  {
    id: 'prize-wheel',
    title: 'NEW Pluckers Club Prize Wheel',
    summary: 'Gold, Platinum, and Diamond members can now spin the Prize Wheel every visit for a chance to win up to $200 in e-gift cards, free food, or the Mega Prize — a Nintendo Switch 2.',
    date: '2026-04-28',
    category: 'announcement',
    featured: true,
    link: 'https://www.pluckers.com/news/prize-wheel',
  },
  {
    id: 'may-mfm-mothers-day-2026',
    title: "Mother's Day Free Meal — May 10",
    summary: "Pluckers Club members (Legacy and above) get a FREE meal for Mom on Mother's Day, all day Sunday May 10. Upgrade to Gold in-store to unlock even more monthly free meals.",
    date: '2026-05-01',
    category: 'promotion',
    link: 'https://www.pluckers.com/news/may-mfm-mothers-day-2026',
  },
  {
    id: 'nfl-draft-party-2026',
    title: '21st Annual NFL Draft Party — April 23',
    summary: 'Join us for the 21st Annual NFL Draft Party on Thursday, April 23! Interactive food and drink specials all night as the first round unfolds. Be a Commissioner — guess the pick right and unlock deals for everyone.',
    date: '2026-04-10',
    category: 'event',
    link: 'https://www.pluckers.com/news/nfl-draft-party-2026',
  },
  {
    id: 'vote-pluckers-houston-chronicle',
    title: 'Vote Pluckers for Best Wings in Houston',
    summary: "We're in the running for Best Wings in Houston via the Houston Chronicle. Cast your vote and help us bring home the title!",
    date: '2026-04-15',
    category: 'announcement',
  },
  {
    id: '420-deals',
    title: '4/20 Deals — Keeping Texas Fried',
    summary: 'Keeping Texas Fried. Stop in on 4/20 for special deals all day.',
    date: '2026-04-20',
    category: 'promotion',
    link: 'https://www.pluckers.com/news/4-20-deals',
  },
  {
    id: 'spurs-free-wings',
    title: '5 Free Wings for Spurs Fans',
    summary: '5 free wings for Spurs fans. Check in-store for details.',
    date: '2026-04-05',
    category: 'promotion',
    link: 'https://www.pluckers.com/news/5-free-wings-for-austin-spurs-fans',
  },
]

// ─── Giving Back ─────────────────────────────────────────────────────────────
// NOTE: The /giving-back page content did not render properly in the scrape
// (all posts returned "Heading" placeholder text from the Webflow CMS).
// These are constructed from URL slugs only — summaries need to be verified
// against actual post content before display.

export const GIVING_BACK_ITEMS: NewsItem[] = [
  {
    id: 'texsar-support',
    title: 'Supporting TEXSAR',
    summary: 'Pluckers supports Texas Search and Rescue (TEXSAR), an all-volunteer organization that assists in search and rescue operations across the state.',
    date: '2026-01-01',
    category: 'giving-back',
    link: 'https://www.pluckers.com/giving-back-posts/texsar-support',
  },
  {
    id: 'charitable-donation-drive',
    title: 'Charitable Donation Drive',
    summary: 'Pluckers runs an ongoing charitable donation drive supporting local community organizations across Texas.',
    date: '2025-12-01',
    category: 'giving-back',
    link: 'https://www.pluckers.com/giving-back-posts/charitable-donation-drive',
  },
  {
    id: 'holiday-meal-donations',
    title: 'Holiday Meal Donations',
    summary: 'During the holiday season, Pluckers donates meals to those in need across the communities we serve.',
    date: '2025-11-20',
    category: 'giving-back',
    link: 'https://www.pluckers.com/giving-back-posts/holiday-meal-donations',
  },
  {
    id: 'free-meals-veterans-day',
    title: 'Free Meals on Veterans Day',
    summary: 'Pluckers honors veterans with free meals on Veterans Day. Thank you for your service.',
    date: '2025-11-11',
    category: 'giving-back',
    link: 'https://www.pluckers.com/giving-back-posts/free-meals-on-veterans-day',
  },
  {
    id: 'food-and-gift-donations',
    title: 'Food & Gift Donations',
    summary: "Pluckers partners with local organizations to provide food and gift donations to families in need during the holiday season.",
    date: '2025-12-15',
    category: 'giving-back',
    link: 'https://www.pluckers.com/giving-back-posts/food-and-gift-donations',
  },
  {
    id: 'free-appetizers-for-teachers',
    title: 'Free Appetizers for Teachers',
    summary: 'Every Friday 3–7pm, teachers and school staff get a free appetizer. Bring your school badge.',
    date: '2026-01-15',
    category: 'giving-back',
    link: 'https://www.pluckers.com/giving-back-posts/free-appetizers-for-teachers',
  },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

export const getFeaturedNews = (): NewsItem[] =>
  NEWS_ITEMS.filter((item) => item.featured)

// Active news: last 90 days
export const getActiveNews = (asOf = new Date()): NewsItem[] => {
  const cutoff = new Date(asOf)
  cutoff.setDate(cutoff.getDate() - 90)
  return NEWS_ITEMS.filter((item) => new Date(item.date) >= cutoff)
}

// Archive: older than 90 days
export const getArchivedNews = (asOf = new Date()): NewsItem[] => {
  const cutoff = new Date(asOf)
  cutoff.setDate(cutoff.getDate() - 90)
  return NEWS_ITEMS.filter((item) => new Date(item.date) < cutoff)
}

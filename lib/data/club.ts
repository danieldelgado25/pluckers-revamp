import type { TierInfo } from '@/lib/types'

// Source: verified by employee (May 2026)
// Platinum and Diamond benefits to be added later.

export const CLUB_TIERS: TierInfo[] = [
  {
    tier:             'lite',
    displayName:      'Lite',
    costPerSixMonths: null,      // free
    attainable:       true,
    tagline:          'Free — email required to join.',
    benefits: [
      'Free dessert on your birthday',
    ],
  },
  {
    tier:             'legacy',
    displayName:      'Legacy',
    costPerSixMonths: null,
    attainable:       false,     // old program tier — no longer joinable
    tagline:          'Legacy members from the original rewards program.',
    benefits: [
      'Free rotating appetizer or dessert every visit (with two adult entrées)',
      'Free birthday meal — for you, your significant other, and each of your kids',
    ],
    note: 'Legacy is a grandfathered tier from the original Pluckers Club. It is no longer attainable for new members.',
  },
  {
    tier:             'gold',
    displayName:      'Gold',
    costPerSixMonths: 10,        // $10 every 6 months = $20/year
    attainable:       true,
    tagline:          '$10 every 6 months.',
    benefits: [
      'Free rotating appetizer or dessert every visit (with two adult entrées)',
      'Free birthday meal — for you, your significant other, and each of your kids',
      'Prize Wheel spin every visit (1 spin) — win up to $200 in gift cards or the Mega Prize',
    ],
  },
  {
    tier:             'platinum',
    displayName:      'Platinum',
    costPerSixMonths: null,      // TODO: confirm cost
    attainable:       true,
    tagline:          'Benefits coming soon.',
    benefits: [
      // TODO: add Platinum benefits
    ],
    note: 'Platinum benefits will be added once confirmed.',
  },
  {
    tier:             'diamond',
    displayName:      'Diamond',
    costPerSixMonths: null,      // TODO: confirm cost
    attainable:       true,
    tagline:          'Benefits coming soon.',
    benefits: [
      // TODO: add Diamond benefits
    ],
    note: 'Diamond benefits will be added once confirmed.',
  },
]

export const getTierInfo = (tier: TierInfo['tier']): TierInfo =>
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  CLUB_TIERS.find((t) => t.tier === tier)!

/** Annual membership cost in dollars. */
export const annualCost = (tier: TierInfo['tier']): number => {
  const info = getTierInfo(tier)
  if (!info.costPerSixMonths) return 0
  return info.costPerSixMonths * 2
}

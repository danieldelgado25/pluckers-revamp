import type { SavingsInput, SavingsResult } from '@/lib/types'
import { annualCost } from '@/lib/data/club'

// ─── Program constants (verified May 2026) ───────────────────────────────────
const POINTS_PER_DOLLAR      = 1     // 1 point per $1 on food / non-alcoholic drinks
const POINT_REDEMPTION_VALUE = 0.10  // 100 points = $10 credit

// Average value estimates for free-item benefits
// Rotating free item (app or dessert with 2 adult entrées — Gold / Legacy tier)
const FREE_ROTATING_ITEM_VALUE = 7.00   // conservative midpoint of apps ($5.50–$11) and desserts ($8.50)

// Birthday meals (Gold / Legacy tier — full entrée, not just dessert)
const BIRTHDAY_MEAL_VALUE  = 15.00  // avg entrée ~$15–$17
const CHILD_BIRTHDAY_VALUE = 13.00  // avg kids/lighter entrée

// Lite tier birthday: free dessert only ($8.50 avg across all three desserts)
const BIRTHDAY_DESSERT_VALUE = 8.50

export function calculateSavings(input: SavingsInput): SavingsResult {
  const {
    visitsPerMonth,
    avgCheckSize,
    partySize,
    hasBirthday,
    hasKids,
    hasPartner,
    tier,
  } = input

  const visitsPerYear  = visitsPerMonth * 12
  const annualSpend    = visitsPerYear * avgCheckSize

  // 10% kickback: 1 pt per $1, estimate 80% of check is food/non-alcoholic
  const pointsPerYear      = Math.floor(annualSpend * 0.8 * POINTS_PER_DOLLAR)
  const dollarSavings      = pointsPerYear * POINT_REDEMPTION_VALUE

  // Free rotating item every visit (Gold / Legacy only; Lite does not get this)
  const hasRotatingItem = tier === 'gold' || tier === 'legacy' || tier === 'platinum' || tier === 'diamond'
  const qualifyingVisits = hasRotatingItem && partySize >= 2
    ? Math.floor(visitsPerYear * 0.75)   // conservative: 75% of visits qualify
    : 0
  const rotatingItemValue = qualifyingVisits * FREE_ROTATING_ITEM_VALUE

  // Birthday value
  // Lite: free dessert on own birthday only
  // Gold / Legacy / higher: full meal for self, partner, and each kid
  let birthdayValue = 0
  if (tier === 'lite') {
    birthdayValue = hasBirthday ? BIRTHDAY_DESSERT_VALUE : 0
  } else {
    const selfMeal    = hasBirthday ? BIRTHDAY_MEAL_VALUE : 0
    const partnerMeal = hasPartner  ? BIRTHDAY_MEAL_VALUE : 0
    const kidsMeals   = hasKids * CHILD_BIRTHDAY_VALUE
    birthdayValue = selfMeal + partnerMeal + kidsMeals
  }

  // Free meals from point redemption (approximate)
  const freeMeals = Math.floor(dollarSavings / BIRTHDAY_MEAL_VALUE)

  // Membership cost (e.g. Gold = $10 / 6 months = $20 / year)
  const membershipCost = annualCost(tier)

  const grossValue = dollarSavings + rotatingItemValue + birthdayValue
  const netValue   = Math.max(0, grossValue - membershipCost)

  return {
    pointsPerYear,
    dollarSavings:   Math.round(dollarSavings   * 100) / 100,
    freeMeals,
    birthdayValue:   Math.round(birthdayValue   * 100) / 100,
    membershipCost:  Math.round(membershipCost  * 100) / 100,
    netValue:        Math.round(netValue        * 100) / 100,
  }
}

// Month-by-month savings accumulation for the bar chart
export function getSavingsChartData(input: SavingsInput, months = 12) {
  return Array.from({ length: months }, (_, i) => {
    const fraction = (i + 1) / 12
    const annual   = calculateSavings(input)
    return {
      month:   new Date(2026, i).toLocaleString('en', { month: 'short' }),
      savings: Math.round(annual.netValue  * fraction * 100) / 100,
      points:  Math.round(annual.pointsPerYear * fraction),
    }
  })
}

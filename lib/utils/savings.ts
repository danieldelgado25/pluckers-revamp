import type { SavingsInput, SavingsResult } from '@/lib/types'

// Constants matching Pluckers Club program rules
const POINTS_PER_DOLLAR       = 1          // 1 point per $1 on food/non-alcoholic
const POINT_REDEMPTION_VALUE  = 0.10       // 100 points = $10 = $0.10/point
const FREE_APP_VALUE          = 9.99       // avg appetizer value on signup
const WEEKLY_FREE_ITEM_VALUE  = 6.00       // rotating free appetizer/dessert w/ 2 entrees
const BIRTHDAY_MEAL_VALUE     = 14.99      // avg entree value
const CHILD_BIRTHDAY_VALUE    = 10.99      // avg kids meal value

export function calculateSavings(input: SavingsInput): SavingsResult {
  const { visitsPerMonth, avgCheckSize, partySize, hasBirthday, hasKids, hasPartner } = input

  const visitsPerYear    = visitsPerMonth * 12
  const annualSpend      = visitsPerYear * avgCheckSize

  // Points earned (1 per dollar, food/non-alcoholic only — estimate 80% of check)
  const pointsPerYear    = Math.floor(annualSpend * 0.8 * POINTS_PER_DOLLAR)
  const pointsDollarValue = pointsPerYear * POINT_REDEMPTION_VALUE

  // Weekly free item (rotating appetizer/dessert with 2 adult entrees)
  // Conservative: assume they qualify ~75% of visits (party size ≥ 2)
  const qualifyingVisits = partySize >= 2 ? Math.floor(visitsPerYear * 0.75) : 0
  const freeItemValue    = qualifyingVisits * WEEKLY_FREE_ITEM_VALUE

  // Birthday savings
  const memberBirthday  = hasBirthday ? BIRTHDAY_MEAL_VALUE : 0
  const partnerBirthday = hasPartner  ? BIRTHDAY_MEAL_VALUE : 0
  const kidsBirthdays   = hasKids * CHILD_BIRTHDAY_VALUE
  const birthdayValue   = memberBirthday + partnerBirthday + kidsBirthdays

  // Sign-up bonus (one-time free appetizer)
  const signupBonus = FREE_APP_VALUE

  // Free meals from points redemption
  const freeMeals = Math.floor(pointsDollarValue / BIRTHDAY_MEAL_VALUE)

  const totalValue = pointsDollarValue + freeItemValue + birthdayValue + signupBonus

  return {
    pointsPerYear,
    dollarSavings:  Math.round(pointsDollarValue * 100) / 100,
    freeMeals,
    birthdayValue:  Math.round(birthdayValue * 100) / 100,
    totalValue:     Math.round(totalValue * 100) / 100,
  }
}

// Generate data points for the savings-over-time chart
export function getSavingsChartData(input: SavingsInput, months = 12) {
  return Array.from({ length: months }, (_, i) => {
    const monthlyInput: SavingsInput = {
      ...input,
      visitsPerMonth: input.visitsPerMonth,
    }
    const partial = calculateSavings({
      ...monthlyInput,
      visitsPerMonth: input.visitsPerMonth,
    })

    const fraction = (i + 1) / 12
    return {
      month: new Date(2026, i).toLocaleString('en', { month: 'short' }),
      savings: Math.round(partial.totalValue * fraction * 100) / 100,
      points:  Math.round(partial.pointsPerYear * fraction),
    }
  })
}

import type { QuizQuestion, QuizResult, Sauce } from '@/lib/types'
import { SAUCES } from '@/lib/data/menu'

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'heat',
    question: "How do you feel about heat?",
    options: [
      { label: "No thanks — flavor over fire",  value: 'no-heat',      tags: ['no-heat'] },
      { label: "A little kick is nice",          value: 'mild',         tags: ['medium-heat', 'no-heat'] },
      { label: "Bring it on",                    value: 'hot',          tags: ['medium-heat', 'heat-seekers'] },
      { label: "The hotter the better",          value: 'extreme',      tags: ['heat-seekers', 'extreme-heat', 'challenge'] },
    ],
  },
  {
    id: 'flavor-profile',
    question: "What flavor direction sounds best right now?",
    options: [
      { label: "Sweet and sticky",               value: 'sweet',        tags: ['sweet', 'sticky'] },
      { label: "Tangy and sharp",                value: 'tangy',        tags: ['tangy', 'classic'] },
      { label: "Rich and savory",                value: 'savory',       tags: ['savory', 'cheesy', 'garlicky'] },
      { label: "Smoky and bold",                 value: 'smoky',        tags: ['smoky'] },
    ],
  },
  {
    id: 'experience',
    question: "Are you a Pluckers regular or trying something new?",
    options: [
      { label: "I know what I like — give me the classic", value: 'classic', tags: ['classic', 'crowd-pleaser'] },
      { label: "I want something unexpected",              value: 'new',     tags: ['house-special', 'mystery', 'new'] },
      { label: "Show me what's popular",                  value: 'popular', tags: ['crowd-pleaser'] },
      { label: "I'm here for a challenge",                value: 'challenge',tags: ['challenge', 'extreme-heat'] },
    ],
  },
  {
    id: 'citrus',
    question: "Does lemon or citrus sound appealing?",
    options: [
      { label: "Yes — bright and fresh",         value: 'yes',          tags: ['citrus'] },
      { label: "Not really",                     value: 'no',           tags: ['savory', 'sweet', 'smoky'] },
    ],
  },
]

/**
 * Score each sauce against the user's collected tags and return the top match.
 * Simple tag-intersection approach — good candidate for a trained classifier later.
 */
export function recommendSauce(selectedTags: string[]): QuizResult {
  const scored = SAUCES.map((sauce) => {
    const intersection = sauce.tags.filter((tag) => selectedTags.includes(tag))
    const score = intersection.length / Math.max(sauce.tags.length, selectedTags.length)
    return { sauce, matchScore: score }
  })

  scored.sort((a, b) => b.matchScore - a.matchScore)
  const top = scored[0]

  return {
    sauce:      top.sauce,
    matchScore: Math.round(top.matchScore * 100),
    reason:     buildReason(top.sauce, selectedTags),
  }
}

function buildReason(sauce: Sauce, tags: string[]): string {
  if (tags.includes('no-heat') && sauce.heatLevel === 1) {
    return `${sauce.name} delivers on flavor without any heat — exactly what you're after.`
  }
  if (tags.includes('extreme-heat') && sauce.heatLevel >= 4) {
    return `You asked for the heat. ${sauce.name} won't disappoint.`
  }
  if (tags.includes('sweet') && sauce.flavor.includes('sweet')) {
    return `${sauce.name}'s sweet profile is a perfect match for what you're craving.`
  }
  if (tags.includes('classic')) {
    return `${sauce.name} is a Pluckers staple for a reason — you can't go wrong.`
  }
  return `Based on your preferences, ${sauce.name} should hit the spot.`
}

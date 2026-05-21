import Button from '@/components/ui/Button'
import { Gift, RotateCcw, Cake } from 'lucide-react'

// Source: pluckers.com/pluckers-club + prize-wheel article (verified May 2026)
// Tiers: Lite → Legacy → Gold → Platinum → Diamond
// Annual milestones: 1,000 pts = name on location plaque | 2,500 pts = table named after you

const BENEFITS = [
  {
    icon: Gift,
    title: 'Free App Just for Joining',
    description: 'Get a free appetizer the moment you enroll — no purchase required.',
  },
  {
    icon: RotateCcw,
    title: 'Free Food Every Visit',
    description: 'Earn a rotating free appetizer or dessert each time you dine in with two adult entrées.',
  },
  {
    icon: Cake,
    title: 'Birthday Meals for the Whole Family',
    description: 'Free meals on your birthday, your significant other\'s birthday, and every one of your kids\' birthdays.',
  },
] as const

export default function ClubPromo() {
  return (
    <section
      aria-labelledby="club-promo-heading"
      className="py-16 bg-brand-blue text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-3">
              Pluckers Club
            </p>
            <h2 id="club-promo-heading" className="text-3xl md:text-4xl font-bold leading-tight">
              10% back on every visit.{' '}
              <span className="text-brand-yellow">Free to join.</span>
            </h2>
            <p className="mt-4 text-white/80 text-lg leading-relaxed">
              Earn 1 point for every $1 you spend on food and non-alcoholic drinks.
              Every 100 points is $10 in credit. Stack that with free birthday meals,
              a free appetizer on sign-up, and free food every single visit — it adds up fast.
            </p>
            <p className="mt-3 text-white/60 text-sm">
              Reach Gold, Platinum, or Diamond to unlock the Prize Wheel — spin for up to $200 in gift cards or the Mega Prize each visit.
            </p>
            <div className="mt-8">
              <Button href="/club" variant="secondary">
                See How Much You'd Save →
              </Button>
            </div>
          </div>

          <ul className="grid gap-4">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex gap-4 p-5 rounded-2xl bg-white/10 border border-white/10"
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-brand-yellow flex items-center justify-center">
                  <Icon size={22} className="text-brand-black" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{title}</h3>
                  <p className="text-white/70 text-sm mt-1 leading-relaxed">{description}</p>
                </div>
              </li>
            ))}

            <li className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-white/60 text-sm">
              Annual milestones: earn 1,000 pts and your name goes on the plaque at your favorite location.
              Hit 2,500 pts and a table gets named after you.
            </li>
          </ul>

        </div>
      </div>
    </section>
  )
}

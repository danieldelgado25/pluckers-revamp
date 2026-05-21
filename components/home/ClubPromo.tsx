import Button from '@/components/ui/Button'
import { Gift, Star, Trophy } from 'lucide-react'

const BENEFITS = [
  {
    icon: Gift,
    title: 'Free App on Sign-Up',
    description: 'Join today and get a free appetizer — no purchase required.',
  },
  {
    icon: Star,
    title: 'Weekly Free Items',
    description: 'Earn a rotating free appetizer or dessert with two adult entrées.',
  },
  {
    icon: Trophy,
    title: 'Birthday Perks',
    description: 'Free meals for you, your partner, and your kids on their birthdays.',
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
              Free food. Real rewards.{' '}
              <span className="text-brand-yellow">Zero cost to join.</span>
            </h2>
            <p className="mt-4 text-white/80 text-lg leading-relaxed">
              The current site undersells one of the best loyalty programs in
              casual dining. Earn points every visit, unlock Elite and Legend
              tiers, and see exactly what membership is worth to you.
            </p>
            <div className="mt-8">
              <Button href="/club" variant="secondary">
                Explore Pluckers Club →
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
          </ul>
        </div>
      </div>
    </section>
  )
}

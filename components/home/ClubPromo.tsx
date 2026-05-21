import Button from '@/components/ui/Button'
import { CLUB_TIERS } from '@/lib/data/club'
import { cn } from '@/lib/utils/cn'

// Show only currently attainable tiers with known benefits on the homepage teaser.
const DISPLAY_TIERS = CLUB_TIERS.filter(
  (t) => t.attainable && t.benefits.length > 0,
)

const TIER_ACCENT: Record<string, string> = {
  lite:     'border-brand-gray/30 bg-white/5',
  gold:     'border-brand-yellow/50 bg-brand-yellow/5',
  platinum: 'border-blue-300/40 bg-blue-100/5',
  diamond:  'border-cyan-300/40 bg-cyan-100/5',
}

export default function ClubPromo() {
  return (
    <section
      aria-labelledby="club-promo-heading"
      className="py-16 bg-brand-blue text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-3">
            Pluckers Club
          </p>
          <h2 id="club-promo-heading" className="text-3xl md:text-4xl font-bold leading-tight">
            10% back on every visit.{' '}
            <span className="text-brand-yellow">Free to start.</span>
          </h2>
          <p className="mt-4 text-white/75 text-lg leading-relaxed">
            Earn 1 point for every $1 you spend on food and non-alcoholic drinks.
            Every 100 points is $10 in credit. Upgrade to Gold for birthday meals,
            free food every visit, and the new Prize Wheel.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto mb-10">
          {DISPLAY_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={cn(
                'rounded-2xl border p-6 flex flex-col gap-3',
                TIER_ACCENT[tier.tier] ?? 'border-white/20 bg-white/5',
              )}
            >
              <div className="flex items-baseline gap-3">
                <h3 className="text-xl font-bold">{tier.displayName}</h3>
                <span className="text-sm text-white/60">{tier.tagline}</span>
              </div>

              <ul className="flex flex-col gap-2">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-2 text-sm text-white/85">
                    <span className="text-brand-yellow mt-0.5 flex-shrink-0" aria-hidden="true">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>

              {tier.note && (
                <p className="text-xs text-white/40 mt-auto">{tier.note}</p>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href="/club" variant="secondary">
            See How Much You&apos;d Save →
          </Button>
          <p className="mt-3 text-white/40 text-xs">
            Annual milestones: 1,000 pts = your name on the location plaque · 2,500 pts = a table named after you
          </p>
        </div>

      </div>
    </section>
  )
}

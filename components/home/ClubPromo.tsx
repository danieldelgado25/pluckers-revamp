import Link from 'next/link'
import type { Route } from 'next'
import { ArrowRight, Trophy } from 'lucide-react'
import { CLUB_TIERS } from '@/lib/data/club'
import { cn } from '@/lib/utils/cn'

const DISPLAY_TIERS = CLUB_TIERS.filter(
  (t) => t.attainable && t.benefits.length > 0,
)

const TIER_THEME: Record<string, { ring: string; chip: string; badge: string }> = {
  lite:     { ring: 'border-white/15',           chip: 'bg-white/10 text-white/80', badge: 'Starter' },
  gold:     { ring: 'border-brand-yellow/40',    chip: 'bg-brand-yellow text-brand-blue-deep', badge: 'Most Popular' },
  platinum: { ring: 'border-blue-300/40',        chip: 'bg-blue-300/20 text-blue-100', badge: 'New' },
  diamond:  { ring: 'border-cyan-300/40',        chip: 'bg-cyan-300/20 text-cyan-100', badge: 'New' },
}

export default function ClubPromo() {
  return (
    <section
      aria-labelledby="club-promo-heading"
      className="bg-brand-blue text-white relative overflow-hidden"
    >
      {/* Decorative wing-shape blob */}
      <div
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245, 197, 0, 0.6) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 93, 36, 0.6) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-page py-20 sm:py-24 lg:py-28 relative">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow text-brand-yellow flex items-center justify-center gap-2">
            <Trophy size={14} aria-hidden="true" />
            Pluckers Club
          </p>
          <h2 id="club-promo-heading" className="heading-section mt-4">
            10% back on every visit.{' '}
            <span className="text-brand-yellow">Free to start.</span>
          </h2>
          <p className="mt-5 text-white/80 text-lg leading-relaxed">
            Earn 1 point for every $1 you spend on food and non-alcoholic drinks.
            Every 100 points is $10 in credit. Upgrade to Gold for birthday meals,
            free food every visit, and the new Prize Wheel.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto mb-12">
          {DISPLAY_TIERS.map((tier) => {
            const theme = TIER_THEME[tier.tier] ?? TIER_THEME.lite
            const isFeatured = tier.tier === 'gold'

            return (
              <div
                key={tier.tier}
                className={cn(
                  'relative rounded-3xl border-2 p-7 flex flex-col gap-4',
                  'bg-white/5 backdrop-blur-sm',
                  theme.ring,
                  isFeatured && 'lg:scale-[1.03] shadow-card-lift',
                )}
              >
                {isFeatured && (
                  <span className="absolute -top-3 left-7 text-[10px] font-bold uppercase tracking-[0.18em] bg-brand-yellow text-brand-blue-deep px-3 py-1 rounded-full">
                    {theme.badge}
                  </span>
                )}

                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display uppercase text-3xl">
                      {tier.displayName}
                    </h3>
                    {tier.costPerSixMonths !== null && (
                      <p className="text-right">
                        <span className="font-display text-2xl text-brand-yellow">
                          ${tier.costPerSixMonths}
                        </span>
                        <span className="text-xs text-white/60 block">/6 mo</span>
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-white/65 mt-1">{tier.tagline}</p>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-sm text-white/90 leading-relaxed">
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-yellow text-brand-blue-deep
                                   flex items-center justify-center text-xs font-bold mt-0.5"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>

                {tier.note && (
                  <p className="text-xs text-white/40 mt-auto pt-3 border-t border-white/10">
                    {tier.note}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link href={'/club' as Route} className="btn-secondary btn-lg">
            See How Much You&apos;d Save
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <p className="mt-4 text-white/45 text-xs max-w-xl mx-auto">
            Annual milestones: 1,000 pts = your name on the location plaque ·
            2,500 pts = a table named after you
          </p>
        </div>

      </div>
    </section>
  )
}

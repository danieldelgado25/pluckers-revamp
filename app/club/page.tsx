import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pluckers Club',
  description: 'Join the Pluckers Club rewards program and start earning today.',
}

export default function ClubPage() {
  return (
    <div className="bg-cream-texture min-h-screen">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <p className="eyebrow">Rewards & perks</p>
        <h1 className="heading-section mt-3 text-brand-black">Pluckers Club</h1>
        <p className="mt-4 text-brand-gray text-lg leading-relaxed max-w-xl">
          This page is under construction. Club components coming soon.
        </p>
      </div>
      {/*
        TODO:
        - <ClubHero />           — headline, sign-up CTA, download app buttons
        - <TierLadder />         — visual Member → Elite (1,000 pts) → Legend (2,500 pts)
        - <BenefitCards />       — condensed benefit grid (birthday promos combined into one)
        - <SavingsCalculator />  — interactive savings estimator with Recharts graph
        - <SauceQuiz />          — optional: sauce recommendation quiz
        - App download buttons   — Apple + Google Play
      */}
    </div>
  )
}

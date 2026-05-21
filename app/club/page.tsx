import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pluckers Club',
  description: 'Join the Pluckers Club rewards program and start earning today.',
}

export default function ClubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="section-heading">Pluckers Club</h1>
      <p className="section-subheading">
        This page is under construction. Club components coming soon.
      </p>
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

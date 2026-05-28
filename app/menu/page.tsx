import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Explore the full Pluckers Wing Bar menu — wings, sauces, apps, sides, and more.',
}

export default function MenuPage() {
  return (
    <div className="bg-cream-texture min-h-screen">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <p className="eyebrow">Wings, sauces, and the rest</p>
        <h1 className="heading-section mt-3 text-brand-black">Menu</h1>
        <p className="mt-4 text-brand-gray text-lg leading-relaxed max-w-xl">
          This page is under construction. Menu components coming soon.
        </p>
      </div>
      {/*
        TODO:
        - <MenuCategoryTabs /> — sticky tabs: Sauces | Apps | Entrées | Sides | Desserts
        - <SauceGrid />        — sauce cards with heat indicator, availability
        - <EntreeSection />    — filter bar + item grid (wings / boneless / sandwiches / burgers / salads)
        - <AllergenLegend />   — visible, prominent allergen key
        - Collapsible sections for space saving
      */}
    </div>
  )
}

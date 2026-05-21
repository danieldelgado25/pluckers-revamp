import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Explore the full Pluckers Wing Bar menu — wings, sauces, apps, sides, and more.',
}

export default function MenuPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="section-heading">Menu</h1>
      <p className="section-subheading">
        This page is under construction. Menu components coming soon.
      </p>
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

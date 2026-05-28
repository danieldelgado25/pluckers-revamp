import type { Metadata } from 'next'
import LocationsPageClient from '@/components/locations/LocationsPageClient'

export const metadata: Metadata = {
  title: 'Locations',
  description: 'Find a Pluckers Wing Bar near you. 35 locations across Texas.',
}

export default function LocationsPage() {
  return (
    <div className="bg-cream-texture min-h-screen">
      <LocationsPageClient />
    </div>
  )
}

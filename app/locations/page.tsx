import type { Metadata } from 'next'
import LocationFinder from '@/components/home/LocationFinder'

export const metadata: Metadata = {
  title: 'Locations',
  description: 'Find a Pluckers Wing Bar near you across Texas and Louisiana.',
}

export default function LocationsPage() {
  return (
    <div className="pt-8">
      <LocationFinder />
    </div>
  )
}

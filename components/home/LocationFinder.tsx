'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { MapPin, Phone, Search } from 'lucide-react'
import type { Location } from '@/lib/types'
import { LOCATIONS, searchLocations } from '@/lib/data/locations'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function LocationFinder() {
  const [query, setQuery] = useState('')

  const results = useMemo(
    () => (query.trim() ? searchLocations(query) : LOCATIONS.slice(0, 4)),
    [query],
  )

  return (
    <section
      aria-labelledby="location-finder-heading"
      className="py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="location-finder-heading" className="section-heading">
            Find Your Pluckers
          </h2>
          <p className="section-subheading">
            Search by city to find hours, directions, and store-specific info.
          </p>
        </div>

        <div className="max-w-xl mx-auto mb-8">
          <label htmlFor="location-search" className="sr-only">
            Search locations by city
          </label>
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="location-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city (e.g. Austin, San Marcos)..."
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-brand-gray-light
                         focus:border-brand-blue focus:outline-none text-brand-black
                         placeholder:text-brand-gray/60 transition-colors"
            />
          </div>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {results.length === 0 ? (
            <li className="col-span-full text-center text-brand-gray py-8">
              No locations found for &ldquo;{query}&rdquo;. Try a different city.
            </li>
          ) : (
            results.map((location) => (
              <li key={location.id}>
                <LocationCard location={location} />
              </li>
            ))
          )}
        </ul>

        <div className="text-center">
          <Button href="/locations" variant="outline">
            See All Locations
          </Button>
        </div>
      </div>
    </section>
  )
}

function LocationCard({ location }: { location: Location }) {
  return (
    <Card className="p-5 h-full flex flex-col gap-3" hover>
      <h3 className="font-bold text-brand-black text-lg">{location.name}</h3>
      <div className="flex gap-2 text-sm text-brand-gray">
        <MapPin size={16} className="flex-shrink-0 mt-0.5 text-brand-blue" aria-hidden="true" />
        <address className="not-italic leading-relaxed">
          {location.address}<br />
          {location.city}, {location.state} {location.zip}
        </address>
      </div>
      {location.phone && (
        <a
          href={`tel:${location.phone.replace(/\D/g, '')}`}
          className="flex items-center gap-2 text-sm text-brand-blue font-medium hover:underline"
        >
          <Phone size={14} aria-hidden="true" />
          {location.phone}
        </a>
      )}
      {location.hasPickleball && (
        <span className="text-xs font-semibold text-brand-orange bg-brand-orange/10 px-2 py-1 rounded-full w-fit">
          Pickleball Courts
        </span>
      )}
      <Link
        href={`/locations/${location.id}` as Route}
        className="text-sm font-semibold text-brand-blue mt-auto hover:underline min-h-0 min-w-0"
      >
        Store details →
      </Link>
    </Card>
  )
}

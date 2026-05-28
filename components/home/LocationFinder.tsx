'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { MapPin, Phone, Search, ArrowRight } from 'lucide-react'
import type { Location } from '@/lib/types'
import { LOCATIONS, searchLocations } from '@/lib/data/locations'

export default function LocationFinder() {
  const [query, setQuery] = useState('')

  const results = useMemo(
    () => (query.trim() ? searchLocations(query) : LOCATIONS.slice(0, 4)),
    [query],
  )

  return (
    <section
      aria-labelledby="location-finder-heading"
      className="bg-white relative"
    >
      <div className="container-page py-20 sm:py-24 lg:py-28">

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-10 lg:mb-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">35 stops across Texas</p>
            <h2 id="location-finder-heading" className="heading-section mt-3 text-brand-black">
              <span className="accent-underline">Find</span> your Pluckers.
            </h2>
            <p className="mt-4 text-brand-gray text-lg leading-relaxed max-w-md">
              Search by city to find hours, directions, and store-specific specials.
            </p>
          </div>

          <div className="lg:col-span-6">
            <label htmlFor="location-search" className="sr-only">
              Search locations by city
            </label>
            <div className="relative">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-gray pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="location-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city, store, or region…"
                className="input-pill pl-12 py-4 text-base shadow-card"
              />
            </div>
          </div>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-10">
          {results.length === 0 ? (
            <li className="col-span-full text-center text-brand-gray py-12">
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
          <Link href={'/locations' as Route} className="btn-outline">
            See All {LOCATIONS.length} Locations
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function LocationCard({ location }: { location: Location }) {
  return (
    <div className="card card-hover h-full p-6 flex flex-col gap-3 relative">
      {location.hasPickleball && (
        <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-full">
          Pickleball
        </span>
      )}

      <h3 className="font-display uppercase text-2xl text-brand-black leading-none mt-1 pr-12">
        {location.name}
      </h3>

      <div className="flex gap-2 text-sm text-brand-gray mt-1">
        <MapPin size={16} className="flex-shrink-0 mt-0.5 text-brand-blue" aria-hidden="true" />
        <address className="not-italic leading-relaxed">
          {location.address}<br />
          {location.city}, {location.state} {location.zip}
        </address>
      </div>

      {location.phone && (
        <a
          href={`tel:${location.phone.replace(/\D/g, '')}`}
          className="flex items-center gap-2 text-sm text-brand-blue font-semibold hover:underline"
        >
          <Phone size={14} aria-hidden="true" />
          {location.phone}
        </a>
      )}

      <Link
        href={`/locations/${location.id}` as Route}
        className="flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-brand-blue mt-auto pt-2
                   hover:gap-2 transition-all"
      >
        Store details
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  )
}

'use client'

import dynamic from 'next/dynamic'
import { useState, useMemo } from 'react'
import { ChevronDown, MapPin, Phone, Clock, Search } from 'lucide-react'
import type { Location } from '@/lib/types'
import { LOCATIONS, REGION_LABELS, REGION_ORDER, searchLocations } from '@/lib/data/locations'

const LocationsMap = dynamic(() => import('./LocationsMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full rounded-xl bg-brand-gray-light animate-pulse flex items-center justify-center">
      <span className="text-brand-gray text-sm">Loading map…</span>
    </div>
  ),
})

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const
const DAY_LABELS: Record<typeof DAYS[number], string> = {
  monday: 'Mon', tuesday: 'Tue', wednesday: 'Wed',
  thursday: 'Thu', friday: 'Fri', saturday: 'Sat', sunday: 'Sun',
}

function compressHours(hours: Location['hours']): { days: string; time: string }[] {
  if (!hours) return []
  const rows: { days: string; time: string }[] = []
  let groupStart = 0

  for (let i = 1; i <= DAYS.length; i++) {
    const same = i < DAYS.length && hours[DAYS[i]] === hours[DAYS[groupStart]]
    if (!same) {
      const startLabel = DAY_LABELS[DAYS[groupStart]]
      const endLabel = DAY_LABELS[DAYS[i - 1]]
      rows.push({
        days: groupStart === i - 1 ? startLabel : `${startLabel}–${endLabel}`,
        time: hours[DAYS[groupStart]],
      })
      groupStart = i
    }
  }
  return rows
}

function HoursTable({ hours }: { hours: Location['hours'] }) {
  const rows = compressHours(hours)
  if (!rows.length) return null
  return (
    <table className="w-full text-xs mt-1">
      <tbody>
        {rows.map((r) => (
          <tr key={r.days}>
            <td className="pr-3 text-brand-gray font-medium py-0.5">{r.days}</td>
            <td className="text-brand-black">{r.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function LocationRow({
  location,
  isActive,
  onSelect,
}: {
  location: Location
  isActive: boolean
  onSelect: (loc: Location) => void
}) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(location)}
        className={`w-full text-left px-5 py-3.5 border-b border-brand-cream-dark/60 transition-colors
          ${isActive ? 'bg-brand-yellow/10' : 'hover:bg-brand-cream/70'}`}
        aria-expanded={isActive}
      >
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <span className="font-bold text-brand-black text-sm">{location.name}</span>
            {location.hasPickleball && (
              <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded-full">
                Pickleball
              </span>
            )}
            <p className="text-xs text-brand-gray mt-1 truncate">{location.address}, {location.city}</p>
          </div>
          <ChevronDown
            size={16}
            className={`text-brand-gray flex-shrink-0 ml-2 transition-transform duration-200 ${isActive ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </div>

        {isActive && (
          <div className="mt-3 space-y-2 text-xs" onClick={(e) => e.stopPropagation()}>
            {location.phone && (
              <a
                href={`tel:${location.phone.replace(/\D/g, '')}`}
                className="flex items-center gap-2 text-brand-blue font-medium hover:underline"
              >
                <Phone size={12} aria-hidden="true" />
                {location.phone}
              </a>
            )}
            {location.hours && (
              <div className="flex gap-2">
                <Clock size={12} className="text-brand-gray flex-shrink-0 mt-0.5" aria-hidden="true" />
                <HoursTable hours={location.hours} />
              </div>
            )}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                `${location.address}, ${location.city}, ${location.state} ${location.zip}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-brand-blue font-medium hover:underline"
            >
              <MapPin size={12} aria-hidden="true" />
              Get directions
            </a>
          </div>
        )}
      </button>
    </li>
  )
}

export default function LocationsPageClient() {
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string | null>(null)

  const filtered = useMemo(() => searchLocations(query), [query])
  const isSearching = query.trim().length > 0

  const activeLocation = useMemo(
    () => LOCATIONS.find((l) => l.id === activeId) ?? null,
    [activeId],
  )

  function handleSelect(loc: Location) {
    setActiveId((prev) => (prev === loc.id ? null : loc.id))
  }

  return (
    <div className="container-page py-12 sm:py-16 lg:py-20">
      <div className="mb-10 lg:mb-12 max-w-3xl">
        <p className="eyebrow">{LOCATIONS.length} stops across Texas</p>
        <h1 className="heading-section mt-3 text-brand-black">
          <span className="accent-underline">Find</span> your Pluckers.
        </h1>
        <p className="mt-4 text-brand-gray text-lg leading-relaxed">
          Search by city or scroll the list by region. Click a marker on the map
          for hours, directions, and phone numbers.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6" style={{ minHeight: '640px' }}>
        {/* ── Left: search + list ── */}
        <div className="lg:w-[400px] xl:w-[440px] flex flex-col flex-shrink-0">
          {/* Search */}
          <div className="relative mb-4">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city or location…"
              className="input-pill pl-11 py-3 text-sm shadow-card"
            />
          </div>

          {/* Location list */}
          <div className="flex-1 overflow-y-auto rounded-2xl border border-black/5 bg-white shadow-card">
            {isSearching ? (
              filtered.length === 0 ? (
                <p className="text-center text-brand-gray py-10 text-sm">
                  No locations found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul>
                  {filtered.map((loc) => (
                    <LocationRow
                      key={loc.id}
                      location={loc}
                      isActive={activeId === loc.id}
                      onSelect={handleSelect}
                    />
                  ))}
                </ul>
              )
            ) : (
              REGION_ORDER.map((region) => {
                const locs = filtered.filter((l) => l.region === region)
                if (!locs.length) return null
                return (
                  <div key={region}>
                    <div className="px-5 py-2.5 bg-brand-cream border-b border-brand-cream-dark sticky top-0 z-10">
                      <h2 className="text-[11px] font-bold text-brand-gray-dark uppercase tracking-[0.18em]">
                        {REGION_LABELS[region]}
                      </h2>
                    </div>
                    <ul>
                      {locs.map((loc) => (
                        <LocationRow
                          key={loc.id}
                          location={loc}
                          isActive={activeId === loc.id}
                          onSelect={handleSelect}
                        />
                      ))}
                    </ul>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* ── Right: map ── */}
        <div className="flex-1 min-h-[420px] lg:min-h-0 rounded-2xl overflow-hidden shadow-card border border-black/5 bg-white">
          <LocationsMap
            locations={filtered}
            activeLocation={activeLocation}
            onSelect={handleSelect}
          />
        </div>
      </div>
    </div>
  )
}

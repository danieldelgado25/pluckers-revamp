'use client'

import { useEffect, useMemo, useState, useRef } from 'react'
import { X, Search, MapPin, Check } from 'lucide-react'
import { useHomeStore } from '@/lib/contexts/HomeStoreContext'
import {
  LOCATIONS,
  REGION_LABELS,
  REGION_ORDER,
  searchLocations,
} from '@/lib/data/locations'
import { cn } from '@/lib/utils/cn'

export default function HomeStoreSelector() {
  const {
    isSelectorOpen,
    closeSelector,
    location: current,
    setLocationById,
  } = useHomeStore()

  const [query, setQuery] = useState('')
  const dialogRef = useRef<HTMLDivElement>(null)

  // Close on Esc + lock body scroll while open
  useEffect(() => {
    if (!isSelectorOpen) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSelector()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [isSelectorOpen, closeSelector])

  const results = useMemo(
    () => (query.trim() ? searchLocations(query) : LOCATIONS),
    [query],
  )

  const groupedByRegion = useMemo(() => {
    const map = new Map<string, typeof LOCATIONS>()
    for (const loc of results) {
      const arr = map.get(loc.region) ?? []
      arr.push(loc)
      map.set(loc.region, arr)
    }
    return map
  }, [results])

  if (!isSelectorOpen) return null

  const handleSelect = (id: string) => {
    setLocationById(id)
    closeSelector()
    setQuery('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-store-selector-title"
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center
                 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSelector()
      }}
    >
      <div
        ref={dialogRef}
        className="bg-white w-full sm:max-w-2xl sm:rounded-3xl
                   rounded-t-3xl shadow-card-lift
                   max-h-[92vh] flex flex-col
                   animate-slide-up"
      >
        {/* Header */}
        <header className="relative px-6 sm:px-8 pt-6 pb-4 border-b border-brand-cream-dark">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow mb-1">Set your spot</p>
              <h2
                id="home-store-selector-title"
                className="heading-sub text-brand-black"
              >
                Choose Your Home Store
              </h2>
              <p className="text-sm text-brand-gray mt-2 max-w-md leading-relaxed">
                We&apos;ll use this for Order Online, Waitlist, and store-specific specials.
              </p>
            </div>
            <button
              onClick={closeSelector}
              className="flex-shrink-0 p-2 rounded-full text-brand-gray hover:bg-brand-cream hover:text-brand-black transition-colors"
              aria-label="Close"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          {/* Search */}
          <div className="relative mt-5">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city, neighborhood, or store name…"
              className="input-pill pl-11"
            />
          </div>
        </header>

        {/* Results */}
        <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-4">
          {results.length === 0 ? (
            <p className="text-center text-brand-gray py-10">
              No locations match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            REGION_ORDER.map((region) => {
              const locs = groupedByRegion.get(region)
              if (!locs || locs.length === 0) return null
              return (
                <section key={region} className="mb-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gray
                                 px-4 pt-3 pb-2 sticky top-0 bg-white z-10">
                    {REGION_LABELS[region]}
                  </h3>
                  <ul className="flex flex-col">
                    {locs.map((loc) => {
                      const isCurrent = current?.id === loc.id
                      return (
                        <li key={loc.id}>
                          <button
                            type="button"
                            onClick={() => handleSelect(loc.id)}
                            className={cn(
                              'w-full text-left px-4 py-3 rounded-xl flex items-center gap-3',
                              'transition-colors duration-150',
                              isCurrent
                                ? 'bg-brand-yellow/15 ring-1 ring-brand-yellow'
                                : 'hover:bg-brand-cream',
                            )}
                          >
                            <MapPin
                              size={18}
                              className={cn(
                                'flex-shrink-0',
                                isCurrent ? 'text-brand-yellow-dark' : 'text-brand-blue',
                              )}
                              aria-hidden="true"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-brand-black">
                                {loc.name}
                              </p>
                              <p className="text-xs text-brand-gray mt-0.5 truncate">
                                {loc.address}, {loc.city}
                              </p>
                            </div>
                            {isCurrent && (
                              <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-yellow-dark">
                                <Check size={14} aria-hidden="true" /> Current
                              </span>
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

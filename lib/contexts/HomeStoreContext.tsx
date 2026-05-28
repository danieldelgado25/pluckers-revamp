'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Location } from '@/lib/types'
import { getLocationById } from '@/lib/data/locations'

const STORAGE_KEY = 'pluckers:home-store'

interface HomeStoreContextValue {
  /** Currently selected home store, or null if none chosen. */
  location:        Location | null
  /** True once we've hydrated from localStorage (avoids SSR/CSR mismatches). */
  hydrated:        boolean
  setLocationById: (id: string) => void
  clearLocation:   () => void
  /** Open the picker modal. */
  openSelector:    () => void
  closeSelector:   () => void
  isSelectorOpen:  boolean
  /** Contextual order/waitlist URLs (stub — real URLs wired later per-store). */
  orderUrl:        string
  waitlistUrl:     string | null
}

const HomeStoreContext = createContext<HomeStoreContextValue | undefined>(undefined)

const DEFAULT_ORDER_URL = 'https://order.pluckers.com'

export function HomeStoreProvider({ children }: { children: ReactNode }) {
  const [locationId, setLocationId] = useState<string | null>(null)
  const [hydrated, setHydrated]     = useState(false)
  const [isSelectorOpen, setOpen]   = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored && getLocationById(stored)) {
        setLocationId(stored)
      }
    } catch {
      // localStorage unavailable (private mode etc.) — silent fail.
    } finally {
      setHydrated(true)
    }
  }, [])

  const setLocationById = useCallback((id: string) => {
    if (!getLocationById(id)) return
    setLocationId(id)
    try { window.localStorage.setItem(STORAGE_KEY, id) } catch {}
  }, [])

  const clearLocation = useCallback(() => {
    setLocationId(null)
    try { window.localStorage.removeItem(STORAGE_KEY) } catch {}
  }, [])

  const openSelector  = useCallback(() => setOpen(true), [])
  const closeSelector = useCallback(() => setOpen(false), [])

  const location = useMemo(
    () => (locationId ? getLocationById(locationId) ?? null : null),
    [locationId],
  )

  // Stub URL generation — in production each Location would carry its own
  // orderUrl/waitlistUrl. For now we use the global order page + a per-store
  // query so the wiring is in place.
  const orderUrl = useMemo(
    () => (location ? `${DEFAULT_ORDER_URL}?store=${location.id}` : DEFAULT_ORDER_URL),
    [location],
  )

  // Not every store has waitlist. Stub: assume all do until per-store wiring.
  const waitlistUrl = useMemo(
    () => (location ? `https://waitlist.pluckers.com/${location.id}` : null),
    [location],
  )

  const value: HomeStoreContextValue = {
    location,
    hydrated,
    setLocationById,
    clearLocation,
    openSelector,
    closeSelector,
    isSelectorOpen,
    orderUrl,
    waitlistUrl,
  }

  return (
    <HomeStoreContext.Provider value={value}>
      {children}
    </HomeStoreContext.Provider>
  )
}

export function useHomeStore(): HomeStoreContextValue {
  const ctx = useContext(HomeStoreContext)
  if (!ctx) {
    throw new Error('useHomeStore must be used within HomeStoreProvider')
  }
  return ctx
}

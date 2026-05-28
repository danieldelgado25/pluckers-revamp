'use client'

import { MapPin, Clock, Phone, ExternalLink, ArrowRight } from 'lucide-react'
import { useHomeStore } from '@/lib/contexts/HomeStoreContext'

/**
 * Home-store CTA section on the homepage.
 *
 * Initial state: a prominent yellow pill button to choose a store.
 * Selected state: store details + WAITLIST + ORDER ONLINE chips, all contextual.
 */
export default function HomeStoreCTA() {
  const {
    hydrated, location, openSelector,
    orderUrl, waitlistUrl, clearLocation,
  } = useHomeStore()

  if (!hydrated) {
    return <Skeleton />
  }

  if (!location) {
    return (
      <section
        aria-label="Choose your home store"
        className="bg-brand-blue text-white relative overflow-hidden"
      >
        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(245, 197, 0, 0.4) 0px, transparent 4px), radial-gradient(circle at 80% 80%, rgba(232, 93, 36, 0.4) 0px, transparent 4px)',
            backgroundSize: '60px 60px',
          }}
          aria-hidden="true"
        />
        <div className="container-page py-16 sm:py-20 lg:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow text-brand-yellow">Make it yours</p>
            <h2 className="heading-section mt-3">
              Set your <span className="text-brand-yellow">home store.</span>
            </h2>
            <p className="mt-5 text-white/80 text-lg leading-relaxed max-w-xl mx-auto">
              We&apos;ll personalize Order Online, Waitlist times, hours, and
              store-specific specials wherever you go on the site.
            </p>
            <button
              type="button"
              onClick={openSelector}
              className="btn-secondary btn-lg mt-8"
            >
              <MapPin size={20} aria-hidden="true" />
              Choose Home Store
            </button>
          </div>
        </div>
      </section>
    )
  }

  // ── Selected state ───────────────────────────────────────────────────────
  const todayKey = (
    [
      'sunday','monday','tuesday','wednesday','thursday','friday','saturday',
    ] as const
  )[new Date().getDay()]
  const todayHours = location.hours?.[todayKey]

  return (
    <section
      aria-label="Your home store"
      className="bg-brand-blue text-white relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(245, 197, 0, 0.4) 0px, transparent 4px), radial-gradient(circle at 80% 80%, rgba(232, 93, 36, 0.4) 0px, transparent 4px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      <div className="container-page py-16 sm:py-20 lg:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Store info */}
          <div>
            <p className="eyebrow text-brand-yellow">Your home store</p>
            <h2 className="heading-section mt-3">
              {location.name}
            </h2>
            <p className="mt-3 text-white/80 text-base leading-relaxed">
              {location.address}<br />
              {location.city}, {location.state} {location.zip}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {todayHours && (
                <span className="flex items-center gap-2 text-white/80">
                  <Clock size={16} className="text-brand-yellow" aria-hidden="true" />
                  Today: <strong className="text-white">{todayHours}</strong>
                </span>
              )}
              {location.phone && (
                <a
                  href={`tel:${location.phone.replace(/\D/g, '')}`}
                  className="flex items-center gap-2 text-white/80 hover:text-white"
                >
                  <Phone size={16} className="text-brand-yellow" aria-hidden="true" />
                  {location.phone}
                </a>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={openSelector}
                className="text-white/70 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
              >
                Change store
              </button>
              <span className="text-white/30">·</span>
              <button
                type="button"
                onClick={clearLocation}
                className="text-white/50 hover:text-white/80 underline underline-offset-4 decoration-white/20"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Action chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-brand-yellow text-brand-black rounded-3xl p-6 shadow-pill-yellow hover:shadow-card-lift hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.98]"
            >
              <div className="flex items-start justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  Hungry now?
                </p>
                <ExternalLink size={16} className="text-brand-black/40 group-hover:text-brand-black transition-colors" aria-hidden="true" />
              </div>
              <p className="font-display uppercase text-3xl mt-2 leading-none">
                Order Online
              </p>
              <p className="text-sm text-brand-black/75 mt-3">
                Delivery or pickup from {location.name}.
              </p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-bold">
                Start an order
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </a>

            {waitlistUrl && (
              <a
                href={waitlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/10 hover:bg-white/15 border border-white/20 rounded-3xl p-6 hover:shadow-card-lift hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.98]"
              >
                <div className="flex items-start justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-yellow">
                    Dining in?
                  </p>
                  <ExternalLink size={16} className="text-white/40 group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <p className="font-display uppercase text-3xl mt-2 leading-none text-white">
                  Waitlist
                </p>
                <p className="text-sm text-white/70 mt-3">
                  Get on the list before you arrive.
                </p>
                <span className="inline-flex items-center gap-1 mt-4 text-sm font-bold text-white">
                  Join waitlist
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skeleton() {
  return (
    <section className="bg-brand-blue text-white">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl mx-auto text-center animate-pulse">
          <div className="h-4 bg-white/10 rounded w-32 mx-auto" />
          <div className="h-12 bg-white/10 rounded w-2/3 mx-auto mt-4" />
          <div className="h-5 bg-white/10 rounded w-1/2 mx-auto mt-6" />
          <div className="h-14 bg-white/20 rounded-full w-56 mx-auto mt-8" />
        </div>
      </div>
    </section>
  )
}

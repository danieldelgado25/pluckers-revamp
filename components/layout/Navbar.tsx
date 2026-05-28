'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Route } from 'next'
import {
  Menu, X, Globe, ChevronDown, MapPin, ExternalLink,
} from 'lucide-react'
import { clsx } from 'clsx'
import { useHomeStore } from '@/lib/contexts/HomeStoreContext'

const PRIMARY_LINKS = [
  { label: 'Menu',          href: '/menu'      as Route },
  { label: 'Locations',     href: '/locations' as Route },
  { label: 'Pluckers Club', href: '/club'      as Route },
] as const

const SECONDARY_LINKS = [
  { label: 'Catering',   href: '/catering'   as Route, desc: 'Wings for the whole crew' },
  { label: 'News',       href: '/news'       as Route, desc: 'Promos, events, new sauces' },
  { label: 'Our Story',  href: '/story'      as Route, desc: 'How Pluckers got started' },
  { label: 'Careers',    href: '/careers'    as Route, desc: 'Apply to work at Pluckers' },
  { label: 'Gift Cards', href: '/gift-cards' as Route, desc: 'The wing-lover\u2019s gift' },
  { label: 'Feedback',   href: '/feedback'   as Route, desc: 'Tell us how we did' },
] as const

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen]     = useState(false)
  const [locale, setLocale]         = useState<'en' | 'es'>('en')
  const moreRef = useRef<HTMLDivElement>(null)

  const { location, openSelector, orderUrl, waitlistUrl, hydrated } = useHomeStore()

  // Close "More" on outside click + Esc
  useEffect(() => {
    if (!moreOpen) return
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

  // Lock body scroll while mobile open
  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = prev }
    }
  }, [mobileOpen])

  const toggleLocale = () => setLocale((l) => (l === 'en' ? 'es' : 'en'))

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href)

  return (
    <>
      {/* Brand triple-stripe accent above the nav */}
      <div className="brand-stripe h-1.5 w-full" aria-hidden="true" />

      <header className="sticky top-0 z-50 bg-brand-blue shadow-nav">
        <div className="container-page">
          <div className="flex items-center justify-between h-[72px] lg:h-20 gap-3">

            {/* ─── Logo ─────────────────────────────────────────────────── */}
            <Link
              href={'/' as Route}
              className="flex-shrink-0 flex items-center group"
              aria-label="Pluckers Wing Bar — Home"
            >
              <span className="font-display text-white text-[28px] sm:text-[32px] lg:text-[36px] leading-none tracking-tight uppercase">
                Pluck<span className="text-brand-yellow">er</span>s
              </span>
            </Link>

            {/* ─── Desktop primary nav ──────────────────────────────────── */}
            <nav
              className="hidden lg:flex items-center gap-1 flex-1 justify-center"
              aria-label="Main navigation"
            >
              {PRIMARY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  data-active={isActive(link.href) ? 'true' : undefined}
                >
                  {link.label}
                </Link>
              ))}

              {/* More dropdown */}
              <div ref={moreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((o) => !o)}
                  className="nav-link"
                  aria-expanded={moreOpen}
                  aria-haspopup="true"
                >
                  More
                  <ChevronDown
                    size={16}
                    className={clsx('ml-1 transition-transform', moreOpen && 'rotate-180')}
                    aria-hidden="true"
                  />
                </button>

                {moreOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-3 w-[420px]
                               bg-white rounded-2xl shadow-card-lift overflow-hidden
                               border border-black/5
                               animate-slide-down origin-top"
                  >
                    <div className="grid grid-cols-2 gap-1 p-3">
                      {SECONDARY_LINKS.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMoreOpen(false)}
                          role="menuitem"
                          className="group/item flex flex-col px-4 py-3 rounded-xl hover:bg-brand-cream transition-colors"
                        >
                          <span className="font-bold text-brand-black text-sm">
                            {link.label}
                          </span>
                          <span className="text-xs text-brand-gray mt-0.5 leading-snug">
                            {link.desc}
                          </span>
                        </Link>
                      ))}
                    </div>

                    {/* Lang switch lives here to declutter top bar */}
                    <div className="border-t border-brand-cream-dark/70 px-3 py-2 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider text-brand-gray font-semibold pl-2">
                        Language
                      </span>
                      <button
                        type="button"
                        onClick={toggleLocale}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
                                   text-sm font-semibold text-brand-blue
                                   hover:bg-brand-blue/10 transition-colors"
                        aria-label={locale === 'en' ? 'Switch to Spanish' : 'Switch to English'}
                      >
                        <Globe size={14} aria-hidden="true" />
                        {locale.toUpperCase()}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* ─── Right-side actions ───────────────────────────────────── */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">

              {/* Home-store chip (desktop only) */}
              {hydrated && (
                location ? (
                  <button
                    type="button"
                    onClick={openSelector}
                    className="hidden md:flex items-center gap-2 max-w-[180px]
                               bg-white/10 hover:bg-white/20
                               text-white text-sm font-semibold
                               px-3.5 py-2 rounded-full
                               border border-white/15
                               transition-colors"
                    title="Change home store"
                  >
                    <MapPin size={14} className="text-brand-yellow flex-shrink-0" aria-hidden="true" />
                    <span className="truncate">{location.name}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={openSelector}
                    className="hidden md:flex items-center gap-1.5
                               bg-brand-yellow/15 hover:bg-brand-yellow/25
                               text-brand-yellow text-sm font-bold uppercase tracking-wide
                               px-3.5 py-2 rounded-full
                               border border-brand-yellow/40
                               transition-colors"
                  >
                    <MapPin size={14} aria-hidden="true" />
                    Set Home Store
                  </button>
                )
              )}

              {/* Waitlist — only when home store selected */}
              {hydrated && location && waitlistUrl && (
                <a
                  href={waitlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex btn-outline-white btn-sm"
                >
                  Waitlist
                </a>
              )}

              {/* Order Online — always present */}
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex btn-secondary btn-sm"
              >
                Order Online
              </a>

              {/* Mobile menu toggle */}
              <button
                type="button"
                className="lg:hidden text-white p-2.5 rounded-xl
                           hover:bg-white/10 transition-colors
                           min-h-[44px] min-w-[44px] flex items-center justify-center"
                onClick={() => setMobileOpen((o) => !o)}
                aria-expanded={mobileOpen}
                aria-label="Toggle menu"
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Mobile drawer ──────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-0 z-40 top-[calc(72px+6px)] bg-brand-blue-dark/95 backdrop-blur-sm animate-fade-in"
          aria-modal="true"
          role="dialog"
        >
          <div className="h-[calc(100vh-72px-6px)] overflow-y-auto px-4 py-6 pb-32">

            {/* Home store status (mobile) */}
            {hydrated && (
              <button
                type="button"
                onClick={() => { openSelector(); setMobileOpen(false) }}
                className="w-full flex items-center justify-between
                           bg-white/10 hover:bg-white/15
                           border border-white/15
                           rounded-2xl px-5 py-4 mb-5 transition-colors"
              >
                <div className="text-left">
                  <p className="text-xs uppercase tracking-wider text-brand-yellow font-bold">
                    Home Store
                  </p>
                  <p className="text-white font-semibold mt-0.5">
                    {location ? location.name : 'Choose your store'}
                  </p>
                </div>
                <MapPin size={20} className="text-brand-yellow" aria-hidden="true" />
              </button>
            )}

            {/* Contextual actions */}
            {hydrated && location && (
              <div className="grid grid-cols-2 gap-3 mb-6">
                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  onClick={() => setMobileOpen(false)}
                >
                  Order Online
                </a>
                {waitlistUrl && (
                  <a
                    href={waitlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    Waitlist
                  </a>
                )}
              </div>
            )}
            {hydrated && !location && (
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full mb-6"
                onClick={() => setMobileOpen(false)}
              >
                Order Online
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}

            {/* Primary nav */}
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <p className="text-xs uppercase tracking-[0.18em] text-brand-yellow font-bold mb-2 px-1">
                Main
              </p>
              {PRIMARY_LINKS.map((link) => (
                <MobileLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={isActive(link.href)}
                  onClick={() => setMobileOpen(false)}
                />
              ))}

              <p className="text-xs uppercase tracking-[0.18em] text-brand-yellow font-bold mt-6 mb-2 px-1">
                More
              </p>
              {SECONDARY_LINKS.map((link) => (
                <MobileLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={isActive(link.href)}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-white/60 font-semibold">
                Language
              </span>
              <button
                type="button"
                onClick={toggleLocale}
                className="flex items-center gap-2 px-4 py-2 rounded-full
                           bg-white/10 hover:bg-white/15
                           text-white font-semibold text-sm transition-colors"
              >
                <Globe size={14} aria-hidden="true" />
                {locale.toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function MobileLink({
  href, label, active, onClick,
}: {
  href:    Route
  label:   string
  active?: boolean
  onClick: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        'flex items-center justify-between',
        'px-4 py-3.5 rounded-xl text-base font-semibold',
        'transition-colors duration-150',
        active
          ? 'bg-brand-yellow text-brand-black'
          : 'text-white hover:bg-white/10',
      )}
    >
      <span>{label}</span>
      <span aria-hidden="true" className={active ? 'text-brand-black' : 'text-white/40'}>→</span>
    </Link>
  )
}

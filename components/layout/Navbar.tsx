'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { Menu, X, Globe, ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'

// Streamlined nav — based on audit: remove redundant items
const NAV_LINKS = [
  { label: 'Menu',          href: '/menu' },
  { label: 'Pluckers Club', href: '/club' },
  { label: 'Catering',      href: '/catering' },
  { label: 'News',          href: '/news' },
  { label: 'Our Story',     href: '/story' },
  { label: 'Feedback',      href: '/feedback' },
  { label: 'Gift Cards',    href: '/gift-cards' },
] as const

export default function Navbar() {
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [locale, setLocale]           = useState<'en' | 'es'>('en')

  const toggleLocale = () => setLocale((l) => (l === 'en' ? 'es' : 'en'))

  return (
    <header className="sticky top-0 z-50 bg-brand-blue shadow-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 min-h-[44px] flex items-center">
            {/* Replace with <Image> once actual logo asset is available */}
            <span className="text-white font-bold text-xl tracking-wide">
              PLUCKERS
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href as Route}
                className="text-white/90 hover:text-white hover:bg-white/10
                           px-3 py-2 rounded-md text-sm font-medium
                           transition-colors duration-150
                           min-h-[44px] flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: Order CTA + Language + Mobile toggle */}
          <div className="flex items-center gap-2">

            {/* Language toggle — fixed from audit: adequate tap target */}
            <button
              onClick={toggleLocale}
              className="lang-toggle text-white/80 hover:text-white hover:bg-white/10"
              aria-label={locale === 'en' ? 'Switch to Spanish' : 'Switch to English'}
            >
              <Globe size={16} aria-hidden="true" />
              <span className="text-sm font-medium">{locale.toUpperCase()}</span>
              <ChevronDown size={12} aria-hidden="true" />
            </button>

            {/* Order Online — sticky primary CTA */}
            <Link
              href="https://order.pluckers.com"
              className="hidden sm:inline-flex btn-secondary text-sm py-2 px-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-white p-2 rounded-md hover:bg-white/10 min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-brand-blue-dark border-t border-white/10">
          <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href as Route}
                className="text-white/90 hover:text-white hover:bg-white/10
                           px-3 py-3 rounded-md text-base font-medium
                           transition-colors duration-150"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://order.pluckers.com"
              className="btn-secondary mt-3 text-sm"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              Order Online
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

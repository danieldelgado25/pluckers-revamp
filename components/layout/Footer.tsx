import Link from 'next/link'
import type { Route } from 'next'
import { Instagram, Facebook, Twitter } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Menu',           href: '/menu' },
  { label: 'Pluckers Club',  href: '/club' },
  { label: 'Catering',       href: '/catering' },
  { label: 'News',           href: '/news' },
  { label: 'Giving Back',    href: '/news#giving-back' },
  { label: 'Gift Cards',     href: '/gift-cards' },
  { label: 'Locations',      href: '/locations' },
  { label: 'Our Story',      href: '/story' },
  { label: 'Careers',        href: '/careers' },
  { label: 'Feedback',       href: '/feedback' },
  { label: 'Privacy Policy', href: '/privacy' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-gray-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand + social */}
          <div>
            <p className="font-bold text-xl tracking-wide mb-3">PLUCKERS</p>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              The best buffalo wings, frozen margaritas, and fried pickles in Texas.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/pluckerswingbar" target="_blank" rel="noopener noreferrer"
                 aria-label="Instagram" className="text-white/60 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/pluckers" target="_blank" rel="noopener noreferrer"
                 aria-label="Facebook" className="text-white/60 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
                <Facebook size={20} />
              </a>
              <a href="https://www.twitter.com/pluckers" target="_blank" rel="noopener noreferrer"
                 aria-label="X (Twitter)" className="text-white/60 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href as Route}
                className="text-white/70 hover:text-white text-sm py-1 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Pluckers Wing Bar. All rights reserved.</p>
          <p>Corporate Office · 811 Barton Springs Rd Ste 600, Austin TX 78704</p>
        </div>
      </div>
    </footer>
  )
}

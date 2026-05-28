import Link from 'next/link'
import type { Route } from 'next'
import { Instagram, Facebook, Twitter, MapPin } from 'lucide-react'

const FOOTER_COLUMNS: { heading: string; links: { label: string; href: Route }[] }[] = [
  {
    heading: 'Eat',
    links: [
      { label: 'Menu',        href: '/menu'     as Route },
      { label: 'Order Online',href: '/menu'     as Route },
      { label: 'Catering',    href: '/catering' as Route },
      { label: 'Gift Cards',  href: '/gift-cards' as Route },
    ],
  },
  {
    heading: 'Earn',
    links: [
      { label: 'Pluckers Club', href: '/club' as Route },
      { label: 'Sign In',       href: '/club' as Route },
    ],
  },
  {
    heading: 'Visit',
    links: [
      { label: 'Locations',   href: '/locations' as Route },
      { label: 'Our Story',   href: '/story'     as Route },
      { label: 'News',        href: '/news'      as Route },
      { label: 'Giving Back', href: '/news#giving-back' as Route },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Careers',  href: '/careers'  as Route },
      { label: 'Feedback', href: '/feedback' as Route },
      { label: 'Privacy',  href: '/privacy'  as Route },
    ],
  },
]

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/pluckerswingbar', Icon: Instagram },
  { label: 'Facebook',  href: 'https://www.facebook.com/pluckers',         Icon: Facebook  },
  { label: 'X (Twitter)', href: 'https://www.twitter.com/pluckers',        Icon: Twitter   },
]

export default function Footer() {
  return (
    <footer className="bg-brand-blue-deep text-white relative overflow-hidden">
      {/* Top stripe accent */}
      <div className="brand-stripe h-1.5 w-full" aria-hidden="true" />

      <div className="container-page pt-16 pb-10 lg:pt-20 lg:pb-12 relative">

        {/* Top row: brand + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12 pb-12 border-b border-white/10">

          <div className="lg:col-span-5">
            <Link href={'/' as Route} className="inline-block">
              <span className="font-display text-5xl sm:text-6xl uppercase tracking-tight leading-none">
                Pluck<span className="text-brand-yellow">er</span>s
              </span>
            </Link>
            <p className="text-white/70 mt-5 max-w-md leading-relaxed">
              The best buffalo wings, frozen margaritas, and fried pickles in Texas
              since 1995. Loud, fresh, and proudly local.
            </p>

            {/* Social */}
            <div className="flex items-center gap-2 mt-6">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 flex items-center justify-center
                             rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-blue-deep
                             text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Find a location promo */}
          <div className="lg:col-span-7 lg:pl-8 flex items-start">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 w-full">
              <p className="eyebrow text-brand-yellow">35 spots across Texas</p>
              <h3 className="heading-sub mt-2 text-white">
                Find your nearest Pluckers
              </h3>
              <p className="text-white/70 mt-3 text-sm leading-relaxed max-w-md">
                Hours, directions, and store-specific specials.
              </p>
              <Link
                href={'/locations' as Route}
                className="btn-secondary btn-sm mt-5 inline-flex"
              >
                <MapPin size={16} aria-hidden="true" />
                See All Locations
              </Link>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-6 mb-12">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs uppercase tracking-[0.18em] font-bold text-brand-yellow mb-4">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/75 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Pluckers Wing Bar. All rights reserved.</p>
          <p className="sm:text-right">
            Corporate Office · 811 Barton Springs Rd Ste 600, Austin TX 78704 · (512) 236-9110
          </p>
        </div>
      </div>
    </footer>
  )
}

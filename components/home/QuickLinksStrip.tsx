'use client'

import Link from 'next/link'
import type { Route } from 'next'
import {
  Pizza, ShoppingBag, MapPin, Trophy, Users, type LucideIcon,
} from 'lucide-react'
import { useHomeStore } from '@/lib/contexts/HomeStoreContext'

interface QuickLink {
  label:   string
  desc:    string
  href:    Route | string
  Icon:    LucideIcon
  accent:  'yellow' | 'orange' | 'blue' | 'red' | 'cream'
  external?: boolean
}

const ACCENT_CLASSES: Record<QuickLink['accent'], { ring: string; icon: string; chip: string }> = {
  yellow: { ring: 'group-hover:ring-brand-yellow',     icon: 'bg-brand-yellow text-brand-black',     chip: 'bg-brand-yellow/15 text-brand-yellow-dark' },
  orange: { ring: 'group-hover:ring-brand-orange',     icon: 'bg-brand-orange text-white',           chip: 'bg-brand-orange/15 text-brand-orange-dark' },
  blue:   { ring: 'group-hover:ring-brand-blue',       icon: 'bg-brand-blue text-white',             chip: 'bg-brand-blue/10 text-brand-blue' },
  red:    { ring: 'group-hover:ring-brand-red',        icon: 'bg-brand-red text-white',              chip: 'bg-brand-red/10 text-brand-red' },
  cream:  { ring: 'group-hover:ring-brand-cream-dark', icon: 'bg-brand-cream-dark text-brand-black', chip: 'bg-brand-cream-dark text-brand-black' },
}

export default function QuickLinksStrip() {
  const { orderUrl } = useHomeStore()

  const links: QuickLink[] = [
    { label: 'Menu',         desc: 'Wings, sauces & more',  href: '/menu'      as Route, Icon: Pizza,       accent: 'yellow' },
    { label: 'Order Online', desc: 'Delivery or pickup',    href: orderUrl,              Icon: ShoppingBag, accent: 'red',    external: true },
    { label: 'Locations',    desc: '35 stops across Texas', href: '/locations' as Route, Icon: MapPin,      accent: 'blue' },
    { label: 'Pluckers Club',desc: 'Earn on every visit',   href: '/club'      as Route, Icon: Trophy,      accent: 'yellow' },
    { label: 'Catering',     desc: 'Wings for the crew',    href: '/catering'  as Route, Icon: Users,       accent: 'orange' },
  ]

  return (
    <section
      aria-label="Quick links"
      className="relative bg-brand-cream bg-cream-speckle bg-speckle"
    >
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="eyebrow">Find what you need</p>
          <h2 className="heading-section mt-3 text-brand-black">
            <span className="accent-underline">Get Pluckin&apos;.</span>
          </h2>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {links.map((link) => {
            const accent = ACCENT_CLASSES[link.accent]
            const isExternal = link.external || (typeof link.href === 'string' && link.href.startsWith('http'))
            const className = `group chip-card ring-1 ring-transparent ${accent.ring} hover:ring-2`

            const inner = (
              <>
                <span
                  className={`flex items-center justify-center w-14 h-14 rounded-2xl
                              ${accent.icon}
                              shadow-chip
                              transition-transform duration-300
                              group-hover:scale-110 group-hover:rotate-[-6deg]`}
                >
                  <link.Icon size={26} aria-hidden="true" />
                </span>
                <span className="text-center">
                  <span className="block font-display uppercase text-brand-black text-lg leading-tight">
                    {link.label}
                  </span>
                  <span className="block text-xs text-brand-gray mt-1 leading-snug">
                    {link.desc}
                  </span>
                </span>
              </>
            )

            return (
              <li key={link.label}>
                {isExternal ? (
                  <a
                    href={link.href as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link href={link.href as Route} className={className}>
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

import Button from '@/components/ui/Button'
import { ArrowRight, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-brand-blue text-white"
    >
      {/* Background gradient layers */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-blue-light to-brand-blue-dark"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 80%, #f5c500 0%, transparent 50%), radial-gradient(circle at 80% 20%, #e85d24 0%, transparent 40%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl animate-slide-up">
          <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-4">
            Texas&apos;s Favorite Wing Bar
          </p>

          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
          >
            Wings worth{' '}
            <span className="text-brand-yellow">waiting for.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/85 leading-relaxed max-w-2xl">
            Buffalo wings, frozen margaritas, and fried pickles — served loud,
            fresh, and with 25+ house-made sauces. Dine in, take out, or order online.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              href="https://order.pluckers.com"
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button href="/locations" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue">
              <MapPin size={18} aria-hidden="true" />
              Find a Location
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

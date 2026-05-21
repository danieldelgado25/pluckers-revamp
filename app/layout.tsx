import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#0057a4',
}

export const metadata: Metadata = {
  title: {
    default: 'Pluckers Wing Bar',
    template: '%s | Pluckers Wing Bar',
  },
  description: 'The best buffalo chicken wings, frozen margaritas, and fried pickles in Texas.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pluckers-revamp.vercel.app',
    siteName: 'Pluckers Wing Bar',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-brand-white text-brand-black antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

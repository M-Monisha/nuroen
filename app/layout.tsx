import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SiteScripts from '@/components/SiteScripts'
import { GradientBackground } from '@/components/ui/noisy-gradient-backgrounds'

export const metadata: Metadata = {
  robots: 'noindex, nofollow',
  openGraph: { type: 'website', siteName: 'Nuroen' },
  twitter: { card: 'summary' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/img/symbol_black.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <GradientBackground className="ngb-global" />
        <Navbar />
        <main id="top">{children}</main>
        <Footer />
        <SiteScripts />
      </body>
    </html>
  )
}

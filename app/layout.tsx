import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

const description =
  'Rose Mehal Marquee is a premium marriage banquet hall in Gujar Khan, Punjab — hosting walima, baraat, mehndi, nikah, aqeeqa and family celebrations with rose-and-gold décor and a full Pakistani dawat menu.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Rose Mehal Marquee | Marriage Banquet & Events in Gujar Khan',
    template: '%s | Rose Mehal Marquee',
  },
  description,
  keywords: [
    'Rose Mehal Marquee',
    'marriage banquet Gujar Khan',
    'walima hall Gujar Khan',
    'baraat mehndi venue Punjab',
    'shaadi hall Gujar Khan',
    'aqeeqa venue Pakistan',
  ],
  openGraph: {
    title: 'Rose Mehal Marquee | Marriage Banquet & Events in Gujar Khan',
    description,
    type: 'website',
    locale: 'en_PK',
    siteName: 'Rose Mehal Marquee',
    images: [
      {
        url: '/media/images/hero-poster.jpg',
        width: 1920,
        height: 1080,
        alt: 'A canopy of fresh flowers and crystal chandeliers inside Rose Mehal Marquee',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rose Mehal Marquee | Marriage Banquet & Events in Gujar Khan',
    description,
    images: ['/media/images/hero-poster.jpg'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#d4a029',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} bg-background`}
    >
      <body className="min-h-svh">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

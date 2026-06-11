import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { SITE_LOGO } from '@/components/layout/logo'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Casa Urbana | Tu espacio, tu estilo',
    template: '%s | Casa Urbana',
  },
  description: 'Productos únicos para tu espacio. Casa Urbana — tu estilo, a tu manera.',
  keywords: ['decoración', 'productos', 'estilo', 'Casa Urbana', 'Costa Rica'],
  authors: [{ name: 'Casa Urbana' }],
  openGraph: {
    title: 'Casa Urbana | Tu espacio, tu estilo',
    description: 'Productos únicos para tu espacio. Casa Urbana — tu estilo, a tu manera.',
    type: 'website',
    locale: 'es_PA',
    images: [SITE_LOGO],
  },
  icons: {
    icon: SITE_LOGO,
    apple: SITE_LOGO,
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

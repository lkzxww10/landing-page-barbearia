import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
})

export const metadata: Metadata = {
  title: 'Barbearia Prime | Cortes Masculinos Premium',
  description: 'A melhor barbearia da cidade. Cortes masculinos, barba, degradê e muito mais. Agende seu horário pelo WhatsApp.',
  keywords: ['barbearia', 'corte masculino', 'barba', 'degradê', 'barbearia premium'],
  openGraph: {
    title: 'Barbearia Prime | Cortes Masculinos Premium',
    description: 'A melhor barbearia da cidade. Agende seu horário pelo WhatsApp.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a1f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}

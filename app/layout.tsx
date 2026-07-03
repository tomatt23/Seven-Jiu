import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Oswald } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Seven Jiu-Jitsu | A Força da Consistência',
  description:
    'Seven Jiu-Jitsu (Seven BJJ) — Descubra a arte suave e faça parte da nossa família. Aulas de Jiu-Jitsu Gi, No-Gi e Infantil. Agende sua aula experimental gratuita.',
  generator: 'v0.app',
  keywords: [
    'Jiu-Jitsu',
    'Seven BJJ',
    'Seven Jiu-Jitsu',
    'BJJ',
    'No-Gi',
    'Arte Suave',
    'academia de jiu-jitsu',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${inter.variable} ${oswald.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

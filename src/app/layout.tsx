import type { Metadata } from 'next'
import { EB_Garamond, Inter, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const garamond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-garamond',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

const BASE_URL = 'https://www.andrescaro.xyz'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Diagnóstico previo · Clase de IA para empresas',
  description:
    'Responde este diagnóstico rápido antes de la clase. Me ayuda a conocer tu nivel y adaptar el contenido a las necesidades reales de tu empresa.',
  openGraph: {
    title: 'Diagnóstico previo · Clase de IA para empresas',
    description:
      'Responde este diagnóstico rápido antes de la clase. Me ayuda a conocer tu nivel y adaptar el contenido a las necesidades reales de tu empresa.',
    url: BASE_URL,
    siteName: 'Andrés Caro',
    type: 'website',
    locale: 'es_CO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diagnóstico previo · Clase de IA para empresas',
    description:
      'Responde este diagnóstico rápido antes de la clase. Me ayuda a conocer tu nivel y adaptar el contenido a las necesidades reales de tu empresa.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es"
      className={`${garamond.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}

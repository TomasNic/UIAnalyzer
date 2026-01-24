import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'UI Analyzer - Análisis de Interfaces',
  description: 'Analiza interfaces usando heurísticas de Nielsen y sesgos cognitivos',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${spaceGrotesk.className} antialiased bg-[#050505] text-white`}>{children}</body>
    </html>
  )
}

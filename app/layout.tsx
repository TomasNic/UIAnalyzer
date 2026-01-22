import type { Metadata } from 'next'
import './globals.css'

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
      <body className="antialiased">{children}</body>
    </html>
  )
}

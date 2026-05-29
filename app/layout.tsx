import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nomenclatura Meta Ads — Agência Zau',
  description: 'Padrão de nomenclatura para campanhas, conjuntos de anúncios e anúncios no Meta Ads.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}

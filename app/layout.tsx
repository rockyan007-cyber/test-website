import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-plus-jakarta',
})

export const metadata: Metadata = {
  title: 'NEXUS AI — Automation that changes your life',
  description:
    'NEXUS AI Community — where intelligent automation changes your life, gently. Soul Sync, Life Lens, Bright Care, Tender Tech: four living pillars where AI serves the whole human.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-brand">{children}</body>
    </html>
  )
}
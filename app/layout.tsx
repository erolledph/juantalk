import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JuanTalk - Random Thoughts on Asia, Philippines, Agriculture & More',
  description: 'Random thoughts on Asia, Philippines, agriculture, weather, lotto, and life. Your source for unique perspectives and insights.',
  keywords: ['Philippines', 'Asia', 'Agriculture', 'Weather', 'Lotto', 'Random Thoughts', 'Blog', 'Insights'],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    title: 'JuanTalk - Random Thoughts & Insights',
    description: 'Exploring Asia, Philippines, agriculture, weather, lotto, and random life perspectives',
    siteName: 'JuanTalk',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JuanTalk',
    description: 'Random thoughts on Asia, Philippines, agriculture, weather, and lotto',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

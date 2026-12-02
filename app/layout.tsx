import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const title = 'JuryRig — Test the judge'
const description = 'Would your AI grader choose the same answer if you swapped the order? Explore five LLM judge audits, build a test case, and run it with the open-source Python toolkit.'

export const metadata: Metadata = {
  metadataBase: new URL('https://exposur-ochre.vercel.app'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'JuryRig', url: '/', title, description },
  twitter: { card: 'summary_large_image', title, description },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#10120f',
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body>
    </html>
  )
}

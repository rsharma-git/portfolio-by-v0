import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { Instrument_Serif } from 'next/font/google'
import './globals.css'

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
})
const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
})

export const metadata: Metadata = {
  title: 'Rahul Sharma - Product Manager | AI Experiences, Platforms & Builder Infrastructure',
  description:
    'Rahul Sharma is a Product Manager with 12+ years across product and engineering program management, building platforms, software, AI-enabled experiences, and self-serve systems.',
  generator: 'v0.app',
  openGraph: {
    title: 'Rahul Sharma - Product Manager',
    description:
      'AI-enabled Experiences, Platforms, Software, and Builder Infrastructure. 12+ years driving 0-to-1 products with measurable impact.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fbfaf7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

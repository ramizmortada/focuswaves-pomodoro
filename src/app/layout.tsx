import { Inter } from 'next/font/google'
import './globals.css'
import { AppStateProvider } from '@/providers/AppStateProvider'
import { Analytics } from '@vercel/analytics/react'
import JsonLd from '@/components/SEO/JsonLd'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Focus Waves - Pomodoro Timer with Ambient Sounds',
  description: 'Boost your productivity with Focus Waves - a beautiful Pomodoro timer featuring ambient sounds, customizable work sessions, and a distraction-free environment.',
  keywords: ['pomodoro timer', 'productivity app', 'focus timer', 'ambient sounds', 'study timer', 'work timer'],
  authors: [{ name: 'Focus Waves' }],
  creator: 'Focus Waves',
  publisher: 'Focus Waves',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://focuswaves.vercel.app',
    siteName: 'Focus Waves',
    title: 'Focus Waves - Pomodoro Timer with Ambient Sounds',
    description: 'Boost your productivity with Focus Waves - a beautiful Pomodoro timer featuring ambient sounds, customizable work sessions, and a distraction-free environment.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Focus Waves - Pomodoro Timer with Ambient Sounds',
    description: 'Boost your productivity with Focus Waves - a beautiful Pomodoro timer featuring ambient sounds, customizable work sessions, and a distraction-free environment.',
    creator: '@focuswaves',
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <link 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
          rel="stylesheet"
        />
        <JsonLd />
      </head>
      <body className={inter.className}>
        <AppStateProvider>
          {children}
        </AppStateProvider>
        <Analytics />
      </body>
    </html>
  )
}

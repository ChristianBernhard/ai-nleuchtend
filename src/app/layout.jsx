import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import clsx from 'clsx'

import '@/styles/tailwind.css'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
  structuredData,
} from '@/lib/seo'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s · AInleuchtend',
    default: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [
    {
      name: 'Christian Nicolussi',
      url: 'https://www.christian-nicolussi.com',
    },
  ],
  creator: 'Christian Nicolussi',
  publisher: SITE_NAME,
  keywords: [
    'AI Keynote Speaker',
    'KI Keynote',
    'Künstliche Intelligenz Vortrag',
    'Agentic AI',
    'AI-Infrastruktur',
    'Executive AI Workshop',
    'Enterprise AI',
    'Christian Nicolussi',
  ],
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'AInleuchtend · Orientierung für die nächste Phase der AI.',
    description: DEFAULT_DESCRIPTION,
    type: 'website',
    locale: 'de_DE',
    siteName: SITE_NAME,
    url: '/',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AInleuchtend · Orientierung für die nächste Phase der AI.',
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

const sans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const display = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

export default function RootLayout({ children }) {
  return (
    <html
      lang="de"
      className={clsx(
        'h-full scroll-smooth bg-[#0b0c0f] antialiased',
        sans.variable,
        display.variable,
      )}
    >
      <body className="min-h-full font-sans">
        <script
          id="ainleuchtend-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  )
}

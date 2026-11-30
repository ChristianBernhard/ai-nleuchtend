import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import clsx from 'clsx'

import '@/styles/tailwind.css'

export const metadata = {
  metadataBase: new URL('https://www.ainleuchtend.de'),
  title: {
    template: '%s · AInleuchtend',
    default: 'AInleuchtend · Keynotes und Impulse über Artificial Intelligence',
  },
  description:
    'Keynotes, Impulsvorträge und Executive Sessions über Agentic AI, AI-Infrastruktur und die nächste Phase der Artificial Intelligence.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'AInleuchtend · Orientierung für die nächste Phase der AI.',
    description:
      'Keynotes, Impulsvorträge und Executive Sessions über Artificial Intelligence mit Christian Nicolussi.',
    type: 'website',
    locale: 'de_DE',
    siteName: 'AInleuchtend',
    url: '/',
    images: [
      {
        url: '/speaking/hero-keynote-stage.jpg',
        width: 1600,
        height: 900,
        alt: 'Christian Nicolussi – Keynote Speaker für Artificial Intelligence',
      },
    ],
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
      <body className="min-h-full font-sans">{children}</body>
    </html>
  )
}

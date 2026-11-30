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
    'High-impact Keynotes, Impulsvorträge und Executive Sessions über AI – mit Christian Nicolussi, Team Leader AI und M. Sc. Informatik.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'AInleuchtend · KI verstehen. Wandel gestalten.',
    description:
      'Keynotes, Impulsvorträge und Executive Sessions über Artificial Intelligence mit Christian Nicolussi.',
    type: 'website',
    locale: 'de_DE',
    siteName: 'AInleuchtend',
    url: '/',
    images: [
      {
        url: '/speaking/tum-ai-strategy-keynote.jpg',
        width: 1600,
        height: 900,
        alt: 'Christian Nicolussi – Where AI Meets the German Mittelstand',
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
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-display',
})

export default function RootLayout({ children }) {
  return (
    <html
      lang="de"
      className={clsx(
        'h-full scroll-smooth bg-[#07111f] antialiased',
        sans.variable,
        display.variable,
      )}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  )
}

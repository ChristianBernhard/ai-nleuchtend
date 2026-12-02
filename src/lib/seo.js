export const SITE_URL = 'https://www.ainleuchtend.de'

export const SITE_NAME = 'AInleuchtend'

export const DEFAULT_TITLE =
  'AInleuchtend · Keynotes und Workshops über Künstliche Intelligenz'

export const DEFAULT_DESCRIPTION =
  'Keynotes, Impulsvorträge und Executive Workshops über Agentic AI, AI-Infrastruktur und produktive Enterprise AI mit Christian Nicolussi.'

export const SOCIAL_IMAGE = {
  url: '/speaking/hero-keynote-stage.jpg',
  width: 1920,
  height: 1280,
  alt: 'Christian Nicolussi als Keynote Speaker für Künstliche Intelligenz',
}

export function absoluteUrl(path = '/') {
  return new URL(path, SITE_URL).toString()
}

export function createPageMetadata({
  title,
  description,
  path,
  index = true,
}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      type: 'website',
      locale: 'de_DE',
      siteName: SITE_NAME,
      url: path,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description,
      images: [SOCIAL_IMAGE.url],
    },
    robots: index
      ? undefined
      : {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        },
  }
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl('/Logo.png'),
      image: absoluteUrl(SOCIAL_IMAGE.url),
      description: DEFAULT_DESCRIPTION,
      founder: { '@id': `${SITE_URL}/#christian-nicolussi` },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'booking inquiries',
        email: 'christianbernhard089@gmail.com',
        telephone: '+49-177-8028796',
        availableLanguage: ['German', 'English'],
        areaServed: 'DE',
      },
      sameAs: ['https://www.linkedin.com/company/ainleuchtend'],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#christian-nicolussi`,
      name: 'Christian Nicolussi',
      url: 'https://www.christian-nicolussi.com',
      jobTitle: 'Head of AI and Keynote Speaker',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      sameAs: [
        'https://www.linkedin.com/in/christian-nicolussi-597224199/',
        'https://www.christian-nicolussi.com',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      inLanguage: 'de-DE',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#keynotes`,
      name: 'AI Keynotes und Impulsvorträge',
      serviceType: 'Keynotes und Impulsvorträge über Künstliche Intelligenz',
      description:
        'Fundierte Vorträge über Agentic AI, AI-Infrastruktur, Physical AI und die produktive AI-Transformation.',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'DE',
      availableLanguage: ['de', 'en'],
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Unternehmen, Konferenzen und Verbände',
      },
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#executive-workshops`,
      name: 'Executive AI Workshops',
      serviceType: 'Executive Workshops zu Strategie und Enterprise AI',
      description:
        'Individuelle Workshops für Führungsteams zu AI-Strategie, Infrastruktur, Use Cases und Transformation.',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'DE',
      availableLanguage: ['de', 'en'],
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Führungsteams und Entscheider',
      },
    },
  ],
}

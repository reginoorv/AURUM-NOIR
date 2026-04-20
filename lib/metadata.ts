import type { Metadata } from 'next'

export function createMetadata(title: string, description: string, path: string = ''): Metadata {
  const defaultTitle = 'AURUM NOIR'
  const finalTitle = title ? `${title} | AURUM NOIR` : defaultTitle
  const url = `https://aurumnoir.id${path}`

  return {
    title: finalTitle,
    description,
    keywords: ['AURUM NOIR', 'luxury jewelry', 'custom jewelry', 'perhiasan luxury'],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: finalTitle,
      description,
      url,
      siteName: 'AURUM NOIR',
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'AURUM NOIR',
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description,
      images: ['/og-image.jpg'],
    },
  }
}

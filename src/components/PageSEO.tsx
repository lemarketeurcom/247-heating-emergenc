import { useEffect } from 'react'

interface PageSEOProps {
  title: string
  description: string
  canonical?: string
  ogType?: string
  keywords?: string
  author?: string
  publishedTime?: string
  modifiedTime?: string
  locale?: string
  structuredData?: object
}

export function PageSEO({
  title,
  description,
  canonical,
  ogType = 'website',
  keywords,
  author = '247 Heating',
  publishedTime,
  modifiedTime,
  locale = 'en_GB',
  structuredData
}: PageSEOProps) {
  useEffect(() => {
    document.title = title

    const metaTags: { [key: string]: string } = {
      'description': description,
      'robots': 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
      'author': author,
      'og:locale': locale,
      'og:type': ogType,
      'og:title': title,
      'og:description': description,
      'og:url': canonical || window.location.href,
      'og:site_name': '247 Heating',
      'og:image': 'https://247heating.co.uk/og-image.jpg',
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:type': 'image/jpeg',
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': 'https://247heating.co.uk/og-image.jpg',
      'geo.region': 'GB',
      'geo.placename': 'United Kingdom',
    }

    if (keywords) {
      metaTags['keywords'] = keywords
    }

    if (publishedTime) {
      metaTags['article:published_time'] = publishedTime
    }

    if (modifiedTime) {
      metaTags['article:modified_time'] = modifiedTime
    }

    Object.entries(metaTags).forEach(([name, content]) => {
      let meta = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`) as HTMLMetaElement
      
      if (!meta) {
        meta = document.createElement('meta')
        if (name.startsWith('og:') || name.startsWith('article:')) {
          meta.setAttribute('property', name)
        } else {
          meta.setAttribute('name', name)
        }
        document.head.appendChild(meta)
      }
      
      meta.setAttribute('content', content)
    })

    let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement
    if (!linkCanonical) {
      linkCanonical = document.createElement('link')
      linkCanonical.setAttribute('rel', 'canonical')
      document.head.appendChild(linkCanonical)
    }
    linkCanonical.setAttribute('href', canonical || window.location.href)

    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"]#page-structured-data') as HTMLScriptElement
      if (!script) {
        script = document.createElement('script')
        script.setAttribute('type', 'application/ld+json')
        script.setAttribute('id', 'page-structured-data')
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(structuredData)
    }
  }, [title, description, canonical, ogType, keywords, author, publishedTime, modifiedTime, locale, structuredData])

  return null
}

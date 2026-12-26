import { useEffect } from 'react'

interface DocumentMetaOptions {
  title: string
  description: string
  path?: string
}

const SITE_ORIGIN = 'https://omegaeventsasansol.in'

export function useDocumentMeta({ title, description, path = '/' }: DocumentMetaOptions) {
  useEffect(() => {
    const canonicalUrl = `${SITE_ORIGIN}${path}`
    document.title = title

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute('content', content)
    }

    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:url"]', canonicalUrl)
    setMeta('meta[name="twitter:title"]', title)
    setMeta('meta[name="twitter:description"]', description)

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', canonicalUrl)
  }, [title, description, path])
}

import { site } from '~/utils/site'

interface PageSeo {
  /** Short page name, e.g. "O nama". Omit on the home page to use the full site title. */
  title?: string
  description: string
  /** Extra JSON-LD nodes for this page (merged into the page's @graph). */
  schema?: Record<string, unknown>[]
}

export const SITE_TITLE = 'House of Cheetah – Uzgajivačnica bengalskih mačaka | Vrbovec, Hrvatska'

/**
 * Per-page title, description, Open Graph / Twitter tags and JSON-LD
 * (WebPage + BreadcrumbList), all pointing at the canonical URL.
 */
export function usePageSeo({ title, description, schema = [] }: PageSeo) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const base = config.public.siteUrl
  const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '')
  const url = new URL(path, base).toString()
  const fullTitle = title ? `${title} · ${site.name}` : SITE_TITLE

  useSeoMeta({
    title: title ?? '',
    description,
    ogTitle: fullTitle,
    ogDescription: description,
    ogUrl: url,
    twitterTitle: fullTitle,
    twitterDescription: description
  })

  const breadcrumb = [{ name: 'Naslovnica', url: new URL('/', base).toString() }]
  if (title) breadcrumb.push({ name: title, url })

  useHead({
    script: [
      {
        key: 'ld-page',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : 'WebPage',
              '@id': `${url}#webpage`,
              'url': url,
              'name': fullTitle,
              'description': description,
              'inLanguage': 'hr-HR',
              'isPartOf': { '@id': `${base}/#website` },
              'about': { '@id': `${base}/#business` },
              'primaryImageOfPage': new URL('/meta.jpg', base).toString(),
              'breadcrumb': { '@id': `${url}#breadcrumb` }
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              'itemListElement': breadcrumb.map((b, i) => ({
                '@type': 'ListItem',
                'position': i + 1,
                'name': b.name,
                'item': b.url
              }))
            },
            ...schema
          ]
        })
      }
    ]
  })
}

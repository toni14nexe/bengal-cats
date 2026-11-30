<script setup lang="ts">
import { memberships, site } from '~/utils/site'

const description = 'House of Cheetah je registrirana uzgajivačnica bengalskih mačaka u Vrbovcu (Hrvatska), članica FIFe, SFDH i FD Zagreb. Genetski testirane mačke (UC Davis), HCM i PKD pregledi, 2 godine zdravstvene garancije i mačići odrasli uz djecu.'

const config = useRuntimeConfig()
const route = useRoute()
const base = config.public.siteUrl
const canonical = computed(() => new URL(route.path === '/' ? '/' : route.path.replace(/\/$/, ''), base).toString())
const ogImage = new URL('/meta.jpg', base).toString()
const ogImageAlt = 'House of Cheetah – bengalska mačka i logo uzgajivačnice'

useHead({
  htmlAttrs: { lang: 'hr' },
  titleTemplate: chunk => (chunk ? `${chunk} · ${site.name}` : SITE_TITLE),
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: '#0e0d0c' },
    { name: 'format-detection', content: 'telephone=no' },
    { name: 'author', content: site.name },
    { name: 'geo.region', content: 'HR-01' },
    { name: 'geo.placename', content: 'Vrbovec' },
    { name: 'keywords', content: 'bengalske mačke, bengalski mačići, uzgajivačnica bengalskih mačaka, bengalska mačka Hrvatska, bengalska mačka Zagreb, bengalski mačići na prodaju, FIFe uzgajivačnica, House of Cheetah, Vrbovec' }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'canonical', href: canonical },
    { rel: 'alternate', hreflang: 'hr', href: canonical },
    { rel: 'alternate', hreflang: 'x-default', href: canonical },
    { rel: 'alternate', type: 'text/markdown', title: 'llms.txt', href: '/llms.txt' }
  ],
  script: [
    {
      key: 'ld-site',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['LocalBusiness', 'PetStore'],
            '@id': `${base}/#business`,
            'name': site.name,
            'alternateName': `${site.name} – ${site.tagline}`,
            'slogan': 'Bengalci i djeca – savršeni mali tim.',
            'description': description,
            'url': `${base}/`,
            'logo': new URL('/logo.svg', base).toString(),
            'image': ogImage,
            'email': site.email,
            'telephone': site.phone,
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': site.street,
              'postalCode': site.postal,
              'addressLocality': site.city,
              'addressRegion': 'Zagrebačka županija',
              'addressCountry': 'HR'
            },
            'hasMap': site.mapsUrl,
            'areaServed': { '@type': 'Country', 'name': 'Hrvatska' },
            'contactPoint': {
              '@type': 'ContactPoint',
              'contactType': 'customer service',
              'telephone': site.phone,
              'email': site.email,
              'availableLanguage': 'hr'
            },
            'knowsAbout': [
              'Bengalska mačka',
              'Uzgoj bengalskih mačaka',
              'Genetsko testiranje mačaka (PRA-b, PKDef)',
              'HCM i PKD pregledi',
              'Socijalizacija mačića'
            ],
            'makesOffer': {
              '@type': 'Offer',
              'itemOffered': {
                // Service, not Product: Google validates any Product as a product
                // snippet and then requires offers/review/aggregateRating (price etc.).
                '@type': 'Service',
                'name': 'Bengalski mačići',
                'serviceType': 'Uzgoj bengalskih mačaka'
              },
              'areaServed': 'HR'
            },
            'memberOf': memberships.map(m => ({
              '@type': 'Organization',
              'name': `${m.name} (${m.short})`,
              ...(m.short === 'FIFe' ? { url: 'https://fifeweb.org' } : {})
            }))
          },
          {
            '@type': 'WebSite',
            '@id': `${base}/#website`,
            'url': `${base}/`,
            'name': site.name,
            'description': description,
            'inLanguage': 'hr-HR',
            'publisher': { '@id': `${base}/#business` }
          }
        ]
      })
    }
  ]
})

useSeoMeta({
  description,
  ogTitle: SITE_TITLE,
  ogDescription: description,
  ogType: 'website',
  ogLocale: 'hr_HR',
  ogSiteName: site.name,
  ogUrl: canonical,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogImageAlt,
  twitterCard: 'summary_large_image',
  twitterImage: ogImage,
  twitterImageAlt: ogImageAlt
})
</script>

<template>
  <UApp :toaster="{ position: 'top-center' }">
    <a
      href="#sadrzaj"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-inverted"
    >Preskoči na sadržaj</a>
    <AppHeader />
    <main id="sadrzaj">
      <NuxtPage />
    </main>
    <AppFooter />
  </UApp>
</template>

// Production domain; override with NUXT_PUBLIC_SITE_URL if needed.
const SITE_URL = (process.env.NUXT_PUBLIC_SITE_URL || 'https://thehouseofcheetah.com').replace(/\/+$/, '')

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/fonts',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@vueuse/nuxt'
  ],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'hr' }
    }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: SITE_URL,
    name: 'House of Cheetah',
    defaultLocale: 'hr'
  },

  // One dark, gold-on-charcoal look taken from the logo – no light variant, no toggle.
  ui: {
    colorMode: false
  },

  runtimeConfig: {
    public: { siteUrl: SITE_URL }
  },

  compatibilityDate: '2026-06-30',

  // Pure static export (`npm run generate` -> .output/public) for ordinary shared hosting or Netlify.
  // The old URLs (/about, /gallery, /contact, /policy) are kept so existing links and search results still work.
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ['/', '/about', '/gallery', '/contact', '/policy']
    }
  },

  eslint: {
    config: {
      stylistic: { commaDangle: 'never', braceStyle: '1tbs' }
    }
  },

  // Croatian (č, ć, đ, š, ž) needs the latin-ext subset.
  fonts: {
    defaults: {
      subsets: ['latin', 'latin-ext']
    },
    families: [
      { name: 'Manrope', provider: 'google', weights: [400, 500, 600, 700, 800] },
      { name: 'Playfair Display', provider: 'google', weights: [500, 600, 700], styles: ['normal', 'italic'] }
    ]
  },

  // Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini …) are all welcome.
  robots: {
    sitemap: '/sitemap.xml',
    groups: [
      {
        userAgent: [
          'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
          'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
          'PerplexityBot', 'Perplexity-User',
          'Google-Extended', 'Applebot-Extended', 'CCBot'
        ],
        allow: ['/']
      }
    ]
  },

  sitemap: {
    autoLastmod: true,
    defaults: { changefreq: 'monthly' },
    urls: [
      { loc: '/', priority: 1 },
      { loc: '/about', priority: 0.8 },
      { loc: '/gallery', priority: 0.8 },
      { loc: '/contact', priority: 0.7 },
      { loc: '/policy', priority: 0.2 }
    ]
  }
})

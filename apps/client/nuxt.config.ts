// https://nuxt.com/docs/api/configuration/nuxt-config
import { IDENTITY } from './shared/identity'

const baseUrlOrigin = process.env.BASE_URL
  ? new URL(process.env.BASE_URL).origin
  : ''

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@stefanobartoletti/nuxt-social-share',
    '@nuxtjs/seo'
  ],
  devtools: { enabled: process.env.NODE_ENV === 'development' },

  app: {
    head: {
      // عنوان افتراضي لو صفحة ما حددتش عنوان بتاعها (مثلاً صفحة خطأ نادرة).
      // titleTemplate الفعلي (اللي بيضيف اسم الموقع) معرّف في app.vue —
      // لازم يكون جوه useHead عشان يتطبّق فعلياً على عناوين الصفحات
      // (تعريفه هنا كـ function جوه nuxt.config اتجرّب وماخدش تأثير).
      title: `${IDENTITY.fullName} | ${IDENTITY.title}`,
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        {
          name: 'description',
          content: IDENTITY.seoDescription
        },
        {
          name: 'keywords',
          content:
            'Frontend Engineer, مهندس واجهات أمامية, عبدالمؤمن الشطوري, Elshatory, beingmomen, Nuxt, Vue, RTL, واجهات عربية, أنظمة أعمال, تطوير ويب'
        },
        {
          property: 'og:title',
          content: IDENTITY.ogTitle
        },
        {
          property: 'og:description',
          content: IDENTITY.ogDescription
        },
        {
          name: 'google-site-verification',
          content: '81yw9t6e3WHEXdyKeGn-9UWQys3yharvd3GOdNTvTqo'
        },
        { name: 'author', content: 'Abdelmomen Elshatory' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'googlebot', content: 'index, follow' }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/webp',
          href: `${process.env.CLOUDINARY_URL}Global/ouw3rqzi0xym347xiyyw`
        }
      ]
    },
    pageTransition: false
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: process.env.SITE_URL,
    name: IDENTITY.fullName,
    description: IDENTITY.seoDescription,
    defaultLocale: 'ar'
  },

  runtimeConfig: {
    cloudinary: {
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      uploadPreset: process.env.CLOUDINARY_UPLOAD_PRESET,
      apiKey: process.env.CLOUDINARY_API_KEY
    },
    public: {
      logo: process.env.LOGO,
      baseURL: process.env.BASE_URL,
      siteUrl: process.env.SITE_URL,
      cloudinary: {
        cloudinaryUrl: process.env.CLOUDINARY_URL,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME
      }
    }
  },

  routeRules: {
    // API-driven — SWR cache (revalidate in background)
    '/': { swr: 60 },
    '/about': { swr: 60 },
    '/projects': { swr: 60 },
    '/blog': { swr: 600 },
    '/blog/**': { swr: 600 },
    '/api/blog': { swr: 600 },
    // Static content — prerendered at build time (no API, no runtime cost).
    // Routes are listed explicitly because crawlLinks is false (won't auto-discover).
    '/sdlc': { prerender: true },
    '/sdlc-ar': { prerender: true },
    '/adr': { prerender: true },
    '/adr/global-data': { prerender: true },
    '/adr/monorepo-deployment': { prerender: true },
    '/adr/multi-mode-system': { prerender: true },
    '/adr/multi-tenant': { prerender: true },
    '/projects/tarabot': { prerender: true },
    '/projects/warraq': { prerender: true },
    '/contact': { prerender: true }
    // /testimonial fetches /landing at request time → stays SSR (the global default)
  },

  devServer: {
    port: process.env.PORT ? Number(process.env.PORT) : undefined
  },

  compatibilityDate: '2024-11-01',

  nitro: {
    compressPublicAssets: true,
    minify: true,
    prerender: {
      crawlLinks: false
    },
    routeRules: {
      '/**': {
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'X-XSS-Protection': '1; mode=block',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',

          'Content-Security-Policy': `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://res.cloudinary.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' ${baseUrlOrigin} https://api.beingmomen.com https://res.cloudinary.com; media-src 'self'; frame-src 'none'`
        }
      }
    }
  },

  vite: {
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('@nuxt/ui')) return 'nuxt-ui'
            }
          }
        }
      }
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  icon: {
    customCollections: [
      {
        prefix: 'custom',
        dir: './app/assets/icons'
      }
    ]
  },

  image: {
    quality: 80,
    format: ['avif', 'webp'],
    screens: {
      'xs': 320,
      'sm': 640,
      'md': 768,
      'lg': 1024,
      'xl': 1280,
      'xxl': 1536,
      '2xl': 1536
    },
    cloudinary: {
      baseURL: `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`
    }
  },

  ogImage: {
    defaults: {
      component: 'OgImageArabic',
      width: 1200,
      height: 630
    },
    fonts: ['Tajawal:700']
  },

  robots: {
    groups: [
      {
        userAgent: ['*'],
        allow: ['/'],
        disallow: ['/admin/', '/cv']
      }
    ]
  },

  schemaOrg: {
    identity: {
      type: 'Person',
      name: IDENTITY.fullName,
      alternateName: IDENTITY.fullNameEn,
      url: process.env.SITE_URL,
      image:
        'https://res.cloudinary.com/dyqfclwdk/image/upload/beingmomen/beingmomen-01_xczmdz',
      sameAs: [
        ...IDENTITY.sameAs,
        'https://x.com/beingabdelmomen'
      ],
      jobTitle: IDENTITY.jobTitle,
      worksFor: {
        type: 'Organization',
        name: 'NanoSoft LY',
        url: 'https://nanosoft.ly/'
      },
      knowsAbout: [...IDENTITY.knowsAbout],
      email: 'abdelmomenelshatory@gmail.com',
      knowsLanguage: ['ar', 'en']
    }
  },

  seo: {
    redirectToCanonicalSiteUrl: true
  },

  sitemap: {
    sources: ['/api/__sitemap__/urls'],
    exclude: ['/cv', '/rss.xml']
  },

  socialShare: {
    baseUrl: process.env.SITE_URL
  }
})

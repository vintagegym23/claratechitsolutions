import { CONTACT } from '../data/contact'
import { LANDINGS, findLanding, landingPath, type Landing } from '../data/landing'
import { ARTICLES, articlePath, findArticle, type Article } from '../data/articles'

/**
 * Site-wide SEO settings. SITE.url must be the live domain (no trailing slash):
 * it is used for canonical URLs, the sitemap and social previews.
 */
export const SITE = {
  url: 'https://claratechitsolutions.com',
  name: 'Claratech IT Solutions',
  shortName: 'Claratech',
  locale: 'en_IN',
  ogImage: '/og-image.jpg',
  logo: '/icon-512.png',
  /** The company's social profiles; they connect the brand across the web. */
  sameAs: [
    'https://www.linkedin.com/company/claratech-it-solutions',
    'https://www.instagram.com/claratechitsolutions/',
    'https://x.com/Claratech_IT',
    'https://www.facebook.com/profile.php?id=61568343444926',
  ] as string[],
}

export type Seo = {
  path: string
  title: string
  description: string
  noindex?: boolean
  /** Open Graph type; articles also carry their dates. */
  type?: 'website' | 'article'
  published?: string
  modified?: string
  jsonLd: Record<string, unknown>[]
}

/** Adds the brand to a title only when it still fits in Google's ~60-character display. */
const withBrand = (t: string) => (t.length + 12 <= 62 ? `${t} | ${SITE.shortName}` : t)

const STATIC: Record<string, { title: string; description: string; name: string }> = {
  '/': {
    title: 'Software Company in Hyderabad — ERP, AI & Automation | Claratech',
    description:
      'Custom software, ERP, CRM, AI and automation company in Hyderabad. We build hospital, restaurant, school and business software for clients in India, USA, UK and UAE. Free consultation.',
    name: 'Home',
  },
  '/solutions': {
    title: withBrand('Software Development Services — ERP, CRM, AI & Automation'),
    description:
      'Software development services: custom software, mobile apps, ERP and CRM, AI chatbots, WhatsApp automation, website development and SEO. Built in Hyderabad, delivered worldwide.',
    name: 'Solutions',
  },
  '/industries': {
    title: withBrand('Industry Software — Hospital, Restaurant, School & Retail'),
    description:
      'Industry-specific software: hospital management, restaurant billing and POS, school management, jewellery, real estate CRM and inventory software, built around how your industry works.',
    name: 'Industries',
  },
  '/portfolio': {
    title: withBrand('Portfolio — Software, AI, Ecommerce & Automation Projects'),
    description:
      'Selected software, AI, automation and ecommerce projects for jewellery, restaurant, real estate, distribution and corporate clients in India and abroad.',
    name: 'Portfolio',
  },
  '/about': {
    title: withBrand('About Us — Software & AI Company in Hyderabad'),
    description:
      'Claratech IT Solutions is a software, AI and automation company in Hyderabad, building custom products for businesses in India, USA, UK and UAE.',
    name: 'About',
  },
  '/insights': {
    title: withBrand('Insights — Guides on ERP, Industry Software, AI & SEO'),
    description:
      'Practical guides on choosing ERP, hospital, restaurant and school software, WhatsApp automation, AI and SEO, written by a software team in Hyderabad.',
    name: 'Insights',
  },
  '/contact': {
    title: withBrand('Contact Us — Free Software Consultation in Hyderabad'),
    description:
      'Talk to a software expert in Hyderabad. Book a free consultation for custom software, ERP, CRM, AI, automation, websites or SEO, by WhatsApp, phone or email.',
    name: 'Contact',
  },
}

const abs = (path: string) => SITE.url + (path === '/' ? '/' : path)

const ORG_ID = `${SITE.url}/#organization`
const SITE_ID = `${SITE.url}/#website`

/** The business itself: shown on every page so search engines tie all pages to one local company. */
const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: SITE.shortName,
  url: abs('/'),
  logo: abs(SITE.logo),
  image: abs(SITE.ogImage),
  description:
    'Custom software, ERP, CRM, AI and automation company in Hyderabad building software for hospitals, restaurants, schools, retail, real estate and distribution businesses.',
  telephone: CONTACT.phone.replace(/\s/g, ''),
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '102, First Floor, PSR Prime Towers, DLF Rd, DLF Cyber City, Indira Nagar, Gachibowli',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500032',
    addressCountry: 'IN',
  },
  areaServed: ['IN', 'US', 'GB', 'AE'].map((c) => ({ '@type': 'Country', name: c })),
  knowsAbout: [
    'Custom software development',
    'ERP software',
    'CRM software',
    'Hospital management software',
    'Restaurant POS and billing software',
    'School management software',
    'Inventory management software',
    'Artificial intelligence',
    'AI chatbots',
    'WhatsApp automation',
    'Business process automation',
    'Website development',
    'Ecommerce development',
    'Search engine optimisation',
  ],
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
}

const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: abs('/'),
  name: SITE.name,
  alternateName: SITE.shortName,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-IN',
}

const webPage = (path: string, title: string, description: string) => ({
  '@type': 'WebPage',
  '@id': `${abs(path)}#webpage`,
  url: abs(path),
  name: title,
  description,
  isPartOf: { '@id': SITE_ID },
  about: { '@id': ORG_ID },
  inLanguage: 'en-IN',
})

const breadcrumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: abs(path),
  })),
})

function landingSeo(l: Landing): Seo {
  const path = landingPath(l)
  const title = withBrand(l.title)
  const parent = l.kind === 'solutions' ? ['Solutions', '/solutions'] : ['Industries', '/industries']
  return {
    path,
    title,
    description: l.description,
    jsonLd: [
      organization,
      website,
      webPage(path, title, l.description),
      breadcrumbs([['Home', '/'], parent as [string, string], [l.label, path]]),
      {
        '@type': 'Service',
        '@id': `${abs(path)}#service`,
        name: l.label,
        serviceType: l.serviceType,
        description: l.description,
        provider: { '@id': ORG_ID },
        areaServed: organization.areaServed,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: l.label,
          itemListElement: l.features.map((f) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: f.t, description: f.d },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: l.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

function articleSeo(a: Article): Seo {
  const path = articlePath(a)
  const title = withBrand(a.title)
  const modified = a.updated ?? a.published
  return {
    path,
    title,
    description: a.description,
    type: 'article',
    published: a.published,
    modified,
    jsonLd: [
      organization,
      website,
      webPage(path, title, a.description),
      breadcrumbs([['Home', '/'], ['Insights', '/insights'], [a.title, path]]),
      {
        '@type': 'BlogPosting',
        '@id': `${abs(path)}#article`,
        headline: a.title,
        description: a.description,
        articleSection: a.category,
        datePublished: a.published,
        dateModified: modified,
        inLanguage: 'en-IN',
        image: abs(SITE.ogImage),
        mainEntityOfPage: { '@id': `${abs(path)}#webpage` },
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        about: a.related
          .map((slug) => LANDINGS.find((l) => l.slug === slug))
          .filter((l) => l !== undefined)
          .map((l) => ({ '@type': 'Thing', name: l.label, url: abs(landingPath(l)) })),
      },
    ],
  }
}

const NOT_FOUND: Seo = {
  path: '/404',
  title: `Page not found | ${SITE.shortName}`,
  description: 'The page you are looking for does not exist.',
  noindex: true,
  jsonLd: [],
}

/** SEO data for any path. Unknown paths get a noindex 404. */
export function getSeo(pathname: string): Seo {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const s = STATIC[path]
  if (s) {
    const ld: Record<string, unknown>[] = [organization, website, webPage(path, s.title, s.description)]
    if (path !== '/') ld.push(breadcrumbs([['Home', '/'], [s.name, path]]))
    return { path, title: s.title, description: s.description, jsonLd: ld }
  }
  const m = path.match(/^\/(solutions|industries)\/([^/]+)$/)
  const l = m && findLanding(m[1], m[2])
  if (l) return landingSeo(l)
  const am = path.match(/^\/insights\/([^/]+)$/)
  const a = am && findArticle(am[1])
  return a ? articleSeo(a) : NOT_FOUND
}

/** Every indexable path, for prerendering and the sitemap. */
export const ALL_PATHS = [...Object.keys(STATIC), ...LANDINGS.map(landingPath), ...ARTICLES.map(articlePath)]

/** Last-modified date per path for the sitemap (articles use their own dates, others the build date). */
export const LASTMOD: Record<string, string> = Object.fromEntries(
  ARTICLES.map((a) => [articlePath(a), a.updated ?? a.published]),
)

/** Data for the RSS feed and llms.txt, generated at build time. */
export const FEED = {
  articles: ARTICLES.map((a) => ({ ...a, url: abs(articlePath(a)) })),
  landings: LANDINGS.map((l) => ({ label: l.label, description: l.description, kind: l.kind, url: abs(landingPath(l)) })),
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Head tags as an HTML string, injected into each prerendered page at build time. */
export function headTags(seo: Seo): string {
  const url = abs(seo.path)
  const img = abs(SITE.ogImage)
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    seo.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    seo.noindex ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${seo.type ?? 'website'}" />`,
    seo.published ? `<meta property="article:published_time" content="${seo.published}" />` : '',
    seo.modified ? `<meta property="article:modified_time" content="${seo.modified}" />` : '',
    import.meta.env.VITE_GOOGLE_SITE_VERIFICATION
      ? `<meta name="google-site-verification" content="${esc(import.meta.env.VITE_GOOGLE_SITE_VERIFICATION)}" />`
      : '',
    import.meta.env.VITE_BING_SITE_VERIFICATION
      ? `<meta name="msvalidate.01" content="${esc(import.meta.env.VITE_BING_SITE_VERIFICATION)}" />`
      : '',
    `<link rel="alternate" type="application/rss+xml" title="${esc(SITE.name)} — Insights" href="${SITE.url}/feed.xml" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    seo.jsonLd.length
      ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.jsonLd }).replace(/</g, '\\u003c')}</script>`
      : '',
  ]
  return tags.filter(Boolean).join('\n    ')
}

/** Keeps the head in sync during in-app navigation (the browser never reloads between pages). */
export function applySeo(seo: Seo) {
  document.title = seo.title
  const set = (selector: string, make: () => HTMLElement, attr: string, value: string | null) => {
    let el = document.head.querySelector<HTMLElement>(selector)
    if (value === null) {
      el?.remove()
      return
    }
    if (!el) {
      el = make()
      document.head.appendChild(el)
    }
    el.setAttribute(attr, value)
  }
  const meta = (key: 'name' | 'property', k: string) => () => {
    const m = document.createElement('meta')
    m.setAttribute(key, k)
    return m
  }
  const url = abs(seo.path)
  set('meta[name="description"]', meta('name', 'description'), 'content', seo.description)
  set(
    'meta[name="robots"]',
    meta('name', 'robots'),
    'content',
    seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1',
  )
  set(
    'link[rel="canonical"]',
    () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
    'href',
    seo.noindex ? null : url,
  )
  set('meta[property="og:title"]', meta('property', 'og:title'), 'content', seo.title)
  set('meta[property="og:description"]', meta('property', 'og:description'), 'content', seo.description)
  set('meta[property="og:url"]', meta('property', 'og:url'), 'content', url)
  set('meta[name="twitter:title"]', meta('name', 'twitter:title'), 'content', seo.title)
  set('meta[name="twitter:description"]', meta('name', 'twitter:description'), 'content', seo.description)

  let ld = document.head.querySelector('script[type="application/ld+json"]')
  if (!seo.jsonLd.length) {
    ld?.remove()
    return
  }
  if (!ld) {
    ld = Object.assign(document.createElement('script'), { type: 'application/ld+json' })
    document.head.appendChild(ld)
  }
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.jsonLd })
}

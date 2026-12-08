export const SITE_URL = 'https://atlabx.com'
export const SITE_NAME = 'AtlabX'
export const LEGAL_NAME = 'Abuaslam Tech Lab'
export const CONTACT_EMAIL = 'hello@atlabx.com'

export const linkedInUrl = import.meta.env.PUBLIC_LINKEDIN_URL || ''

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: LEGAL_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/icon-512.png`,
  email: CONTACT_EMAIL,
  description:
    'AtlabX (Abuaslam Tech Lab) is a senior software engineering studio that designs and builds mobile apps (iOS and Android), web platforms, SaaS products, e-commerce storefronts, and reliable backend systems.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Zaria',
    addressCountry: 'NG',
  },
  areaServed: 'Worldwide',
  sameAs: [
    'https://github.com/abuaslamtech',
    ...(linkedInUrl ? [linkedInUrl] : []),
    'https://play.google.com/store/apps/details?id=com.scath.app&hl=en',
    'https://apps.apple.com/us/app/scath/id6799537292',
  ],
  knowsAbout: [
    'Mobile App Development',
    'React Native',
    'Expo',
    'Web Platform Engineering',
    'SaaS Development',
    'Backend Architecture',
    'Node.js',
    'Go',
    'PostgreSQL',
    'Offline-First Software',
    'Payment Systems',
    'AI Workflow Automation',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Software Engineering Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Mobile Apps (iOS & Android)',
          description:
            'Cross-platform mobile apps built with React Native and Expo that feel fast, work reliably offline, and ship cleanly to both app stores.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Web Platforms & SaaS',
          description:
            'Customer-facing web applications, internal dashboards, and SaaS products engineered to scale smoothly.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Backend Systems & APIs',
          description:
            'Scalable APIs, data pipelines, and transactional backends built for speed, data integrity, and reliable operation under load.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI & Workflow Automation',
          description:
            'Practical AI features, document processing, and automated background workflows that replace slow manual work.',
        },
      },
    ],
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
}

export const faqs = [
  {
    question: 'What does AtlabX build?',
    answer:
      'AtlabX (Abuaslam Tech Lab) designs and builds custom mobile apps for iOS and Android, customer-facing web platforms and SaaS products, scalable backend APIs, e-commerce storefronts, and practical AI workflow automations.',
  },
  {
    question: 'Who is AtlabX best suited for?',
    answer:
      'Founders, startups, and established organizations that need senior engineers to take a product from initial architecture and prototype to a reliable, production-hardened launch without agency bloat.',
  },
  {
    question: 'Do clients receive full source code and IP ownership?',
    answer:
      'Yes. Clients get day-1 GitHub repository access during development and 100% intellectual property ownership of custom deliverables upon completion, with mutual NDAs available on request.',
  },
  {
    question: 'What is AtlabX’s core technology stack?',
    answer:
      'Our core stack includes React Native and Expo for iOS and Android apps, React, Next.js, and Astro for web platforms, Node.js and Go for backend services, and PostgreSQL, SQLite, and Redis for reliable data and offline-first storage.',
  },
  {
    question: 'How does AtlabX structure delivery and communication?',
    answer:
      'Projects run in four clear stages: Scope & Architecture, Weekly Sprints with staging previews, Launch & Hardening, and Ongoing Support. We operate in WAT (UTC+1) with strong overlap for UK, EU, and US East teams, and accept USD, GBP, and EUR.',
  },
  {
    question: 'How can I start a project with AtlabX?',
    answer:
      'You can submit a project brief on atlabx.com, email hello@atlabx.com, or message us directly on WhatsApp (+234 701 262 1296). A senior engineer replies within one business day.',
  },
]

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

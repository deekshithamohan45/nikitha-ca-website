// Search-engine metadata for every page. Used by the browser (to update the
// page title as visitors navigate) and by scripts/prerender.mjs (to write a
// real HTML file per page, plus sitemap.xml, at build time).
// Plain JS only: it also runs in Node during the build.
import { SERVICES, LOCATIONS, GENERAL_FAQS } from './data.js';

export const SITE_URL = 'https://canikithagowda.com';
export const SITE_NAME = 'CA Nikitha M Gowda';

const NAME = 'CA Nikitha M Gowda';

// Full address of a page as GitHub Pages serves it (folders end with "/").
export const pageUrl = (page) => SITE_URL + (page.path === '/' ? '/' : `${page.path}/`);

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const ALL_FAQS = [...GENERAL_FAQS, ...SERVICES.flatMap((s) => s.faqs)];

// articles: the parsed list from src/lib/articles-core.js
export function buildPages(articles = []) {
  return [
    {
      path: '/',
      title: `${NAME} | Chartered Accountant in Bengaluru`,
      description:
        'CA Nikitha M Gowda (Nikitha Gowda) is a Chartered Accountant in Bengaluru, Karnataka offering GST & taxation, income tax returns, accounting, audit & assurance, business registration and payroll compliance.',
      priority: '1.0',
      changefreq: 'daily',
    },
    {
      path: '/about',
      title: `About ${NAME} | Chartered Accountant, Bengaluru`,
      description:
        'About CA Nikitha M Gowda — a single-partner Chartered Accountant practice in Bengaluru focused on accounting integrity, tax compliance and assurance.',
      priority: '0.8',
    },
    {
      path: '/services',
      title: `Services | ${NAME} — GST, Income Tax, Audit, Accounting`,
      description:
        'GST & taxation, accounting, audit & assurance, business registration, and payroll & compliance services by CA Nikitha M Gowda in Bengaluru.',
      priority: '0.9',
    },
    ...SERVICES.map((s) => ({
      path: `/services/${s.id}`,
      title: `${s.title} Services in Bengaluru | ${NAME}`,
      description: `${s.shortDesc} ${s.tagline} — CA Nikitha M Gowda, Chartered Accountant, Bengaluru.`,
      priority: '0.8',
      jsonLd: faqSchema(s.faqs),
    })),
    ...LOCATIONS.map((l) => ({
      path: `/areas/${l.id}`,
      title: `Chartered Accountant in ${l.name}, Bengaluru | ${NAME}`,
      description: `CA in ${l.name}${l.altName ? ` (${l.altName})` : ''}, Bengaluru — income tax returns, GST registration and filing, accounting, audit, company registration and payroll compliance by CA Nikitha M Gowda.`,
      priority: '0.8',
    })),
    {
      path: '/faq',
      title: `FAQs — GST, Income Tax, Audit & Registration | ${NAME}`,
      description:
        'Answers to common questions on GST registration, income tax return due dates and documents, late filing, choosing a business structure, and working with CA Nikitha M Gowda in Bengaluru.',
      priority: '0.7',
      jsonLd: faqSchema(ALL_FAQS),
    },
    {
      path: '/updates',
      title: `Tax & Regulatory Updates, Compliance Calendar | ${NAME}`,
      description:
        'Latest GST, Income Tax, MCA and ICAI updates, an always-current compliance due-date calendar and practice articles from CA Nikitha M Gowda, Bengaluru.',
      priority: '0.7',
      changefreq: 'daily',
    },
    ...articles.map((a) => ({
      path: `/articles/${a.id}`,
      title: `${a.title} | ${NAME}`,
      description: a.summary,
      priority: '0.6',
      lastmod: a.date,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: a.title,
        description: a.summary,
        datePublished: a.date,
        author: { '@type': 'Person', name: 'Nikitha M Gowda', url: `${SITE_URL}/about/` },
        publisher: { '@type': 'Organization', name: NAME, url: `${SITE_URL}/` },
        mainEntityOfPage: `${SITE_URL}/articles/${a.id}/`,
      },
    })),
    {
      path: '/careers',
      title: `Careers & Articleship | ${NAME}, Bengaluru`,
      description:
        'Articleship, accounts and taxation opportunities with CA Nikitha M Gowda, Chartered Accountant in Bengaluru.',
      priority: '0.5',
    },
    {
      path: '/contact',
      title: `Contact ${NAME} | Chartered Accountant in Bengaluru`,
      description:
        'Contact CA Nikitha M Gowda, Chartered Accountant in Honnenahalli, Rajanukunte, Bengaluru — call, WhatsApp or email for GST, income tax, audit and accounting enquiries.',
      priority: '0.8',
    },
  ];
}

export const pageFor = (pages, pathname) => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return pages.find((p) => p.path === clean) || pages[0];
};

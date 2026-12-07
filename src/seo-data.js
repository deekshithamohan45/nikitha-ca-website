// Search-engine metadata for every page. Used by the browser (to update the
// page title as visitors navigate) and by scripts/prerender.mjs (to write a
// real HTML file per page, plus sitemap.xml, at build time).
import { SERVICES } from './data.js';

export const SITE_URL = 'https://canikithagowda.com';
export const SITE_NAME = 'CA Nikitha M Gowda';

const NAME = 'CA Nikitha M Gowda';

export const PAGES = [
  {
    path: '/',
    title: `${NAME} | Chartered Accountant in Bengaluru`,
    description:
      'CA Nikitha M Gowda (Nikitha Gowda) is a Chartered Accountant in Bengaluru, Karnataka offering GST & taxation, income tax returns, accounting, audit & assurance, business registration and payroll compliance.',
    priority: '1.0',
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
  })),
  {
    path: '/updates',
    title: `Tax & Regulatory Updates, Compliance Calendar | ${NAME}`,
    description:
      'Latest GST, Income Tax, MCA and ICAI updates and an always-current compliance due-date calendar from CA Nikitha M Gowda, Bengaluru.',
    priority: '0.7',
  },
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
      'Contact CA Nikitha M Gowda, Chartered Accountant in Bengaluru — call +91 63625 25474, WhatsApp, or email for GST, income tax, audit and accounting enquiries.',
    priority: '0.8',
  },
];

export const pageFor = (pathname) => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return PAGES.find((p) => p.path === clean) || PAGES[0];
};

// Full address of a page as GitHub Pages serves it (folders end with "/").
export const pageUrl = (page) => SITE_URL + (page.path === '/' ? '/' : `${page.path}/`);

// Runs after `vite build`. For every page it writes dist/<page>/index.html
// with that page's own title, description and canonical link, so Google gets
// a real page (HTTP 200) at each address instead of the GitHub Pages 404
// fallback. Also writes sitemap.xml and robots.txt.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, SITE_URL, pageUrl } from '../src/seo-data.js';

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const template = await readFile(join(DIST, 'index.html'), 'utf8');

function render(page) {
  const url = pageUrl(page);
  const t = esc(page.title);
  const d = esc(page.description);
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${d}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${t}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${d}"`)
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${t}"`)
    .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${d}"`);
}

for (const page of PAGES) {
  const dir = page.path === '/' ? DIST : join(DIST, page.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), render(page));
}
// Unknown addresses still load the app (which shows its own "not found" page).
await writeFile(join(DIST, '404.html'), template);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (p) => `  <url>
    <loc>${pageUrl(p)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.path === '/updates' || p.path === '/' ? 'daily' : 'monthly'}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
).join('\n')}
</urlset>
`;
await writeFile(join(DIST, 'sitemap.xml'), sitemap);
await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`[prerender] wrote ${PAGES.length} pages, sitemap.xml and robots.txt`);

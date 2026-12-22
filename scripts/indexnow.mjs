// Tells Bing (and other IndexNow search engines) which pages exist, right after a deploy.
// Reads the live sitemap and submits every URL in it. Run by the deploy workflow.
import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://canikithagowda.com';
const keyFile = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) {
  console.log('[indexnow] no key file in public/, skipping');
  process.exit(0);
}
const key = readFileSync(`public/${keyFile}`, 'utf8').trim();

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) {
  console.log('[indexnow] sitemap had no URLs, skipping');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key,
    keyLocation: `${SITE}/${keyFile}`,
    urlList,
  }),
});
console.log(`[indexnow] submitted ${urlList.length} URLs → HTTP ${res.status}`);
// Never fail the deploy because of IndexNow.

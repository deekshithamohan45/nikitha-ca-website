// Collects tax & regulatory headlines on the server side and saves them to
// public/news.json, which the website reads. Run: `npm run news`.
// Runs automatically before every build and on a schedule (see
// .github/workflows/update-news.yml). It never fails the build: if fetching
// fails, the previous news.json is kept.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public/news.json');

const FEEDS = [
  // Government press releases (PIB); the RELEVANT filter keeps only tax/finance ones.
  { topic: 'Official', q: 'site:pib.gov.in (GST OR "income tax" OR CBDT OR CBIC OR "corporate affairs" OR "Ministry of Finance" OR customs OR taxpayers)' },
  { topic: 'GST', q: 'GST (CBIC OR notification OR circular OR "GST council" OR GSTN OR advisory)' },
  { topic: 'Income Tax', q: '"income tax" (CBDT OR notification OR circular OR ITR OR TDS OR deadline OR "due date")' },
  { topic: 'MCA', q: '(MCA OR "Ministry of Corporate Affairs" OR ROC) (companies OR LLP OR filing OR compliance OR notification)' },
  { topic: 'ICAI', q: 'ICAI (chartered accountants OR CA exam OR announcement OR guidance)' },
];

// A headline must mention at least one of these to be kept.
const RELEVANT =
  /\b(gst|gstn|gstr|cgst|igst|cbic|cbdt|income[- ]?tax|itr|tds|tcs|tax(es|payers?|ation)?|finance ministry|ministry of finance|corporate affairs|mca|roc|llp|compan(y|ies) act|icai|chartered accountant|audit|customs|e-?invoic|advance tax|budget|sebi|rbi|epfo|esic|pf\b)/i;
// Portal pages (manuals, home pages) that are not news.
const JUNK =
  /^(press note details|explore\b|home\b|untitled|tax payments?$|the institute of chartered accountants of india$)|user manual|faqs? -|login|e-?filing home/i;

const MAX_AGE_MS = 45 * 24 * 60 * 60 * 1000;

const rssUrl = (q) =>
  `https://news.google.com/rss/search?q=${encodeURIComponent(`${q} when:30d`)}&hl=en-IN&gl=IN&ceid=IN:en`;

const decode = (s = '') =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();

const tag = (xml, name) => decode((xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)) || [])[1]);

function splitTitle(raw) {
  const i = raw.lastIndexOf(' - ');
  return i > 5 ? { title: raw.slice(0, i).trim(), source: raw.slice(i + 3).trim() } : { title: raw, source: '' };
}

async function fetchFeed(feed) {
  const res = await fetch(rssUrl(feed.q), {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; site-news-fetcher/1.0)' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`${feed.topic}: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it]) => {
    const { title, source } = splitTitle(tag(it, 'title'));
    return {
      title,
      source: source || tag(it, 'source'),
      link: tag(it, 'link'),
      date: new Date(tag(it, 'pubDate')).toISOString(),
      topic: feed.topic,
    };
  });
}

async function main() {
  const results = await Promise.allSettled(FEEDS.map(fetchFeed));
  results.forEach((r, i) => r.status === 'rejected' && console.warn(`[news] ${FEEDS[i].topic} failed: ${r.reason.message}`));

  const seen = new Set();
  const perTopic = {};
  const items = results
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .filter((i) => i.title && i.link && !JUNK.test(i.title) && RELEVANT.test(i.title))
    .filter((i) => Date.now() - new Date(i.date) < MAX_AGE_MS)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .filter((i) => {
      const key = i.title.toLowerCase().replace(/\W+/g, ' ').slice(0, 80);
      if (seen.has(key) || (perTopic[i.topic] || 0) >= 15) return false;
      seen.add(key);
      perTopic[i.topic] = (perTopic[i.topic] || 0) + 1;
      return true;
    });

  if (items.length < 5) {
    console.warn(`[news] only ${items.length} items fetched — keeping the existing news.json`);
    return;
  }

  const payload = { updatedAt: new Date().toISOString(), count: items.length, items };
  await mkdir(dirname(OUT), { recursive: true });
  const prev = await readFile(OUT, 'utf8').catch(() => '');
  await writeFile(OUT, JSON.stringify(payload, null, 2));
  console.log(`[news] saved ${items.length} headlines (${Object.entries(perTopic).map(([k, v]) => `${k}: ${v}`).join(', ')})${prev ? '' : ' — new file'}`);
}

main().catch((e) => console.warn('[news] skipped:', e.message));

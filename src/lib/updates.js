// Auto-updating content: live tax/regulatory news headlines + a compliance
// calendar computed from today's date. No backend needed.

const FEEDS = [
  { topic: 'GST', q: 'GST CBIC notification OR circular' },
  { topic: 'Income Tax', q: 'income tax CBDT notification OR deadline India' },
  { topic: 'MCA', q: 'MCA ROC companies LLP compliance India' },
  { topic: 'ICAI', q: 'ICAI chartered accountants announcement' },
];

const CACHE_KEY = 'nmg-news-cache-v1';
const CACHE_MS = 30 * 60 * 1000; // 30 minutes

const googleNewsUrl = (q) =>
  `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:30d')}&hl=en-IN&gl=IN&ceid=IN:en`;

function cleanTitle(title = '') {
  // Google News titles look like "Headline - Publisher"
  const i = title.lastIndexOf(' - ');
  return i > 20 ? { title: title.slice(0, i).trim(), source: title.slice(i + 3).trim() } : { title, source: '' };
}

async function viaRss2Json(feed) {
  const res = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(googleNewsUrl(feed.q))}`
  );
  if (!res.ok) throw new Error('rss2json failed');
  const data = await res.json();
  if (data.status !== 'ok') throw new Error('rss2json status');
  return data.items.map((it) => ({
    ...cleanTitle(it.title),
    link: it.link,
    date: it.pubDate ? new Date(it.pubDate.replace(' ', 'T') + 'Z') : null,
    topic: feed.topic,
  }));
}

function parseXml(text, feed) {
  const xml = new DOMParser().parseFromString(text, 'text/xml');
  const items = [...xml.querySelectorAll('item')].map((it) => ({
    ...cleanTitle(it.querySelector('title')?.textContent),
    link: it.querySelector('link')?.textContent,
    date: it.querySelector('pubDate') ? new Date(it.querySelector('pubDate').textContent) : null,
    topic: feed.topic,
  }));
  if (!items.length) throw new Error('empty feed');
  return items;
}

// Public CORS proxies, tried in order until one works.
const XML_PROXIES = [
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
];

async function viaXmlProxy(feed, proxy) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(proxy(googleNewsUrl(feed.q)), { signal: ctrl.signal });
    if (!res.ok) throw new Error('proxy failed');
    return parseXml(await res.text(), feed);
  } finally {
    clearTimeout(t);
  }
}

async function fetchFeed(feed) {
  const attempts = [() => viaRss2Json(feed), ...XML_PROXIES.map((p) => () => viaXmlProxy(feed, p))];
  for (const attempt of attempts) {
    try {
      return await attempt();
    } catch {
      /* try next source */
    }
  }
  return [];
}

const STALE_MS = 12 * 60 * 60 * 1000; // server file older than this → also try live

// 1) Headlines collected on the server by scripts/fetch-news.mjs (public/news.json).
async function getServerNews() {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}news.json?t=${Math.floor(Date.now() / 600000)}`, { cache: 'no-cache' });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.items?.length) return null;
    return {
      items: data.items.map((i) => ({ ...i, date: i.date ? new Date(i.date) : null })),
      at: new Date(data.updatedAt),
    };
  } catch {
    return null;
  }
}

export async function getNews({ force = false } = {}) {
  const server = await getServerNews();
  if (server && Date.now() - server.at.getTime() < STALE_MS) return server;
  // 2) Fallback: fetch live in the browser through public proxies.
  const live = await getLiveNews({ force });
  return live.items.length ? live : server || live;
}

async function getLiveNews({ force = false } = {}) {
  if (!force) {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.at < CACHE_MS) {
        return { items: cached.items.map((i) => ({ ...i, date: i.date ? new Date(i.date) : null })), at: new Date(cached.at) };
      }
    } catch {
      /* ignore */
    }
  }
  const results = await Promise.all(FEEDS.map(fetchFeed));
  const seen = new Set();
  const items = results
    .flatMap((r) => r.slice(0, 8))
    .filter((i) => i.title && i.link && !seen.has(i.title) && seen.add(i.title))
    .sort((a, b) => (b.date?.getTime() || 0) - (a.date?.getTime() || 0));
  const at = Date.now();
  if (items.length) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ at, items }));
    } catch {
      /* ignore */
    }
  }
  return { items, at: new Date(at) };
}

// ---------- Compliance calendar (computed from today's date) ----------

const d = (y, m, day) => new Date(y, m, day);
const lastDay = (y, m) => new Date(y, m + 1, 0).getDate();
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const prevMonthLabel = (y, m) => {
  const p = new Date(y, m - 1, 1);
  return `${MONTHS[p.getMonth()]} ${p.getFullYear()}`;
};

function eventsForMonth(y, m) {
  const ev = [];
  const pm = prevMonthLabel(y, m);
  // Monthly
  ev.push({
    date: m === 3 ? d(y, 3, 30) : d(y, m, 7),
    title: `TDS / TCS payment for ${pm}`,
    tag: 'TDS',
  });
  ev.push({ date: d(y, m, 11), title: `GSTR-1 (monthly filers) for ${pm}`, tag: 'GST' });
  ev.push({ date: d(y, m, 15), title: `PF & ESI contribution for ${pm}`, tag: 'Payroll' });
  ev.push({ date: d(y, m, 20), title: `GSTR-3B (monthly filers) for ${pm}`, tag: 'GST' });
  if (![0, 3, 6, 9].includes(m)) {
    ev.push({ date: d(y, m, 25), title: `GST PMT-06 payment (QRMP) for ${pm}`, tag: 'GST' });
  }
  // Quarterly GST (QRMP)
  if ([0, 3, 6, 9].includes(m)) {
    ev.push({ date: d(y, m, 13), title: 'GSTR-1 (quarterly / QRMP) for previous quarter', tag: 'GST' });
    ev.push({ date: d(y, m, 22), title: 'GSTR-3B (quarterly / QRMP) — Category X states incl. Karnataka', tag: 'GST' });
  }
  // Advance tax
  if ([5, 8, 11, 2].includes(m)) {
    const pct = { 5: '15%', 8: '45%', 11: '75%', 2: '100%' }[m];
    ev.push({ date: d(y, m, 15), title: `Advance tax instalment (cumulative ${pct})`, tag: 'Income Tax' });
  }
  // Quarterly TDS returns
  if (m === 6) ev.push({ date: d(y, 6, 31), title: 'TDS returns (24Q/26Q) for Q1 (Apr–Jun)', tag: 'TDS' });
  if (m === 9) ev.push({ date: d(y, 9, 31), title: 'TDS returns (24Q/26Q) for Q2 (Jul–Sep)', tag: 'TDS' });
  if (m === 0) ev.push({ date: d(y, 0, 31), title: 'TDS returns (24Q/26Q) for Q3 (Oct–Dec)', tag: 'TDS' });
  if (m === 4) ev.push({ date: d(y, 4, 31), title: 'TDS returns (24Q/26Q) for Q4 (Jan–Mar)', tag: 'TDS' });
  // Annual
  if (m === 5) ev.push({ date: d(y, 5, 15), title: 'Issue of Form 16 to employees', tag: 'TDS' });
  if (m === 4) ev.push({ date: d(y, 4, 30), title: 'LLP Form 11 (annual return)', tag: 'MCA' });
  if (m === 6) ev.push({ date: d(y, 6, 31), title: 'ITR filing — individuals & non-audit cases', tag: 'Income Tax' });
  if (m === 8) ev.push({ date: d(y, 8, 30), title: 'Tax audit report (Form 3CA/3CB-3CD)', tag: 'Income Tax' });
  if (m === 9) {
    ev.push({ date: d(y, 9, 30), title: 'LLP Form 8 (statement of accounts & solvency)', tag: 'MCA' });
    ev.push({ date: d(y, 9, 31), title: 'ITR filing — audit cases', tag: 'Income Tax' });
    ev.push({ date: d(y, 9, 29), title: 'AOC-4 (typically 30 days from AGM held by 30 Sep)', tag: 'MCA' });
  }
  if (m === 10) ev.push({ date: d(y, 10, 29), title: 'MGT-7 annual return (typically 60 days from AGM)', tag: 'MCA' });
  if (m === 11) {
    ev.push({ date: d(y, 11, 31), title: 'GSTR-9 / 9C annual GST return', tag: 'GST' });
    ev.push({ date: d(y, 11, 31), title: 'Belated / revised ITR — last date', tag: 'Income Tax' });
  }
  return ev.map((e) => ({ ...e, date: new Date(Math.min(e.date, d(y, m, lastDay(y, m)))) }));
}

export function getUpcomingDeadlines(days = 75, from = new Date()) {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(start.getTime() + days * 86400000);
  const all = [];
  for (let i = 0; i < 4; i++) {
    const t = new Date(start.getFullYear(), start.getMonth() + i, 1);
    all.push(...eventsForMonth(t.getFullYear(), t.getMonth()));
  }
  return all
    .filter((e) => e.date >= start && e.date <= end)
    .sort((a, b) => a.date - b.date)
    .map((e) => ({ ...e, daysLeft: Math.round((e.date - start) / 86400000) }));
}

export const timeAgo = (date) => {
  if (!date || isNaN(date)) return '';
  const s = Math.max(1, Math.floor((Date.now() - date.getTime()) / 1000));
  if (s < 3600) return `${Math.floor(s / 60) || 1}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
};

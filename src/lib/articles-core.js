// Turns article files (src/content/articles/*.md) into article objects.
// Shared by the website (src/lib/articles.js) and the build script
// (scripts/prerender.mjs), so it must not use browser- or Vite-only features.

function parseFrontmatter(raw) {
  const m = raw.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  return { meta, body: m[2].trim() };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const formatDate = (iso) => {
  const [y, mo, d] = (iso || '').split('-').map(Number);
  return y && mo && d ? `${d} ${MONTHS[mo - 1]} ${y}` : iso || '';
};

// files: [{ name: 'my-article.md', raw: '...' }]
export function parseArticles(files) {
  return files
    .filter((f) => f.name.endsWith('.md') && !f.name.startsWith('_'))
    .map(({ name, raw }) => {
      const { meta, body } = parseFrontmatter(raw);
      const words = body.split(/\s+/).filter(Boolean).length;
      return {
        id: name.replace(/\.md$/, ''),
        title: meta.title || name,
        category: meta.category || 'Articles',
        date: meta.date || '',
        dateLabel: formatDate(meta.date),
        source: meta.author || 'Nikitha Knowledge Centre',
        summary: meta.summary || body.replace(/[#*_>`[\]()-]/g, '').slice(0, 160),
        readTime: `${Math.max(1, Math.round(words / 200))} min read`,
        body,
      };
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

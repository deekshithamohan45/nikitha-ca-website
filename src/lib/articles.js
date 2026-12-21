// All articles, loaded from src/content/articles/*.md at build time.
import { parseArticles } from './articles-core.js';

const raw = import.meta.glob('../content/articles/*.md', { query: '?raw', import: 'default', eager: true });

export const ARTICLES = parseArticles(
  Object.entries(raw).map(([path, text]) => ({ name: path.split('/').pop(), raw: text }))
);

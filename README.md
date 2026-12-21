# CA Nikitha M Gowda — Website

React + Vite site with Framer Motion animations, fully responsive.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Auto-updating content

- **Live updates ticker and news feed**: headlines are collected **on the server** by `scripts/fetch-news.mjs` and saved to `public/news.json`. The sources are Google News for GST, Income Tax, MCA and ICAI, plus government press releases from PIB (Ministry of Finance and CBIC). Only tax-related headlines from the last 45 days are kept, up to 15 per topic.
  - Runs automatically before every build (`prebuild`). You can also run it by hand with `npm run news`.
  - `.github/workflows/update-news.yml` re-runs it **every 4 hours** on GitHub and commits the new file. If your host auto-deploys from GitHub (Render, Netlify and Vercel do), the site updates by itself.
  - If a run fails, the previous `news.json` is kept, so the site never shows an empty feed.
  - Backup: if `news.json` is more than 12 hours old, the browser also tries to fetch live headlines through public proxies.
- **Compliance calendar**: due dates (GSTR-1/3B, TDS, PF/ESI, advance tax, ITR, ROC, …) are calculated from today's date, so the list moves forward on its own each day. Rules are in `src/lib/updates.js`.

## Adding an article (no coding needed)

Articles are plain text files in `src/content/articles/`. Each one gets its own page at `canikithagowda.com/articles/<file-name>/`, is listed on the home and Updates pages, and is added to the sitemap automatically.

1. On GitHub, open the repository → `src/content/articles` → **Add file → Create new file**.
2. Name the file with lowercase words and dashes, ending in `.md`, for example `gst-due-dates-2027.md`.
3. Open `_TEMPLATE.md` in the same folder, copy its top part (from the first `---` to the end of the example text), paste it into the new file and change it:
   - `title`, `summary` (shown on cards and in Google), `author`
   - `category`: Articles, Regulatory Updates, Tax Calendar or FAQs
   - `date`: year-month-day, for example `2027-01-15` (newest articles appear first)
4. Write the article below the second `---`. Leave a blank line between paragraphs. Start a sub-heading with `## `, a bullet with `- `, and put **bold** text between `**`.
5. Click **Commit changes**. The site rebuilds and the article is live in about 2 minutes.

## Editing content

Services, area pages, FAQs, openings and contact details are in `src/data.js`. Articles are in `src/content/articles/`.

## Contact form

By default the form opens the visitor's email app with the enquiry filled in. To have enquiries emailed to you directly, create a free key at https://web3forms.com and add it to a `.env` file:

```
VITE_WEB3FORMS_KEY=your-key-here
```

## Hosting (GitHub Pages + canikithagowda.com)

- `.github/workflows/deploy.yml` builds and publishes the site to GitHub Pages on every push, **every 4 hours** (this refreshes the news headlines), and on demand from **Actions → Deploy website → Run workflow**.
- `public/CNAME` holds the domain `canikithagowda.com`.
- DNS at the domain provider:
  - `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
  - `CNAME` record for `www` pointing to `deekshithamohan45.github.io`

To publish a change, run:

```
git add -A
git commit -m "Describe the change"
git push
```

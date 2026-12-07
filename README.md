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

## Editing content

All text (services, articles, openings, contact details) is in `src/data.js`.

## Contact form

By default the form opens the visitor's email app with the enquiry filled in. To have enquiries emailed to you directly, create a free key at https://web3forms.com and add it to a `.env` file:

```
VITE_WEB3FORMS_KEY=your-key-here
```

## Deploying (Render static site)

1. Push this folder to a GitHub repository. The news workflow runs only on GitHub.
2. In GitHub, go to **Settings → Actions → General → Workflow permissions** and choose **Read and write**, so the workflow can commit `news.json`.
3. In Render, create a **Static Site** from that repository with auto-deploy turned on. Each news commit then republishes the site.
4. Optional: to refresh immediately, go to the **Actions** tab in GitHub, open **Update news**, and click **Run workflow**.

Render settings:

- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Add a rewrite rule: `/*` → `/index.html` (so page refreshes on routes like `/services/accounting` work). Netlify uses the included `public/_redirects` file automatically.

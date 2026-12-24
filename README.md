This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:5001](http://localhost:5001) with your browser to see the result.

You can start editing the page by modifying `src/app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Search and local service pages

Use the Node version in `.nvmrc`. Production builds use `NEXT_PUBLIC_HYPER_TXT` as the public origin and `NEXT_PUBLIC_API_URL` for the CMS. Keep the canonical host, redirect in `next.config.js` and public sitemap host consistent.

```bash
npm run lint
npm test
npm run build
npm run test:smoke
npm audit
npm audit --omit=dev
```

Unit tests use fixtures. The build and production smoke suite need access to the configured CMS. The suite starts a temporary server, checks the sitemap and rendered metadata, visits brand and category URLs and articles, and samples locality pages. It does not submit service requests or reviews.

For a complete local crawl after building, set `SEO_FULL=1` for the production suite. This makes sequential read requests for every sitemap page, checks for duplicate titles and descriptions, and may take several minutes. In PowerShell, use the following commands.

```powershell
$env:SEO_FULL = "1"
try { npm.cmd run test:smoke } finally { Remove-Item Env:SEO_FULL }
```

### Publishing content

- Keep business details in `src/app/lib/seo.mjs` consistent with the public phone, WhatsApp number, maps link and verified business profile. Use only a public address and profiles controlled by the business.
- Supply a distinct title, description and page heading for each service. Use local details such as actual coverage, service constraints and real examples of completed repairs. Consolidate pages that offer the same information and redirect retired URLs.
- Article links and sitemap entries use `blogPath`. The article ID is required. Requests for an outdated slug with a valid ID redirect to the current article. Use the CMS edit date for actual content changes.
- Publish real customer reviews with permission. Reviews are visible on the site. The business is not marked up as a product to obtain star snippets.
- The sitemap regenerates hourly. The home page, blog index and reviews refresh every five minutes. Check the deployed sitemap after changes to the CMS.

### After a release

1. Check the production sitemap and robots file, then submit the sitemap in Google Search Console and Bing Webmaster Tools. Inspect a brand, category, locality and article using URL Inspection.
2. Check public pages in the Schema Markup Validator and Google's Rich Results Test. Some schema types have no Google rich result.
3. Verify the business address, service areas, hours and phone in Google Business Profile. Keep public directory listings consistent. Only request genuine reviews and editorial links.
4. Check GA4 DebugView for `contact_click` with a method of phone, email or whatsapp, `generate_lead` after a successful service form submission, and `web_vital` with metric_name, metric_value and metric_rating. Configure the lead key event and custom dimensions in the property. Test with a staging property when possible.
5. Compare indexed pages, clicks, impressions, queries and leads by page type after deployment. Use field data for LCP, INP and CLS. Local HTML response size alone does not measure user experience.

### Google AI search visibility

The English and Tamil repair guides share a cost checklist and do not publish rates. Update them together in `src/app/lib/guides.mjs`. The location answers use the service routes supplied by the CMS. Publish a fee, repair timeline, warranty, technician biography, job story, photo or customer video only after checking the source and any required permission.

Use [Search Console’s Generative AI performance report](https://support.google.com/webmasters/answer/16984139?hl=en) when available. Export the Pages table for two equal periods with the same filters. Keep the files outside the repository. The comparison script accepts English CSV headers for the page URL, clicks and impressions.

```powershell
./scripts/Compare-SearchVisibility.ps1 -Previous "$HOME/Downloads/previous/Pages.csv" -Current "$HOME/Downloads/current/Pages.csv"
./tests/SearchVisibility.Tests.ps1
```

Review pages with declining impressions or clicks alongside their indexing status and actual enquiries. A missing row does not establish zero impressions. The script leaves changes blank for unmatched rows. Use report totals for site-wide visibility because page impressions may overlap. The local crawl checks eligibility signals only. It cannot establish indexing, AI citations or ranking.

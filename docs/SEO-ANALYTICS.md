# Portfolio search and measurement

Baseline verified 2026-12-06. The public site is served by Netlify; the repository uses npm and Astro 5.16.6 with a static build. Netlify reports `master@cbd4221` as Published.

## What is live and what is local

| Area | Evidence |
|---|---|
| Production URLs | Spanish `/` and English `/en/` return 200. HTTP and `www` redirect to the HTTPS apex. A missing path returns 404. |
| Sitemap | `robots.txt` declares `/sitemap.xml`. That file and the generated `/sitemap-index.xml` → `/sitemap-0.xml` resolve and enumerate the same two URLs. Preserve the advertised URL until submission history is checked. |
| Deployment alias | Both routes also return 200 at `alejandro-esteve.netlify.app`. Check canonical targets in production before considering redirect rules. |
| International SEO | Feature branch: both languages are accessible directly, with reciprocal `es`, `en`, and `x-default` tags. The language controls are ordinary links. |
| Structured data | Feature branch: a shared `Person` and `WebSite`, plus a localized `ProfilePage` on each route. External validators and search eligibility are pending. |
| Browser baseline | Production Spanish Lighthouse: accessibility 98, best practices 100, SEO 100. Local Spanish/English after heading and accessible-name fixes: 100 in those three categories. This run did not measure performance or field Core Web Vitals. |
| RepBuzz | Both public RepBuzz URLs returned 200. No configuration or code was touched. Private analytics and hosting controls have not been inspected. |

## Provider access and privacy

- [Search Console portfolio](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Falejandro-esteve.com%2F): the URL prefix `https://alejandro-esteve.com/` was verified automatically with the existing domain-provider verification; no DNS was changed. On 2026-12-06, `/sitemap.xml` was submitted and read successfully, with 2 pages discovered. The prefix indexing report was still processing before submission; discovery does not prove indexation. The separate domain property showed 1 indexed page, 7 not indexed, no Core Web Vitals data, and no manual actions or security issues. Those are domain-wide observations, not portfolio metrics. The `www` prefix was not changed.
- [Bing Webmaster Tools](https://www.bing.com/webmasters/): sign-in required. Check current properties before importing only the portfolio scope.
- [Google Analytics](https://analytics.google.com/) and [Tag Manager](https://tagmanager.google.com/): the signed-in account displayed onboarding in Analytics and no accessible containers in Tag Manager. This does not exclude properties or containers owned by another account. No tracker or new container is installed. Keep collection off until the owner approves the privacy notice and consent design. Test no tracking before acceptance or after withdrawal; do not capture personal data or raw outbound URLs. Avoid duplicate automatic events and cross-site identity.
- [Netlify](https://app.netlify.com/projects/alejandro-esteve/overview): confirmed repository root, `npm run build`, `dist`, and Node.js 20.x. Netlify flags Node.js 20 as end-of-life; evaluate a supported version independently before changing the deploy environment. The team dashboard showed Free Legacy, 0 KB of 100 GB transfer and 0 of 300 build minutes at inspection, and offered to add a payment method. No settings were changed; verify plan and usage again after deployment.

## Working keyword map

URL Inspection on 2026-12-06 reported `/en/` indexed and `/` excluded as “Page with redirect” (last crawl 2026-12-03, smartphone crawler). Production `/` responds HTTP 200 and declares itself canonical, but its HTML still contains the client-side language redirect. The feature branch removes that behavior. After deployment, test the live Spanish URL before requesting reindexing; verify the result independently.

These are candidates, not reported search volume or ranking metrics.

| Term | Language | Intent | Relevance / evidence | Page | Priority and action |
|---|---|---|---|---|---|
| Alejandro Esteve Maza | ES / EN | Find person | Full name is published; public search surfaced the portfolio and a matching LinkedIn result | `/`, `/en/` | P0: keep the name consistent; measure branded impressions per locale in Search Console |
| Alejandro Esteve | ES / EN | Find person, ambiguous | Public results contain multiple people with this name | `/`, `/en/` | P0: favor the full name and verified profile links |
| Alejandro Esteve desarrollador | ES | Verify technical background | Published mobile projects and developer technologies | `/` | P1: compare with Search Console queries before changing copy |
| Alejandro Esteve software developer | EN | Verify technical background | English portfolio and published mobile projects | `/en/` | P1: test alongside existing AI/project-management positioning; do not change the professional title without approval |
| RepBuzz workout timer | EN | Find project | Existing native workout timer and official project link | `/en/#projects` | P2: consider a case study only if the owner approves |

Validate candidates with Search Console, Bing and Trends once available; distinguish relative interest from absolute volume. Check already-published backlinks before asking for any profile edits.

## Checks and follow-up

Run `npm run build` and `node scripts/check-localized-pages.mjs`. Check both URLs and the sitemap after any deployment. For reproducible audits, use the same tool, route, viewport, device profile and network conditions before and after each change. Keep lab and real-user metrics separate.

- **30 days:** Confirm index and canonical status of both URLs; take the first per-locale baseline for impressions, clicks, CTR, positions, countries and devices. Record unavailable metrics as unavailable, not zero.
- **60 days:** Compare branded and professional queries, page traffic and performance; if consented measurement is live, compare acquisition and contact, CV, profile and project clicks. A click is not a job opportunity.
- **90 days:** Compare trends over equivalent periods; prioritize content or accessibility changes supported by evidence and review observed opportunities separately. Keep RepBuzz analytics out of portfolio reporting.

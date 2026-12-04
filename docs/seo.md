# SEO and site verification

## Contents

- [Metadata model](#metadata-model)
- [Public URL checks](#public-url-checks)
- [Search Console](#search-console)
- [Bing Webmaster Tools](#bing-webmaster-tools)
- [Operational notes](#operational-notes)

## Metadata model

| Location | Purpose |
| --- | --- |
| HTML title and description | Identify the site as a responsive fashion-agency layout study |
| Canonical and OG URL | Point to the same trailing-slash Pages homepage |
| Open Graph and X fields | Present Blogora's own PNG banner with alternative text |
| JSON-LD | Link a maintainer Person to the WebPage and describe the WebSite |
| Sitemap | List the single indexable homepage |
| robots.txt | Document crawl intent and link the sitemap |
| humans.txt | Identify maintainer, previous alias, and visual provenance |
| 404 | Return visitors to the homepage and mark the error document noindex |

Use the maintainer identity exactly as it appears in official profile sources. The data graph does not register agency copy as posts or assign it authorship. A repo-scoped `/Blogora/robots.txt` is not the host-root crawler policy. Crawlers use the root `/robots.txt` on `brajesh31-dev.github.io`. Avoid altering the unrelated root site to publish Blogora.

## Public URL checks

Confirm HTTP 200 for the homepage, sitemap and social PNG over HTTPS. Read view-source to verify absolute URLs, fetch the social image to confirm it is an actual PNG, and parse JSON-LD and XML. Confirm an arbitrary missing route returns HTTP 404. Compare request bytes against the latest build. Do not submit placeholders while the site returns 404.

## Search Console

1. Sign in using the authorized owner account.
2. Add the URL-prefix property `https://brajesh31-dev.github.io/Blogora/`. A GitHub-hosted project owner generally does not control DNS for the shared parent.
3. Follow the verification method offered for that property. A verification HTML file or HTML meta tag may require adding the specific file or tag to the build allowlist. Keep the provided filename and contents intact, and verify its public path.
4. Open Sitemaps and submit the hosted `sitemap.xml`. Check retrieval status and any report for invalid entries.
5. Use URL Inspection on the homepage, then run a live test before requesting indexing.
6. Compare the selected canonical with the project canonical after processing. Treat the report as evidence of crawler observations, not a guarantee of ranking.

## Bing Webmaster Tools

1. Use the authorized Bing account and add the project URL or import the verified property if available.
2. Follow the service's verification options. For an XML verification file or meta tag, publish the exact supplied artifact through the Pages artifact rather than committing a guessed value.
3. Submit the absolute sitemap URL in the property.
4. Inspect the homepage URL and review crawl, canonical and index diagnostics. If the fetch reports HTML for the XML sitemap, inspect the Pages revision and actual response.

## Operational notes

After changes to the deployment path, update canonical, Open Graph, JSON-LD, 404, robots and sitemap together. Public indexing and social caches can lag deployments. Use account dashboards and HTTP evidence to distinguish a stale display from a configuration issue.

Sources: [Google sitemap instructions](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Google site verification](https://support.google.com/webmasters/answer/9008080), [Bing Webmaster Tools](https://www.bing.com/webmasters/).

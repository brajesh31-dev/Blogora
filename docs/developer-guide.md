# Developer and maintenance guide

## Everyday workflow

1. Open the static source with [installation instructions](../INSTALLATION.md).
2. Record the current SHA and baseline captures outside the checkout.
3. Locate the element in the [source guide](source-code-guide.md).
4. Make the smallest change and run [validation](testing.md).
5. Confirm that adjacent widths and source-order behavior still work.
6. Document actual changes and commit one file per commit for this enhancement.
7. Verify publication separately using the [deployment runbook](deployment.md).

```mermaid
flowchart LR
    Read["Identify source owner"] --> Snapshot["Capture baseline"]
    Snapshot --> Edit["Make focused edit"]
    Edit --> Test["Validate site and compare"]
    Test --> Changelog["Update docs and changelog"]
    Changelog --> Review["Review exact diff"]
```

## Configuration

There is no `.env` file or runtime configuration. Canonical deployment URLs in HTML, robots and sitemap must agree. The Pages workflow uses `PAGES_HOSTING_CONFIRMED` for hosting clearance. The stable release workflow uses `PUBLICATION_RIGHTS_CONFIRMED` for separate archive and CDN redistribution clearance.

| Change | Update together |
| --- | --- |
| Project URL | Canonical, sitemap, robots, Open Graph, JSON-LD and verification script |
| Relative asset name | HTML reference, explicit package path where needed, attribution, release documentation |
| Heading selector | HTML, SCSS, CSS and source map when mappings move |
| Automated check | Workflow usage, local command and written coverage |

Before enabling publication, read [the rights notice](../NOTICE.md). For blank pages, broken assets or workflow failures, use [troubleshooting](../TROUBLESHOOTING.md).

![Blogora — responsive HTML and CSS](assets/banner.svg)

# Blogora

[![CI workflow](https://github.com/brajesh31-dev/Blogora/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/Blogora/actions/workflows/ci.yml)
[![Pages workflow](https://github.com/brajesh31-dev/Blogora/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/Blogora/actions/workflows/deploy-pages.yml)
[![Latest release](https://img.shields.io/github/v/release/brajesh31-dev/Blogora)](https://github.com/brajesh31-dev/Blogora/releases/latest)

Blogora is the repository name for a responsive fashion-agency layout study. The supplied page displays the Fashionwerk masthead, fashion photography, a service list, and an agency introduction. Brajesh Kumar maintains Blogora. The Fashionwerk artwork and template material have distinct provenance. See [NOTICE.md](NOTICE.md).

[🌐 View the hosted page](https://brajesh31-dev.github.io/Blogora/) · [📚 Documentation](docs/README.md) · [♿ Accessibility](ACCESSIBILITY.md) · [⚖️ Asset scope](NOTICE.md)

![Original layout schematic: at narrow widths the photo stacks above text; at wide widths the services photo moves right](assets/layout-study.svg)

The diagram shows the layout mechanics without reusing the supplied artwork. Follow the live link above to inspect the original page.

## Contents

- [What the site does](#what-the-site-does)
- [Run it locally](#run-it-locally)
- [Architecture and stack](#architecture-and-stack)
- [Content and layout](#content-and-layout)
- [Responsive design](#responsive-design)
- [Customize the source](#customize-the-source)
- [Accessibility, performance and privacy](#accessibility-performance-and-privacy)
- [Search metadata](#search-metadata)
- [Validation](#validation)
- [Deployment and automation](#deployment-and-automation)
- [Release and CDN](#release-and-cdn)
- [Troubleshooting](#troubleshooting)
- [Maintenance and licensing](#maintenance-and-licensing)

## What the site does

The layout demonstrates how the same content can read naturally in a narrow vertical stack and become an editorial composition on wider screens. The browser renders the page directly from HTML and authored CSS. There are no article routes, feed, forms, user accounts, application JavaScript, content management system, or persistent app state.

The original page is hosted at the [Blogora GitHub Pages URL](https://brajesh31-dev.github.io/Blogora/). The site's `revision.txt` identifies the published commit.

### Problem and objectives

A static exercise can be easy to open and difficult to maintain if its origin, CSS source, responsive behavior and deployment path are undocumented. Blogora records dependencies, preserves the established composition, identifies the current maintainer, and makes it possible to test that the files served by a host come from an expected commit.

The repository supports maintenance of the existing exercise, review of section and stylesheet behavior, local preview at the Pages subpath, and validated packaging. A future publishing system would have its own content model, administration and data-retention requirements. See the [academic report](docs/project-report.md) for the methodology and [roadmap](ROADMAP.md) for outstanding work.

## Run it locally

Open [index.html](index.html) directly to inspect the page without installing anything. For a local HTTP origin, start a static server in the repository and visit the origin it prints. Follow [installation](INSTALLATION.md) for Windows, macOS and Linux checks and for testing the GitHub Pages subpath.

### Quick preview on Windows

```powershell
Start-Process (Resolve-Path index.html)
```

The address is a file URL. Check the masthead, the two photos, and the portrait and copy arrangement when resizing. The footer contains the public maintainer links. Unlike a file preview, a local HTTP origin can show how path encodings and MIME types interact with the static host.

### Configuration

The runtime needs no environment variables, authentication token or configuration file. The deployment workflow checks `PAGES_HOSTING_CONFIRMED`. The release workflow checks `PUBLICATION_RIGHTS_CONFIRMED` for separate asset redistribution. See the [asset scope](NOTICE.md). The browser development script optionally reads the axe-core script location for the two automated accessibility samples.

## Architecture and stack

```mermaid
flowchart LR
    SCSS["style.scss"] --> CSS["style.css"]
    HTML["index.html"] --> CSS
    HTML --> Images["Local SVG and WebP"]
    CSS --> Layout["Browser layout"]
    HTML --> Metadata["HTML metadata and JSON-LD"]
    HTML --> Layout
    Images --> Layout
```

| Path | Role | Used by the browser |
| --- | --- | --- |
| [index.html](index.html) | Head metadata, three original sections and maintainer footer | Yes |
| [style.scss](style.scss) | Editable nested styling rules | As source-map source |
| [style.css](style.css) | Compiled stylesheet linked by the HTML | Yes |
| [style.css.map](style.css.map) | Maps CSS positions to SCSS | Developer tools |
| [assets](assets) | Blogora icon and preview artwork | Icon and social preview |
| [scripts](scripts) | Packaging, browser validation, CDN validation and README updater | No |
| [docs](docs) | Engineering, operations and academic guides | No |

## Content and layout

The first section is a wordmark above a two-label line. The next pairs the primary fashion image with a headline, descriptive copy, and four numbered services. The last pairs a second image with a vertical label and agency introduction. The browser follows source order even where the desktop stylesheet reverses a flex row.

Edit the service copy in each `.service` block. Each block has two paragraphs for the number and label. The interleaved `hr` elements provide separators. Check the longest label at 320px before shipping text changes. The sections and their current selectors are documented in the [source guide](docs/source-code-guide.md).

| Section | Visible content | Navigation behavior |
| --- | --- | --- |
| Masthead | Fashionwerk wordmark and two labels | No interactive controls |
| Main feature | Portrait, H1, copy, four numbered service labels | Services are text |
| About | Portrait, vertical section label and H2 | No interactive controls |
| Footer | Maintainer credit and profile references | Tab and Enter open links |

## Responsive design

| Viewport | Primary content flow | Agency introduction |
| --- | --- | --- |
| Below 900px | Stacked image and copy | Stacked image and text block |
| 900px and wider | Reversed row with image visually on the right | Row with image on the left and vertical label toward the outside |

The layout uses flexbox, square image boxes, `object-fit: cover`, system sans-serif headings and monospace copy. Desktop raises heading sizes and expands the main padding and gaps. No JavaScript observes viewport size. See the [responsive review protocol](docs/responsive-design.md#review-protocol-for-a-layout-change) for the breakpoint, overflow measurements and browser comparison.

Local browser captures were recorded at 320, 375, 425, 768, 899, 900, 1024, 1440 and 1920 CSS pixels. The initial complete main-content captures matched at all nine widths. Post-push CI found horizontal overflow at 320px on Ubuntu Chrome. The narrow heading wrap resolved it and changed the local 320px capture. The other eight captures still match. The added footer is outside the original main content.

### Typography and palette

The system sans-serif stack controls headings and larger labels. The descriptive paragraphs and masthead labels use monospace. Copy can have an opacity of 0.8 or 0.6 depending on its section. The original styling is largely monochrome. Blogora's repository graphics use a dark background and warm yellow accent, separate from the original content treatment.

### Browser support evidence

| Feature | Verify when changing it |
| --- | --- |
| Flex direction | Measure 899px and 900px exactly |
| Sideways writing mode | Inspect label orientation in each supported browser |
| Square art and cover crop | Check image edges at 320px and wide desktop |
| System type stack | Check text wrapping across operating systems |

The repository tested Chromium. Firefox, Safari, forced colors, and real-device zoom require separate verification. See [accessibility](ACCESSIBILITY.md).

## Customize the source

### Service copy

1. Find the service block in `index.html`.
2. Change the visible label while retaining the number and separators.
3. Run viewport validation. Inspect line wraps because a layout can fit even if long text becomes hard to scan.
4. Recheck the about section as a shared styling regression control.

### CSS and source map

Find the exact section-scoped rule in `style.scss` and decide whether the change affects narrow widths, desktop overrides, or both. Keep the compiled CSS and source map aligned. In developer tools, confirm that the matching declaration is active at the desired viewport. The browser reads the compiled stylesheet.

### Image treatment

Trace rights and provenance before copying or replacing media. Preserve the existing aspect and crop behavior where the layout depends on it. Identify whether replacement artwork is informative in context and give it a concise alternate description if needed. Review the new crop at both ends of the viewport matrix.

## Accessibility, performance and privacy

The page has one primary heading, one secondary heading, a main landmark and a footer. Keyboard navigation reaches the footer links in source order. The portrait beside the services has alternate text. The remaining empty image alternative should be reviewed when its role or artwork changes. See the [accessibility guide](ACCESSIBILITY.md) for keyboard, zoom and screen-reader checks.

The document uses bundled images and system fonts. There are no remote fonts, analytics scripts, forms, or application cookies. GitHub Pages and external profile destinations have separate request and privacy handling. See [privacy](PRIVACY.md) and [performance](docs/performance.md).

## Search metadata

The homepage, Open Graph URL, and sitemap target the same GitHub Pages address. Person, WebSite and WebPage records distinguish the maintainer from the exercise content. Both `brajesh31` and `brajesh31-dev` identify Brajesh Kumar. Footer and structured profile links are sourced from the public profile README. The sitemap has one entry. The [SEO guide](docs/seo.md) covers verification and submission after publication.

## Validation

Run the following in PowerShell 7 from the project root.

```powershell
pwsh -File scripts/site.ps1
npm ci --ignore-scripts
npm run check
npm audit
node scripts/browser-check.mjs "<Chrome executable>" "<absolute file or HTTP URL>"
```

The site check validates asset paths, heading shape, structured-data parsing, canonical and sitemap consistency, and relative Markdown paths. The npm check parses the HTML, CSS, Mermaid diagrams and workflow YAML and checks local heading links. Browser validation tests actual image decoding, viewport width, document overflow and the CSS direction change. CI runs axe at 375px and 1440px. See [testing](docs/testing.md) for coverage and manual gaps.

## Deployment and automation

[Deploy Pages](.github/workflows/deploy-pages.yml) builds a site-only directory and uploads it to GitHub Pages. It checks the public revision marker against the deployed SHA. [CI](.github/workflows/ci.yml) runs the static and browser checks. [README refresh](.github/workflows/readme-update.yml) reads repository facts at 09:00 and 21:00 IST, with manual dispatch available.

<!-- repo-status:start -->
| Source | Latest recorded value |
| --- | --- |
| GitHub stars | 0 |
| GitHub forks | 0 |
| Technical documents | 17 |
| CI | [success](https://github.com/brajesh31-dev/Blogora/actions/runs/47445377663) |
| Pages | [success](https://github.com/brajesh31-dev/Blogora/actions/runs/47445377683) |
| Stable release | No stable release |
| CDN | No completed runs |
<!-- repo-status:end -->

Review [deployment](docs/deployment.md) and [automation](docs/automation.md) before enabling GitHub Actions publication.

| Layer | Verification |
| --- | --- |
| Source in Git | Clean working tree and reviewed commit |
| Packaged website | Explicit file allowlist and browser tests |
| Pages endpoint | HTTP responses, expected revision marker, working nested 404 |
| Stable release | Tagged commit with matching CI, Pages and checksum evidence |
| CDN | Exact tag, media type and matching Git object bytes |

## Release and CDN

The first intended stable release is `v1.0.0`. After the tag points to a commit that passed CI and deployed successfully, the release workflow checks the public revision and compares tagged asset bytes with the CDN. The release uses GitHub source archives and adds a website ZIP and SHA-256 manifest. Read the [release runbook](docs/releases.md) and [CDN guide](CDN.md).

A pinned stylesheet reference after verification would be:

```html
<link rel="stylesheet"
      href="https://cdn.jsdelivr.net/gh/brajesh31-dev/Blogora@v1.0.0/style.css">
```

The page itself keeps a relative stylesheet. The public CDN probe returned HTTP 404 during the local audit.

### Verify a downloaded website archive

Open a clean directory and download the website ZIP and `SHA256SUMS` from the same release. Verify the checksum before extracting. On Windows use `Get-FileHash -Algorithm SHA256 <zip>` and compare with the manifest. Test the extracted index as an independent site and confirm `revision.txt` agrees with the release tag.

## Troubleshooting

| Symptom | First check |
| --- | --- |
| Unstyled page | Confirm the same directory contains `index.html` and `style.css` |
| Missing image | Compare the full name, case, spaces and parentheses against the HTML |
| Styles fail only on Pages | Look for root-relative asset paths that omit `/Blogora/` |
| Unexpected order at desktop | Confirm the CSS viewport is at least 900 pixels |
| Wrong build live | Compare the public `revision.txt` with the intended commit |
| CDN returns 404 | Confirm the tag is public and contains the exact asset path |

More cases are covered in [TROUBLESHOOTING.md](TROUBLESHOOTING.md) and [FAQ.md](FAQ.md).

## Maintenance and licensing

Brajesh Kumar works on AI and full-stack engineering and maintains this repository. Contact details are published on his [portfolio](https://brajesh31.com/). His professional profiles are linked from his [GitHub profile README](https://github.com/brajesh31-dev/brajesh31-dev).

See [contribution guidance](CONTRIBUTING.md), [security reporting](SECURITY.md), and the [maintenance handoff](PROJECT_HANDOFF.md). MIT applies to independently owned contributions as explained in [NOTICE.md](NOTICE.md). The [license text](LICENSE) is provided in full.

### Known limitations

- The inherited demonstration contains no article reader, authoring interface, internal menu or backend.
- The browser matrix covers Chrome and documents checks still needed for other browser and assistive technology combinations.
- Availability of Pages, released assets and pinned CDN content needs confirmation from the remote endpoint.
- The public repository and Pages hosting are authorized. Release archives and CDN redistribution require separate clearance.

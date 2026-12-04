# Academic project report

## Abstract

Blogora preserves a static, responsive agency layout and adds reproducible verification and publication tooling. The exercise demonstrates HTML structure, CSS media queries, image treatment and source order across viewports. Infrastructure changes improve traceability without introducing a browser application dependency.

## Problem and objectives

A layout delivered as loose files is difficult to review, reproduce or publish consistently. The project objective was to document the inherited implementation, add minimal metadata and accessibility improvements, and prepare a verifiable publication process. The project does not model articles or support content administration.

## Methodology

The original seven files were copied and hashed. A baseline was captured in Chrome before source edits. Assets were traced using matching upstream identifiers. The source was inspected for layout, content and privacy behavior. Repository additions were then checked locally against actual assets, metadata, browser widths and packaging rules.

## Implementation

| Topic | Evidence |
| --- | --- |
| Architecture | HTML, CSS, SCSS, SVG and WebP separated by responsibility |
| Responsive design | One 900px media query and native Flexbox |
| Content | Masthead, service introduction and agency section |
| Accessibility | Main and footer landmarks, H1/H2 correction and alternatives |
| SEO | Canonical, metadata graph, sitemap and social preview |
| Testing | Local path and XML parsing checks, exact Chrome viewports |
| Deployment | Explicit Pages artifact plus revision marker |
| Release and CDN | Stable tags, website archive checksum and tagged byte comparison |

## Results and scope

Chrome loaded all three images without horizontal overflow at nine widths. Comparisons use the same browser and viewport metrics. For full evidence qualifications see [testing](testing.md). The original content remains visible. New material includes documentation, metadata, footer, operations workflows and repository configuration.

## Limitations and future work

Independent Safari, Firefox and assistive-technology testing would extend browser evidence. Public GitHub and CDN acceptance remains subject to licensing and authenticated access. A CMS would require a separate project scope. See [roadmap](../ROADMAP.md).

## Conclusion

The exercise demonstrates that a simple frontend can be preserved while its delivery becomes verifiable. A release needs separate platform evidence and redistribution clearance alongside successful local tests.

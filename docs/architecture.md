# Architecture and system design

## Contents

- [Boundaries](#boundaries)
- [Browser rendering](#browser-rendering)
- [Operational architecture](#operational-architecture)
- [Design constraints](#design-constraints)

## Boundaries

| Layer | Inputs | Outputs |
| --- | --- | --- |
| Static host | Packaged files | HTTPS request responses |
| Document | HTML, metadata and image references | DOM, landmarks and resource requests |
| Styles | Compiled CSS | Computed values and flex layouts |
| Media | One wordmark SVG and two WebPs | Scaled artwork and photographs |
| Validation | Source snapshot and browser viewport | Path, metadata and layout evidence |
| Distribution | Git tag and verified deployment | GitHub release and candidate CDN paths |

The initial runtime comprises a single document with no JavaScript application logic. The JSON-LD script contributes metadata and does not execute a UI workflow.

## Browser rendering

![Browser architecture from HTML through CSS and images to rendered layout](architecture.svg)

```mermaid
flowchart TD
    Request["Open index.html"] --> DOM["Parse HTML and resolve relative paths"]
    DOM --> CSS["Fetch and parse style.css"]
    DOM --> Assets["Decode SVG and WebP"]
    CSS --> Layout["Apply viewport and cascade"]
    Assets --> Layout
    Layout --> Paint["Paint static page"]
    Paint --> Footer["Follow an optional external footer link"]
```

The CSS source map is for developer tooling and is not needed for browser layout. The stylesheet uses local system font choices. CSS and media paths remain relative so the page works at a filesystem path or a Pages subpath. The absolute canonical URL and custom 404 home URL deliberately follow the project deployment path.

## Operational architecture

A source commit can run validation, build an explicit Pages artifact and deploy via GitHub Actions. The revision marker gives a way to connect a public response with the source. The archive and CDN use an immutable release tag. Read [deployment](deployment.md), [release lifecycle](releases.md) and [CDN](cdn.md) for the different verification points.

## Design constraints

Preserve the styling, section hierarchy and original artwork during repository infrastructure work. Moving from the current page to a CMS would require decisions about content modeling, routing, security, data retention and visual changes beyond this scope. The actual deliverable remains a single static responsive page.

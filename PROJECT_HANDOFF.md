# Project handoff

## Current workspace

Blogora contains a static agency layout with three original sections, one compiled stylesheet and a Sass source file. The added maintainer footer sits after the main landmark. Search metadata identifies the repository and maintainer. The previous visual marker remains embedded in the original SVG as provenance.

## Evidence

The seven input files were backed up before modifying the page. The separate sibling baseline directory contains a SHA-256 inventory and Chrome screenshots. The DevTools-based captures use nine exact viewport widths. Latest local checks cover images, layout direction, overflow and byte equality of the first 1,000 CSS pixels. See [testing](docs/testing.md).

## Where to work

| Work | Entry point |
| --- | --- |
| Edit local markup | [Source guide](docs/source-code-guide.md) |
| Check display and assets | [Testing guide](docs/testing.md) |
| Review publication rights | [Notice](NOTICE.md) |
| Operate Pages | [Deployment guide](docs/deployment.md) |
| Publish a stable version | [Release runbook](docs/releases.md) |
| Triage reports | [Support](SUPPORT.md) |

## Publication handoff

Local Git credentials provide access for the public repository and GitHub Pages, which use separate publication settings from releases. Verify the exact deployed SHA through the site's revision marker. Archive and CDN distribution require independent clearance before a stable release. Keep screenshots that show template assets private until their redistribution terms are documented.

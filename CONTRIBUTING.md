# Contributing

## Set up

Follow [installation](INSTALLATION.md). Read [NOTICE.md](NOTICE.md) before uploading page screenshots, template material or archives. Find CSS ownership in the [source guide](docs/source-code-guide.md).

## Make a focused change

Preserve the original three sections, paths, breakpoint and visible styling except where correcting an observed defect. Use the existing selectors and preserve the matching SCSS, compiled CSS and source map. Explain behavior demonstrated by the project and keep relative links portable.

| Example | Implementation | Verification |
| --- | --- | --- |
| Correct service copy | Edit one service paragraph in the homepage | Check wrapping at 320px and desktop |
| Add an image description | Use concise context-based alternate text | Compare accessible name and visible image |
| Correct a selector | Change the matching SCSS and compiled CSS | Test computed styles below and above 900px |
| Update an Action | Pin the published commit and retain required permissions | Review runner logs for that job |

## Validate and submit

Run [the documented checks](docs/testing.md). Compare same-browser captures for visible changes, and use keyboard verification when editing links. Follow the documentation links and render any changed Mermaid diagram. Use conventional commit messages and keep one changed file per commit for this enhancement. Explain evidence, source assets and impacted workflows in reviews. Route security reports privately using [SECURITY.md](SECURITY.md).

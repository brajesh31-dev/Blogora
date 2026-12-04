# Performance and asset delivery

## Request inventory

The browser requests the homepage, compiled stylesheet and three page images. A normal navigation may also request the SVG favicon. The social preview is referenced by metadata for platforms that render link cards. The CSS source map may be requested by developer tools. No requests for application scripts, web fonts or analytics are declared by the page.

## Measurement

1. Open Network and disable cache for a first-visit sample.
2. Reload and check stylesheet and images for success.
3. Record transfer sizes, content types and predicted paint delays.
4. Repeat with cache enabled to understand repeat visits.
5. Simulate a mobile connection and compare handling of the hero WebP.
6. Record viewport, browser version and whether testing used local files or public Pages.

A local screenshot can validate layout but does not measure real network time, image cache performance or Core Web Vitals. Avoid documenting budget scores or metrics that were not collected.

## Changes

Keep the primary photo available to the initial render. If modifying imagery with permission, preserve the desired cover crop. Add explicit size hints only after checking that aspect and geometry remain consistent. Compare new and prior network waterfalls and exact viewport screenshots before shipping changes. Use [testing](testing.md) for browser checks.

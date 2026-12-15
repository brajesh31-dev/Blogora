# Responsive design

## Breakpoint workflow

```mermaid
flowchart TD
    Viewport["Evaluate CSS viewport"] --> Threshold{"At least 900 CSS pixels?"}
    Threshold -->|No| Column["Stack image and copy"]
    Threshold -->|Yes| Row["Apply desktop flex directions"]
    Column --> Crop["Scale and crop images"]
    Row --> Crop
```

| Element | Narrow | At and above 900px |
| --- | --- | --- |
| Main | 1.5rem inset with 4rem top padding | 4rem padding and section gaps |
| Services section | Vertical flex, image before copy | Row reversed, image visually to the right |
| About section | Vertical layout with adjacent rotated label | Row, image at roughly one quarter before text |
| Typography | Base headline sizes of 2.7em and 3em | Headline sizes of 5em and 6em |
| Photos | Square aspect frames with cover cropping | Same crop behavior in side-by-side columns |

Intrinsic content size, gap, available width and flex shrinking determine actual computed columns. The stylesheet uses a sideways writing mode for the label and resets body copy to its normal writing mode. CSS viewport measurement and device pixels differ on high-DPI devices. Use Chrome's reported `innerWidth` for comparisons.

At widths up to 375px, the about heading can wrap inside words when a platform's font metrics would otherwise exceed the available width. CI caught a 14px horizontal overflow at 320px on Ubuntu Chrome. The fallback is scoped to that heading, and the 900px layout transition is unchanged.

## Verification matrix

| Widths | Purpose |
| --- | --- |
| 320, 375, 425 | Narrow reflow and long labels |
| 768 | Stacked tablet-sized view |
| 899, 900 | Both sides of the exact layout boundary |
| 1024, 1440, 1920 | First wide layouts and larger display composition |

Build the package and run [browser validation](testing.md) using a pinned Chrome version for pixel comparison. Browser zoom, system font metrics and browser implementation can change line wrapping. Test Safari and Firefox separately when changing the writing mode or flex behavior.

## Review protocol for a layout change

Start with a side-by-side review of **899px** and **900px**. At 899px, verify that the image precedes the copy and that the text does not run underneath the photo. At 900px, confirm that the service image moves to the right but the about image remains to the left. A change that removes the visible spacer can look harmless at 1440px yet squeeze the first row immediately above the breakpoint.

1. Serve the project through a local static origin at its GitHub Pages subpath. Use [installation](../INSTALLATION.md) for the host setup.
2. At 320px and 375px, look for horizontal scrolling after both photos load. Check the about heading with the system default font and the longest service label. A cropped photo frame is intentional; missing words or clipped links are not.
3. Check the masthead, services, and about section in source order with CSS disabled. Then re-enable CSS and use Tab to verify that footer links remain in a predictable focus sequence. Visual flex reversal should not be used to explain a keyboard focus jump.
4. Compare the final layout with the prior commit at the same browser, zoom and width. Record which screenshots or measurements differ. A pixel comparison across different toolchains can produce text differences that are not regressions; distinguish those from overflow or lost content.
5. When a patch includes `style.scss`, inspect matching compiled CSS and source map. A local SCSS-only edit is not visible to a reader until the linked stylesheet is updated.

### Measure overflow without mixing pixel units

In DevTools, compare `document.documentElement.scrollWidth` with `document.documentElement.clientWidth` after images load. Report the CSS viewport width, zoom, browser/version, region and the exact relationship, for example “320px viewport, page is 14px wider.” A high-DPI screenshot has a different bitmap width, so use the CSS viewport measurement to identify the breakpoint.

### Separate layout evidence from asset redistribution

The [layout schematic](../assets/layout-study.svg) is an original geometry illustration; it does not include the supplied photographs or wordmark. Compare the [existing hosted page](https://brajesh31-dev.github.io/Blogora/) for the actual composition. If collecting or distributing new captures, check the [asset and license scope](../NOTICE.md) first. A successful browser test does not grant a right to redistribute a screenshot.

## Design decisions

Spacing and type size are defined in the existing global and section selectors. The grayscale artwork and browser-default text backgrounds are core to the exercise. The new Blogora branding colors are used in the repository assets. Maintain separation to avoid changing the original palette in ordinary repository updates.

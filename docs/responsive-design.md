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

## Design decisions

Spacing and type size are defined in the existing global and section selectors. The grayscale artwork and browser-default text backgrounds are core to the exercise. The new Blogora branding colors are used in the repository assets. Maintain separation to avoid changing the original palette in ordinary repository updates.

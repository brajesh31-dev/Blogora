# Source code guide

## Contents

- [Document hierarchy](#document-hierarchy)
- [Stylesheet ownership](#stylesheet-ownership)
- [Assets and typography](#assets-and-typography)
- [Edit walkthrough](#edit-walkthrough)

## Document hierarchy

```mermaid
flowchart TD
    Body["body"] --> Main["main"]
    Body --> Footer["Maintainer footer"]
    Main --> Hero["hero-text"]
    Main --> Intro["image-text"]
    Main --> About["vertical-text"]
    Hero --> Labels["Masthead and two labels"]
    Intro --> Services["Portrait, H1 and four services"]
    About --> Copy["Portrait, vertical label and H2"]
```

The labels “Branding agency” and “From Berlin” share a flex row. The primary portrait and text groups are scoped by `.image-text .top` and `.image-text .bottom`. The descriptive service list is four two-paragraph rows separated by horizontal rules. The about section uses its own matching `.top` and `.bottom` groups. Scope edits by section to avoid altering both.

## Stylesheet ownership

1. Global rules reset margin and padding and use border-box sizing.
2. `html` defines the system type stack. `main` is a vertically stacked flex container.
3. Each original section has scoped base rules.
4. The single 900px media query overrides desktop spacing, directions and heading sizes.

```mermaid
flowchart LR
    Global["Reset and system fonts"] --> Main["Main flex column"]
    Main --> Base["Section-specific base selectors"]
    Base --> Wide["Desktop overrides from 900px"]
```

Edit the SCSS and CSS together. The H2 selector appears in both the base styles and desktop override. Source map mappings still point to the same positions after the same-length H1-to-H2 selector change. If a future edit changes source layout, regenerate and inspect the map. No pinned Sass compiler was supplied with the initial workspace.

## Assets and typography

Headlines use a lightweight system sans-serif. Selected content uses a generic monospace font. No custom font file is shipped. The hero wordmark is SVG and can scale across the viewport without fetching a font. The two WebP photos use square frame sizing and cover behavior. Review [third-party rights](../THIRD_PARTY_LICENSES.md) before modifying or copying these assets.

## Edit walkthrough

To update a service label, change the second paragraph inside the appropriate `.service`. Leave the number and separators intact if the order stays the same. Recheck the sample at 320px, 899px and 900px where space and direction change. For copy edits, inspect new line breaks at wide widths as well. See [responsive design](responsive-design.md).

# Testing and verification

## Contents

- [Run the checks](#run-the-checks)
- [Capture visual evidence](#capture-visual-evidence)
- [Test matrix](#test-matrix)
- [Coverage limits](#coverage-limits)

## Run the checks

Use PowerShell 7, a current Node 24 LTS release and Chrome. For packaging, also ensure Git is on PATH.

```powershell
pwsh -File scripts/site.ps1
pwsh -File scripts/site.ps1 -Build
npm ci --ignore-scripts
npm run check
npm audit
$env:BLOGORA_AXE_SOURCE = 'node_modules/axe-core/axe.min.js'
node scripts/browser-check.mjs "<path to Chrome>" "<absolute file URL or HTTP URL>" "<evidence directory>"
```

Use a URL like `file:///C:/work/Blogora/_site/index.html` on Windows or `file:///home/user/Blogora/_site/index.html` on Linux. Provide the same evidence directory structure across comparisons. The optional screenshot argument writes one 1,000px-tall PNG per width.

## Capture visual evidence

Baseline and final captures must use identical browser builds, device scale, viewport metrics and font environment. The script uses Chrome DevTools Protocol to enforce viewport width, including widths below the minimum outer-window size for some Chrome builds. Compare PNG SHA-256 hashes only under matching environment conditions. Pass `--full-main` after the screenshot directory to capture the entire main landmark while excluding the added footer.

## Test matrix

| Check | Evidence | Failure meaning |
| --- | --- | --- |
| Home and referenced files | Path existence and browser decode | Missing file, wrong name or invalid image |
| HTML headings | One homepage H1 and expected H2 | Semantic regression |
| Search | Canonical, preview, JSON-LD and XML sitemap | Missing or inconsistent metadata |
| Documentation | Relative target paths | References a nonexistent tracked path |
| Documentation syntax | Heading links and Mermaid parsing | Missing anchor or invalid diagram syntax |
| Accessibility smoke test | axe-core at 375px and 1440px | Automated rule found a violation |
| Layout | Measured width and no horizontal overflow | Reflow or selector issue |
| Static runtime | No executable script tags at any checked width; JSON-LD is metadata | A new browser runtime dependency was introduced |
| Breakpoint | Column through 899 and reversed row at 900 | Wrong CSS loaded or changed query |
| Hosted revision | Deployment revision marker | Deployed commit differs |
| CDN | Media type and Git blob bytes | CDN served the wrong asset or error body |

## Coverage limits

The static tools check selected HTML rules, CSS syntax, Markdown references, Mermaid syntax and workflow YAML. The browser checks and axe results cover the tested Chromium build. The [accessibility guide](../ACCESSIBILITY.md) lists manual keyboard, screen reader and zoom checks. Review upstream links and Mermaid rendering independently. Always record remote status only after the workflow ran against the intended commit.

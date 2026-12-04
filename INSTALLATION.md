# Installation

## Contents

- [Open directly](#open-directly)
- [Serve over HTTP](#serve-over-http)
- [Validate and package](#validate-and-package)
- [Check installation](#check-installation)

## Open directly

Open `index.html` from the checkout. The stylesheet, three inherited images and favicon use relative paths. A browser is enough to view the page.

| System | Command from the project root |
| --- | --- |
| Windows | `Start-Process (Resolve-Path index.html)` in PowerShell |
| macOS | `open index.html` |
| Linux | `xdg-open index.html` |

## Serve over HTTP

With Python 3 installed, use `python3 -m http.server 8000 --bind 127.0.0.1` on macOS or Linux, or `py -3 -m http.server 8000 --bind 127.0.0.1` on Windows. Visit `http://127.0.0.1:8000/` and stop the server with Ctrl+C. Serve the built artifact when checking what would be published. The development server at the repository root makes the full checkout available to other local processes.

To mirror Pages, place the contents of the artifact in a local folder called `Blogora` under the server root and use `http://127.0.0.1:8000/Blogora/`. Python's basic server does not provide GitHub Pages' custom error-document behavior.

## Validate and package

Use PowerShell 7 and Git. Node 24 and Google Chrome are needed for the browser check. No Sass compile is required to preview the supplied CSS.

```powershell
pwsh -File scripts/site.ps1
pwsh -File scripts/site.ps1 -Build
```

The build needs a commit and creates `_site`. Move any prior package out of the way before regenerating to detect stale output. Open its homepage independently.

## Check installation

Confirm both photos and the masthead render. Compare 768px and 1024px in developer tools for the CSS layout transition. Compare `_site/revision.txt` with `git rev-parse HEAD`. If the page fails, use [Troubleshooting](TROUBLESHOOTING.md) and [the browser matrix](docs/testing.md).

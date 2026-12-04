# Security

Blogora serves static assets. Its structured data is JSON-LD. The project has no runtime packages, accounts, app server, forms or database.

| Boundary | Control |
| --- | --- |
| Source | Review HTML, SVG and stylesheets before accepting changes |
| Artifact | Build an explicit set of site files and inspect the archive |
| CI | Pin action commits and scope job permissions and timeouts |
| Release | Compare live revision and tagged asset bytes |
| Secrets | Keep tokens out of files, shell history, URLs and logs |
| Development dependencies | Dependabot monitors npm checks and GitHub Actions pins |

CI audits the locked development packages. CodeQL scans repository JavaScript tooling. Report security issues privately at [brajesh31.dev@gmail.com](mailto:brajesh31.dev@gmail.com) with the affected path, behavior and environment. Omit credentials and personal records. Use [support](SUPPORT.md) for routine defects. GitHub security alert settings and findings require authorized account access. Review them after the first permitted push.

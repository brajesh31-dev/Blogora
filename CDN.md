# jsDelivr CDN

Use the [CDN runbook](docs/cdn.md) to validate tag, content bytes, media type and local fallback.

| Candidate asset | Path after the version | Expected media type |
| --- | --- | --- |
| Compiled stylesheet | `style.css` | `text/css` |
| Project logo | `assets/blogora.svg` | `image/svg+xml` |
| Social artwork | `assets/social.png` | `image/png` |

Planned URL prefix is `https://cdn.jsdelivr.net/gh/brajesh31-dev/Blogora@v1.0.0/`. The stylesheet probe returned 404. Public distribution requires the rights review in [NOTICE.md](NOTICE.md), including whether the repository as a whole can be copied as GitHub source archives or accessed through the GitHub CDN.

Use the local stylesheet for the original page. There is no JavaScript bundle. Release checks compare real CDN responses with the pinned tag before documentation can claim availability.

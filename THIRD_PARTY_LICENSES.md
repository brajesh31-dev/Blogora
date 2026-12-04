# Third-party materials

## Inventory

The editable baseline imports no package dependencies or font files. Browser assets consist of the Fashionwerk SVG and two WebP images. Their identifiers match the [Erikk demo](https://erikk-template.webflow.io/). Reference the evidence and rights scope in [NOTICE.md](NOTICE.md).

The project uses system font family fallbacks. Typeface names in `style.scss` describe fonts the browser may already have. The site neither embeds nor distributes those font files.

## Adding material

Identify the original source and rights holder, record the exact license and any attribution requirements, and confirm whether public Git, hosting, release archives and CDN caching are permitted. Preserve upstream notices with the asset. Avoid assuming that public availability or permission to use a photo in a finished website grants permission to distribute it separately from that website.

## Development infrastructure

Pinned GitHub Actions execute on runners and their code is fetched from the respective upstream repositories. Node.js, npm development packages and Chrome run validation. These tools are not copied to Pages or bundled in the website ZIP. Dependabot tracks GitHub Actions pins and npm development dependencies. Package versions and upstream package URLs are recorded in the lockfile.

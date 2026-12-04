# CDN delivery and verification

## Request flow

```mermaid
flowchart LR
    Client["Request an exact version and path"] --> CDN["jsDelivr edge"]
    CDN --> Tag["Public GitHub tag content"]
    Tag --> CDN
    CDN --> Client
```

The planned URL shape is `https://cdn.jsdelivr.net/gh/brajesh31-dev/Blogora@v1.0.0/style.css`. The stylesheet path is relative to the Git tag tree. Prefer exact tags to moving branches or release aliases. Only use paths authorized for direct redistribution. The current CDN probe returned HTTP 404.

## Verify candidate assets

```powershell
pwsh -File scripts/check-public.ps1 -Tag v1.0.0
```

The script resolves the local tag, hashes each HTTP response as a Git blob, and compares the result with the tagged object. It also verifies `text/css`, `image/svg+xml` and `image/png` for the corresponding assets. It deletes the scratch downloads after validation. Failure can indicate an unpublished tag, delayed propagation, a typo, incompatible headers or incorrect bytes.

Use a locally verified `style.css` when CDN delivery is unsuitable. The original homepage uses a relative local stylesheet to avoid a render dependency on a CDN and to work offline.

## Integrity and caching

For a consuming site that uses the CDN as its stylesheet origin, compute a SHA-384 Base64 digest from the exact verified released bytes. Set the stylesheet link's `integrity` value to `sha384-<base64>` and use `crossorigin="anonymous"` after confirming CORS support for the actual response. Test the browser request and check errors locally. Do not use sample placeholders as real digests.

Cached content and new tag visibility can differ across edge locations. Keep public versions immutable and retest when promoting a new tag. A cached Git source is not the same as a Pages deployment. The CDN does not provide Blogora route handling or a custom 404.

See [jsDelivr's GitHub documentation](https://www.jsdelivr.com/?docs=gh) and [release lifecycle](releases.md).

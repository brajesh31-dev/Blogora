# Releases and versioning

## Stable lifecycle

```mermaid
flowchart LR
    Candidate["Tested main revision"] --> Pages["Verify Pages revision"]
    Pages --> Tag["Push new stable tag"]
    Tag --> CDN["Verify pinned CDN assets"]
    CDN --> Publish["Publish release and checksum"]
    Publish --> Download["Check source and website archives"]
```

1. Confirm public distribution permissions, branch access and the Pages environment.
2. Prepare the changelog and `RELEASE_NOTES.md` with heading `# Blogora v1.0.0 release draft` for the initial release. Check that both reflect actual changes.
3. Verify CI and Pages against the candidate SHA. Validate the public homepage, assets and revision marker.
4. Check both remote tags and published releases for the version. Create and push a new tag only if it does not exist.
5. Dispatch [Publish stable release](../.github/workflows/release.yml) from `main` with the tag. It verifies CI, Pages and the HTTPS revision marker, checks pinned CDN bytes, and builds the ZIP.
6. Verify the release page links to GitHub's source ZIP and tar.gz and two custom files, the site ZIP and `SHA256SUMS`.
7. Download the ZIP and checksum manifest to a clean location and check:

```sh
sha256sum -c SHA256SUMS
```

On Windows, compare `Get-FileHash -Algorithm SHA256 Blogora-v1.0.0-website.zip` with the manifest. Extract the archive and check its revision marker.

## Versions

Use patch versions for backward-compatible corrections, minor versions for compatible improvements, and major versions for changes that break a documented distribution contract such as changing stable asset paths. Keep old versions attached to their actual commits.

The CDN may need time to observe a new tag. Recheck the actual service response and rerun the workflow if needed. Do not move the tag or overwrite published bytes. Fix a published version with a new version.

GitHub provides automatically generated source archives for a published release. They contain the repository tree at the tag, including documentation and files outside the Pages artifact. The custom site ZIP is a separate distribution with its own checksum and explicit build manifest. See [CDN](cdn.md) for verification and [the license notice](../NOTICE.md) for distribution scope.

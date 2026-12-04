# Blogora workspace instructions

## Preserve the page

The source already implements a static Fashionwerk agency exercise. Preserve the original HTML sections, file paths, CSS behavior, design and breakpoint unless the task calls for a specific change. Treat the Fashionwerk wordmark and photos as inherited material. Read [NOTICE.md](NOTICE.md) before publishing or repackaging.

## Implement and validate

1. Read [the source guide](docs/source-code-guide.md) and inspect the relevant selector and matching markup.
2. For visible changes, record a Chrome baseline with [the browser checker](scripts/browser-check.mjs). Keep audit captures outside Git unless redistribution is confirmed.
3. Apply the minimal change. Keep `style.scss`, `style.css`, and the mapping coherent.
4. Run `pwsh -File scripts/site.ps1`. Run the browser checker against the intended entry point and check keyboard behavior if links or focus change.
5. Update the technical or operational guide that owns the behavior. Record user-visible improvements in the changelog.
6. Use one file per conventional commit for this enhancement. Check reviewed source diffs and actual `git status` before publication.

## Operate

CI and Pages share the site check. Publishing needs a legitimate account, confirmed rights, Pages configured to use Actions and the publication variable described in [deployment](docs/deployment.md). The [release guide](docs/releases.md) describes verifying a tag, a public revision and CDN bytes. Read [PROJECT_HANDOFF.md](PROJECT_HANDOFF.md) for the evidence and maintenance chain. Preserve existing public tags and use a new version for corrections.

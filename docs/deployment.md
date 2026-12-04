# GitHub Pages deployment

## Prerequisites

- Public redistribution clearance documented in [NOTICE.md](../NOTICE.md).
- Authorized write access to `brajesh31-dev/Blogora`.
- A reviewed `main` revision and successful local [validation](testing.md).
- Pages publishing source set to **GitHub Actions** in repository settings.
- Repository Actions variable `PUBLICATION_RIGHTS_CONFIRMED=true` after clearing rights for the project and artifacts.

## Build and deploy

```mermaid
flowchart LR
    Commit["Reviewed main commit"] --> Check["Validate and package"]
    Check --> Upload["Upload site artifact"]
    Upload --> Pages["Deploy with GitHub Pages"]
    Pages --> Revision["Verify public revision, CSS and sitemap"]
```

Push to `main` without force or manually dispatch [Deploy Pages](../.github/workflows/deploy-pages.yml) on `main`. Packaging copies only public website paths, the scoped license and notices, and writes the Git SHA in `revision.txt`. Inspect both jobs. The deployment job has the Pages and OIDC permissions that the build job does not need.

## Verify the result

```sh
curl -fsS https://brajesh31-dev.github.io/Blogora/revision.txt
curl -fsS https://brajesh31-dev.github.io/Blogora/sitemap.xml
curl -I https://brajesh31-dev.github.io/Blogora/missing/example
```

Match the revision to the workflow run's commit. Load the homepage and check its requests, viewport matrix, footer, social image and canonical. Check that the missing route returns 404 and the return link works. Use [SEO setup](seo.md) only after reaching an HTTPS deployment.

Look for relative references in the homepage. A leading slash points to the shared host root, which usually causes a project subpath asset failure. The custom error page deliberately references `/Blogora/` so nested error URLs link back to the homepage.

## Recover

For no deployment, check the repository's verified access, workflow dispatch ref, publishing source, rights variable and environment rules. If an earlier deployment completed but the marker reports a different commit, wait for cache propagation and compare a SHA-specific query. For a true regression, revert the affected files in new commits, rebuild from `main` and confirm the public revision. Preserve existing public tags.

Reference: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

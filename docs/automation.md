# GitHub Actions and README maintenance

## Workflow map

| Workflow | Starts from | What it proves |
| --- | --- | --- |
| [CI](../.github/workflows/ci.yml) | Push, PR or dispatch | Source checks, package output and Chrome responsive smoke checks |
| [CodeQL](../.github/workflows/codeql.yml) | Push, PR or weekly schedule | Security analysis for checked-in JavaScript tooling |
| [Pages](../.github/workflows/deploy-pages.yml) | Main push or dispatch with publication clearance | The intended commit is publicly served |
| [Release](../.github/workflows/release.yml) | Manual stable tag with publication clearance | Successful CI and Pages, matching public revision and CDN content |
| [CDN](../.github/workflows/cdn-check.yml) | Published release or manual tag | Media types and bytes for candidate assets |
| [README refresh](../.github/workflows/readme-update.yml) | Twice daily or manual | Current API-derived metrics and most recent completed run outcomes |

## README behavior

The workflow runs at 03:30 and 15:30 UTC, or 09:00 and 21:00 IST. Scheduled execution can be delayed by the platform. The script reads repository stars and forks, release state, workflow runs and the technical Markdown count, then replaces only the marked status block.

```mermaid
flowchart LR
    Schedule["Schedule or manual trigger"] --> Facts["Fetch GitHub API state"]
    Facts --> Block["Render README status block"]
    Block --> Changed{"Changed?"}
    Changed -->|Yes| Commit["Commit README and push"]
    Changed -->|No| Finish["Finish without a commit"]
```

Status reflects the API response and linked run, not a claim about current HEAD. The GitHub workflow token does not recursively trigger normal push workflows. A concurrent human update may reject the push. Let the job fail without forcing, then rerun on current main.

## Operation

Inspect run logs for the affected SHA and resolve the first failed step. Check Dependabot alerts and action pin updates through authorized repository access. Runtime dependencies and an application JavaScript bundle do not exist. Do not infer remote security settings or CI results from a local run.

A release published by the workflow token may not trigger another workflow. Dispatch the CDN check manually for that tag if no separate post-release run appears. The release job already checks real CDN responses before publication.

References: [Actions workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax), [workflow token triggers](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow).

## Review a tooling-only update

Changes to Node setup, the lockfile, or the HTML checker should leave the browser HTML, CSS, content and images byte-identical. Run the existing JavaScript syntax, HTML/CSS and viewport checks, then compare the deployed revision if the existing Pages clearance allows deployment. A skipped Pages job is not a failing source check or a reason to change clearance. Do not create a release, tag, CDN delivery, or new archive for a validation-only update.

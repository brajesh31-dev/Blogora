# Troubleshooting

Begin by identifying the version and environment. Compare the local source, fresh `_site` artifact and the deployed revision. Use Developer Tools with cache disabled to inspect both the status and body of failing requests.

| Symptom | Investigate | Verification |
| --- | --- | --- |
| Page unstyled | `style.css` returned HTML or 404 | The CSS request resolves next to the homepage |
| Image absent | Exact spelling, case, spaces and parentheses | All three images decode in Chrome |
| Horizontal scrolling | Longer labels or a flex child with large intrinsic width | `scrollWidth` equals the viewport at 320px and around 900px |
| Vertical label differs | Support for `writing-mode: sideways-rl` | Compare specific browser versions at identical zoom |
| Footer link fails | Verify identity source and check remote reachability | Destination matches the official profile README |
| Nested 404 fails | Verify actual Pages error response | Unknown path returns HTTP 404 with a link to `/Blogora/` |
| Stale deployed bytes | Wrong SHA or caches | `revision.txt?sha=<expected>` returns the commit |
| Pages skipped | Branch or publication rights variable | Check the job condition and Settings |
| Release rejected | CI or Pages evidence for a different SHA | Compare the tested commit and public revision with the tag |
| CDN wrong MIME type | Misspelled path, missing tag or returned error document | Compare header and Git object bytes |
| README push rejected | Concurrent commit or branch rule | Rerun on latest main with authorized access |

Use the [deployment guide](docs/deployment.md) when the artifact works locally. Use [CDN validation](docs/cdn.md) for propagation, tag and media-type checks. Preserve immutable public tags. Report unresolved defects through [support](SUPPORT.md) with the relevant revision and sanitized logs.

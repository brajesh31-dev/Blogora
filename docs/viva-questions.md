# Viva questions and answers

## Beginner

1. **What does Blogora display?** A Fashionwerk masthead, service section, branded images and agency introduction.
2. **Which technologies render it?** HTML and compiled CSS. SCSS is an authoring source.
3. **What does alt text do?** It supplies a textual equivalent for meaningful images through assistive technology and when images are unavailable.
4. **Is it a blog CMS?** No. There are no posts, database or administrative controls.
5. **Where are navigation links?** The footer contains external maintainer links. Services are informational text.
6. **What is WebP used for?** Local compressed photographs. SVG serves as scalable text-shaped artwork.
7. **Why can it run directly from disk?** Its renderable resources use relative paths and there is no server-side code.

## Intermediate

8. **Where does desktop styling begin?** The media query matches from 900 CSS pixels inclusive.
9. **Why is the primary photo visually on the right?** The desktop service section uses a reversed flex row.
10. **Does reversing a row reorder the DOM?** No. Keyboard and reading-order verification still use the DOM.
11. **How are the photos cropped?** Their containers reserve square frames and the images use `object-fit: cover`.
12. **What is the source map for?** It maps compiled CSS positions to the editable Sass source in developer tools.
13. **What is the canonical URL for?** It declares the intended public URL for the one indexable homepage.
14. **Why track exact viewport values?** A screenshot can be the requested size even if Chrome laid out the page at a larger minimum window width. DevTools emulation sets the actual CSS viewport.
15. **How is the public build identified?** Its revision marker contains the Git commit SHA.

## Advanced

16. **Why is the CDN checked against a Git blob?** The comparison validates the response itself as identical to tagged source bytes.
17. **Why check media type as well?** HTML error payloads and wrong headers can prevent the browser from using a resource correctly.
18. **What proves a release used tested code?** Resolve the tag to a commit and compare CI, deployment, revision marker and artifact evidence.
19. **Why does the 404 use a project-absolute link?** A link relative to a nested missing path could resolve under that path.
20. **Can the project robots.txt control the host?** No. For the shared host, crawlers look for robots.txt at the host root.
21. **Why distinguish an asset license from MIT?** The code license can grant rights only for content covered by its copyright holder.
22. **What does visual matching establish?** Matching pixels for the measured viewports and browser environment, not universal browser or accessibility conformance.
23. **Why keep tags immutable?** Checksums, CDN caches, release links and installed copies depend on stable bytes at a given version.
24. **Why not treat the Pages ZIP as a source archive?** The ZIP has an explicit public file list, while GitHub source archives contain the full tagged tree.
25. **What data does the app collect?** It has no analytics or application storage. Hosting and external profile services handle their own requests.

References: [architecture](architecture.md), [test matrix](testing.md), [release runbook](releases.md), [license scope](../NOTICE.md).

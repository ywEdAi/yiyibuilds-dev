# Yi Builds — design prototype

This is the second local, dependency-free prototype for `yiyibuilds.dev`.

## Review locally

Serve this directory with any static server and open its root URL. The site is a five-room spatial maze rather than a long page:

- center: foyer / overall identity
- left: Make / products and experiments
- right: Think / recurring design questions
- up: Now / current threads
- down: Share / Xiaohongshu, GitHub, writing, podcast, LinkedIn, and the Practice Atlas

Rooms can be changed with visible doors, the mini-map, arrow keys, a trackpad or mouse wheel, and touch swipes. Reduced-motion preferences remove nonessential animation.

## `/portfolio` behavior

`vercel.json` uses an external rewrite from `/portfolio/*` to the existing `yi-portfolio-site.vercel.app` deployment. A Vercel rewrite proxies the old site while keeping `yiyibuilds.dev/portfolio/...` in the browser address bar; it is not a redirect.

The existing Portfolio remains a separate repository and deployment. Because its asset paths are relative, requests such as `/portfolio/assets/tako.png` continue through the same rewrite.

## Content model

Build and thread content lives in `content.js`, separate from the layout and interactions. Products appear only in the Make room; their deeper stories open as nested detail layers rather than repeating elsewhere on the site.

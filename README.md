# yiyibuilds.dev — Yi Builds

Yi Wang's personal site. One repo, one Vercel project, one domain.

No build step. Plain HTML/CSS/JS, deployed as static files.

## The two identities

| | Job | Language |
|---|---|---|
| **Yi Builds** (this site) | *Look at the work.* A personal showcase. | Objects on a table, editorial scroll |
| **Edu AI Builders** | *The open stack.* Not Yi's alone. | An outbound link only — never rebuilt here |

## Pages

| URL | File | Holds |
|---|---|---|
| `/` | `index.html` | Hero, the workbench, currently exploring, three doors |
| `/work` | `work.html` | Five builds (deep-linkable), small things, systems |
| `/atlas` | `atlas/index.html` | The Practice Atlas — the same work as a node/edge map |
| `/elsewhere` | `elsewhere.html` | Channels, then talks and teaching |

`cleanUrls` in `vercel.json` is what turns `work.html` into `/work`.
`/portfolio` redirects to `/atlas` — it was the old URL and may be linked from elsewhere.

Deep links work per build: `/work#verso`, `/work#tako`, and so on. `honourHash()`
in `app.js` performs the jump, because the builds are rendered by JS and do not
exist yet when the browser would normally act on the hash.

### The Atlas is vendored, not proxied

`atlas/` was previously its own repo (`ywEdAi/yi-practice-atlas`) on its own
Vercel project, reached through an external rewrite. It now lives here. That
repo is kept only as history — do not deploy from it.

Three changes were made to the copied file, all of them marked in-place:

- the five `assets/…` image paths became `/atlas/assets/…`, because at the
  extensionless URL `/atlas` a relative path resolves against `/`, not `/atlas/`
- a fixed `.yb-back` link home, with `.sidebar{top:62px}` so the two never overlap
- the dead `ywEdAi/tako` and `ywEdAi/AI-Youtube-sensei` links (see below)

## The workbench is not a graph

The first screen is a bounded table holding eight draggable objects. It is
deliberately **not** the Atlas: no edges, no zoom, no pan, and dragging changes
nothing. It is tactile play, not navigation. If it ever starts reading as a
node/edge diagram, remove the tilt and cut the object count — the map is the
Atlas's job, and duplicating it blurs both.

Below 820px the objects become a static grid and dragging is off.

## Content model

All copy lives in `content.js`. Every human-readable string is `{en, zh}`;
product names stay as they are. `app.js` renders it; `index.html` / `work.html` /
`elsewhere.html` carry only the section hosts they need, and every render
function no-ops when its host is absent — that is how three pages share one script.

Static chrome uses `data-i18n` (textContent) and `data-i18n-html` (innerHTML),
keyed into `ui[lang]`. Language persists in `localStorage.yiLang` and follows the
reader across pages.

Keep `ui.en` and `ui.zh` at equal key counts:

```bash
node -e "global.window={};require('./content.js');const u=window.YI.ui;\
console.log(Object.keys(u.en).length,Object.keys(u.zh).length)"
```

## Three honesty rules

1. **No fabrication.** Claims come from `atlas/index.html` node data and the
   résumé. The talks entries trace to the Atlas (`Columbia, Penn, JHU` / `EMBA lecture`).
2. **No dead links.** A link with no `href` renders as a state chip
   (`NOT PUBLIC YET`) or a dashed `LINK COMING SOON` card — never a URL that 404s.
   Tako has no public repo under either org, so it is unlinked on purpose.
3. **No screenshots.** Every image on `/`, `/work` and `/elsewhere` is a
   hand-authored inline SVG in `app.js` (`ART`), coloured by CSS custom
   properties. The Atlas keeps its own photography.

## Local preview

```bash
python3 -m http.server 8123
open http://localhost:8123/
```

A plain file server has no `cleanUrls`, so `app.js` rewrites every `[data-page]`
link to its real filename on `localhost` and `file:`. Production is untouched.

## Still open

- `eduAiBuildersUrl` in `content.js` is `null`; the footer door falls back to
  `github.com/edu-ai-builders`
- 小红书 and 中文播客 have `href: null` and render as dashed cards
- Learner Simulation is described in the Atlas but is not in `smallThings`
- The Atlas writes the product as **TACO**; this site writes **Tako**

## Do not

- edit `vercel.json`'s `cleanUrls` or the `/portfolio` redirect without checking
  what links to the old URL
- deploy from `../yi-portfolio-site` — it is history now

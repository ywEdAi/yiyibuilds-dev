# yiyi-builds.dev — Yi Builds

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
| `/` | `index.html` | Who is talking + the workbench, currently exploring, three doors |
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

## The hero is two columns

Left: the avatar (`assets/yi.jpg`), the line, and three facts from the Atlas
`me` node. Right: the workbench. Below 1060px it stacks, copy first. The
avatar is cropped square and clipped round in CSS — swap the file and nothing
else has to change.

## The workbench: carry one thing to another

The first screen is a bounded table holding eight draggable objects. Drag is
not decoration and it is not navigation — it is the only way to find the four
**through-lines** in `content.js`, each of which runs through three of the
eight. Pick a card up and everything it has nothing in common with dims. Drop
it on a lit one and it snaps alongside, both take the line's colour, a thread
is drawn, and the line surfaces for a few seconds. Four dots in the corner
track how many you have found. Drop two unrelated things together and they
shrug.

Every line is traceable to copy already in `content.js` — `confirm` to the
preview step in Verso/Omniverse/Coach, `method` to Coach's own `learned`
string, and so on. Do not add a line that is not already argued somewhere on
the site.

Still deliberately **not** the Atlas: nothing stays drawn, you see two at a
time rather than all of it, and discovery resets every session. If it ever
starts reading as a node/edge diagram, cut it back — the map is the Atlas's
job, and duplicating it blurs both.

Below 820px the objects become a static grid and dragging is off, so every
detail sheet also lists the lines that item sits on (`lineChips` in `app.js`).
That is the accessible path, not a fallback: it is in the sheet on desktop too.

## The three doors are rendered, not typed

`doors` in `content.js` carries structure only — tone, index, which
preview to draw — and the copy still comes from the `door*` keys in
`ui`. A page opts in with `data-doors="work,atlas"` on the `.doors`
container and gets exactly those, in that order, minus itself.

The stat line under each door (`5 BUILDS · 3 EXPERIMENTS · 3 SYSTEMS`)
is counted from the data at render time via `COUNTS` in `app.js`. Add a
build and the door updates itself; there is no number to forget.

Each door draws a preview of what is behind it (`DOOR_ART`), animated
on hover: the builds deal out, the map draws its own edges, the
channels carry outward. Same rule as `ART` — hand-authored SVG, tone
coloured, no screenshots.

The `/elsewhere` channel cards use the same recipe (`CHANNEL_ART`): index,
preview, and a mono line naming the **medium and the language**, which is
the question a reader has when looking across several channels. The
double-width GitHub card lays out sideways above 1000px — a span-2 card
with a vertical layout is the emptiest thing on the page. `href: null`
still renders as a non-link with the same preview and stat line.

## The open stack is the one dark panel

`#open-stack` closes every page. It is deliberately the only inverted
block on the site: the footer was the quietest thing here and it
carries the one link that is not Yi's alone. It lists `systems` by name
and state only — the notes live on `/work`, and repeating them in the
footer would be the same paragraph twice.

## A thread carries an answer

Each entry in `threads` has a `stance` (the answer Yi would defend
today), a `take` under every question, and `evidence` — the ids of the
builds it was actually tested on, which render as links into `/work`.

Every take is compressed from copy already written in `builds`; none of
it is a new claim. The one question with no answer yet carries
`open: true`, renders in coral, and says so in words. **Do not quietly
answer it** — a section called *currently exploring* that has resolved
everything is not exploring anything.

The sheet is label-left, body-right, one row per thing a reader would
ask, and wider than the build sheet (`.sheet.sheet-thread`, specificity
on purpose — `.sheet` is declared later in the file).

## Content model

All copy lives in `content.js`. Every human-readable string is `{en, zh}`;
product names stay as they are. `app.js` renders it; `index.html` / `work.html` /
`elsewhere.html` carry only the section hosts they need, and every render
function no-ops when its host is absent — that is how three pages share one script.

Static chrome uses `data-i18n` (textContent) and `data-i18n-html` (innerHTML),
keyed into `ui[lang]`. Language persists in `localStorage.yiLang` and follows the
reader across pages.

**The zh is written, not translated.** It is allowed to be shorter, blunter,
and differently structured than the en beside it. If a zh string reads like a
rendering of its English neighbour it is wrong — the tells are the em-dash
clause (`—— …`) and abstract nouns where a verb would do.

There is a matching typographic system at the end of `styles.css`. Two things
break when the same CSS carries 中文, and neither is the copy's fault: the
display faces have no CJK glyphs (so `--display-zh` / `--sans-zh` are appended
after them, Latin-first, and only CJK falls through), and every measure written
in `ch` comes out half as wide as intended, because a Han character is roughly
two `ch` — hence the `em` re-statements under `:root[lang="zh-Hans"]`. Latin
tracking (`.17em`) reads as broken-apart on 汉字, and 9px mono is unreadable,
so the chrome is re-stated too. Fix zh problems there, never by making the
English worse.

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
   properties. The one raster file is the avatar. The Atlas keeps its own
   photography.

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
- Learner Simulation is described in the Atlas but is not in `smallThings`
- The Atlas writes the product as **TACO**; this site writes **Tako**
- Both the site and the Atlas say "a tech company", not Apple — the Atlas made
  that choice first and this follows it

## Do not

- edit `vercel.json`'s `cleanUrls` or the `/portfolio` redirect without checking
  what links to the old URL
- deploy from `../yi-portfolio-site` — it is history now

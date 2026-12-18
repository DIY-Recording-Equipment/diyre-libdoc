# DIYRE Manuals (eleventy-libdoc fork)

Assembly-guide site for DIY Recording Equipment kits, deployed at **https://manuals.diy.re**.
Built on [Eleventy LibDoc](https://eleventy-libdoc.netlify.app/), forked from `ita-design-system/eleventy-libdoc` on **2025-09-15**.

## Remotes

- `origin` → `DIY-Recording-Equipment/diyre-libdoc.git` (this repo)
- `upstream` → `ita-design-system/eleventy-libdoc.git` (the template this was forked from — still actively developed; use `git log origin/main..upstream/main` to see what's changed since the fork point, commit `638f59d`)

## Dev workflow

```
npm install
npx @11ty/eleventy --serve --port=8081     # dev server (8080 is often already in use)
find _site -mindepth 1 -maxdepth 1 ! -name img -exec rm -rf {} + ; npx @11ty/eleventy
                                            # clean production build: clears everything except _site/img
```

11ty does not remove stale output between builds, so clear `_site` before a production build, but keep `_site/img`. eleventy-img skips any resized image that already exists there (its file name includes a hash of the source photo and the settings, so a changed photo gets a new file). With `_site/img` kept, a build takes seconds. From an empty `_site` it takes about 11 minutes, almost all of it resizing 2,600+ images. Use `rm -rf _site` only to clear out images of photos that were removed or replaced, which are harmless but get deployed.

A deploy uploads the whole of a freshly built `_site/` plus `functions/` (the contact-form backend). `_site/assets/` is passthrough-copied originals; `_site/img/` is auto-generated resized/reformatted derivatives from the `eleventy-img` plugin — both are required, neither is optional.

## Build & deploy (Cloudflare Pages, via GitHub Actions)

The site is hosted on **Cloudflare Pages**, project `diyre-manuals`, as a **Direct Upload** project (no Git connection on Cloudflare's side). `.github/workflows/pages.yml` builds and deploys it — normally there's no need to build or deploy by hand. It moved here from SiteGround on 2026-12-10.

- **Trigger**: every push to any branch. `main` is the production branch and serves `https://manuals.diy.re` (a custom domain on the Pages project, through a CNAME to `diyre-manuals.pages.dev`). Any other branch becomes a preview at `https://<branch>.diyre-manuals.pages.dev`, which Pages marks `noindex`. The workflow can also be run by hand: GitHub → repo → **Actions** → **Build and deploy to Cloudflare Pages** → **Run workflow**.
- **Runner**: GitHub's own `ubuntu-latest`. (The old SiteGround deploy needed a self-hosted runner on the Mac because SiteGround blocked GitHub's IPs; that's gone.)
- **What the job does, in order**: checkout with full history (the "Last modified" dates come from git) → Node 22 + `npm ci` → restore `_site/img` from the Actions cache → clear everything in `_site` except `img` and build → the guard step that fails the deploy if any built file references the Eleventy dev-server's `.11ty/image` endpoint (catches a stray `--serve` process leaking dev-only URLs into the shipped HTML) → `wrangler pages project create` (ignored if the project exists) → `wrangler pages deploy _site --branch=<branch>` from the repo root, so `functions/` deploys with it. Wrangler uploads only files that changed.
- **Build time**: the `_site/img` cache is what keeps builds short. A run without it (a new cache key, or a cache GitHub has evicted after 7 days unused) resizes every image and took about 30 minutes on GitHub's runner. The cache key is `eleventy-img-v1-<run id>` with `restore-keys: eleventy-img-v1-`; bump `v1` to start over and clear out images of photos that were removed or replaced.
- **Redirects and 404**: `_redirects` (passthrough-copied) holds the redirects, e.g. `/` → the Shopify manuals page and the old `/contact` paths. It also maps the old Help Scout links: a Cloudflare rule on `diy.re` sends `support.diy.re/<path>` to `/support/<path>` here, and `_redirects` sends each article number to its `/docs/` page. `404.md` builds the 404 page; without it Pages would treat the site as a single-page app and serve the home page for every unknown URL.
- **Secrets**: `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID` are **organization** secrets on DIY-Recording-Equipment, available to public repos (this one and `diyre-maps`). The contact form's `FREESCOUT_API_KEY` is a secret on the Pages project itself, set separately for Production and Preview (see "Support / contact form").
- **Undo a bad deploy**: Cloudflare dashboard → Workers & Pages → `diyre-manuals` → Deployments → pick an earlier production deployment → **Rollback**. Or revert the commit and push.

### ⚠️ Dev-server restart gotcha

The `--serve` file watcher rebuilds templates on save, but **two categories of change require a full server restart** to actually take effect (stop the process, start it again — a rebuild alone silently keeps serving stale behavior):

1. **`settings.json`** — `_data/libdocConfig.js` reads it via Node's `require()` (a documented workaround for JSON imports, see comment at top of that file), which caches for the life of the process.
2. **`_data/libdocFunctions.js`** (or anything that changes shortcode/filter *behavior*) — shortcodes and filters are registered once from `.eleventy.js`'s config function at process startup; editing the function body doesn't re-register it.

Plain `.md` content edits and `_includes/*.liquid` template edits rebuild fine incrementally.

## Content structure

- Guides live as `.md` files at repo root (`ssdiy.md`, `15ips-mkiii.md`) — each is a full assembly manual, `layout: guide.liquid`. The file name is the URL (`15ips-mkiii.md` → `/15ips-mkiii/`), so a guide moved over from the old Pico site (`pico-manuals/content/`) must keep its Pico slug, or existing links from Shopify, packaging, QR codes and build maps break. Its images and sorting-sheet PDF go in `assets/<slug>/`: copy only Pico's full-size originals, not the `-600` thumbnails, because `eleventy-img` makes its own resized versions.
- `docs/contact/index.md`, `docs/contact/troubleshooting.md`, `docs/contact/parts.md`, `docs/contact/thanks.md` — the contact/support pages (general contact form, troubleshooting-request form, missing/replacement-parts request, and the shared post-submit confirmation page). None of these are assembly guides, so none use `layout: guide.liquid` — see "Support / contact form" below.
- `docs/troubleshooting/`, `docs/mods/`, `docs/shipping-and-returns/` — FAQ/reference articles migrated from the old HelpScout-based support.diy.re docs site (source export was dropped in a since-deleted `docs_articles/` staging folder). All use `layout: support.liquid` with a `date:` frontmatter key (**unquoted** `YYYY-MM-DD` — quoting it as a string triggers a `datePrefixText` filter quirk that double-prints "Last modified") set from the original article's `updated_at`, so the "Last modified" badge reflects real content history instead of the migration commit date. Where multiple old articles covered the same product's troubleshooting (e.g. EQP5 had separate "no signal" and "not unity gain" articles), they were combined into one `[Product] Troubleshooting` page with an `##` section per original topic — check for this pattern before adding a new per-symptom troubleshooting article for a product that already has one. `docs/troubleshooting/` is further split into `general/` and `product/` subfolders, each with its own `index.md` (`eleventyNavigation.parent: "Troubleshooting"`) — put a new article under whichever applies. Internal links between all these pages use root-relative `/docs/...` paths (e.g. `/docs/troubleshooting/general/slug/`); `docs/index.md`, `docs/troubleshooting/index.md`, `docs/mods/index.md`, and `docs/shipping-and-returns/index.md` are real listing/landing pages with their own `eleventyNavigation` entries, so each category is browsable, not just linkable.
- `readme/template.md` — starter template for new guides (copy to the repo root, rename to the product slug, fill in placeholders). `ssdiy.md` is the reference for how a finished guide looks; keep the template in step with it.
- `readme/` also holds this file, `README.md`, `shortcodes-readme.md` / `STEPPARTS-README.md` (shortcode documentation), `PICO-CONVERSION.md` (how to convert a Pico guide, with the decisions from the 73P 1.1 conversion and notes for the next guide), and `scripts/` (the parts-cache refresh and page-screenshot helpers). The whole folder is excluded from the build.
- `.eleventyignore` currently excludes: `sandboxes/`, `assets/`, `readme/`.

### Guide frontmatter convention

```yaml
layout: guide.liquid
title: X Assembly Guide
product: X
kit_sku: KIT-XXX.XX
version: "1.0"
product_url: https://www.diyrecordingequipment.com/products/x
support_url: https://manuals.diy.re/docs/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/x/x-sorting.pdf   # optional
schematic_url: https://...                    # optional
```
`product` (or absence of it) is also used as the guide-page-detector in `guide.liquid` — anything with `product` in frontmatter gets the safety-precautions block; search/tags/blog pages don't define it.

### Step pattern

```liquid
## Section Name (Bag 1) {.step}

---
{% stepBlock '/assets/slug/first-step.jpg', 'md' %}
### Step Title {.step}

Instructions as full sentences, imperative mood, terse. See `diyre-manual-tone` skill for voice.
{% endstepBlock %}

---
{% stepBlock '/assets/slug/second-step.jpg', 'md' %}
### Next Step Title {.step}

More instructions.
{% endstepBlock %}
```
`{% stepBlock %}` wraps the photo with the heading and text that follow it, with the photo to the left of the text on wide screens. Put notes and warnings for a step inside its block as `{% alert %}`.

Dividers: put a `---` line under every `##` section heading, between every step, before the final "Congratulations!" step and before "Help Us Improve". Don't put one directly before a section heading, since the heading has its own.

`{.step}` on a heading makes it count toward step numbering/TOC (`h2Counter`/`h3Counter` CSS counters in `ds__defaults.css`). Both `h2.step` and `h3.step` are valid standalone — no forced nesting required.

Guides moved over from Pico: write the text of each shared `@[/mods/*.html]` snippet straight into the step, adjusted to that kit, rather than through a shared shortcode. `@[/tools/*]` becomes `{% tool %}` and `@[/checks/*]` becomes `{% checks %}`. Notes Pico added after a snippet (part positions, colour markings) go into the step's own text. No `@[` should remain in a converted guide.

### Shortcodes (`_data/libdocFunctions.js`, registered in `.eleventy.js`)

- `{% tool 'slug' %}` — tool card from `_data/tools.json`
- `{% stepBlock 'img.jpg', 'sm'|'md'|'lg' %}…{% endstepBlock %}` — paired shortcode: the photo (GLightbox, same markup as `lightbox`) to the left of the step's heading and text on wide screens
- `{% lightbox 'img1.jpg', ['img2.jpg', ...], 'sm'|'md'|'lg' %}` — GLightbox gallery; size classes defined in `ds__defaults.css` (`.lightbox-size-*`)
- `{% resCalc %}` — inline resistor color-code calculator widget (reads `assets/includes/resCalc.html` + `assets/res-calc/resCalc10.js`)
- `{% stepParts 'X.X' %}` / `{% stepResistors 'X.X' %}` — Airtable-backed parts-list rendering, keyed by page's `kit_sku` + step number. Data comes from `_data/partsCache.json` plus images in `assets/parts/`, both committed. Claude refreshes the cache from the Airtable BOMs table through the Airtable connector, then runs `readme/scripts/refresh_parts_cache.py` on the saved result. `readme/STEPPARTS-README.md` has the base, table and field IDs, the cache format and the steps. Used by `73p2.md`, `mb2.md` and `toneloc.md`; the Manual Step values in Airtable must match the guide's step numbers.
- `{% checks 'capacitor', 'resistor', ... %}` — final-checks list from `_data/checks.json` (valid slugs: capacitor, diode, ic, resistor-array, resistor, solder, trim, transistor)
- `{% feedbackForm %}`, `{% iconCard ... %}`, `{% alert '...', 'warning'|'success'|'info'|'danger', 'Title' %}`

## Support / contact form

There are several contact/request forms, all sharing one backend, a Cloudflare Pages Function at `functions/api/contact.js` (served at `/api/contact`). It opens a ticket in FreeScout (`aspiring-hog.pikapod.net`, mailbox 1) through the API & Webhooks module, with any uploaded files attached. The guides' `{% feedbackForm %}` (post-build feedback, from `assets/includes/feedback.html`) posts there too; its `_subject` is "<product> Feedback", filled in from the page's frontmatter by the shortcode, and failures show the form's own `#feedback-form-error` alert.

- **`/docs/contact/`** (`docs/contact/index.md`) — the general-purpose form (name, email, a visible "Subject" field named `_subject` directly, message) for presales questions and anything that doesn't fit the two specialized forms below. Above the form it links out to those two.
- **`/docs/contact/troubleshooting/`** (`docs/contact/troubleshooting.md`) — the troubleshooting-request form (kit/product, order #, issue description, test setup, what's been tried, up to 5 photos). Builds its `_subject` client-side from kit/product + order # right before submit, falling back to the hidden field's static default if JS is disabled.
- **`/docs/contact/opportunities/`** (`docs/contact/opportunities.md`) — job applications (name, email, message, résumé upload).
- **`/docs/contact/parts/`** (`docs/contact/parts.md`) — missing/damaged-parts request form (name, email, kit, order #, a required radio for missing-vs-damaged, and a text box listing the parts needed). Explains up front that a shipped replacement gets a follow-up invoice, typically $5 + shipping.
- **`/docs/contact/thanks/`** (`docs/contact/thanks.md`) — the shared post-submit confirmation page every form redirects to. `eleventyExcludeFromCollections: true` keeps it out of nav/TOC. Its permalink must stay `docs/contact/thanks/index.html` — it was previously set to the bare `contact/thanks/index.html`, which silently built the page one directory up from where every link and the handler expected it; `_redirects` 301s the old `/contact/`, `/contact/thanks/`, and `/contact-success` paths to their `/docs/contact/...` equivalents for anyone with the old URLs bookmarked or emailed.
- **Layouts**: all the pages above use `_includes/support.liquid` — a trimmed copy of `guide.liquid` for non-guide content. Keeps the head/scripts, logo header, TOC, and the "Last modified" badge; drops the Version badge, which is assembly-guide-only metadata. Also used by the migrated `docs/troubleshooting/`/`docs/mods/`/`docs/shipping-and-returns/` articles (where "Last modified" is meaningful content history). `_includes/page.liquid` is a near-identical copy minus the "Last modified" badge — it was used by the contact pages before they moved to `support.liquid`, and as of this writing nothing in the repo uses it; confirm it's still genuinely orphaned before deleting it, and if it does get revived, note it's a hand-kept fork of `guide.liquid` with no shared partial, so a header/footer change needs applying to all three files.
- **Form markup**: written directly as raw HTML in each page's markdown (no shortcode) — there's no shared `feedbackForm`-style fragment because each of these forms has its own field set. Every such form must: POST to `/api/contact` (add `enctype="multipart/form-data"` and name the file input `photos[]` if it takes files), include name and email fields, include a field named `_subject` for the ticket subject, and include the honeypot markup pattern used on the existing forms (`class="hp-field"` wrapper + `tabindex="-1"` input named `website`) for spam deterrence — there's no CAPTCHA. Each page also has a hidden `#support-form-error` alert that its script shows when the URL has `?error=`.
- **Backend**: `functions/api/contact.js` has no fixed field list. It puts every non-control field (anything but `_subject`, `_redirect`, `website` and the files) into the ticket body as HTML, in form order, labelled from the field name (`kit_product` → "Kit Product"), plus the page it was sent from. The customer is looked up or created in FreeScout from the email address. It sends `imported: false`, so FreeScout treats the ticket like an incoming email (agent notifications, and the mailbox auto-reply if one is set). Uploads: at most 5 files, 8 MB each, 20 MB in all, and only JPEG, PNG, HEIC, WebP or PDF, checked from the file's first bytes, not its name. Success redirects (303) to `/docs/contact/thanks/`; a failure redirects back to the form's page (same host only) with `?error=validation|too_many_files|file_too_large|file_type|config|send`. Errors are logged with `console.error` (see the Pages project's Functions logs). `wrangler pages deploy` runs from the repo root in `pages.yml`, so `functions/` deploys with the site; no build step is needed for it.
- **FreeScout API key, required before the forms work**: set `FREESCOUT_API_KEY` as an encrypted variable on the Pages project (Cloudflare dashboard → Workers & Pages → `diyre-manuals` → Settings → Variables and Secrets), **separately for Production and Preview**. The key is in FreeScout → Manage → API & Webhooks. Optional: `FREESCOUT_URL` and `FREESCOUT_MAILBOX_ID` override the defaults in the function. A missing key gives `?error=config`.
- **Testing locally** without creating real tickets: run `npx wrangler pages dev _site --binding FREESCOUT_API_KEY=test --binding FREESCOUT_URL=http://127.0.0.1:<port>` with any small server on that port that answers `POST /api/conversations` with a 201, and check the JSON it receives.
- **History**: until 2026-12 the forms posted to `support-form-handler.php`, which emailed support@ over SMTP with PHPMailer from SiteGround. It was removed when the site moved to Cloudflare Pages, which can't run PHP.

## Where to make changes

- **Visual/theme tweaks**: `assets/css/custom.css` — loaded last (after all `core/` CSS), the intended override point. Prefer this over editing `core/` directly.
- **`core/assets/css/*.css`, `core/assets/js/*.js`, `.eleventy.js`** (shortcode wiring) — these are vendored/upstream-tracked files. Edits here are real merge-conflict risk if `upstream` is ever pulled from. Known high-conflict files if that happens: `core/assets/js/ui.js` (floating TOC + dark-mode code was heavily rewritten in this fork), `core/assets/css/ds__defaults.css` (typography rewritten: Open Sans instead of Recursive, plain `font-weight` instead of `font-variation-settings`), `.eleventy.js` (icomoon removed here vs renamed upstream), `_includes/libdoc_page.liquid` (deleted in this fork, replaced by `guide.liquid` — upstream still edits the old file).
- **Shortcode logic/markup**: `_data/libdocFunctions.js` (remember the restart gotcha above).
- **Site branding/config**: `settings.json` (remember the restart gotcha above). Notable custom keys already wired up: `siteLogoUrl`, `siteLogoMaxHeight` (previously dead config in upstream, now actually used in `guide.liquid`'s header).

## Key deviations from upstream (as of fork)

- Font: Recursive → Open Sans
- Dark mode removed entirely (`ds__dark_mode.css` deleted, toggle UI/logic stripped from `ui.js`)
- Icomoon icon font replaced with a custom icon shortcode system
- Floating TOC rewritten from `<details>/<summary>` to manual `div` + `style.display` toggle in `ui.js`
- `_includes/libdoc_page.liquid` → replaced wholesale by `_includes/guide.liquid`
- New: `tool`, `lightbox`, `feedbackForm`, `resCalc`, `stepParts`, `stepResistors`, `checks` shortcodes; Airtable parts data in `_data/partsCache.json`, refreshed through the Airtable connector (the old `scripts/fetch-parts.js` and its `airtable`/`dotenv` deps were removed 2026-12-09); `markdown-it-attrs`, `glightbox` deps
- Logo header + safety-precautions block added to `guide.liquid` (ported from the old Pico site's `_static` output), gated on `product` frontmatter being present

## Known open items / recent history

- The Pico guides (24, from the old `pico-manuals` site) were converted into this repo on the `pico-merge` branch (see `readme/PICO-CONVERSION.md`), merged into `main` and moved with the site to Cloudflare Pages on 2026-12-10. `pico-manuals` is archived on GitHub. The rest of the SiteGround → Cloudflare move (maps, wiki, DNS) is tracked in `diyre-docs/Hosting/cloudflare-migration-plan.md`.
- A live-site report ("lightbox and logo not loading on https://manuals.diy.re/ssdiy/") was raised but never diagnosed. It was made while the site was on SiteGround, whose bot detection blocked automated browser checks; on Cloudflare Pages (checked 2026-12-10) the page's logo, the glightbox CSS/JS and every script and stylesheet load (200). Drop this item if it isn't reported again.
- `assets/` contains ~150 files that were previously found deleted-but-uncommitted in git working tree at least once this project's history — if things look missing, check `git status` before assuming they were never added.

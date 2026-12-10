# Converting a Pico guide to libdoc

How assembly guides were moved from the old Pico site into this repo. It records the process and the decisions made while converting 73P 1.1 (`73p2.md`), which is the reference guide. The decisions still apply when writing or editing a guide. Read `readme/CLAUDE.md` first for the repo layout, the step pattern and the shortcodes; this file only adds what the conversion work established.

**The conversion is finished.** All 24 Pico guides are in this repo; the work was merged into `main` and went live on Cloudflare Pages on 2026-12-10. The Pico source is archived on GitHub (`DIY-Recording-Equipment/pico-manuals`, read-only), and the local `~/Sites/pico-manuals` copy has been deleted. Paths to it below are historical; to look at a Pico original, browse the archived repo.

## Ground rules

- The conversion was done on the `pico-merge` branch, now merged. New work goes on `main` (or a branch from it; every branch gets a Pages preview). Don't commit or push unless asked.
- The file name stays the Pico slug (`gbus.md` → `/gbus/`), so existing links and QR codes keep working.
- Use `73p2.md` as the model for structure, wording and markup. Write step text in the house style (the `diyre-manual-tone` skill): full sentences, imperative, terse.
- Leave out the Difficulty and Estimated Time fields. They were removed from every guide and from the template.
- Leave out the Soldering 101 section.
- **Images:**
  - Copy the full-size originals from `pico-manuals/assets/<slug>/` (now in the archived repo) into `assets/<slug>/`, never the `-600` thumbnails.
  - If an image isn't on disk, don't download it from the live site. Give the user the list of missing files and they'll find them locally. Download from manuals.diy.re only when the user says to, as they did for 73p's `finished.jpg`.
- **Dev server:**
  - Run `npx @11ty/eleventy --serve --port=8080` in the background.
  - Restart it after any change to `_data/libdocFunctions.js` or `settings.json`.
  - A missing image (or any missing file eleventy-img is asked for) fails that page's build with ENOENT in the server output. Check the output, not just the browser.

## Page structure

Follow `73p2.md` from top to bottom:

1. **Front matter.**
   - Fields: `layout`, `title`, `product`, `kit_sku`, `version`, `product_url`, `support_url`, `getting_started_url`.
   - Optional fields, set when they exist: `schematic_url`, `sorting_sheet_url`, `build_map_url`.
   - Show the schematic with the `{% if schematic_url %}` block, as in `mb2.md`.
   - Link the sorting sheet with the `iconCard` used in `15ips.md`.
2. **Intro and safety.** The welcome paragraph, then `{% safetyPrecautions %}`.
3. **Version notes.** Put these near the top as `{% alert '…', 'warning', 'Version Check' %}`.
4. **Tools.**
   - Required and Optional lists of `{% tool 'slug' %}`. Valid slugs are in `_data/tools.json`.
   - If the guide's tests use Room EQ Wizard, REW goes under **Required**.
   - The build map goes under Optional as an `iconCard`.
5. **Sections.**
   - Each bag gets `## Name (Bag N) {.step}`, a `---` under it, then an optional `### How It Works` with the block diagram as a linked image.
   - Each step is a `{% stepBlock %}` with `### Title {.step}`.
6. **Pico includes.** The `@[/mods/*]` snippets are written into the step as prose, adapted to the kit. `@[/tools/*]` becomes `{% tool %}`, and `@[/checks/*]` becomes `{% checks %}`. No `@[` may remain.
7. **Notes and warnings.**
   - They go inside their step block as `{% alert 'text', 'info'|'warning'|'danger'|'success', 'Title' %}`.
   - Pico's inline yellow "Important:" spans become `danger` alerts.
   - Part notes like "may be yellow or black" go in the part's Markings in Airtable (Parts table), so they show under the part in the parts list, not as an alert. COM-C003 and COM-C004 already have it.
8. **Ending.** Final Checks (`{% checks … %}`), then the test and calibration steps, then the "Build Completed!" step and Help Us Improve, exactly as in `73p2.md`.

## Parts lists from Airtable

Every step that uses parts gets `{% stepParts 'X.Y', kit_sku %}` inside its step block. Every step with resistors gets `{% stepResistors 'X.Y', kit_sku %}` placed **after** `{% endstepBlock %}`, so the table has the full page width. The data comes from Airtable; `readme/STEPPARTS-README.md` has the base, field IDs and cache format.

1. **Number the steps first.** `X.Y` is the guide's own numbering: section X, the Yth `{.step}` heading in it. The step-number text in the shortcode must match the BOM's Manual Step exactly. Manual Step is a single line text field, so `1.10` and `1.1` are different values.
2. **Fill in Manual Step on the kit's BOM rows.**
   - Match each Pico step's parts list to the BOM rows by RefDes.
   - Write the step number to Manual Step (`fldPsTsLrhlCaAkyb`) with the Airtable connector, in batches of 50.
   - Bags, boxes, labels, PCBs and sub-kits get no Manual Step, so they never show up.
   - A part that has no photo and shouldn't be shown (73p2's X2 harness, jumper and wire tie) also gets no Manual Step.
   - Show the user the mapping before writing it if anything is ambiguous.
3. **Refresh the cache.**
   - Fetch every BOM row that has a Manual Step and a KIT, with `list_records_for_table`:
     - table: `tbln1MHGO2B9894Jj`
     - fields: KIT, Manual Step, SKU, RefDes, Item Name, Qty, Markings, Type, Image
     - filter: isNotEmpty on `fldPsTsLrhlCaAkyb` and on `fld0cC95TXqKnNr8N`
     - pageSize 1000
   - The result is too big to show and gets saved to a tool-results file. Then run:

     ```
     python3 readme/scripts/refresh_parts_cache.py <tool-results file> _data/partsCache.json assets/parts --add KIT-XXX.XX
     ```

   - `--add` is only needed the first time a kit goes in. The script rebuilds every cached kit, prints what changed, and downloads part images that aren't in `assets/parts/` yet.
4. **Check the page.**
   - Rebuild (touch the `.md`). Confirm there's no "No parts found" or "Error loading" box and every part image loads.
   - Screenshot a few steps with `node readme/scripts/screenshot.cjs <url> <outdir> <heading-id> <name> …` and look at them.
5. **Missing images.** Tell the user which parts have no image. They add images in Airtable, and you refresh.

Discontinued kits with no BOM in Airtable (73P 1.0) use static HTML instead, in the same markup the shortcodes produce. See `73p.md`.

## Airtable naming conventions

These were applied to the whole base. Keep new data consistent with them, and fix the source in Airtable (Parts or BOMs) rather than working around it in the guide. A Parts change affects every kit that uses the part.

- **Part names** (Parts › Name, `fld2WBiXh3BGm23SL`):
  - Generic names get only the first letter capitalized ("24v DPDT signal relay").
  - Initialisms stay capitalized and count as the first letter.
  - Proper nouns and brand or product names stay capitalized ("Grayhill", "Silver Bullet", "Tone Cube").
- **Capacitor values:** lowercase decade letter and capital F, with an F added where it was missing. For example "220uF", "10pF", "2.2nF / 2200pF / .0022uF".
- **Voltages:** always lowercase v ("50v", "+/-21v"). Other units keep their case ("1W").
- **RefDes** (BOMs, `fldQsbiNippmZuWUb`):
  - The same capitalization rules apply. Designators (SW5, IC1, X2) and initialisms (XLR, DIN, LED, PCB, FP, DB, HW) stay capitalized.
  - Examples: "SW5 knob", "Top/bottom panel", "Rail (Bag 13)".
- **Resistor markings:** comma-separated band colors, spelled `gray` and `violet`, e.g. `yellow,violet,black,brown,brown`. Markings that aren't bands (`12R 5% 1W`) show as plain text.

## Media

- **Videos:** the user uploads them to the Shopify CDN and gives you the URLs. Embed them as in `73p2.md`, with the poster frame in `assets/<slug>/`:

  ```html
  <aside class="widget widget-video">
  <video controls preload="none" playsinline poster="/assets/<slug>/<name>-thumb.jpg">
  <source src="https://cdn.shopify.com/videos/c/o/v/<id>.mp4" type="video/mp4">
  </video>
  </aside>
  ```

  Until the user has uploaded them, or for a guide that stays on YouTube (`73p.md`), use the same `aside` with a `youtube-nocookie.com/embed/<id>` iframe. The CSS already sizes both. Ask the user which they want.
- **Schematics:** usually in Shopify Files (`cdn.shopify.com/s/files/1/0698/2265/files/…`). Use the link from the Pico guide, or find the file with the Shopify connector.
- **Sorting sheets:** copy the PDF to `assets/<slug>/` and set `sorting_sheet_url`.

## G Bus (converted)

Decisions from the G Bus conversion that apply to later guides:

- **No block diagrams.** Pico sections that have only an explanatory intro keep it under `### How It Works`, without an image.
- **Sub-bags.** Where a Pico step covers several sub-bags (G Bus 10.1 is sub-bags 10.1 and 10.2), say so in the step text. The sorting sheet PDF shows which resistors are in which bag, which is the quickest way to map resistor rows to steps.
- **Shared rows.** A BOM row whose parts are used across several steps (the G Bus lid screws also fasten the U-bracket) gets the step where it is first used, and the later step's text refers back to it.
- **Duplicate rows.** Check for RefDes that appear in two BOM rows. G Bus had R27 in both its own row and the bag 7 10k row; the bag 7 row was corrected to "R28, R32, R33, R40".
- **Calibration and lid.** When calibration needs the trimpots exposed, put Final Checks before a `## Calibration {.step}` section and make the lid its last step.
- **Parts left out of the parts lists:** the G Bus wiring harnesses (H036, H037), ribbon cables (H031, H033, H035), switch caps (K013) and IN switch (E032) have no Manual Step. The knobs and knob inserts (K011, K012), chassis parts (HW-C051 to HW-C054), meter (Z014) and transformers (X012) were later taken out too, because they have no images. Steps 10.4, 11.1, 12.7 and 13.4 have no parts left, so they have no `stepParts`.
- **Quotes in part names.** `stepParts` now escapes the alt text, so part names with `"` (`Quick-connect terminal 0.110"`) render correctly.

## Colour Duo (converted)

Decisions from the Duo conversion:

- **Per-channel bags.** Sections 7-12 are built once per channel, and the BOM has one row per channel for each of those parts (from the L and R sub-kits). Only one row of each pair has a Manual Step, so the parts lists show the parts for one channel. The section 7 intro says so.
- **Pico's H1 groups** (I/O Board, Drawer, Populating the Channels, Chassis) have no equivalent in the step numbering. Their text went into the intros of sections 1, 6 and 7.
- **Two schematics and two build maps.** `schematic_url` is the I/O board and `drawer_schematic_url` the drawer, both linked in the `{% if schematic_url %}` block. `io_build_map_url` and `build_map_url` hold the two build maps, which share one `iconCard`.
- **PCB revision note.** Step 6.6 differs between drawer PCB v1.1 and v1.2+. The top Version Check alert points to it, and the v1.1 instructions are a warning alert in the step.
- **No full-size test image.** Pico only had `audio-tests-600.jpg`, so the optional audio test step uses the YouTube video embed instead of an image.
- **Shared rows.** The 14 bracket screws (HW-S027) are listed in 13.4; 13.5 uses the remaining six and refers back.
- **Left out of the parts lists:** the TRS nut and washer (COM-J011, COM-J012), the captive thumb screws (HW-S023), the SMD LED (COM-D018) and the hex key (HW-Y016). The Duo's chassis parts (HW-C037 to HW-C042: case, L-brackets, lid, rack ears, front panel) are also left out because they have no images.
- **Parts without images:** in every guide, leave a non-resistor part out of the parts lists (no Manual Step) if it has no image in Airtable. Resistors are fine without one, since `stepResistors` shows color codes instead. If a step has no parts left, remove its `stepParts`.

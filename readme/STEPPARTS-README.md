# stepParts and stepResistors

`{% stepParts %}` and `{% stepResistors %}` list the parts for one assembly step: positions (RefDes), part name, quantity, image and markings. They read from `_data/partsCache.json`, which is a snapshot of the BOMs in Airtable. Part images live in `assets/parts/`.

The cache is refreshed by Claude through the **Airtable connector**: it fetches the BOM rows, then `readme/scripts/refresh_parts_cache.py` turns the saved result into the cache and downloads new images. There's no API key or `.env` to manage, and the build never contacts Airtable. Both the cache and the images are committed to git, so a deploy builds from exactly what's in the repo.

## Using the shortcodes in a guide

1. Give the guide a `kit_sku` in its front matter, matching the kit's SKU in Airtable:

   ```yaml
   kit_sku: KIT-040.02
   ```

2. Put the shortcode in the step, with the step number and `kit_sku`:

   ```liquid
   {% stepParts '2.1', kit_sku %}
   {% stepResistors '2.2', kit_sku %}
   ```

   - `stepParts` shows every part for that step except resistors.
   - `stepResistors` shows only resistors (Type contains "COM Resistor"), as a table with color codes. Put it after `{% endstepBlock %}`, not inside the step block, so the table gets the full page width. Markings that aren't band colors (e.g. `12R 5% 1W`) show as plain text.

3. The step number must match the **Manual Step** value on the kit's BOM rows in Airtable exactly. It's the guide's own numbering: `2.1` is the first `{.step}` heading in section 2, and `1.10` is the tenth heading in section 1 (it's a text field, so `1.10` and `1.1` are different steps).

4. Ask Claude to refresh the parts cache for that kit (see below), then check the page.

## Refreshing the cache

Ask Claude something like "refresh the parts cache for KIT-040.02", or "refresh the parts cache for every guide" after BOM changes in Airtable. Claude then:

1. **Finds the kits.** It reads `kit_sku` from the guide's front matter, or from every guide at the repo root for a full refresh.
2. **Reads the BOM rows.** In the BOMs table, it takes every row whose **KIT** contains the kit SKU and that has a **Manual Step**. Rows with no Manual Step (bags, labels, boxes, PCBs, sub-kits) are skipped.
3. **Writes the cache.** It replaces that kit's entry in `_data/partsCache.json` (format below), then updates `recordCount` and `lastUpdated`. Other kits are left alone unless it's a full refresh.
4. **Saves the images.** For each part with an **Image**, it saves the file as `assets/parts/<SKU>.<ext>`, for example `assets/parts/COM-C034.png`. Airtable's attachment links expire after a few hours, so the image is downloaded during the refresh, and the cache stores the local path only (`airtableUrl` is left empty).
5. **Checks the page.** It confirms each `stepParts` / `stepResistors` in the guide renders parts rather than a "No parts found" box, and that every image loads.

To fix a wrong name, marking or image, edit the **Parts** table in Airtable, then ask for a refresh. Editing `partsCache.json` by hand works, but the next refresh overwrites it.

### Where the data lives in Airtable

Base **DIYRE Inventory** (`appli9y3ySiq4lzMt`), table **BOMs** (`tbln1MHGO2B9894Jj`). One row is one part in one kit.

| Cache key | BOMs field | Field ID | Notes |
|---|---|---|---|
| (kit key) | KIT | `fld0cC95TXqKnNr8N` | Linked record; its name is the kit SKU, e.g. `KIT-040.02` |
| (step key) | Manual Step | `fldPsTsLrhlCaAkyb` | Single line text, e.g. `2.1` or `1.10`. Used as the step key exactly as typed, so write `1.1`, not `1.10`, for step 1.1. Rows without one are skipped |
| `sku` | SKU | `fldyp0ln93dSSs2tE` | Linked part, e.g. `COM-C034`. Also the image file name |
| `refdes` | RefDes | `fldQsbiNippmZuWUb` | e.g. `C8, C14, C20` |
| `itemName` | Item Name | `fldJPTjZI97Eumnl6` | Lookup of the part's Name |
| `qty` | Qty | `fldNZgmEohfqhmUfI` | Written as a string with two decimals, e.g. `"3.00"` |
| `markings` | Markings | `fldm1ZBNRClvHBbCp` | Lookup of the part's Markings (Parts table, `fldmtQr2mIDHotcOv`) |
| `type` | Type | `fldTbpFtE9qfQMiLN` | Lookup of the part's Type, e.g. `COM Capacitor`. Drives the resistor/non-resistor split |
| `image` | Image | `fldrJijCkeUOQ5xGQ` | Lookup of the part's Image attachment |

Markings, Name, Type and Image belong to the part (**Parts** table, `tblsFEsoyFJFEiWfH`), so a change there affects every kit that uses the part.

### Cache format

```json
{
  "lastUpdated": "2026-12-09T20:00:00.000Z",
  "recordCount": 45,
  "data": {
    "KIT-040.02": {
      "4.1": [
        {
          "sku": "COM-C034",
          "refdes": "C8, C14, C20",
          "itemName": "47uF electrolytic NP",
          "qty": "3.00",
          "markings": "",
          "type": "COM Capacitor",
          "image": "/assets/parts/COM-C034.png",
          "imageModified": "2026-12-09T20:00:00.000Z",
          "airtableUrl": ""
        }
      ]
    }
  }
}
```

`image` is empty when the part has no image in Airtable; the part then shows as text only.

## Troubleshooting

- **"No parts data found for kit_sku …"**: the kit isn't in the cache yet. Ask for a refresh.
- **"No parts found for step X.X"**: no BOM row for that kit has that Manual Step, or the step only has resistors (use `stepResistors`). Check the Manual Step values in Airtable.
- **A part shows without an image**: the part has no Image in Airtable, or the file is missing from `assets/parts/`. A missing image file also stops the page from building, so check the build output.
- **After changing the shortcode code** (`_data/libdocFunctions.js`), restart the dev server; a rebuild alone keeps the old version.

## Output

```html
<div class="step-parts">
  <div class="part">
    <p>C8, C14, C20<br>47uF electrolytic NP (x3)</p>
    <img src="/assets/parts/COM-C034.png" alt="47uF electrolytic NP">
    <p>markings, if any</p>
  </div>
</div>
```

The quantity appears only when it's more than 1. Styling is in `assets/css/custom.css` (`.step-parts`, `.part`).

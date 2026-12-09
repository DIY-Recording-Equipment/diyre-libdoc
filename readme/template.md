---
# GUIDE TEMPLATE — copy this file, rename it to your product's slug (e.g. mykit.md), then:
# 1. Replace every PRODUCT NAME / PRODUCT-SLUG / KIT-XXX.XX placeholder below and in the body.
# 2. Put real photos in /assets/PRODUCT-SLUG/ and swap out the placeholder.jpg stepBlock/lightbox
#    references (from /assets/template/placeholder.jpg) for them.
# 3. Duplicate/remove step sections in the body as needed for your kit's actual bags/steps.
# 4. Delete these comment lines.
layout: guide.liquid
title: PRODUCT NAME Assembly Guide
product: PRODUCT NAME
kit_sku: KIT-XXX.XX
version: "1.0"
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/PRODUCT-SLUG
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/PRODUCT-SLUG/PRODUCT-SLUG-sorting-1.0.pdf
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/PRODUCT-SLUG_Schematic.pdf
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

<!-- Optional: use this alert for version notices, known issues, etc. Delete if not needed. -->
{% alert 'Version-specific note goes here, or delete this alert.', 'warning', 'Version Check' %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every part in the kit, download and print the [Component Sorting Sheet](/assets/PRODUCT-SLUG/PRODUCT-SLUG-sorting-1.0.pdf)', '/assets/pdf-download.png' %}

## Soldering 101

---

If this is your first time soldering, follow the 8-second soldering process below. Once you’re confident in your ability to make clean solder joints, you can relax the timing and find your own rhythm. But for your first project, follow it strictly to build good habits.

{% lightbox '/assets/solder/1-clean.jpg', '/assets/solder/2-heat.jpg', '/assets/solder/3-solder.jpg', '/assets/solder/4-heat-more.jpg', '/assets/solder/5-trim.jpg', '/assets/solder/6-finished.jpg', 'sm' %}

1. **Clean** the tip.
    1. Clean with a wire sponge before every solder joint.
    1. Apply a little solder to the tip, this is called “tinning.”
2. **Heat** for 5 seconds.
    1. Place the iron where the pad and the component lead meet.
    2. Touch the pad and the lead with the side of the tip. Heat is transferred on the side of the tip, not the point.
3. Add **solder** for 1 second.
    1. Add solder where the tip, pad, and lead meet.
    1. Err on the side of too little solder.
    3. Keep the tip still while you add solder.
4. **Heat** for 2 more seconds.
    1. Keep the tip still after you finish applying solder.
5. **Trim** the lead.
    1. Allow the joint to cool for a few seconds, then clip the excess lead right at the solder joint.
6. **Done!**
    1. Your finished solder joint should be a perfectly uniform and shiny tent that covers the entire pad.
    2. If your joint looks like a blob, use less solder and heat the pad longer next time.
    3. If you can still see some of the pad, use more solder next time.

<!--
Below is one bag/section with its standard step pattern: {% stepBlock %} wraps a photo together
with the heading + instructions that follow it, laying the image to the left of the text on wide
screens. Duplicate this pattern for each bag/section of the build. Give each numbered heading the
`{.step}` class so it's picked up by the table of contents and step numbering.

Dividers: put a `---` line under every section (##) heading, and between every step. Don't put
one directly before a section heading: the heading's own divider follows it.
-->

## Section Name (Bag 1) {.step}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Step Title {.step}

Step instructions go here.
{% endstepBlock %}

## Resistors (Bag X) {.step}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

## Capacitors (Bag X) {.step}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.
{% endstepBlock %}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Populate Large Capacitors {.step}

These capacitors are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.
{% endstepBlock %}

<!--
Alternative to resCalc / manual step-by-step above: if this kit's BOM is in Airtable,
tag steps with `{% stepParts 'X.X' %}` (or `{% stepResistors 'X.X' %}` for resistor-only
steps) instead of writing out generic instructions per part. See STEPPARTS-README.md.
-->

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'transistor', 'resistor', 'solder', 'trim' %}

---
{% stepBlock '/assets/template/placeholder.jpg', 'md' %}
### Congratulations! {.step}

You've completed building your {{ product }}. Have a question or problem? [Drop us a line.](https://support.diy.re)
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

---
layout: guide.liquid
title: DOA Colour Assembly Guide
product: DOA Colour
kit_sku: KIT-041.03
version: "1.1"
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/doa-colour-kit
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/doa/doa-sorting-1.1.pdf
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/DOA_Colour_schem_1.1.pdf?11950523102407337242
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

{% alert 'Before you begin, check the revision of your PCB. If it says "Rev A 2015" on the top side, follow the [Rev A assembly guide](https://www.diyrecordingequipment.com/pages/doa-colour-assembly-guide). If it does not say "Rev A" on the top, you are on the correct page.', 'warning', 'Version Check' %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every part in the kit, download and print the [Component Sorting Sheet](/assets/doa/doa-sorting-1.1.pdf)', '/assets/pdf-download.png' %}

## Standoffs, Header and DOA Sockets (Bag 1) {.step}

---
{% stepBlock '/assets/doa/colour-standoffs.jpg', 'md' %}
### Insert Standoffs {.step}

Note that there are two different ends on the plastic standoffs. The locking end has tabs with a right angle to prevent them from being removed after installation, while the non-locking end has smooth tabs. Insert the locking ends of the standoffs from the bottom of the PCB.
{% endstepBlock %}

---
{% stepBlock '/assets/doa/colour-header.jpg', 'md' %}
### Populate 8-Pin Header {.step}

Insert the 8-pin header into the holes marked "CON1." Make sure to place the short, silver pins through the bottom of the PCB so that the PCB rests on the black plastic posts. Solder the header from the top of the PCB.

{% alert 'Do not trim the header leads after soldering.', 'warning', 'Note' %}
{% endstepBlock %}

---
{% stepBlock '/assets/doa/tape-sockets.jpg', 'md' %}
### Tape DOA Sockets {.step}

Place the six DOA sockets in the PCB from the top. Then hold them in place with a piece of low-tack tape.
{% endstepBlock %}

---
{% stepBlock '/assets/doa/solder-sockets.jpg', 'md' %}
### Solder DOA Sockets {.step}

Solder the sockets from the bottom of the PCB.
{% endstepBlock %}

## Resistors (Bag 2) {.step}

---
{% stepBlock '/assets/doa/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/doa/res-place.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/doa/res-solder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/doa/res-trim.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

## Capacitors (Bag 3) {.step}

---
{% stepBlock '/assets/doa/caps-small.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.
{% endstepBlock %}

---
{% stepBlock '/assets/doa/caps-large.jpg', 'md' %}
### Populate Large Capacitors {.step}

The three 100uF capacitors are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place them with the positive lead in the pad next to the "+" marking on the PCB.

The 470uF capacitor is not polarized and can be placed in either direction. Double check the orientation of the polarized capacitors, then solder and trim.
{% endstepBlock %}

## DOA {.step}

---
{% stepBlock '/assets/doa/insert-doa.jpg', 'md' %}
### Insert DOA {.step}

Assemble the DOA by following the [RED-25 Assembly Guide](https://www.diyrecordingequipment.com/pages/red-25-assembly-guide). Once assembled, insert the DOA into the socket.
{% endstepBlock %}

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'resistor', 'solder' %}

---
{% stepBlock '/assets/doa/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [DOA Colour troubleshooting guide](/docs/troubleshooting/product/doa-colour-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

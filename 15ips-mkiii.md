---
layout: guide.liquid
title: 15IPS mkIII Assembly Guide
product: 15IPS Colour mkIII
kit_sku: KIT-012.06
version: "mkIII (2024)"
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/15ips-tape-saturation-colour-mkii
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/15ips-mkiii/15ips-mkiii-sorting.pdf
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/15IPS_mkIII_Schematic.pdf?v=1713884579
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

{% alert 'This guide is for the 15IPS mkIII (2024). If you purchased the earlier version, see the [15IPS mkII assembly guide](/15ips/).', 'warning', 'Version Check' %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every part in the kit, download and print the [Component Sorting Sheet](/assets/15ips-mkiii/15ips-mkiii-sorting.pdf)', '/assets/pdf-download.png' %}

## Standoffs and Header (Bag 1) {.step}

---
{% stepBlock '/assets/15ips-mkiii/colour-standoffs.jpg', 'md' %}
### Insert Standoffs {.step}

Note that there are two different ends on the plastic standoffs. The locking end has tabs with a right angle to prevent them from being removed after installation, while the non-locking end has smooth tabs. Insert the locking ends of the standoffs from the bottom of the PCB.
{% endstepBlock %}

---
{% stepBlock '/assets/15ips-mkiii/colour-header.jpg', 'md' %}
### Populate 8-Pin Header {.step}

Insert the 8-pin header into the holes marked "CON1." Make sure to place the short, silver pins through the bottom of the PCB so that the PCB rests on the black plastic posts. Solder the header from the top of the PCB.

{% alert 'Do not trim the header leads after soldering.', 'warning', 'Note' %}
{% endstepBlock %}

## Resistors (Bag 2) {.step}

---
{% stepBlock '/assets/15ips-mkiii/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/15ips-mkiii/res-place.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/15ips-mkiii/res-solder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/15ips-mkiii/res-trim.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

## Diodes (Bag 3) {.step}

---
{% stepBlock '/assets/15ips-mkiii/diodes.jpg', 'md' %}
### Populate Diodes {.step}

There are two kinds of diodes in this bag. The 1N914s are black and red. The BAT42s may be blue and black or red and black; if they are red and black, check the body for the marking "42."

Place each diode so that the line on the component matches the line on the PCB. Double check the orientation, then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/15ips-mkiii/led.jpg', 'md' %}
### Populate LED {.step}

Place the LED so that the longer leg goes through the hole with a "+" marking. Double check the polarity, then solder.
{% endstepBlock %}

## Transistors (Bag 4) {.step}

---
{% stepBlock '/assets/15ips-mkiii/trans-bc327.jpg', 'md' %}
### Populate BC327 Transistors {.step}

There are two different types of transistors in this bag: some with silver markings on top and some without. Those without a marking are the BC327s. Place them in the positions that have an outline of the transistor instead of a filled-in shape: T1, T2, T5 and T7. Make sure the transistors are aligned so the flat edge matches that of the outline on the board. Then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/15ips-mkiii/trans-bc337.jpg', 'md' %}
### Populate BC337 Transistors {.step}

Place the transistors that do have a silver marking in the positions with a filled-in shape: T3, T4 and T6. Check that they are all oriented according to the shape on the PCB, then solder and trim.
{% endstepBlock %}

## Capacitors (Bag 4 Cont.) {.step}

---
{% stepBlock '/assets/15ips-mkiii/caps-small.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.
{% endstepBlock %}

---
{% stepBlock '/assets/15ips-mkiii/caps-large.jpg', 'md' %}
### Populate Large Capacitors {.step}

These capacitors are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.
{% endstepBlock %}

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'diode', 'transistor', 'resistor', 'solder' %}

---
{% stepBlock '/assets/15ips-mkiii/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [15IPS troubleshooting guide](/docs/troubleshooting/product/15ips-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).

Once your 15IPS is working, you can try these mods:

- [Less distortion (30IPS mod)](/docs/mods/15ips-less-distortion/)
- [Change the resonant filter (head bump)](/docs/mods/15ips-mkii-change-filter/)
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

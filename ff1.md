---
layout: guide.liquid
title: FF1 Assembly Guide
product: FF1 Fuzz Colour
kit_sku: KIT-099.01
version: false
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/ff1-fuzz-colour
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/ff1/FF1_Sorting_Sheet_1.3.pdf
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/FF1_1.0_Schematic.pdf?v=1587567682
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every part in the kit, download and print the [Component Sorting Sheet](/assets/ff1/FF1_Sorting_Sheet_1.3.pdf)', '/assets/pdf-download.png' %}

## Standoffs and Header (Bag 1) {.step}

---
{% stepBlock '/assets/ff1/colour-standoffs.jpg', 'md' %}
### Insert Standoffs {.step}

Note that there are two different ends on the plastic standoffs. The locking end has tabs with a right angle to prevent them from being removed after installation, while the non-locking end has smooth tabs. Insert the locking ends of the standoffs from the bottom of the PCB.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/colour-header.jpg', 'md' %}
### Populate 8-Pin Header {.step}

Insert the 8-pin header into the holes marked "CON1." Make sure to place the short, silver pins through the bottom of the PCB so that the PCB rests on the black plastic posts. Solder the header from the top of the PCB.

{% alert 'Do not trim the header leads after soldering.', 'warning', 'Note' %}
{% endstepBlock %}

## Resistors (Bag 2) {.step}

---
{% stepBlock '/assets/ff1/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/ff1/res-place.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/halfwattres-place.jpg', 'md' %}
### Place 1/2 Watt Resistors {.step}

This kit has two larger 1/2 watt resistors. Place and solder them like the rest.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/res-solder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/res-trim.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

## Diodes and Capacitors (Bag 3) {.step}

---
{% stepBlock '/assets/ff1/dio-place.jpg', 'md' %}
### Populate Diodes {.step}

Place each diode so that the line on the component matches the line on the PCB. Double check the orientation, then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/caps-small.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.
{% endstepBlock %}

## IC Socket and Transistors (Bag 4) {.step}
---
{% stepBlock '/assets/ff1/tape-socket.jpg', 'md' %}
### Tape and Solder IC Socket {.step}

Insert the IC socket so that the notch on the socket aligns with the marking on the PCB. Secure it in place with tape. Then flip the PCB over and solder it in place. Remove the tape.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/2N3904.jpg', 'md' %}
### Place and Solder 2N3904 Transistor {.step}

Place the 2N3904 transistor and bend its leads to hold it in place for soldering. Make sure the transistor is aligned so the flat edge matches that of the outline on the board. Then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/2N2369A.jpg', 'md' %}
### Place and Solder 2N2369A Transistor {.step}

Place the 2N2369A transistor and bend its leads to hold it in place.

On this transistor, there is a little metal tab that sticks out from the metal case. Make sure this is aligned with the markings on the PCB. Then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/ff1/caps-large.jpg', 'md' %}
### Populate Large Capacitors {.step}

These capacitors are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.
{% endstepBlock %}

## IC (Bag 5) {.step}

---
{% stepBlock '/assets/ff1/ic-place.jpg', 'md' %}
### Place IC in Socket {.step}

The leads of the IC must be slightly bent to fit perfectly into the socket. Press one row of leads against a flat surface until they form a 90-degree angle with the body of the IC. Then do this for the other row.

IC polarity is indicated by a dot or notch on one side of the body. Align this side with the notch in the socket. Place the IC in this direction, and press it completely into the socket.
{% endstepBlock %}

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'diode', 'transistor', 'resistor', 'solder' %}

---
{% stepBlock '/assets/ff1/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [FF1 troubleshooting guide](/docs/troubleshooting/product/ff1-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

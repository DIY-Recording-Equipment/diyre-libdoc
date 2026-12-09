---
layout: guide.liquid
title: Toneloc Assembly Guide
product: Toneloc
kit_sku: KIT-040.02
version: "2.0"
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/toneloc-level-loc-compressor-colour
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/toneloc/toneloc-sorting-2.0.pdf
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

{% alert 'This guide is for the Toneloc 2.0. If you purchased the earlier version, see the [Toneloc 1.0 assembly guide](https://www.diyrecordingequipment.com/pages/tone-loc-assembly-guide).', 'warning', 'Version Check' %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every part in the kit, download and print the [Component Sorting Sheet](/assets/toneloc/toneloc-sorting-2.0.pdf)', '/assets/pdf-download.png' %}

## Standoffs and Header (Bag 1) {.step}

---
{% stepBlock '/assets/toneloc/colour-standoffs.jpg', 'md' %}
### Insert Standoffs {.step}

Note that there are two different ends on the plastic standoffs. The locking end has tabs with a right angle to prevent them from being removed after installation, while the non-locking end has smooth tabs. Insert the locking ends of the standoffs from the bottom of the PCB.
{% endstepBlock %}

---
{% stepBlock '/assets/toneloc/colour-header.jpg', 'md' %}
### Populate 8-Pin Header {.step}

Insert the 8-pin header into the holes marked "CON1." Make sure to place the short, silver pins through the bottom of the PCB so that the PCB rests on the black plastic posts. Solder the header from the top of the PCB.

{% alert 'Do not trim the header leads after soldering.', 'warning', 'Note' %}
{% endstepBlock %}

---
{% stepBlock '/assets/toneloc/ic-socket.jpg', 'md' %}
### Tape and Solder IC Socket {.step}

Insert the IC socket so that the notch on the socket aligns with the marking on the PCB. Secure it in place with tape. Then flip the PCB over and solder it in place. Remove the tape.
{% endstepBlock %}

## Transistors, Header and IC {.step}

---
{% stepBlock '/assets/toneloc/transistors.jpg', 'md' %}
### Populate Transistors {.step}

There are two important things to note about transistors. First, the orientation: one side of the body is flat while the other is round. And second, the part number: carefully check the markings on the sorting sheet against those on the body before inserting them.

Identify the transistors, place them in the correct positions and orientation, double check, and then solder and trim.

{% stepParts '2.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/toneloc/header.jpg', 'md' %}
### Tape and Solder Header {.step}

Place the 3-pin header with the longer side of the pins facing up. As you did with the IC socket, tape the header in place, flip the PCB, and solder.

For the moment, set aside the black, plastic jumper. You will use this at the end to set the release option.
{% endstepBlock %}

---
{% stepBlock '/assets/toneloc/ic.jpg', 'md' %}
### Place IC in Socket {.step}

The leads of the IC must be slightly bent to fit perfectly into the socket. Press one row of leads against a flat surface until they form a 90-degree angle with the body of the IC. Then do this for the other row.

IC polarity is indicated by a dot or notch on one side of the body. Align this side with the notch in the socket. Place the IC in this direction, and press it completely into the socket.
{% endstepBlock %}

## Small Capacitors {.step}

---
{% stepBlock '/assets/toneloc/caps-small.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.

{% alert 'The capacitor colors have changed since these photos were taken. Go by the values and markings below, not the colors in the photo.', 'warning', 'Note' %}

{% stepParts '3.1', kit_sku %}
{% endstepBlock %}

## Large Capacitors {.step}

---
{% stepBlock '/assets/toneloc/caps-large.jpg', 'md' %}
### Populate Large Capacitors {.step}

Some of these capacitors are polarized, so they must be placed in a certain direction. The polarized capacitors are marked with a stripe on the body. On these the positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.

{% stepParts '4.1', kit_sku %}
{% endstepBlock %}

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'transistor', 'ic', 'solder' %}

## Set Release Option {.step}

---
### Place the Jumper {.step}

Place the jumper you set aside in the Tape and Solder Header step on the 3-pin header to set the release time. FST is the default option, which matches the behavior of the original unit. SLO is slower than the original release time, and will make the compression smoother and less aggressive. Part of the character of the Toneloc is that the release time varies based on the input level, so there is no single time constant for either setting.

{% alert 'To match your Toneloc 2.0 to a Toneloc 1.0, use the FST setting.', 'success', 'Tip' %}

---
{% stepBlock '/assets/toneloc/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [Toneloc troubleshooting guide](/docs/troubleshooting/product/toneloc-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

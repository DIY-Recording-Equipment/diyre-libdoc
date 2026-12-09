---
layout: guide.liquid
title: SS VCA Assembly Guide
product: SS VCA
kit_sku: KIT-114.01
version: false
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/ssvca
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/ssvca/ssvca-sorting.pdf
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/SS_VCA_1.0_Schematic.pdf?v=1744651077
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
{% tool 'flathead' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every part in the kit, download and print the [Component Sorting Sheet](/assets/ssvca/ssvca-sorting.pdf)', '/assets/pdf-download.png' %}

## Standoffs, Header and IC Socket (Bag 1) {.step}

---
{% stepBlock '/assets/ssvca/colour-standoffs.jpg', 'md' %}
### Insert Standoffs {.step}

Note that there are two different ends on the plastic standoffs. The locking end has tabs with a right angle to prevent them from being removed after installation, while the non-locking end has smooth tabs. Insert the locking ends of the standoffs from the bottom of the PCB.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/colour-header.jpg', 'md' %}
### Populate 8-Pin Header {.step}

Insert the 8-pin header into the holes marked "CON1." Make sure to place the short, silver pins through the bottom of the PCB so that the PCB rests on the black plastic posts. Solder the header from the top of the PCB.

{% alert 'Do not trim the header leads after soldering.', 'warning', 'Note' %}
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/ic-sockets.jpg', 'md' %}
### Tape and Solder IC Sockets {.step}

Insert the IC sockets so that the notches on the sockets align with the markings on the PCB. Secure them in place with tape. Then flip the PCB over and solder them in place. Remove the tape.
{% endstepBlock %}

## Resistors (Bag 2) {.step}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/ssvca/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Identify the resistors for the R, G, and B positions and set them aside. Do not bend them in this step. For the remaining resistors, bend the leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/res-place.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors (except for R, G, and B) into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/res-solder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/res-trim.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/vert-res-place.jpg', 'md' %}
### Place and Solder Vertical Resistors {.step}

For the remaining resistors (R, G, and B), bend one lead 180 degrees so it is parallel with the body of the resistor. Leave the other lead straight. Then place the resistors so that the straight lead of each goes through the circled pad. Solder and trim.
{% endstepBlock %}

## Other Passive Components (Bag 3) {.step}

---
{% stepBlock '/assets/ssvca/diode.jpg', 'md' %}
### Populate Diode {.step}

Place the diode so that the line on the component matches the line on the PCB. Double check the orientation, then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/caps-small.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/cap-tant.jpg', 'md' %}
### Populate Tantalum Capacitor {.step}

The larger, yellow capacitor is tantalum. It is polarized, so it must be placed in a certain direction. The positive lead is slightly longer and marked with a "+" symbol. Align this lead with the "+" on the PCB. Double check the orientation, then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/switches.jpg', 'md' %}
### Populate Switches {.step}

Place the slide switches and use a small screwdriver to bend a couple of the leads against the bottom of the PCB. Solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/trimpot.jpg', 'md' %}
### Populate Trimpot {.step}

Populate the trimpot in the orientation marked on the PCB. Leave the trimmer alone for now; we will set it in another step.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/caps-large.jpg', 'md' %}
### Populate Large Capacitors {.step}

These capacitors are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.
{% endstepBlock %}

## ICs (Bag 4) {.step}

---
{% stepBlock '/assets/ssvca/vca.jpg', 'md' %}
### Populate VCA {.step}

Place the right-angle side of the 7-pin connectors through the VCA sub-board from the front and solder it so that the sides of the black plastic posts sit flush with the PCB. Then install this assembly in the IC2 position.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/ics.jpg', 'md' %}
### Place ICs in Sockets {.step}

The leads of the ICs must be slightly bent to fit perfectly into the sockets. For each IC, press one row of leads against a flat surface until they form a 90-degree angle with the body of the IC. Then do this for the other row.

IC polarity is indicated by a dot or notch on one side of the body. Align this side with the notch in the socket. Place all of the ICs in this direction, and press them completely into the sockets.
{% endstepBlock %}

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'diode', 'resistor', 'solder', 'ic' %}

## Calibration {.step}

---
The SS VCA requires just one parameter to be calibrated: the make-up gain. The make-up gain is variable so that you can adjust it depending on the amount of compression you typically use. But for a good starting point, we will set it to 3dB. If you are using the SS VCA in a 500-series rack, the following steps will be easier with an extender like the [500EXT](https://www.diyrecordingequipment.com/products/500ext-500-series-extender-kit).

---
{% stepBlock '/assets/ssvca/rew.jpg', 'md' %}
### Set Up for Testing {.step}

Download and install [Room EQ Wizard](https://www.roomeqwizard.com/) on your computer. In Preferences, choose your audio interface for the Input and Output Device and set the Input and Output to the left/channel 1.

Connect the Colour host with the SS VCA to the left/channel 1 of your interface.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/rew-unity.png', 'md' %}
### Check Unity Gain {.step}

Set your Colour host so that the Colour section is engaged but all of the Colours are bypassed. For example, on the Colour Palette mkII, the IN switch should be in, but all Colour switches should be out. If your host has a trim, set it to unity gain.

In REW, open the Generator module and set it to:

- Tones, Sine
- Frequency Hz: 1000
- -30dBFS

Push the green play button and open REW's Levels module. Make sure the signal is coming back into the input at or very close to -30dBFS. This is unity gain. If you are not getting unity gain, check your connections.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/rew-cal.png', 'md' %}
### Calibrate Gain {.step}

Set SW1 to 2:1 and SW2 to FAST.

Engage the SS VCA and set the Colour knob completely counter-clockwise. The level on the In meter in REW should change slightly when you engage the SS VCA.

Adjust VR1 on the SS VCA until the In level is -27dBFS (3dB gain). Your SS VCA is now calibrated.
{% endstepBlock %}

---
{% stepBlock '/assets/ssvca/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build! To begin using your SS VCA, plug it into a host such as the Colour Palette and turn the Colour knob to begin compressing.

The SS VCA has a fixed threshold, so the Colour knob on the host controls the amount of compression by controlling the input level to the SS VCA. The ratio and attack/release time constants are set with SW1 and SW2. The ratios are 2:1 and 8:1. The attack/release times are 2ms/20ms for FAST and 20ms/200ms for SLOW.

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [SS VCA troubleshooting guide](/docs/troubleshooting/product/ss-vca-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

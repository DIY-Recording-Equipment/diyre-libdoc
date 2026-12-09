---
layout: guide.liquid
title: Colourupter Assembly Guide
product: Colourupter
kit_sku: KIT-019.03
version: "2.5"
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/colourupter
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
sorting_sheet_url: /assets/colourupter/colourupter-sorting-2.0.pdf
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/Colourupter_2.5_Schematic.pdf?v=1716300129
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

{% alert 'Before you begin, check the revision of your PCB. If it has the version number "v2.5" on the bottom, you are on the correct page. If it does not, follow the [Colourupter mkI assembly guide](https://www.diyrecordingequipment.com/pages/colourupter-manual).', 'warning', 'Version Check' %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}
{% tool 'phillips' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% tool '500ext' %}
{% tool 'rew' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every part in the kit, download and print the [Component Sorting Sheet](/assets/colourupter/colourupter-sorting-2.0.pdf)', '/assets/pdf-download.png' %}

## Standoffs, Header and IC Socket (Bag 1) {.step}

---
{% stepBlock '/assets/colourupter/colour-standoffs.jpg', 'md' %}
### Insert Standoffs {.step}

Note that there are two different ends on the plastic standoffs. The locking end has tabs with a right angle to prevent them from being removed after installation, while the non-locking end has smooth tabs. Insert the locking ends of the standoffs from the bottom of the PCB.
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/colour-header.jpg', 'md' %}
### Populate 8-Pin Header {.step}

Insert the 8-pin header into the holes marked "CON1." Make sure to place the short, silver pins through the bottom of the PCB so that the PCB rests on the black plastic posts. Solder the header from the top of the PCB.

{% alert 'Do not trim the header leads after soldering.', 'warning', 'Note' %}
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/ic-socket.jpg', 'md' %}
### Tape and Solder IC Socket {.step}

Insert the IC socket so that the notch on the socket aligns with the marking on the PCB. Secure it in place with tape. Then flip the PCB over and solder it in place. Remove the tape.
{% endstepBlock %}

## Resistors (Bag 2) {.step}

---
{% stepBlock '/assets/colourupter/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/colourupter/res-place.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/res-solder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/res-trim.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

## Capacitors, Vactrol and Trimpot (Bag 3) {.step}

---
{% stepBlock '/assets/colourupter/caps-small.jpg', 'md' %}
### Populate Capacitors {.step}

Place the capacitors in their respective positions. The capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.

{% alert 'These capacitors are mistakenly marked "100u" on the PCB. They should be 10u as shown in the photo.', 'warning', 'Note' %}
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/vactrol.jpg', 'md' %}
### Populate Vactrol {.step}

Next, we'll place the component at the heart of the Colourupter's sound: the vactrol, or resistive opto-isolator. The vactrol's orientation is indicated by the lead spacing; place the vactrol with the labeling on top and the closer leads towards the center of the PCB. Bend the leads, solder, and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/trimpot.jpg', 'md' %}
### Populate Trimpot {.step}

Populate the trimpot in the orientation marked on the PCB. Leave the trimmer alone for now; we will set it in the calibration steps.
{% endstepBlock %}

## IC (Bag 4) {.step}

---
{% stepBlock '/assets/colourupter/ic.jpg', 'md' %}
### Place IC in Socket {.step}

The leads of the IC must be slightly bent to fit perfectly into the socket. Press one row of leads against a flat surface until they form a 90-degree angle with the body of the IC. Then do this for the other row.

IC polarity is indicated by a dot or notch on one side of the body. Align this side with the notch in the socket. Place the IC in this direction, and press it completely into the socket.
{% endstepBlock %}

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'resistor', 'ic', 'solder' %}

## Calibration {.step}

---

No two vactrols are exactly alike. So to ensure predictable behavior and acceptable stereo matching, we need to calibrate the Colourupter. If you are using the Colourupter in a 500-series rack, the following steps will be easier with an extender like the [500EXT](https://www.diyrecordingequipment.com/products/500ext-500-series-extender-kit).

---
{% stepBlock '/assets/colourupter/rew.jpg', 'md' %}
### Set Up for Testing {.step}

Download and install [Room EQ Wizard](https://www.roomeqwizard.com/) on your computer. In Preferences, choose your audio interface for the Input and Output Device and set the Input and Output to the left/channel 1.

Connect the Colour host with your Colourupter to the left/channel 1 of your interface.
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/rew-unity.jpg', 'md' %}
### Check Unity Gain {.step}

Set your Colour host so that the Colour section is engaged but all of the Colours are bypassed. For example, on the Colour Palette mkII, the IN switch should be in, but all Colour switches should be out. If your host has a trim, set it to unity gain.

In REW, open the Generator module and set it to:

- Tones, Sine
- Frequency Hz: 1000
- -12dBFS

Push the green play button and open REW's Levels module. Make sure the signal is coming back into the input at or very close to -12dBFS. This is unity gain. If you are not getting unity gain, check your connections.
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/rew-cal.jpg', 'md' %}
### Calibrate Colourupter {.step}

Once you've confirmed your Colour host passes unity gain, engage the Colourupter and set the Colour knob to 12 o'clock. You should notice that the input to REW is now a bit lower.

Use a screwdriver to adjust the VR1 trimpot until the level at the input is -15dBFS for 3dB of gain reduction. This will ensure that there is a moderate amount of compression at 12 o'clock on the Colour dial. If you would like the Colourupter to be more subtle, adjust for less gain reduction (higher input level). If you want your Colourupter more aggressive, adjust it for more gain reduction (lower input level).
{% endstepBlock %}

---
{% stepBlock '/assets/colourupter/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [Colourupter troubleshooting guide](/docs/troubleshooting/product/colourupter-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

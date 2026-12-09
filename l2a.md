---
layout: guide.liquid
title: L2A Assembly Guide
product: L2A
kit_sku: KIT-001.06
version: "Rev E"
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/l2a
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/L2A_Rev_E_Schematic.pdf?v=1787932056
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

{% alert 'This guide is for the L2A Rev E, launched August 2021. If you have an earlier version, see the [L2A Rev D assembly guide](https://www.diyrecordingequipment.com/pages/l2a-manual).', 'warning', 'Version Check' %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}
{% tool 'phillips' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}
{% tool 'tape' %}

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

## Resistors and Capacitors {.step}

---
{% stepBlock '/assets/l2a/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/l2a/res-place.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/res-solder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/res-trim.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/caps-small.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.

{% alert 'The color of the capacitors may change. Identify the capacitors by their markings, not their colors.', 'warning', 'Note' %}
{% endstepBlock %}

## Transformer {.step}

---
{% stepBlock '/assets/l2a/trafo.jpg', 'md' %}
### Place Transformer {.step}

Place the transformer on the PCB in the area marked "X1 / 10K/10K." There's a small notch in the plastic near pin 1. Line this notch up with the corresponding one on the PCB, then solder the transformer to the PCB.

{% alert 'To avoid damaging the transformer, wait 20 seconds between solder joints. This gives the coil wires time to cool down.', 'warning', 'Note' %}
{% endstepBlock %}

## Panel Components {.step}

---
{% stepBlock '/assets/l2a/pot.jpg', 'md' %}
### Populate Potentiometer {.step}

Place the potentiometer. Bend the two outer leads against the PCB, then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/trs-jack.jpg', 'md' %}
### Populate TRS Jack {.step}

Remove the nut and washer from the TRS jack and set them aside for final assembly. Place the TRS jack. Hold it in place with tape or by bending the leads, then solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/combo.jpg', 'md' %}
### Populate Combo Jack {.step}

Place the combo jack. To solder it, lay the jack on its back with the PCB lying on top of it. Solder the metal pins of the jack, but do not trim the leads.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/switches.jpg', 'md' %}
### Place Switches {.step}

Place the two toggle switches in their respective positions and bend the leads, but do not solder yet.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/attach-panel.jpg', 'md' %}
### Attach Panel and Solder Switches {.step}

Fit the input panel over the switches and the combo jack, and screw the panel to the combo jack. These screws cut their own threads, so you'll feel some resistance the first time you put them in. Make sure the switches are sitting nicely in the panel, then solder and trim the leads.
{% endstepBlock %}

## Case Assembly {.step}

---

Before putting the case together, check the following things:

{% checks 'resistor', 'solder' %}

---
{% stepBlock '/assets/l2a/slide-pcb.jpg', 'md' %}
### Slide PCB into Case {.step}

Slide the assembled PCB into the lower channel in the case. The input panel should be on the side of the case nearest the "L" in "L2A."
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/fasten-panels.jpg', 'md' %}
### Fasten Panels to Case {.step}

Screw in the eight mounting screws. Install all four screws on one panel loosely before tightening each one.
{% endstepBlock %}

## Final Assembly {.step}

---
{% stepBlock '/assets/l2a/fasten-trs.jpg', 'md' %}
### Fasten TRS Jack and Potentiometer to Case {.step}

Fasten the TRS jack and potentiometer to the case with the included washers and nuts.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/knob.jpg', 'md' %}
### Install Knob {.step}

Set the potentiometer to the middle position (10 clicks). Place the knob over the shaft and orient it so that the indicator line faces 12 o'clock. Then fasten the knob to the shaft by tightening the set screw with the included hex wrench.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/foam.jpg', 'md' %}
### Apply Foam Pad {.step}

Remove the backing from the foam pad and apply it to the bottom of the case.
{% endstepBlock %}

## Testing {.step}

---
{% stepBlock '/assets/l2a/send-audio.jpg', 'md' %}
### Send Audio to the L2A {.step}

The L2A accepts a balanced input through the XLR/TRS combo jack. Run an XLR or balanced 1/4" cable (TRS, two stripes on the plug) from a balanced output on your audio interface to the LINE INPUT. Then send a signal to that output from your DAW. The signal can be anything: whatever you want to hear the first time you plug in your L2A!
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/l2a-to-amp.jpg', 'md' %}
### Connect the L2A to a Guitar Amp {.step}

Turn the LEVEL control down completely (counter-clockwise). Then run an unbalanced 1/4" cable (TS, one stripe on the plug) from the OUTPUT to a guitar amp. Turn on the guitar amp and slowly increase the level of the L2A. If you hear your audio signal clearly through the speaker, your L2A is working correctly.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/check-switches.jpg', 'md' %}
### Check the Switches {.step}

While still playing audio through the L2A, check the filter positions. With a wide-bandwidth signal such as a guitar playing chords, you should clearly hear the high- and low-pass filters.

Then switch between the LIFT and GROUND positions. In some setups one position will be noisier than the other; in others the switch will make no difference. When in doubt, use LIFT. If you don't hear a difference, don't worry: the switch may come in handy someday with a different amp.
{% endstepBlock %}

---
{% stepBlock '/assets/l2a/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [L2A troubleshooting guide](/docs/troubleshooting/product/l2a-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

---
layout: guide.liquid
title: MB2 Assembly Guide
product: MB2
kit_sku: KIT-102.01
version: "1.0"
complexity: Beginner
estimated_time: 1 hour
product_url: https://www.diyrecordingequipment.com/products/mb2
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/MB2_1.0_Schematic.pdf?v=1642446352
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
{% tool 'phillips' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'desoldering-pump' %}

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

## Resistors {.step}

---
{% stepBlock '/assets/mb2/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.

{% stepResistors '1.1', kit_sku %}
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

---
{% stepBlock '/assets/mb2/res-place.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/res-solder.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/res-trim.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

## Transistors {.step}

---
{% stepBlock '/assets/mb2/trans-bc327.jpg', 'md' %}
### Populate BC327 Transistors {.step}

Place the four BC327 transistors in the T1 and T2 positions. Make sure the transistors are aligned so the flat edge matches that of the outline on the board. Then solder and trim.

{% stepParts '2.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/trans-lsk389.jpg', 'md' %}
### Populate LSK389 Transistors {.step}

Spread out the pins of the two LSK389 transistors so that they fit in the T3 pads. Then place the transistors, aligning the tab on the body with the tab on the PCB.

{% alert 'Double check the orientation of these transistors before soldering. They are expensive and difficult to remove once soldered in. Once you are positive that the tab on the transistor and on the PCB line up, solder and trim the leads.', 'danger', 'Important' %}

These components are the functional core of the MB2. They provide 26dB of gain for both the positive and negative halves of the balanced signal at the same time. This is a delicate task: any noise or distortion introduced in one half of the signal will not be canceled out, and will be amplified by the mic preamp that follows. So each LSK389 contains two matched, low-noise transistors (one for each half of the balanced signal), thermally coupled in the same case.

{% stepParts '2.2', kit_sku %}
{% endstepBlock %}

## Capacitors {.step}

---
{% stepBlock '/assets/mb2/caps-small.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places: the 1n capacitors in C1 and C2, and the 0.22u capacitors in C3 and C4. These capacitors are not polarized and therefore can be placed in either direction. Solder then trim the leads.

{% alert 'C1 and C2 have been changed to the same type as C3 and C4, not the yellow type shown in the photo.', 'warning', 'Note' %}

{% stepParts '3.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/caps-large.jpg', 'md' %}
### Populate Large Capacitors {.step}

The 100u capacitors (C5) are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.

{% stepParts '3.2', kit_sku %}
{% endstepBlock %}

## Jacks and Case {.step}

---
{% stepBlock '/assets/mb2/xlrs-case.jpg', 'md' %}
### Screw Panels to XLRs {.step}

Screw the input and output panels to the XLR jacks with the eight longer, thread-cutting XLR screws. Leave the screws loose for now so that the XLRs have a bit of room to move.

{% stepParts '4.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/xlrs-solder.jpg', 'md' %}
### Populate XLR Jacks {.step}

Place the XLR jacks. Once all the leads, including the plastic mounting tabs, have snapped into place, tighten the screws on the panels. Solder the jacks, but do not trim the leads.
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/slide-pcb.jpg', 'md' %}
### Slide PCB Into Case {.step}

Unscrew and remove one of the panels. Then slide the assembly into the lower channel in the case. The input panel should be on the side closest to the "M" in "MB2."
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/screw-panels.jpg', 'md' %}
### Screw in Panels {.step}

Re-attach the remaining panel to the XLRs. Then fasten the panels to the case with the eight shorter PCB bracket screws.

{% stepParts '4.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/foam.jpg', 'md' %}
### Apply Foam Pad {.step}

Remove the backing from the foam pad and apply it to the bottom of the case.
{% endstepBlock %}

## Final Checks and Testing {.step}

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'transistor', 'resistor', 'solder' %}

---
{% stepBlock '/assets/mb2/test-input.jpg', 'md' %}
### Connect Mic to the MB2 {.step}

Connect a dynamic or ribbon microphone to MIC INPUT 1. Do the following steps with channel 1, then connect the mic to MIC INPUT 2 and repeat them.
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/test-output.jpg', 'md' %}
### Connect the MB2 to an Audio Interface {.step}

Run an XLR cable from MIC OUTPUT 1 to a microphone input on your audio interface. Turn the gain knob on the interface all the way down, then engage +48V phantom power. Phantom power is what powers the MB2; it does not pass through to the microphone.

Next, set up a channel in your DAW to record the interface input the MB2 is plugged into. Sing, hum or make some noise into the mic and set the gain on the interface accordingly. Make a short recording to check that the signal is passing cleanly through the MB2. Then repeat these steps for channel 2.
{% endstepBlock %}

---
{% stepBlock '/assets/mb2/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [MB2 troubleshooting guide](/docs/troubleshooting/product/mb2-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

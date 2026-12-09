---
layout: guide.liquid
title: G Bus Bug Fix
product: G Bus
kit_sku: KIT-107.01
version: "1.0"
complexity: Intermediate
estimated_time: 30 minutes
product_url: https://www.diyrecordingequipment.com/products/g-bus-compressor-kit
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
---

Version 1.0 of the [{{ product }}]({{ product_url }}) PCB has an error in which two traces are shorted to each other. This does not harm the components in the compressor, but it causes an imbalance in level and compression between the two channels when the XFMR switch is engaged.

Fixing it requires cutting traces in two places and then soldering a wire between two pads. This might seem intimidating if you've never cut traces before, but it's quite simple, and the steps below walk you through it. In short, you cut the traces so they're no longer shorted, then replace one of them with a direct wire.

{% safetyPrecautions %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}
{% tool 'wire-stripper' %}
{% tool 'tape' %}
{% tool 'hobby-knife' %}
{% tool 'multi-meter' %}

## Cut Traces {.step}

---
### Remove the PCB from the Chassis {.step}

Unscrew the jacks on the rear panel and the mounting screws on the motherboard, including the screws on the transformers. Disconnect the cables from the motherboard and remove the front panel. Then remove the motherboard from the chassis and flip it over. All of the work in this guide is done on the bottom (solder side) of the PCB.

---
{% stepBlock '/assets/gbus-fix/identify-trace-1.jpg', 'md' %}
### Identify First Trace {.step}

The PCB needs to be cut in two places to fix the short. The most important part of this process is making sure you cut in the correct places.

On modern PCBs like this one, the copper traces are covered by a layer called the soldermask (usually green, in this case black). You can still see the outline of the traces underneath it.

The first segment to cut is a very short trace (0.1" long) just above the "R" in the large DIYRE logo.
{% endstepBlock %}

---
{% stepBlock '/assets/gbus-fix/identify-trace-2.jpg', 'md' %}
### Identify Second Trace {.step}

The second segment is a slightly longer trace (0.3" long), two inches to the left of and one inch below the first segment. About one inch to the left of and slightly above the assembly guide URL, you will see three parallel segments of about the same length. The top one is the segment to cut.

Mark or note both of these places.

{% alert 'If you have any doubt about which segments to cut, [get in touch](/docs/contact/) before cutting.', 'warning', 'Note' %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus-fix/cut-traces.jpg', 'md' %}
### Cut Traces {.step}

Using a hobby knife, cut across the center of each segment you identified. Press down into the trace and slowly draw the knife across it. Repeat until you have removed the soldermask and can see the copper trace beneath.

Once the soldermask is gone, keep cutting across the trace with a controlled slicing motion until the copper is gone. When you're done, you'll see the gray fiberglass beneath the copper layer.
{% endstepBlock %}

---
{% stepBlock '/assets/gbus-fix/test-cut.jpg', 'md' %}
### Test Cuts {.step}

Confirm that the traces are completely cut with a multi-meter. Set the meter to read resistance and probe the two pads described below. It doesn't matter which probe (red or black) goes where. Click the image to zoom in on the pads.

The first pad is about 1/4" up and to the right of the "E" in the large DIYRE logo. On the top of the PCB, this is the right pad of R26_1.

The second pad belongs to the 26-pin connector CON4. Looking at the bottom of the PCB, it is on the bottom row, fourth pad from the right.

The resistance should be very high. If it is below 100 Ohms, repeat the previous step.
{% endstepBlock %}

## Solder Wire {.step}

---
{% stepBlock '/assets/gbus-fix/identify-pads.jpg', 'md' %}
### Identify Pads to Connect {.step}

To complete the fix, you will solder a wire between the two pads you measured in the previous step. Mark or note these pads before proceeding.
{% endstepBlock %}

---
{% stepBlock '/assets/gbus-fix/trim-wire.jpg', 'md' %}
### Trim and Tin Wire {.step}

Cut a 6" piece of 22 or 24 gauge hookup wire. Strip 1/4" of insulation off each end and tin the tips by heating them and adding a bit of solder.
{% endstepBlock %}

---
{% stepBlock '/assets/gbus-fix/solder-wire.jpg', 'md' %}
### Tape and Solder Wire {.step}

Tape the wire in place so that both ends touch the pads they will be soldered to.

For each end, heat the tip of the wire and the existing solder joint at the same time. Once the solder liquefies, add a very small amount of solder to the joint, then remove the iron.
{% endstepBlock %}

---
{% stepBlock '/assets/gbus-fix/test-wire.jpg', 'md' %}
### Test Wire {.step}

Flip the PCB over and measure the resistance between the two pads you soldered to. Seen from the top, these are the right pad of R26_1 and the bottom, fourth-from-the-left pin of CON4. The resistance should be close to 0 Ohms.
{% endstepBlock %}

---
### Reassemble the Case {.step}

Thanks for performing this bug fix. You can now put your G Bus back together and use it for many years to come. For a reminder of how to assemble the case, see the [Chassis (Bag 12) section of the G Bus Assembly Guide](/gbus/#chassis-bag-12). We apologize for the inconvenience caused by this bug.

If you have any questions about the process, [get in touch](/docs/contact/). Something not working right after the fix? See the [G Bus troubleshooting guide](/docs/troubleshooting/product/g-bus-troubleshooting/), or reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).

---

## Help Us Improve

{% feedbackForm %}

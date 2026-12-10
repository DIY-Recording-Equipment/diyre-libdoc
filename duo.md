---
layout: guide.liquid
title: Colour Duo Assembly Guide
product: Colour Duo
kit_sku: KIT-100.01
version: "1.1"
product_url: https://www.diyrecordingequipment.com/products/colour-duo
support_url: https://manuals.diy.re/docs/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/Colour_Duo_IO_Board_1.0_Schematic.pdf?v=1620416395
drawer_schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/Colour_Duo_Drawer_1.0_Schematic.pdf?v=1620416395
sorting_sheet_url: /assets/duo/duo-sorting-1.1.pdf
build_map_url: https://maps.diy.re/duo/
io_build_map_url: https://maps.diy.re/duo-io/
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

The Colour Duo is intended for intermediate builders. If you have built a 500-series module or several guitar pedals before, you should have no problem with it. Keep in mind that it's a big kit, though. There are hundreds of parts to place, so plan to split the build over several sessions.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} I/O board schematic PDF here]({{ schematic_url }}) and the [drawer schematic PDF here]({{ drawer_schematic_url }}).
{% endif %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}
{% tool 'phillips' %}

### Optional

{% tool 'multi-meter' %}
{% tool 'tape' %}
{% tool 'desoldering-pump' %}
{% tool 'res-calc' %}
{% tool 'rew' %}
{% iconCard 'Component Sorting Sheet', 'To identify and keep track of every resistor in the kit, download and print the [Component Sorting Sheet](/assets/duo/duo-sorting-1.1.pdf).', '/assets/pdf-download.png' %}
{% iconCard 'Interactive Build Maps', 'To find parts and keep track of which ones you have populated, use the [I/O Board Interactive Build Map](https://maps.diy.re/duo-io/) and the [Drawer Interactive Build Map](https://maps.diy.re/duo/).', '/assets/IBMicon.png' %}

## I/O Board Resistors (Bag 1) {.step}

---

The Colour Duo is split into two parts: the I/O board and the drawer. In this guide you will build the I/O board first (sections 1-5), then the drawer (sections 6-12), and finally assemble the chassis.

---
{% stepBlock '/assets/duo/res-bend.jpg', 'md' %}
### Bend Resistors {.step}

Bend the resistor leads 90 degrees at the body so they can be inserted into the PCB.
{% endstepBlock %}

---
{% resCalc %}
### Sort Resistors {.step}

Resistor values are identified by colored bands on the body of the resistor. To sort resistors, use the color code calculator above, or test them with a multi-meter set to read resistance. The [Component Sorting Sheet]({{ sorting_sheet_url }}) helps you keep track of them.

{% alert 'To measure resistors quickly you can remove the probes from your multi-meter and place the leads of the resistor directly in the probe sockets.', 'success', 'Pro Tip' %}

{% stepResistors '1.2', kit_sku %}

---
{% stepBlock '/assets/duo/1.3-place-res.jpg', 'md' %}
### Place Resistors {.step}

Place the resistors into their respective positions on the PCB. As you place each resistor, bend its leads against the bottom of the PCB so that it stays in place during soldering.
{% endstepBlock %}

---
{% stepBlock '/assets/duo/1.4-solder-res.jpg', 'md' %}
### Solder Resistors {.step}

Solder the resistors to the PCB. Observe good soldering technique: heat the pad and lead for 2-3 seconds, apply a small bit of solder, and continue to heat the pad for another 2-3 seconds. The finished joints should be shiny and should have just enough solder to cover the pad entirely.
{% endstepBlock %}

---
{% stepBlock '/assets/duo/1.5-trim-res.jpg', 'md' %}
### Trim Resistors {.step}

Use clippers to trim away the excess leads. Clip as closely as possible to the joint without clipping the joint itself.
{% endstepBlock %}

## I/O Board ICs, Transistors, Capacitors and Diodes (Bag 2) {.step}

---
{% stepBlock '/assets/duo/2.1-pop-trans.jpg', 'md' %}
### Populate Transistors {.step}

The two transistors are different: the BC327 has a black top and the BC337 has a silver top. One side of each body is flat and the other is round.

Place the BC327 in Q1 and the BC337 in Q2, so that the shape of each body matches the outline on the PCB. Double check the positions and orientation, then solder and trim.

{% stepParts '2.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/2.2-ic-sockets.jpg', 'md' %}
### Tape and Solder IC Sockets {.step}

Insert the IC sockets so that the notches on the sockets align with the markings on the PCB. Secure them in place with tape. Then flip the PCB over and solder them in place. Remove the tape.

{% stepParts '2.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/2.3-place-ics.jpg', 'md' %}
### Place ICs in Sockets {.step}

The leads of the ICs must be slightly bent to fit perfectly into the sockets. For each IC, press one row of leads against a flat surface until they form a 90-degree angle with the body of the IC. Then do the same for the other row.

IC polarity is indicated by a dot or notch on one side of the body. Align this side with the notch in the socket, and press the ICs completely into the sockets.

{% stepParts '2.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/2.4-pop-byp-caps.jpg', 'md' %}
### Populate Bypass Capacitors {.step}

Populate the .1uF capacitors in the positions marked CB, as well as C10 and C11. These capacitors are not polarized and can be placed in either direction. Solder, then trim the leads.

{% stepParts '2.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/2.5-pop-diodes.jpg', 'md' %}
### Populate Diodes {.step}

Place each diode so that the line on the component matches the line on the PCB. Double check the orientation, then solder and trim.

{% stepParts '2.5', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/2.6-pop-small-caps.jpg', 'md' %}
### Populate Small Capacitors {.step}

Place the smaller capacitors in their respective places. These capacitors are not polarized and can be placed in either direction. Solder, then trim the leads.

{% stepParts '2.6', kit_sku %}
{% endstepBlock %}

## I/O Board Connectors (Bag 3) {.step}

---
{% stepBlock '/assets/duo/3.1-pop-btb-cons.jpg', 'md' %}
### Populate Board-to-Board Connectors {.step}

Place the 32-pin connectors in CON1A and CON2A, and fasten them with the included screws, washers and nuts. The washers go between the bottom of the PCB and the nuts. Then solder and trim.

{% stepParts '3.1', kit_sku %}
{% endstepBlock %}

## I/O Board Large Capacitors, Inductors and Relay (Bag 4) {.step}

---
{% stepBlock '/assets/duo/4.1-pop-relay.jpg', 'md' %}
### Populate Relay {.step}

Place the relay and bend some of the leads against the bottom of the PCB to hold it in place. Then solder and trim.

{% stepParts '4.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/4.2-pop-inductors.jpg', 'md' %}
### Populate Inductors {.step}

Place the inductors in their positions, then solder and trim. Inductors are not polarized.

{% stepParts '4.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/4.3-pop-large-caps.jpg', 'md' %}
### Populate Large Capacitors {.step}

These capacitors are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.

{% stepParts '4.3', kit_sku %}
{% endstepBlock %}

## Jacks (Bag 5) {.step}

---
{% stepBlock '/assets/duo/5.1-pop-trs.jpg', 'md' %}
### Populate TRS Jacks {.step}

Place the TRS jacks. Hold them in place with tape or by bending the leads, then solder and trim.

{% stepParts '5.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/5.2-pop-xlr.jpg', 'md' %}
### Populate XLR Jacks {.step}

Place the XLR and combo jacks. Most will snap in place, but you may need some tape to keep them from falling out before soldering. Solder the jacks, but do not trim the leads.

{% stepParts '5.2', kit_sku %}
{% endstepBlock %}

## Active Switch Parts (Bag 6) {.step}

---

The I/O board is complete. From here on you will work on the drawer PCB, starting with the active switch circuit in the center of the board.

---
{% stepBlock '/assets/duo/6.1-pop-res.jpg', 'md' %}
### Populate Resistors {.step}

Bend, place, solder and trim the resistors as in section 1.

{% endstepBlock %}

{% stepResistors '6.1', kit_sku %}

---
{% stepBlock '/assets/duo/6.2-pop-diode.jpg', 'md' %}
### Populate Diode {.step}

Place the diode so that the line on the component matches the line on the PCB. Double check the orientation, then solder and trim.

{% stepParts '6.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/6.3-pop-relay.jpg', 'md' %}
### Populate Relay {.step}

Place the relay and bend some of the leads against the bottom of the PCB to hold it in place, as in step 4.1. Then solder and trim.

{% stepParts '6.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/6.4-lightpipe-cap.jpg', 'md' %}
### Install Lightpipe Switch Cap {.step}

Position the lightpipe switch cap so that its flat surface faces the bottom of the switch. Then press the cap onto the switch until it snaps into place.

{% stepParts '6.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/6.5-pop-switch.jpg', 'md' %}
### Populate Switch {.step}

Place the switch in SW4 and use a small screwdriver to bend a couple of the leads against the bottom of the PCB. Solder and trim.
{% endstepBlock %}

---
{% stepBlock '/assets/duo/6.6-power-caps.jpg', 'md' %}
### Populate Power Capacitors {.step}

Place C13 and C14, paying attention to their polarity. On drawer PCB revision 1.2 and later, C13 and C14 are in the center of the PCB, just below U1. Solder and trim.

{% alert 'Revision 1.1 and earlier drawer PCBs have no footprints for C13 and C14. Instead, place them in the power test points near U1. First bend the leads so their spacing matches the distance between the +16v, Gnd and -16v test points. Then place the positive lead of one capacitor in +16v, the negative lead of the other in -16v, and the remaining leads of both in Gnd. Solder and trim.', 'warning', 'PCB v1.1 and Earlier' %}

{% stepParts '6.6', kit_sku %}
{% endstepBlock %}

## Drawer Resistors (Bag 7) {.step}

---

Channels 1 and 2 of the Duo are identical, so sections 7-12 are written for one channel. The kit bags are split by channel too, so there are two of each bag for these sections, and the parts lists show the parts for one channel. You can build one channel at a time or both at once. If you build them one at a time, repeat sections 7-12 for the second channel.

To find parts on the drawer PCB, use the [Drawer Interactive Build Map]({{ build_map_url }}).

---

### Sort Resistors {.step}

Sort the resistors as in step 1.2, with the color code calculator or a multi-meter. The [Component Sorting Sheet]({{ sorting_sheet_url }}) lists the drawer resistors as well.

{% stepResistors '7.1', kit_sku %}

---
{% stepBlock '/assets/duo/7.2-pop-res.jpg', 'md' %}
### Populate Resistors {.step}

Bend, place, solder and trim the resistors as in section 1.
{% endstepBlock %}

## Drawer ICs and Colour Sockets (Bag 8) {.step}

---
{% stepBlock '/assets/duo/8.1-pop-colour-sockets.jpg', 'md' %}
### Populate Colour Sockets {.step}

Flip the PCB over and place the 8-pin Colour sockets in their positions on the underside. Solder one leg of each socket from the bottom to hold it in place, then flip the PCB back over and solder the rest of the joints.

{% alert 'Make sure the sockets are on the underside of the PCB before soldering.', 'danger', 'Important' %}

{% stepParts '8.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/8.2-ic-sockets.jpg', 'md' %}
### Tape and Solder IC Sockets {.step}

Tape and solder the IC sockets as in step 2.2, with the notches on the sockets aligned with the markings on the PCB.

{% stepParts '8.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/8.3-pop-diode-bridge.jpg', 'md' %}
### Populate Diode Bridge {.step}

Place the diode bridge so that its markings match those on the PCB. Bend the leads against the bottom of the PCB, then solder and trim.

{% stepParts '8.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/8.4-pop-ics.jpg', 'md' %}
### Place ICs in Sockets {.step}

Place the ICs in their sockets as in step 2.3, paying close attention to their orientation. The THAT1512 goes in IC1 and the NE5532s go in IC2-IC5. Some NE5532s have a dot on the body to mark pin 1 instead of a notch. Orient these so that the dot lines up with the notch on the socket.

{% stepParts '8.4', kit_sku %}
{% endstepBlock %}

## Drawer Capacitors and Diodes (Bag 9) {.step}

---
{% stepBlock '/assets/duo/9.1-pop-byp-cap.jpg', 'md' %}
### Populate Bypass Capacitors {.step}

Populate the .1uF capacitors in the positions marked CB. These capacitors are not polarized. Solder and trim.

{% stepParts '9.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/9.2-pop-diodes.jpg', 'md' %}
### Populate Diodes {.step}

Place each diode so that the line on the component matches the line on the PCB. Double check the orientation, then solder and trim.

{% stepParts '9.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/9.3-pop-small-caps.jpg', 'md' %}
### Populate Remaining Small Capacitors {.step}

Place the remaining small capacitors in their positions. These capacitors are not polarized. Solder and trim.

{% stepParts '9.3', kit_sku %}
{% endstepBlock %}

## Drawer Large Capacitors (Bag 10) {.step}

---
{% stepBlock '/assets/duo/10.1-pop-large-caps.jpg', 'md' %}
### Populate Large Capacitors {.step}

Populate the large capacitors as in step 4.3. They are all polarized: place the positive (longer) lead in the pad next to the "+" marking on the PCB. Double check their orientation, then solder and trim.

{% stepParts '10.1', kit_sku %}
{% endstepBlock %}

## Drawer Connectors, Switches and Sockets (Bag 11) {.step}

---
{% stepBlock '/assets/duo/11.1-pop-btb-cons.jpg', 'md' %}
### Populate Board-to-Board Connector {.step}

Place the 32-pin connector in CON1B for channel 1, or CON2B for channel 2. Fasten it with the included screws, washers and nuts, with the washers between the bottom of the PCB and the nuts. Then solder and trim.

{% stepParts '11.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/11.2-pop-switches.jpg', 'md' %}
### Install Switch Caps and Populate Switches {.step}

Press the caps onto the switches. This may take a bit more force than you'd expect.

Place the switches and use a small screwdriver to bend a couple of the leads against the bottom of the PCB. Solder and trim.

{% stepParts '11.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/11.3-pop-header-sockets.jpg', 'md' %}
### Populate Header Sockets {.step}

The header sockets must be exactly perpendicular to the PCB so that the daughter board mates with them correctly. This technique makes that easier:

1. Fill a single pad in the middle of the header's footprint with solder.
2. Place the header and press gently against the solder joint while heating the edge of the soldered pad.
3. After the solder melts and the header snaps into place, remove the soldering iron and hold the header in place until the solder cools (about 5 seconds).
4. Solder the rest of the pins from underneath.

{% stepParts '11.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/11.4-pop-pots.jpg', 'md' %}
### Populate Potentiometers {.step}

Check the value marked on the back of each potentiometer (pot) before placing it: VR1 is C1k, VR5 is B10k, and VR2, VR3, VR4 and VR6 are B20k. Place the pots, then double check the values against those on the PCB. Bend two leads of each pot against the PCB, then solder and trim.

{% stepParts '11.4', kit_sku %}
{% endstepBlock %}

## Drawer Daughter Board Parts (Bag 12) {.step}

---
{% stepBlock '/assets/duo/12.1-pop-res.jpg', 'md' %}
### Populate Resistors {.step}

Bend, place, solder and trim the resistors on the daughter board as in section 1.
{% endstepBlock %}

{% stepResistors '12.1', kit_sku %}

---
{% stepBlock '/assets/duo/12.2-pop-header-pins.jpg', 'md' %}
### Populate Header Pins {.step}

Like the header sockets, these pins must be perpendicular to the board to mate correctly. Use the same technique as in step 11.3:

1. Fill a single pad in the middle of the header's footprint with solder.
2. Place the header and press gently against the solder joint while heating the edge of the soldered pad.
3. After the solder melts and the header snaps into place, remove the soldering iron and hold the header in place until the solder cools (about 5 seconds).
4. Solder the rest of the pins from underneath.

{% stepParts '12.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/12.3-pop-switches.jpg', 'md' %}
### Install Switch Caps and Populate Switches {.step}

As in step 6.4, position each lightpipe switch cap so that its flat surface faces the bottom of the switch, then press it onto the switch until it snaps into place. Press the black caps onto the remaining switches.

Place the switches as shown on the PCB, then solder and trim.

{% stepParts '12.3', kit_sku %}
{% endstepBlock %}

## Chassis Fasteners (Bag 13) {.step}

---
{% stepBlock '/assets/duo/13.1-insert-rails.jpg', 'md' %}
### Insert Drawer Rails {.step}

Position the drawer rails on the inside of the case with the wider opening facing the front of the case. Then snap them into the holes shown in the photo.

{% stepParts '13.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/13.2-io-board-to-case.jpg', 'md' %}
### Fasten I/O Board to Case {.step}

Mount the assembled I/O board in the case. Tilt it slightly to get the PUSH tabs of the XLR jacks through their holes first. Then fasten the washers and nuts to the TRS jacks, and screw in the mounting screws for the XLR jacks.

{% stepParts '13.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/13.3-nut-plates.jpg', 'md' %}
### Install Nut Plates {.step}

Place each nut plate behind one of the flanges at the front of the case, so that its holes line up with those in the flange. Then fasten the plates to the case with the nut plate screws.

{% stepParts '13.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/13.4-pcb-brackets.jpg', 'md' %}
### Install PCB Support Brackets {.step}

Place each L-bracket over the pots of the Colour section, and check that the holes in the brackets line up with those in the drawer PCB. Fasten the brackets to the drawer PCB, with standoffs in the three holes of each bracket closest to the front of the PCB and bracket screws in the rest. This uses eight of the bracket screws. Set the other six aside for step 13.5.

{% stepParts '13.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/13.5-daughterboards.jpg', 'md' %}
### Mount Daughter Boards {.step}

Plug the daughter board for each channel into its header sockets. Then screw each board to the standoffs with the remaining bracket screws from step 13.4.
{% endstepBlock %}

---
{% stepBlock '/assets/duo/13.6-lid.jpg', 'md' %}
### Install Lid {.step}

Place the lid on the case with the countersunk side facing up, then screw it to the case.

{% stepParts '13.6', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/13.7-rack-ears.jpg', 'md' %}
### Install Rack Ears (Optional) {.step}

If you plan to use your Duo in a rack, screw the rack ears to the case.

{% stepParts '13.7', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/13.8-rubber-feet.jpg', 'md' %}
### Apply Rubber Feet (Optional) {.step}

If you plan to use your Duo on a desktop, you can stick the rubber feet to the bottom of the case. Keep in mind that you will need to remove them if you later rack the Duo with another unit directly below it.

{% stepParts '13.8', kit_sku %}
{% endstepBlock %}

## Front Panel (Bag 14) {.step}

---
{% stepBlock '/assets/duo/14.1-nuts-to-pots.jpg', 'md' %}
### Fasten Nuts to Pots {.step}

Place the front panel over the pots and switches. This may be the trickiest part of the build. Place a washer over each pot shaft, then screw on the nuts.

{% alert 'Depending on the length of the threads on the pots and nuts, the washer may not fit under the nut. In that case, leave the washer off and fasten the nut directly to the panel.', 'info', 'Note' %}

{% stepParts '14.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/14.2-pots-to-middle.jpg', 'md' %}
### Set Pots to Middle Position {.step}

To prepare for the knobs, set all the pots to the middle position (10 clicks in).
{% endstepBlock %}

---
{% stepBlock '/assets/duo/14.3-knobs-to-pots.jpg', 'md' %}
### Fasten Knobs to Pots {.step}

Place the wider, skirted knobs on the two preamp gain pots, and the non-skirted knobs on the rest. Turn each knob so that its indicator line points exactly to 12 o'clock. Then tighten the set screws with the included hex key.

{% stepParts '14.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/duo/14.4-finished-three-quarter.jpg', 'md' %}
### Insert Drawer into Case {.step}

Insert the drawer PCB into the rails, then slide the assembly into the case. You should feel some resistance at the end as the board-to-board connectors mate. Then fasten the front panel to the case by tightening the thumb screws.
{% endstepBlock %}

## Final Checks

---

Before you wrap up, check the following things:

{% checks 'capacitor', 'diode', 'ic', 'resistor', 'transistor', 'solder' %}

## Audio Test (Optional) {.step}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/Qf_rXdLhY1g" title="Colour Duo audio test process" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Run Audio Tests {.step}

If your Duo powers up and passes audio, it is most likely working exactly as it should. To be sure, follow the video above to test it with your audio interface and the free software Room EQ Wizard (REW).

If you are new to REW, watch our series [Measuring Your Audio Gear with REW](https://www.youtube.com/watch?v=OwwKV4QTfwU&list=PLLjcaIlBVjDO5CgfHU5WSBKv7Aj13RG2K) first.

---
{% stepBlock '/assets/duo/14.4-finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [Colour Duo troubleshooting guide](/docs/troubleshooting/product/colour-duo-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

---

## Help Us Improve

{% feedbackForm %}

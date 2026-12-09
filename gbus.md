---
layout: guide.liquid
title: G Bus Assembly Guide
product: G Bus
kit_sku: KIT-107.01
version: "1.1"
product_url: https://www.diyrecordingequipment.com/products/g-bus-compressor-kit
support_url: https://support.diy.re/
getting_started_url: https://www.diyrecordingequipment.com/pages/getting-started
schematic_url: https://cdn.shopify.com/s/files/1/0698/2265/files/G_Bus_1.0_Schematic.pdf?v=1666358399
sorting_sheet_url: /assets/gbus/gbus-sorting-1.1.pdf
build_map_url: https://maps.diy.re/gbus/
---

Welcome to the [{{ product }}]({{ product_url }}) assembly guide. If this is your first DIY project ever, we recommend reading our [Getting Started Guide]({{ getting_started_url }}) before beginning.

The G Bus is a big, complex project, so we recommend setting aside several sessions to complete it. We have gone to great lengths to make the assembly process clear and precise, but there are hundreds of opportunities for [Murphy's Law](https://en.wikipedia.org/wiki/Murphy's_law) to come true, especially if you are in a rush.

For this reason, most sections end with a test step that confirms everything up to that point is working. Please don't skip these tests. If you made a mistake, it is much easier to catch before you've completed the rest of the build. If your unit fails a test, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/) and we'll help you fix it.

This is an advanced project for builders who have experience with PCB soldering and using a multi-meter. The guide assumes you are comfortable identifying resistors, populating components, soldering and clipping leads, so it spends less time reminding you to check values and polarity. Before soldering each part, double check:

- Resistor values
- IC orientation
- Diode polarity
- Electrolytic capacitor polarity
- Connector orientation

So have fun, take your time, and don't panic.

{% safetyPrecautions %}

{% if schematic_url %}
View the [{{ product }} schematic PDF here]({{ schematic_url }}).
{% endif %}

## Tools

### Required

{% tool 'soldering-iron' %}
{% tool 'solder' %}
{% tool 'wire-cutters' %}
{% tool 'pliers' %}
{% tool 'phillips' %}
{% tool 'flathead' %}
{% tool 'multi-meter' %}
{% tool 'rew' %}

### Optional

{% tool 'res-calc' %}
{% tool 'desoldering-pump' %}
{% tool 'tape' %}
{% iconCard 'Resistor Sorting Sheet', 'To identify and keep track of every resistor in the kit, download and print the [Resistor Sorting Sheet](/assets/gbus/gbus-sorting-1.1.pdf).', '/assets/pdf-download.png' %}
{% iconCard 'Interactive Build Map', 'To find parts and keep track of which ones you have populated, use the [G Bus Interactive Build Map](https://maps.diy.re/gbus/).', '/assets/IBMicon.png' %}

## Bypass Capacitors and IC Sockets (Bag 1) {.step}

---

This is the only section of the guide that does not correspond to a particular circuit block. Every block contains these parts, so populating them across the whole board first saves time.

---
{% stepBlock '/assets/gbus/01-sockets.jpg', 'md' %}
### Populate Sockets and Bypass Capacitors {.step}

Populate the .1uF capacitors in the positions marked CB. These capacitors give noise on the power rails a path to ground, "bypassing" the rest of the circuit, hence the designator CB. Every CB part in the build is .1uF, so the value is not marked on the PCB. These capacitors are not polarized.

Insert the IC sockets so that the notches on the sockets align with the markings on the PCB. You may want to hold them in place with tape before soldering. Solder and trim.

{% stepParts '1.1', kit_sku %}
{% endstepBlock %}

## Power Sections (Bag 2) {.step}

---

### How It Works

The POWER 16V section receives the +/-16v and +48v power from the external power supply and conditions it before sending it to the rest of the circuit. The inductors and capacitors form a low-pass filter that removes noise from the power rails. The capacitors also act as reservoirs, providing current quickly when the circuit requires it. This prevents the power rails from "sagging" (dipping below the rated voltage) when there is a large demand for current.

The POWER 12V section takes the filtered +/-16v rails and regulates them down to +/-12v. These rails act as DC reference points for several parts of the compressor, but do not power any active stages.

---
{% stepBlock '/assets/gbus/02-regulators.jpg', 'md' %}
### Populate Regulators {.step}

The two regulators are different: the 7812 has a black top and the 7912 has a silver top. One side of each body is flat and the other is round.

Place the 7812 in U1 and the 7912 in U2, so that the shape of each body matches the outline on the PCB. Double check the positions and orientation, then solder and trim.

{% stepParts '2.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/02-inductors.jpg', 'md' %}
### Populate Inductors {.step}

Place the inductors in L1 and L2, then solder and trim. Inductors are not polarized.

{% stepParts '2.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/02-caps-large.jpg', 'md' %}
### Populate Large Capacitors {.step}

The four 2200uF capacitors are polarized, so they must be placed in a certain direction. The positive lead is slightly longer, while the negative lead is marked with a stripe on the body of the capacitor. Place the capacitors with the positive lead in the pad next to the "+" marking on the PCB. The two 4.7uF capacitors are not polarized. Solder and trim.

{% stepParts '2.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/02-xlrs.jpg', 'md' %}
### Populate Power XLR Jacks {.step}

Place the 5-pin XLR jacks in J1 and J2. Most will snap in place, but you may need some tape to keep them from falling out before soldering. Solder the jacks, but do not trim the leads.

{% stepParts '2.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/02-test.jpg', 'md' %}
### Test Power Section {.step}

For this and all following test steps, connect the power before testing and disconnect it after.

1. Set your multi-meter to read DC volts. If your meter has multiple DC ranges, set it to 20v DC.
2. Place the black probe on a GND test point. For all future tests, the black probe goes on GND.
3. Probe the +16V, -16V, +12V and -12V test points with the red probe. Each voltage should be within 0.5v of the rated voltage.
{% endstepBlock %}

## Control Boards (Bag 3) {.step}

---

In this section you will build the user interface. Watch out for two things:

1. **Which side of the board the parts go on.** The controls (switches and pots) go on the front of the control boards (CBs), while the resistors, capacitors and connectors go on the back.
2. **The orientation of the rotary switches and shrouded headers.** Once they are soldered in, they are very difficult to remove. Make sure the orientation matches the drawing on the PCB before soldering.

---
{% stepBlock '/assets/gbus/03-passives.jpg', 'md' %}
### Populate Resistors and Capacitors {.step}

Populate the resistors and capacitors on the back of the CBs, the opposite side from the switches and pots. Remember that the 100uF capacitors are polarized. Solder and trim.

{% stepParts '3.1', kit_sku %}
{% endstepBlock %}

{% stepResistors '3.1', kit_sku %}

---
{% stepBlock '/assets/gbus/03-cons.jpg', 'md' %}
### Populate Connectors {.step}

Populate the shrouded headers that connect the controls to the motherboard (MB). They go on the back of the CBs, with the resistors and capacitors. Place each header so that its notch matches the drawing on the PCB, then solder.

{% stepParts '3.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/03-potentiometers.jpg', 'md' %}
### Populate Potentiometers {.step}

Place the potentiometers (pots) on the front of the CBs. Check the value marked on the back of each pot before placing it: VR1_CB and VR2_CB are 50k, and VR3_CB is 10k. Solder and trim.

{% stepParts '3.3', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/03-rotary.jpg', 'md' %}
### Populate Rotary Switches {.step}

Each rotary switch has a small round tab at 9 o'clock (with the logo at 12 o'clock). This tab mates with a hole in the mounting bracket, so the switch must be installed the correct way round. The circles on the PCB drawing show where the tabs go.

Insert the switches on the front of the CBs so that the tabs match the circles on the PCB. Then place the switches and board in the U-bracket to double check the orientation before soldering. Solder and trim.

{% stepParts '3.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/03-pushbuttons.jpg', 'md' %}
### Populate Pushbutton Sub-board {.step}

Press the caps onto the pushbutton switches before populating them. Place the switches on the small sub-board so that the E on each body aligns with the E on the PCB, and check that they are on the correct side before soldering.

Populate the 4-pin header on the opposite side of the board from the switches, with the plastic posts flush against the bottom of the sub-board. Solder and trim.

{% stepParts '3.5', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/03-pushbuttons-board.jpg', 'md' %}
### Mount Pushbutton Sub-board {.step}

Fasten the sub-board to CB2 with the screws, standoffs and nuts. Then solder the 4-pin header to CB2 and trim the excess leads.

{% stepParts '3.6', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/03-crimp.jpg', 'md' %}
### Attach Terminals to Wires {.step}

Push each wire of the 4-pin wiring harness through the end of a terminal until the insulation rests against the small tab on the terminal. The exposed part of the wire should sit between the tab and the side of the terminal. Then crimp the part of the terminal that surrounds the insulation with a pair of pliers.

After crimping, check that the wire is held securely and can't be pulled out of the terminal. Then solder the tinned end of the wire to the terminal.

{% stepParts '3.7', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/03-kd2.jpg', 'md' %}
### Attach Wiring Harness to IN Switch {.step}

The IN switch has three columns of pins: one for each pole of the switch and a third for the LED. The switch columns are labeled "NO" for normally open, "NC" for normally closed and "C" for common. The LED column is labeled "L(+)" for LED power and "L" for ground. Viewed from the back with the "IN" label upright, the leftmost column is pole 1 and the next is pole 2.

A small number on the plastic connector of the harness marks pin 1. Push the terminals onto the switch as follows, then make the jumper from a leftover component lead and solder it in place:

| Harness (CON5) pin | IN switch pin |
|---|---|
| 1 | C2 |
| 2 | NO1 |
| 3 | L |
| 4 | C1 |
| Jumper | NO2 to L(+) |

{% alert 'In the first batches of kits, the wire colors are different from those in the photo. Follow the pin numbers, not the colors.', 'info', 'Note' %}
{% endstepBlock %}

## Relays and Misc (Bag 4) {.step}

---

### How It Works

Relays are switches controlled by a DC voltage: when the voltage is on they are in one state, and when it is off they flip to the other. Relays keep important traces short, which minimizes noise and interference. The user controls have to be on the front panel, but the relays can sit right next to the signals they switch. Without relays, long audio (AC) traces would have to run to the controls. With them, only the DC control trace is long, while the audio traces stay short.

---
{% stepBlock '/assets/gbus/04-passives.jpg', 'md' %}
### Populate Components {.step}

Populate the ICs, headers, resistors, diodes and capacitors on the MB. Place the ICs so that the notch or dot on the body lines up with the notch on the socket and PCB. Place the headers so they match the orientation shown on the PCB. The diodes and large capacitors are polarized. Solder and trim.

{% alert 'The 10k and 120R resistors have the same color code read in opposite directions. Confirm their values with a multi-meter before soldering.', 'warning', 'Note' %}

{% stepParts '4.1', kit_sku %}
{% endstepBlock %}

{% stepResistors '4.1', kit_sku %}

---
{% stepBlock '/assets/gbus/04-relays.jpg', 'md' %}
### Populate Relays {.step}

Place the relays. Hold them in place with tape or by bending the leads against the bottom of the PCB, then solder and trim.

{% stepParts '4.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/04-cb-connect.jpg', 'md' %}
### Connect Controls to MB {.step}

Connect CB2 to the MB with the ribbon cable, and plug the IN switch wiring harness into CON5.
{% endstepBlock %}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/6UD_AGk_bdA" title="G Bus relay test" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Test Relays {.step}

1. Connect the power cable to the G Bus.
2. Set the multi-meter to read continuity (the "beep" mode).
3. Place the probes on the test points next to a relay. It doesn't matter which probe goes where.
4. Press the button on the CB that goes with that relay. The meter should beep when the button is pressed in. The IN switch is the exception: for it, the meter should beep when the switch is out.
5. Repeat for each relay. The two XFMR relays, U3_1 and U3_2, are controlled by the same button.
6. Disconnect CB2 and the IN switch from the MB.
7. Unplug the power cable before continuing.

## Audio Jacks (Bag 5) {.step}

---
{% stepBlock '/assets/gbus/05-trs.jpg', 'md' %}
### Populate TRS Jacks {.step}

Place the TRS jacks. Hold them in place with tape or by bending the leads, then solder and trim.

{% stepParts '5.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/05-xlr.jpg', 'md' %}
### Populate XLR Jacks {.step}

Place the XLR and combo jacks. Most will snap in place, but you may need some tape to keep them from falling out before soldering. Solder the jacks, but do not trim the leads.

{% stepParts '5.2', kit_sku %}
{% endstepBlock %}

## Balanced Input/Output and Unity Trim (Bag 6) {.step}

---

### How It Works

This section interfaces with the "outside world." The opamp IC2.1 receives a balanced signal from the input jacks and converts it to a single-ended (unbalanced) signal for the rest of the circuit. After the signal is processed by the compressor, the balanced output converts it back to balanced and sends it to the output jacks. There are two balanced outputs on the board: IC2.2 and X1 make up the transformer output, while two opamps in IC1 make up the standard, electronically balanced output.

---
{% stepBlock '/assets/gbus/06-components.jpg', 'md' %}
### Populate Components {.step}

Populate the ICs, resistor arrays, trimpots, resistors and capacitors. Do not populate the transformers yet. The large capacitors, ICs, resistor arrays and trimpots are polarized. Solder and trim.

{% stepParts '6.1', kit_sku %}
{% endstepBlock %}

{% stepResistors '6.1', kit_sku %}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/GFxGLbNafWE" title="G Bus balanced input test" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Test Balanced Input {.step}

1. Calibrate REW with a multi-meter:
    1. Connect a TRS cable to the first output of your interface. This output might be called "1" or "L."
    2. Open the Generator in REW and send a 60Hz, -10dBFS signal to the plug.
    3. Set the multi-meter to read AC volts.
    4. Probe the tip and ring of the plug and note the value.
    5. Press "Calibrate Level" and enter the value.
2. Switch the level units to dBu, then set the Generator to 60Hz, +4dBu.
3. Connect the power cable to the G Bus.
4. Connect the TRS plug to J5_1.
5. On the L channel, place the probes on the BAL IN and GND test points. The meter should read 1.1-1.3v.
6. Repeat steps 3-5 for the R channel.
7. Unplug the power cable before continuing.

## Audio VCA (Bag 7) {.step}

---

### How It Works

The audio VCA performs the main job of the compressor: gain reduction. A VCA (voltage-controlled amplifier) changes the level of an AC audio signal according to a DC control voltage (CV). You can think of it as a regular amplifier whose gain is set by the CV instead of a volume knob.

Zoomed out, the compressor has two main parts: the audio VCA that performs the gain reduction, and the CV that controls it. As later sections show, most of the circuit's complexity comes from generating and shaping the CV in the sidechain (SC).

The balanced input stage feeds three places: the audio VCA, the MIX section and the SC. Signal enters the VCA through the unity gain trim VR1. The VCA compresses the signal according to the CV, and the opamp IC3.2 provides buffering, gain and polarity correction. The output of IC3.2 feeds both the MIX switch directly and the mix summing network through R30. The dry signal from the balanced input and the wet signal from IC3.2 are summed at IC3.1, and the MIX pot VR3_CB sets the ratio of wet to dry. The MIX switch SW6_CB then selects whether the wet signal alone or the summed wet/dry signal goes to the balanced outputs.

---
{% stepBlock '/assets/gbus/07-components.jpg', 'md' %}
### Populate Components Except the VCA {.step}

Populate the ICs, diodes, trimpots, resistors and capacitors. The large capacitors, diodes, ICs and trimpots are polarized. Solder and trim.

{% stepParts '7.1', kit_sku %}
{% endstepBlock %}

{% stepResistors '7.1', kit_sku %}

---
{% stepBlock '/assets/gbus/07-vca.jpg', 'md' %}
### Populate VCA {.step}

This step assumes you are using the stock VCAs. If you plan to use vintage VCAs in the DBX 202 footprint, do not populate these. Follow the [G Bus vintage VCAs mod](/docs/mods/g-bus-vintage-vcas/) instead.

Insert the right-angle side of each 7-pin header through a VCA sub-board from the front, and solder it so that the black plastic posts sit flush with the PCB. Then place the assemblies in the VCA1A positions, solder and trim.

{% stepParts '7.2', kit_sku %}
{% endstepBlock %}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/tXalEvRoR1w" title="G Bus main output test and unity gain" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Test Main Output and Set Unity Gain {.step}

1. Connect the power cable to the G Bus.
2. Connect your interface to the L channel input and output.
3. Send a 1kHz, -10dBFS test signal.
4. Open Levels in REW. The Out meter should show the -10dBFS test signal, and the In meter should show some level coming back.
5. Turn VR1 until the In meter matches the Out meter. This sets unity gain.
6. Repeat steps 2-5 for the R channel.
7. Unplug the power cable before continuing.

## Filter (Bag 8) {.step}

---

### How It Works

This section is the first place the CV is shaped, by removing or emphasizing certain frequencies. The CV ends up as a DC voltage, but at the start of the sidechain it is still AC, so it can be filtered just like audio. The two opamps in IC4 are buffers that isolate the passive filters from the rest of the circuit. The resistors and capacitors between them are simple filters, selected by SW5_CB. In its last position, the switch takes the signal from the EXT SC jack instead.

---
{% stepBlock '/assets/gbus/08-components.jpg', 'md' %}
### Populate Components {.step}

Populate the ICs, resistors and capacitors. The large capacitors and ICs are polarized. Solder and trim.

{% stepParts '8.1', kit_sku %}
{% endstepBlock %}

{% stepResistors '8.1', kit_sku %}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/gR18hdYsmCg" title="G Bus filter test" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Test Filter {.step}

1. Connect the power cable to the G Bus.
2. Connect CB2 to the MB. Connect your interface to the L channel input. You do not need to connect the output.
3. Send a 60Hz, +4dBu test signal.
4. Set the multi-meter to AC volts and probe the FILTER and GND test points on the L channel.
5. Turn the FILTER knob through positions 1-6. Later you will set the stop so that 6 is the furthest the switch can turn. The reading should start around 1v at OFF, go down, come back up, and end at 0v in the EXT SC position.
6. Repeat steps 2-5 for the R channel.
7. Disconnect CB2 from the MB.
8. Unplug the power cable before continuing.

## SC VCA (Bag 9) {.step}

---

### How It Works

This compressor has an unusual, even peculiar, topology: it is a feed-forward compressor with a VCA in the SC. Most compressors are feed-back designs, where the signal splits off to the SC after the compression. This makes for smoother compression with gain reduction elements like FETs and optos, which don't follow a strict gain law as VCAs do. Feed-forward compressors usually have an RMS detector in the SC, which gives the VCA a precise CV based on a smoothed (RMS) version of the signal.

This bus compressor instead uses a SC VCA to create a hybrid feed-back/feed-forward circuit. The SC VCA mirrors the behavior of the audio VCA, giving the SC a reference similar to a signal tapped after the audio VCA (feed-back). Why this unusual topology? Most likely to save cost and space. So the world's favorite bus compressor seems to have been a collaboration between the engineering and finance departments.

The signal from the Filter section feeds VCA2, which compresses it according to its own CV. IC5.3 does the same job for the SC as IC3.2 does for the audio VCA: buffering, gain and polarity. IC5.1, IC5.2 and the surrounding diodes then rectify the signal from AC to DC. D10 sets the threshold of the compressor: any voltage above -1v DC does not pass to the rest of the SC, and so does not affect the CV.

---
{% stepBlock '/assets/gbus/09-components.jpg', 'md' %}
### Populate Components {.step}

Populate the ICs, diodes, resistors and capacitors. Assemble the two VCA sub-boards and headers as in step 7.2, then place them in the VCA2 positions. C30, the diodes, the ICs and the VCAs are polarized. Solder and trim.

{% stepParts '9.1', kit_sku %}
{% endstepBlock %}

{% stepResistors '9.1', kit_sku %}

## Meter, Attack, Release and Ratio (Bag 10) {.step}

---

### How It Works

The ratio of a compressor is set by the amount of gain in the SC, so the RATIO switch sets the gain of IC5.2 by selecting between R72-R74. The other resistors in this section adjust the threshold by adding different amounts of offset to the CV. This prevents big jumps in level when the ratio changes.

After the ratio is set, the CV passes through a network of resistors and capacitors that control the compressor's response times. The ATTACK switch selects which resistor the CV passes through before charging the release capacitors, and the RELEASE switch selects which resistor/capacitor pair is charged. These networks control how quickly the CV can change, and so how quickly the VCA can respond to changes in level. Larger values slow the response down. With no attack/release circuitry at all (zero resistance and capacitance), the compressor would track the audio level instantly. With very large values, the CV would not change at all, and the compressor would become a fader controlled by the THRESH and MAKE-UP knobs.

After the attack/release section, the CV goes to three places: the audio VCAs, the SC VCAs and the meter. Since the CV is the same in all three, the compression (audio VCA), its feed-back "mirror" (SC VCA) and the meter all stay in step.

---
{% stepBlock '/assets/gbus/10-components.jpg', 'md' %}
### Populate Meter, Attack and Release Components {.step}

Use the parts from sub-bags 10.1 and 10.2. Populate the trimpot, resistors and capacitors. The tantalum capacitors in the RELEASE section are polarized: the positive lead is longer and marked with a "+". C37 is a different value from the other tantalum capacitors. Solder and trim.

{% stepParts '10.1', kit_sku %}
{% endstepBlock %}

{% stepResistors '10.1', kit_sku %}

---
{% stepBlock '/assets/gbus/10-ratio.jpg', 'md' %}
### Populate Ratio Components {.step}

Use the parts from sub-bag 10.3. Populate the diodes, trimpot, resistors and capacitors. The 10uF NP capacitors are not polarized. Solder and trim.

{% stepParts '10.2', kit_sku %}
{% endstepBlock %}

{% stepResistors '10.2', kit_sku %}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/5vftP9LqTnQ" title="G Bus SC VCA test" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Test SC VCA {.step}

1. Connect the power cable to the G Bus.
2. Connect both CBs and the IN switch to the MB. Connect your interface to both inputs, and leave the outputs unconnected.
3. Turn all controls fully counter-clockwise.
4. Engage the compressor with the IN button.
5. Send a 60Hz, +4dBu sine wave. In the REW Generator, set the Output to 1+2 (this might be called L+R). The option is at the bottom of the window, next to the play button.
6. Set the multi-meter to read DC volts.
7. Probe the SC and GND test points at the bottom right of the MB, with the black probe on GND. The meter should read between -0.5v and -3v. The range is wide because the ratio isn't calibrated yet.
8. Unplug the power cable before continuing.

---
{% stepBlock '/assets/gbus/10-meter-jumper.jpg', 'md' %}
### Solder Wiring Harness to Meter {.step}

The meter has two sets of pins: two big ones for the meter signal and two small ones for the LEDs. The body of the meter is marked with "+" and "-".

As on the IN switch harness, pin 1 is marked on the plastic connector. Solder a jumper wire between the big + and little - pins. Then solder the pin 1 wire of the harness to little +.

{% stepParts '10.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/10-meter-quick-connect.jpg', 'md' %}
### Attach Terminals to Meter {.step}

Crimp and solder terminals to the remaining two wires of the harness, as in step 3.7. Push the pin 2 terminal onto the big + pin and the pin 3 terminal onto the big - pin. The meter should now be wired like this:

| Harness (CON1) pin | Meter pin |
|---|---|
| 1 | Little + |
| 2 | Big + |
| 3 | Big - |
| Jumper | Big + to little - |

After double checking the wiring, plug the harness into CON1.

{% stepParts '10.5', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/10-test.jpg', 'md' %}
### Check Meter {.step}

1. Connect the power cable to the G Bus.
2. As in the last test, connect your interface to both inputs and leave the outputs unconnected.
3. Send the same 60Hz, +4dBu sine wave from REW.
4. Engage the compressor with the IN button.
5. Turn the THRESH knob until the meter shows gain reduction.
6. Disconnect the CBs, IN switch and meter from the MB.
7. Unplug the power cable before continuing.
{% endstepBlock %}

## Transformer (Bag 11) {.step}

---
{% stepBlock '/assets/gbus/11-trim.jpg', 'md' %}
### Trim and Tin Leads {.step}

Trim the leads of the transformers to about 1.5" (38mm). Be generous: you can always cut them shorter, but you can't make them longer. Then strip about 1/8" (3mm) of insulation from each lead and tin it with a bit of solder.

{% stepParts '11.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/11-place.jpg', 'md' %}
### Place Transformers {.step}

Push each lead through the hole marked with its color, then solder. The GRY and VIO holes are for other transformers and stay empty.
{% endstepBlock %}

## Chassis (Bag 12) {.step}

---
{% stepBlock '/assets/gbus/12-mb.jpg', 'md' %}
### Install MB {.step}

To avoid damaging the connectors in this section, disconnect the CBs, meter and IN switch from the MB. Remove the washers and nuts from the TRS jacks. Then place the MB in the case and fasten it to the standoffs, with the short screws for the PCB and the long screws for the transformers.

{% stepParts '12.1', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/12-mb.jpg', 'md' %}
### Fasten MB to Case {.step}

Screw the XLR jacks to the rear of the case, then put the washers and nuts back on the TRS jacks.

{% stepParts '12.2', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/12-stops.jpg', 'md' %}
### Set Rotary Switch Stops {.step}

Each rotary switch comes with a washer whose tab sets the furthest position of the switch. The tab fits in the square holes around the switch shaft, and each number is just counter-clockwise of its hole. Turn each switch fully counter-clockwise, then place the tabs in these holes:

| Switch | Hole |
|---|---|
| SW1_CB (ATTACK) | 6 |
| SW2_CB (RATIO) | 3 |
| SW3_CB (RELEASE) | 5 |
| SW5_CB (FILTER) | 6 |
| SW9_CB (DRIVE) | 3 |
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/12-mount-cbs.jpg', 'md' %}
### Mount CBs to U-Bracket {.step}

Each pot has two nuts: one goes behind the U-bracket and one in front. Thread the inside nuts all the way onto the pots, then fasten the CBs to the U-bracket with the nuts and washers of the rotary switches. Adjust the inside nuts of the pots until they are flush with the back of the U-bracket. Finally, fit the lock washers and nuts on the front of the bracket.

{% stepParts '12.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/12-u-bracket.jpg', 'md' %}
### Fasten U-Bracket to Case {.step}

Screw the U-bracket to the bottom of the case with three of the flat-head screws, then connect the ribbon cables to the MB. Set the remaining flat-head screws aside for the lid in step 13.4.

{% stepParts '12.5', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/12-fp.jpg', 'md' %}
### Install Front Panel, Meter and IN Switch {.step}

Fasten the front panel to the case. Then put the meter and IN switch through the front panel and connect them to the MB.

{% stepParts '12.6', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/12-knobs.jpg', 'md' %}
### Install Knobs {.step}

Press the knobs onto the pots and rotary switches.

{% stepParts '12.7', kit_sku %}
{% endstepBlock %}

## Final Checks

---

Before calibrating, check the following things:

{% checks 'capacitor', 'diode', 'ic', 'resistor-array', 'resistor', 'solder', 'trim' %}

## Calibration {.step}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/WFk8eq5YLWo" title="G Bus VCA distortion calibration" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Calibrate VCA Distortion {.step}

The audio VCAs must be trimmed by hand for the lowest distortion.

1. Connect the power cable to the G Bus.
2. Connect the L channel input and output.
3. Disengage the compressor, turn THRESHOLD fully clockwise and DRIVE fully counter-clockwise.
4. Send a 1kHz, +4dBu test signal.
5. Open the RTA window in REW, click "Show Distortion" and press the record button.
6. Adjust VR2 until THD is as low as possible. The absolute number depends on your setup, and the channels may not match exactly. As long as each channel measures below 0.1% THD, there is no cause for concern.
7. Repeat for the R channel.

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/R8qBlTYNyVA" title="G Bus ratio calibration" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Calibrate Ratio {.step}

This step dials in the ratios to match the original console. After calibration, the actual ratios are approximately 2.3:1, 3.5:1 and 5.8:1. These may seem far from what's printed on the front panel, but they are the actual figures from a vintage console.

1. Connect the L channel input and output. Send a 1kHz, -20dBFS test signal.
2. Engage the compressor and set RATIO to the middle position (4:1).
3. Turn THRESHOLD until the In meter in REW reads -30dBFS.
4. Change the test signal level to -10dBFS.
5. Adjust VR4 in the RATIO section until the In meter reads -27.15dBFS.

You do not need to repeat this for the R channel.

{% alert 'If you cannot get the level down to -30dBFS in step 3, raise every level by 10dB. In step 3, send -10dBFS and compress down to -20dBFS. In steps 4 and 5, send -0.1dBFS (or as close to 0dBFS as you can get) and adjust VR4 for -17.15dBFS.', 'info', 'Tip' %}

---

<aside class="widget widget-video">
<iframe src="https://www.youtube-nocookie.com/embed/sU1VRQQgkFk" title="G Bus gain reduction meter calibration" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</aside>

### Calibrate Gain Reduction Meter {.step}

Finally, calibrate the meter so it is precise at 8dB of gain reduction. After calibration it should be accurate up to 12dB. It is normal for it to drift at higher levels of gain reduction.

1. Send a 1kHz, -10dBFS test signal.
2. Open the Levels window and turn THRESH until In is 8dB lower than Out.
3. Adjust VR3 until the meter shows 8dB of gain reduction.
4. Unplug the power cable.

---
{% stepBlock '/assets/gbus/12-lid.jpg', 'md' %}
### Install Lid {.step}

Place the lid on the case with the countersunk side facing up. Screw in the three screws that go into the U-bracket first, then the rest.

{% stepParts '13.4', kit_sku %}
{% endstepBlock %}

---
{% stepBlock '/assets/gbus/finished.jpg', 'md' %}
### Build Completed!

Congratulations on finishing your build!

- Have general feedback or a question? [Get in touch](/docs/contact/).
- Missing a part or need replacements? Submit a [Parts Request](/docs/contact/parts/).

Something not working right? Don't worry, we have plenty of troubleshooting resources to help you figure it out:

- [General troubleshooting guide](/docs/troubleshooting/general/general-troubleshooting-tips/)
- [G Bus troubleshooting guide](/docs/troubleshooting/product/g-bus-troubleshooting/)

If you've worked through the troubleshooting guides above and are still stuck, reach out through the [troubleshooting support form](/docs/contact/troubleshooting/).
{% endstepBlock %}

## Modding the G Bus

There are many more ways to mod the G Bus than we could fit on the front panel. Please keep in mind that we cannot offer support for modded units: there are simply too many variables once you start modding, especially after several mods.

- [High-pass filter frequencies](/docs/mods/g-bus-filter-frequencies/)
- [Feed-forward mode](/docs/mods/g-bus-feed-forward-mode/)
- [MAKE-UP amount](/docs/mods/g-bus-make-up-mod/)
- [DRIVE amount](/docs/mods/g-bus-drive-amount/)
- [THRESHOLD sensitivity](/docs/mods/g-bus-thresh-mod/)
- [True bypass](/docs/mods/g-bus-true-bypass/)
- [Vintage VCAs](/docs/mods/g-bus-vintage-vcas/)

---

## Help Us Improve

{% feedbackForm %}

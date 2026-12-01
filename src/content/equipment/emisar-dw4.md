---
name: Emisar DW4 (dual channel)
category: station-accessories
summary: A right-angle 18650 headlamp with 4200 K white and 660 nm red channels.
status: current
useContexts:
  - portable
externalUrl: https://intl-outdoor.com/product/dual-channel-version-dw4-18650-work-light/
image: /images/radio/2026-12-01-emisar-dw4-d3aa-field-controls/emisar-dw4-red.jpg
imageAlt: White Emisar DW4 resting on its side with the red LEDs lit
emisarControls: true
---

I set up the DW4 for dim red at the radio and white for walking or packing
up after dark.

## What I ordered

- Stone-white dual-channel 18650 body
- Polished silver finish on the stainless steel parts
- Amber switch backlight
- Channel 1 with NTG35 4200 K white emitters rated 95+ CRI
- Channel 2 with SST-20 660 nm red emitters
- Emisar headlamp strap, deep-carry pocket clip, and magnetic tailcap

The stock tube takes one unprotected flat-top 18650. I bought Samsung 30Qs
for it.

## How I set it up

1. **Reset to factory settings.** With the light off and unlocked, do
   `13H` (12 quick clicks, then hold the 13th). Keep holding until the
   light flashes brightly. [Anduril factory reset](https://github.com/ToyKeeper/anduril/blob/r2026-10-26/docs/anduril-manual.md#factory-reset)
2. **Set the standby glow to Low.** With the light off and unlocked,
   use `7C` to cycle the small aux LEDs until they glow dimly.
3. **Turn the lockout glow off.** From off, use `4C` to lock the light.
   Repeat `7C` until the aux LEDs are off. Use `3C` to unlock and return to
   off. [Anduril aux LED settings](https://github.com/ToyKeeper/anduril/blob/r2026-10-26/docs/anduril-manual.md#aux-leds--button-leds)

<h3 id="dw4-channel-setup">Set up the DW4 for white and red</h3>

The dual-channel firmware has three modes that use both sets of emitters.
I disabled those so three clicks while the light is on switch directly
between white and red.

1. Start with the light off in Simple UI. Do `10H` (nine clicks, then hold
   the tenth) to enter Advanced UI. Turn on the light.
2. Do `9H` while on. Release after the third menu blink and let the
   flickering prompt time out to disable the mode that runs both channels
   together.
3. Repeat for the fourth and fifth blinks to disable manual and automatic
   blend. Leave mode 1 (white) and mode 2 (red) enabled. To re-enable a mode,
   release on its menu blink and click once during the prompt.
4. Use `3C` to cycle onto one of the two enabled colors. Turn the light off,
   do `10C` to return to Simple UI, then check that `3C` while on switches
   directly between white and red.

For dim red, leave the DW4 on the red channel before turning it off. With
the usual channel memory, holding from off starts at the red floor next
time. If the commands differ on your DW4, `15C` from off checks the firmware
version.
[Anduril channel controls](https://github.com/ToyKeeper/anduril/blob/trunk/docs/anduril-manual.md#channel-modes-aka-tint-ramping-or-multi-channel-controls)
and [Hank's mode order](https://github.com/ToyKeeper/anduril/blob/trunk/hw/hank/emisar-2ch/hwdef.h#L36-L55)

## How I carry it

I plan to loosen the tailcap slightly when the DW4 goes in my POTA bag.
That disconnects the battery so the light draws no standby current and
the switch cannot turn it on. I'll tighten the tailcap again before use.

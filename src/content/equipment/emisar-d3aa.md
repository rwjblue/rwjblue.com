---
name: Emisar D3AA
category: station-accessories
summary: A compact everyday-carry light with high-CRI 4200 K emitters and 14500 or NiMH AA power.
status: current
useContexts:
  - portable
externalUrl: https://intl-outdoor.com/product/emisar-d3aa-14500-edc-led-flashlight-2/
image: /images/radio/2026-12-01-emisar-dw4-d3aa-field-controls/emisar-d3aa-lit.jpg
imageAlt: Black Emisar D3AA shining white with its green switch backlight visible
emisarControls: true
---

The D3AA is my everyday pocket light.

## What I ordered

- Black single-channel body
- Black PVD finish on the stainless steel parts
- Raised switch retaining ring and green switch backlight
- NTG35 4200 K white emitters rated 95+ CRI, the same as my [DW4](/radio/equipment/emisar-dw4/)
- Stainless steel bezel, pocket clip, and magnetic tailcap

It takes one unprotected 14500 Li-ion cell or one NiMH AA. I bought flat-top
Vapcell K10 14500 cells for it.

## How I set it up

1. **Reset to factory settings.** With the light off and unlocked, do
   `13H` (12 quick clicks, then hold the 13th). Keep holding until the
   light flashes brightly. [Anduril factory reset](https://github.com/ToyKeeper/anduril/blob/r2026-10-26/docs/anduril-manual.md#factory-reset)
2. **Turn the standby glow off.** With the light off and unlocked, use
   `7C` to cycle the small aux LEDs until they go dark.
3. **Turn the lockout glow off.** From off, use `4C` to lock the light.
   Repeat `7C` until the aux LEDs are off. Use `3C` to unlock and return to
   off. [Anduril aux LED settings](https://github.com/ToyKeeper/anduril/blob/r2026-10-26/docs/anduril-manual.md#aux-leds--button-leds)

The aux LEDs can still briefly show battery voltage by color just after
shutoff. With a Li-ion cell, purple is near full and red is low. I use
`3C` from off for the numeric readout.
[Anduril post-off voltage display](https://github.com/ToyKeeper/anduril/blob/r2026-10-26/docs/anduril-manual.md#post-off-voltage-display-povd)

## How I carry it

I clip the D3AA in my right pocket with the lens pointing down. My pocket
knife goes in my left pocket. When I pull the light out, my thumb lands
right on the button.

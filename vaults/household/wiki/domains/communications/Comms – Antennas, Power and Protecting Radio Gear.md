---
type: "guide"
title: "Comms – Antennas, Power and Protecting Radio Gear"
domain: "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"
status: "active"
created: "2026-12-09"
updated: "2026-12-09"
tags:
  - communications
confidence: "practitioner"
related:
  - "[[Communications Hub]]"
  - "[[Comms – Amateur (Ham) Radio Licensing and Emergency Role]]"
  - "[[Comms – FRS, GMRS, MURS and CB Radios]]"
  - "[[Comms – Meshtastic LoRa Mesh Network (Household Project)]]"
  - "[[Comms – T-Beam Hardware, Cases and Power]]"
  - "[[Comms – Shortwave and Scanner Monitoring]]"
  - "[[Energy Hub]]"
  - "[[Energy – Lightning and Surge Protection]]"
  - "[[Energy – Batteries, Inverters and Portable Power Stations]]"
  - "[[NBC-EMP Hub]]"
  - "[[Comms – Household Comms Kit Checklist]]"
source_urls:
  - "https://www.weather.gov/safety/lightning-myths"
---

# Comms – Antennas, Power and Protecting Radio Gear

**Answer first:** Range comes more from **antenna height and quality** than from transmitter power. Keep radios powered with **standardized batteries plus a recharge path** (solar/generator/vehicle), check antenna match (SWR) on transmitters, and **disconnect and ground outdoor antennas before thunderstorms**.

## Antennas

- Measure SWR after putting up a transmitting antenna; many radio makers want 1.5:1 or better, some accept 2:1; tune if above the limit (library: Knowledge Libraries/Communications/Where There is No Telephone.pdf p.9).
- HF: half-wave dipoles and inverted-vee antennas are simple, effective and cheap (library: Knowledge Libraries/Communications/Where There is No Telephone.pdf ch.2 p.8–28).
- VHF/UHF (FRS cannot change antennas; GMRS/ham/Meshtastic can): a better antenna mounted high beats more watts.
- Meshtastic nodes need a 915 MHz antenna attached before power-up ([[Comms – T-Beam Hardware, Cases and Power]]).

## Power

1. **Standardize batteries** across radios and lights (AA, 18650) — see [[Energy – Batteries, Inverters and Portable Power Stations]].
2. Stations on 12 V: deep-cycle batteries with a solar charger and a low-voltage disconnect so batteries aren't ruined by over-discharge (library: Knowledge Libraries/Communications/Where There is No Telephone.pdf ch.3 p.14–28; 74% of surveyed mission radios relied on batteries, p.19).
3. Fuse at the battery; size DC wire for low voltage drop ([[Energy – Low-Voltage DC Wiring and Wire Sizing]]).

## Protection

- Disconnect antennas and radio power ahead of storms; ground outdoor antenna coax (library: Knowledge Libraries/Communications/Where There is No Telephone.pdf ch.7 p.73 "Lightening Danger"; NWS lightning safety).
- Use single-point grounding ([[Energy – Lightning and Surge Protection]]).
- EMP/geomagnetic: long antennas and cables couple surges; disconnected, unplugged small radios are much less exposed — see [[NBC-EMP Hub]].

## Library sources

- library: Knowledge Libraries/Communications/Where There is No Telephone.pdf ch.2 p.8–28 (aerials, SWR, dipoles), ch.3 p.14–28 (transceivers, batteries, solar, LVD), ch.7 p.73 (lightning danger)

## Current official guidance

- NWS – Lightning Myths (stay off wired equipment in storms): https://www.weather.gov/safety/lightning-myths

## Related

[[Communications Hub]] · [[Energy Hub]] · [[Comms – Amateur (Ham) Radio Licensing and Emergency Role]]

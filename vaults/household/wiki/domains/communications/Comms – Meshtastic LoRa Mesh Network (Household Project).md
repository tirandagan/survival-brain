---
type: "guide"
title: "Comms – Meshtastic LoRa Mesh Network (Household Project)"
domain: "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"
status: "active"
created: "2026-12-09"
updated: "2026-12-09"
tags:
  - communications
confidence: "practitioner"
related:
  - "[[Communications Hub]]"
  - "[[Comms – T-Beam Hardware, Cases and Power]]"
  - "[[Comms – Family Emergency Communication Plan]]"
  - "[[Comms – FRS, GMRS, MURS and CB Radios]]"
  - "[[Comms – Amateur (Ham) Radio Licensing and Emergency Role]]"
  - "[[Comms – Antennas, Power and Protecting Radio Gear]]"
  - "[[Comms – Household Comms Kit Checklist]]"
  - "[[Comms – Radio Procedures and Message Discipline]]"
  - "[[Energy Hub]]"
  - "[[Security Hub]]"
source_urls:
  - "https://meshtastic.org/docs/configuration/radio/lora/"
  - "https://meshtastic.org/docs/configuration/radio/user/"
  - "https://meshtastic.org/docs/faq/"
  - "https://meshtastic.org/docs/configuration/radio/channels/"
  - "https://meshtastic.org/docs/hardware/devices/lilygo/tbeam/"
  - "https://www.law.cornell.edu/cfr/text/47/97.113"
---

# Comms – Meshtastic LoRa Mesh Network (Household Project)

**Answer first:** The household **LoRa/Meshtastic project** gives the family off-grid **text messaging and GPS position sharing** that works with no cell or internet: small LoRa radios (e.g., LilyGo T-Beam) pair with phones over Bluetooth and relay each other's messages across a mesh. In the U.S. it runs licence-free in the **902–928 MHz** band; all family nodes must share the same **region and modem preset** (default **LONG_FAST**) and a **private channel key**. It complements, not replaces, voice radio.

## How it works

- Each node rebroadcasts packets up to a hop limit (default 3, maximum 7) so messages reach beyond line of sight (Meshtastic LoRa config).
- Nodes hear each other only with identical region and preset (or identical custom modem settings) (Meshtastic LoRa config).
- Channel 0 is the **primary** channel; additional **secondary** channels use their own name and pre-shared key (PSK) for encryption (Meshtastic channel config). Use a randomly generated PSK for family traffic and share it only by QR code in person.

## Step by step (household build)

1. **Hardware:** see [[Comms – T-Beam Hardware, Cases and Power]] — never power a radio without its antenna attached (Meshtastic T-Beam page).
2. **Flash firmware** with the official web flasher; Meshtastic recommends the latest **beta** release for most users (Meshtastic FAQ).
3. **Set Region = US** first; leave preset at LONG_FAST unless the whole family changes together.
4. **Create a private family channel** (secondary channel with random PSK); keep the default public channel if you want to see the wider community mesh.
5. **Name nodes** clearly (short names) and set position broadcast intervals sensibly to save battery and airtime.
6. **Place a fixed relay** high (attic, mast) with solar/battery power to extend family coverage — see [[Energy Hub]] and [[Comms – Antennas, Power and Protecting Radio Gear]].
7. **Test** monthly: send a message from each node, check acknowledgements, record range.

## Ham mode – only if licensed

- Meshtastic can run under an amateur licence (higher power/antenna freedom), but then **encryption must be off** (47 CFR 97.113(a)(4)) and your call sign is transmitted at least every 10 minutes; licensed and unlicensed modes don't interoperate (Meshtastic FAQ; user config).

## Related tools in the library

- **Reticulum** (manual release 0.5.6 beta in the library) is a separate cryptography-based networking stack for local and wide-area networks that keeps working under very low bandwidth and high latency, with end-to-end encryption, forward secrecy and multi-hop transport; it runs over LoRa (via the open-source RNode interface), packet radio, serial links, WiFi and more, and has user apps such as Nomad Network and Sideband (library: LoRa Communication Project/Reticulum Manual.pdf p.3, p.9–10). It is an advanced alternative, not interoperable with Meshtastic; its encryption is likewise not permitted on amateur frequencies.

## Caveats

- Airtime is limited; keep messages short. Europe imposes a 10% duty cycle (not U.S.) (Meshtastic FAQ).
- Encryption on licence-free 915 MHz is lawful; on ham frequencies it is not.

## Library sources

- library: LoRa Communication Project/Reticulum Manual.pdf p.9–10 (what Reticulum is; supported links incl. LoRa/RNode)
- library: LoRa Communication Project/T-Beam Technical Data/LilyGo_TBeam_V1.1.pdf p.1–6 (board schematic) — see [[Comms – T-Beam Hardware, Cases and Power]]
- library: Knowledge Libraries/Communications/Ham Radio protocols/Five bit Communications Protocol.pdf p.1–8 (an old text protocol for low-bandwidth radio messaging — background)

## Current official guidance

- Meshtastic – LoRa configuration (US 902–928 MHz, presets, hop limit): https://meshtastic.org/docs/configuration/radio/lora/
- Meshtastic – User configuration (licensed/ham mode): https://meshtastic.org/docs/configuration/radio/user/
- Meshtastic – FAQ (firmware choice, ham rules, duty cycle): https://meshtastic.org/docs/faq/
- Meshtastic – Channel configuration (primary/secondary, PSK): https://meshtastic.org/docs/configuration/radio/channels/
- 47 CFR 97.113 (no encryption on amateur frequencies): https://www.law.cornell.edu/cfr/text/47/97.113

(Meshtastic is an open-source project, recorded as a **primary** source for its own configuration, not as a regulator.)

## Related

[[Communications Hub]] · [[Comms – T-Beam Hardware, Cases and Power]] · [[Comms – Family Emergency Communication Plan]]

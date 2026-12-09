---
type: "guide"
title: "Comms – T-Beam Hardware, Cases and Power"
domain: "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"
status: "active"
created: "2026-12-09"
updated: "2026-12-09"
tags:
  - communications
confidence: "practitioner"
related:
  - "[[Communications Hub]]"
  - "[[Comms – Meshtastic LoRa Mesh Network (Household Project)]]"
  - "[[Comms – Antennas, Power and Protecting Radio Gear]]"
  - "[[Comms – Household Comms Kit Checklist]]"
  - "[[Energy Hub]]"
  - "[[Energy – Batteries, Inverters and Portable Power Stations]]"
  - "[[Comms – Family Emergency Communication Plan]]"
  - "[[Comms – Radio Procedures and Message Discipline]]"
  - "[[Security Hub]]"
source_urls:
  - "https://meshtastic.org/docs/hardware/devices/lilygo/tbeam/"
  - "https://meshtastic.org/docs/configuration/radio/lora/"
---

# Comms – T-Beam Hardware, Cases and Power

**Answer first:** The household mesh uses **LilyGo T-Beam** boards: an ESP32 microcontroller, a Semtech LoRa radio for 915 MHz, a GPS receiver, a power-management chip and an **18650 battery holder**. Safety and reliability come down to three rules: **antenna on before power**, **only unprotected flat-top 18650 cells** in the holder, and a **case that protects the board while letting the antenna and GPS see the sky**.

## Hardware facts (from Meshtastic T-Beam documentation)

- All T-Beam models except the S3-Core have an 18650 holder built to the original specification: it fits **unprotected flat-top** 18650 cells only; button-top and protected cells are usually too long (≈70 mm) (Meshtastic T-Beam page).
- Current boards use a Semtech **SX1262** LoRa radio at 915 MHz with a GNSS receiver; the high-power "T-Beam 1W" variant transmits up to about 1 W (32 dBm) with a fan, and uses an AXP2101 power manager (Meshtastic T-Beam page).
- **Do not power the radio without an antenna connected** — it can damage the radio (Meshtastic T-Beam page warning).
- The library's **T-Beam V1.1** schematic (LilyGo "T22_V1.1", dated April 2020) shows an ESP32-D0WDQ6 microcontroller, a NEO-6M/M8N GPS module, a CP2104 USB-serial bridge, an 18650 cell and the **AXP192** power-management chip (library: LoRa Communication Project/T-Beam Technical Data/LilyGo_TBeam_V1.1.pdf p.1–6). The schematic text does not name the LoRa chip on that revision.
- The AXP192 datasheet describes a fully integrated Li-ion charger with a maximum charging current up to 1.4 A, battery/USB/adapter input management and over-discharge handling (library: LoRa Communication Project/T-Beam Technical Data/APX192_datasheet_en.pdf p.3–4). Charging parameters are set in firmware — don't modify charging circuits without the datasheet.

## Cases (3D-printable designs in the library folder)

- **T-Beam case v5** by TonyG (updated Oct 2022; CC BY-NC-ND) for T-Beam NEO-6M (SMA jack) and NEO-M8N (u.FL jack) boards: four printed parts — frame, front (pattern of choice), back (18650 or 21700), button — plus four M3×16 mm socket-head screws with nuts and four M2×4 mm screws (library: LoRa Communication Project/Case/T-Beam case/127253-t-beam-case-for-meshtastic-v5-7a5fa47c-fd6b-4df0-a688-d8fec0734bef.pdf p.1–2). Variants also cover screen/no-screen, header access, a solder jig and SMA gaskets.
- **"BrianN" TTGO T-Beam case (Dec 2020)** with strap body and low-profile base (library: `LoRa Communication Project/Case/TTGO T-Beam Case BrianN Dec-2020/`).
- **Meshenger** standalone Meshtastic communicator with keyboard for RAK WisBlock base boards (RAK19007/RAK5005) with RAK1910 GPS, OLED screen, buzzer, vibration motor and LED; the assembly guide lists parts and wiring (library: LoRa Communication Project/Case/Meshenger/Meshenger%20Assembly%20Guide%201.4.pdf p.1–7).
- Choose the variant that matches your board's antenna connector (SMA vs U.FL) and battery size before printing.

## Step by step

1. Fit the antenna (915 MHz-rated); then insert a quality unprotected flat-top 18650 (correct polarity) or power from USB.
2. Flash Meshtastic; set Region US — see [[Comms – Meshtastic LoRa Mesh Network (Household Project)]].
3. Print and fit the matching case; keep the GPS antenna facing up.
4. **Battery care:** charge on a non-flammable surface you can watch; stop using swollen or damaged cells — see [[Energy – Batteries, Inverters and Portable Power Stations]].
5. Label each node with owner and short name; record in the household device list.

## Library sources

- library: LoRa Communication Project/T-Beam Technical Data/APX192_datasheet_en.pdf p.3–4 (AXP192 power-management IC: inputs, charger up to 1.4 A)
- library: LoRa Communication Project/T-Beam Technical Data/LilyGo_TBeam_V1.1.pdf p.1–6 (T-Beam V1.1 schematic, April 2020)
- library: LoRa Communication Project/Case/T-Beam case/127253-t-beam-case-for-meshtastic-v5-7a5fa47c-fd6b-4df0-a688-d8fec0734bef.pdf; LoRa Communication Project/Case/Meshenger/Meshenger%20Assembly%20Guide%201.4.pdf (case guides: T-Beam v5 p.1–15; Meshenger p.1–7)
- library: `LoRa Communication Project/Case/` (STL files — catalog only)
- library: LoRa Communication Project/Case/Meshenger/389311-meshenger-standalone-communicator-device-for-meshtastic-237d659c-72fe-4758-b386-b801998d02d9.pdf p.1–9 (Meshenger project listing — parts and build notes)

## Current official guidance

- Meshtastic – LilyGo T-Beam device page (battery, antenna warning, variants): https://meshtastic.org/docs/hardware/devices/lilygo/tbeam/
- Meshtastic – LoRa configuration (US region): https://meshtastic.org/docs/configuration/radio/lora/

## Related

[[Communications Hub]] · [[Comms – Meshtastic LoRa Mesh Network (Household Project)]] · [[Comms – Antennas, Power and Protecting Radio Gear]]

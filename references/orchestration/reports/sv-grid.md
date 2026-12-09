# sv-grid worker report

Subjects: energy-electrical (Energy Hub), communications (Communications Hub), nbc-emp (NBC-EMP Hub). Date: 2026-12-09.

## Notes created: 62

### energy-electrical
- [guide] domains/energy-electrical/Energy – Batteries, Inverters and Portable Power Stations.md
- [guide] domains/energy-electrical/Energy – Connecting a Generator Safely (Transfer Switches and Backfeed).md
- [guide] domains/energy-electrical/Energy – Fuel Storage and Rotation.md
- [checklist] domains/energy-electrical/Energy – Generator Operation Checklist.md
- [guide] domains/energy-electrical/Energy – Generator Safety and Carbon Monoxide.md
- [guide] domains/energy-electrical/Energy – Generator Sizing and Load Planning.md
- [guide] domains/energy-electrical/Energy – Heating Without Grid Power.md
- [hub] domains/energy-electrical/Energy Hub.md
- [guide] domains/energy-electrical/Energy – Lighting Without Grid Power.md
- [guide] domains/energy-electrical/Energy – Lightning and Surge Protection.md
- [guide] domains/energy-electrical/Energy – Low-Voltage DC Wiring and Wire Sizing.md
- [checklist] domains/energy-electrical/Energy – Power Outage Checklist.md
- [guide] domains/energy-electrical/Energy – Power Outage Household Plan.md
- [guide] domains/energy-electrical/Energy – Small Solar Power Systems.md
- [guide] domains/energy-electrical/Energy – Wood Gas and Alternative Fuels (Caution).md
- [source] sources/energy-electrical/Source – Choosing a Backup Generator (Pahl).md
- [source] sources/energy-electrical/Source – Emergency Power Options (Maxwell).md
- [source] sources/energy-electrical/Source – Generator Load Chart.md
- [source] sources/energy-electrical/Source – How Emergency Power Systems Work (HowStuffWorks).md
- [source] sources/energy-electrical/Source – Lightning Surge Protection.md
- [source] sources/energy-electrical/Source – Wire Sizes and Maximum Length Determination.md

### communications
- [guide] domains/communications/Comms – Amateur (Ham) Radio Licensing and Emergency Role.md
- [guide] domains/communications/Comms – Antennas, Power and Protecting Radio Gear.md
- [checklist] domains/communications/Comms – Family Comms Plan Card.md
- [guide] domains/communications/Comms – Family Emergency Communication Plan.md
- [guide] domains/communications/Comms – FRS, GMRS, MURS and CB Radios.md
- [checklist] domains/communications/Comms – Household Comms Kit Checklist.md
- [guide] domains/communications/Comms – Meshtastic LoRa Mesh Network (Household Project).md
- [guide] domains/communications/Comms – NOAA Weather Radio and Emergency Alerts.md
- [guide] domains/communications/Comms – Radio Check-in Schedules (3-3-3 and Similar).md
- [guide] domains/communications/Comms – Radio Procedures and Message Discipline.md
- [guide] domains/communications/Comms – Shortwave and Scanner Monitoring.md
- [guide] domains/communications/Comms – Signaling Without Electronics.md
- [guide] domains/communications/Comms – T-Beam Hardware, Cases and Power.md
- [hub] domains/communications/Communications Hub.md
- [source] sources/communications/Source – 3-3-3 Radio Plan Frequency List.md
- [source] sources/communications/Source – CERT Emergency Communications Module (FEMA).md
- [source] sources/communications/Source – Disaster Communications (OEM white paper).md
- [source] sources/communications/Source – Personal Emergency Communications Plan (presentation).md
- [source] sources/communications/Source – Signaling and Direction Finding.md
- [source] sources/communications/Source – Where There Is No Telephone (Corbett).md

### nbc-emp
- [guide] domains/nbc-emp/NBC – Biological Incidents and Bioterrorism.md
- [guide] domains/nbc-emp/NBC – Chemical Decontamination.md
- [guide] domains/nbc-emp/NBC – Chemical Incident – Shelter-in-Place or Evacuate.md
- [guide] domains/nbc-emp/NBC – EMP and Geomagnetic Storms – Facts vs Myths.md
- [hub] domains/nbc-emp/NBC-EMP Hub.md
- [guide] domains/nbc-emp/NBC – Fallout and Radiation Basics (Time, Distance, Shielding).md
- [guide] domains/nbc-emp/NBC – Fallout Shelter Selection and Improvised Shielding.md
- [guide] domains/nbc-emp/NBC – Nuclear Detonation – Get Inside, Stay Inside, Stay Tuned.md
- [guide] domains/nbc-emp/NBC – Nuclear Power Plant Emergencies.md
- [guide] domains/nbc-emp/NBC – Pandemic Household Preparedness.md
- [guide] domains/nbc-emp/NBC – Potassium Iodide (KI).md
- [checklist] domains/nbc-emp/NBC – Radiation Emergency First-Hour Checklist.md
- [guide] domains/nbc-emp/NBC – Radiological Self-Decontamination.md
- [checklist] domains/nbc-emp/NBC – Shelter-in-Place Kit Checklist.md
- [source] sources/nbc-emp/Source – ABCs of NBC Warfare Survival (Lane, 2002).md
- [source] sources/nbc-emp/Source – Chemical, Biological, Radiological Incident Handbook (1998).md
- [source] sources/nbc-emp/Source – DOD HEMP Protection Standard (MIL-STD-188-125, 1994).md
- [source] sources/nbc-emp/Source – FM 3-7 NBC Field Handbook (U.S. Army, 1994).md
- [source] sources/nbc-emp/Source – Nuclear War Survival Skills (Kearny).md
- [source] sources/nbc-emp/Source – Protection in the Nuclear Age (FEMA H-20, 1985).md
- [source] sources/nbc-emp/Source – The Family Fallout Shelter (OCDM MP-15, 1959).md

Breakdown: 3 hubs, 34 guides, 6 checklists, 19 source notes.

## Format and checks

- Frontmatter follows the orchestrator's revised convention: plain subject tags only (`energy`, `communications`, `nbc-emp`), no `subject:` property, `type` and `confidence` kept. My generator was switched mid-run. I did **not** regenerate the energy and comms notes the orchestrator had already converted; later fixes to those notes were small in-place edits.
- A local checker passed with 0 errors across all 62 notes. It checks:
  - YAML parses and all required fields are present
  - tags come only from the allowed set
  - `related` has 8 or more links
  - every guide has "Library sources" and "Current official guidance" sections
  - each hub links every note in its domain and source folders
  - titles are unique vault-wide and match filenames
- Three NBC titles originally contained ":", which produced filenames wikilinks could not resolve. They were renamed to use "–", and the one cross-link in "Energy – Lightning and Surge Protection" was updated.
- Links to other workers' hubs use the titles found in the vault and in other workers' notes: Food, Homesteading, Navigation, Planning, Scenarios, Bushcraft, Shelter, Security, Medical, Water and Military Manuals Hub. My original longer names, such as "Shelter & Construction Hub", were renamed to match in 41 of my files. Still dangling because those hubs don't exist yet: Water Hub, Medical Hub, Shelter Hub, Security Hub and Military Manuals Hub. Those names are used by the most notes vault-wide and by the sv-med and sv-field ledgers.
- The KI note claimed FDA lists an approved "oral solution". The fetched FAQ doesn't show that, so it now says FDA gives instructions for preparing a liquid from tablets for infants.

## Books used (with page citations)

- Energy: Choosing a Backup Generator; Emergency Power Options; Generator Load Chart; How Emergency Power Systems Work; Low Voltage Living; Getting Started in Solar; Wire Sizes and Maximum Length Determination; How To Wire Your Home For Solar Electricity; Lightning Surge Protection; How Surge Protectors Work; Lightning Facts; How Lightning Works; Lightning Pole Shift Preparations (folklore); FEMA Emergency Gasifier; Diesel Generators 1800 rpm; Biodiesel Safety; The Case For A Generator-based Electrical System; Panasonic AGM datasheet (cited by path only).
- Comms: Where There Is No Telephone; Personal Emergency Communications Plan; CERT Emergency Communications module; Disaster Communications white paper; Tactical Communications Procedures; Signaling and Direction Finding; RRI NECRP 2020; Shortwave Radio 101; Five-bit Communications Protocol; 3-3-3 plan; LoRa folder (T-Beam V1.1 schematic, AXP192 datasheet, Reticulum manual, T-Beam v5 case guide, Meshenger guide).
- NBC: Nuclear War Survival Skills; FEMA Protection in the Nuclear Age (1985); Radiological Defense Officers Course Manual; Family Fallout Shelter MP-15; CBR Incident Handbook (1998); FM 3-7; ABCs of NBC Warfare Survival; Potassium Iodide FAQ; What to Do if Nuclear War is Imminent; Effects of Nuclear War (OTA); Biological Weapons FAQ; Treatment of BW Casualties (clinician-only, no dosing reproduced); NATO CBRN curriculum; EMP System Engineering Requirements; DOD HEMP standard (MIL-STD-188-125, filed under Electrical/Motors).

## Official sources

- The ledger fragment `references/ledger-fragments/sv-grid.json` has **32 entries, all URLs actually fetched**:
  - **Regulators and government:** CPSC ×2, CDC stacks, NWS ×4, NOAA SWPC ×3, HHS REMM, FDA ×2, NRC ×3, EPA PAGs.
  - **Primary sources:** 47 CFR rule text via Cornell LII ×9 (FRS, GMRS, CB, MURS, Part 97) and the Meshtastic project docs ×5. Meshtastic is a project, not a regulator, so those are confidence med.
  - **Practitioner:** ARRL.
- **Blocked sites:** Ready.gov, cdc.gov, fema.gov, osha.gov, cisa.gov, nfpa.org and dhs.gov returned Access Denied or 403 to plain curl.
  - The browser-header retry was refused by the permission system, and I did not try to get around it.
  - URLs from those sites (Ready.gov pages, CDC radiation/chemical/KI/anthrax/respiratory pages, the FEMA nuclear detonation planning guide, the CISA EMP guidelines, the USFA battery page, the CPSC winter release, the CDC CO basics) were confirmed only through WebSearch result summaries.
  - They appear in notes' `source_urls` and "Current official guidance" sections but are **not** in the ledger. The orchestrator may want to fetch them and promote them into the ledger.

## Conflicts found: 18 rows

Logged in `references/conflicts/sv-grid.md`:

- **Dangerous (4):**
  - the 3-3-3 frequency list's freeband, PMR446, low-band, marine, SAR and ham frequencies offered for general use
  - KI "3 days prior" and home-mixed KI (ABCs p.47)
  - topical tincture of iodine as a KI substitute (What to Do… p.5)
  - bleach-solution shower for people (ABCs p.30)
- **Outdated (7):** GMRS "$90" fee; the two books disagreeing on gasoline shelf life; running a generator in a shed with a buried-drum exhaust; a ground rod required for every portable generator; candles and kerosene as default lighting; Kearny's DIY KI solution; tactical codes on ham bands.
- **Folklore (2):** the pole-shift premise; free-energy and gravity generators.
- **Still valid (5):** the 3-3-3 listening schedule; the FRS ch 1 caution; the 7:10 rule; multi-day shelter stays (with context); short-antenna radios under EMP threat.

## Gaps and caveats

- **Scanned or empty, no text:**
  - Radio Monitoring – a How-to Guide (348 pp, about 4 KB of text)
  - Family Communications Plan PDF
  - Wood Gas Generator
  - Basic Alternator Bicycle Pedal Generator
  - Avoiding EMP Damage
- **Misfiled catalog items**, excluded from the best-books tables: the Windows Assembly tutorial, MikroTik decks, the Windows Defender talk, the eyeglass-scratch article, EIA power statistics, the 9/11 Commission Report and the CSR Bluetooth datasheet.
- **Weak or unverified points:**
  - No fetched official source for gasoline shelf life, household off-grid PV, or NEC wiring rules.
  - EMP vehicle-test figures come from secondary reporting and are marked contested.
  - The NIST 15-ft CO finding comes from search summaries only.
- **No pandemic book** exists in my catalog domains, so the pandemic note relies on CDC/Ready.gov, which were confirmed by search only.
- **NBC books arrived late.** They were not extracted when I started; I wrote the NBC notes after extraction finished, and all NBC library citations are page-checked. The LoRa folder was also extracted late; the T-Beam and Meshtastic notes were then updated with page-cited facts, including AXP192 on the V1.1 schematic.
- **Medical:** no dosing tables. The KI note points to the FDA-approved package directions, and every NBC medical note includes "seek professional medical care when available".

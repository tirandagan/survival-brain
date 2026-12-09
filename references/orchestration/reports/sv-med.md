# Worker report — sv-med (Medical Hub)

Date: 2026-12-09 · Scope: subject `medical` · Status: DONE (with gaps listed below)

## Notes created: 25

`vaults/household/wiki/domains/medical/` (19)

- Hub (1): Medical Hub
- Guides (15): Medical – First Aid Priorities and Shock · Medical – Severe Bleeding and Tourniquets · Medical – Wound Care and Infection · Medical – Burns · Medical – Fractures, Sprains and Splinting · Medical – CPR, Choking and Recovery Position · Medical – Cold Injuries (Hypothermia and Frostbite) · Medical – Heat Illness · Medical – Sanitation, Hygiene and Diarrheal Disease · Medical – Dental Emergencies · Medical – Emergency Childbirth · Medical – Chronic Conditions and Medication Planning · Medical – Herbal and Bush Medicine Evidence · Medical – Disaster Mental Health and Psychological First Aid · Medical – Austere Medicine When Help Is Not Coming
- Checklists (3): Medical – Household First Aid Kit Checklist (covers medical kit building, 3 tiers) · Medical – Medication and Medical Device Go-Bag Checklist · Medical – Emergency Response Quick Card

`vaults/household/wiki/sources/medical/` (6)

- Source – Where There Is No Doctor · Source – Where There Is No Dentist · Source – Survival and Austere Medicine (2005) · Source – US Army Field Manuals for First Aid and Hygiene · Source – The Ship's Medicine Chest and Medical Aid at Sea (2003) · Source – WHO Monographs and PDR for Herbal Medicines

Confidence: 12 guides and 3 checklists `evidence-based`; Emergency Childbirth and Austere Medicine `practitioner`; Herbal and Bush Medicine `contested`. Frontmatter follows the orchestrator's mid-run tag change (plain subject tags, no `subject:` property). My own validator run on all 25 notes: frontmatter parses, the domain string matches exactly, tags are only from the allowed set, confidence is valid, every note has 8+ related links, titles are unique across the vault, filenames match titles, all Medical/Source wikilinks resolve, and every URL in a note is in the ledger. Result: 0 errors.

## Books used (cited with PDF page numbers)

Where There Is No Doctor (Hesperian 2011) · Where There Is No Dentist (1983, 1996 printing) · A Book for Midwives (Hesperian 2004/2010) · Survival and Austere Medicine (2005) · FM 4-25.11 First Aid (2002/2004) · FM 21-10 Field Hygiene and Sanitation (2000) · FM 6-22.5 Combat Stress (2000) · "Medical Emergencies" survival-manual handout · The Ship's Medicine Chest and Medical Aid at Sea (HHS/PHS 2003) · ICRC First Aid in Armed Conflicts (2006) · USMC Wilderness Medicine Course (2002) · First Aid and Management of Minor Injuries (expedition-medicine chapter) · Ethicon Wound Closure Manual · PAHO/WHO Management of Dead Bodies (2004) · How To Prevent Cholera · Base Camp Hygiene and Health · Diabetes Disaster Guidelines · Doc Blue's Emergency Medical Kit · Wilderness Med Kit lists · ACNM Emergency Preparedness for Childbirth (2011) · Emergency Childbirth handout · Heat Exhaustion and Heat Stroke handout · WHO Monographs on Medicinal Plants Vols 2–4 · PDR for Herbal Medicines (2000) · Michael Moore Herbal/Medical Contraindications · Medicinal Plants in Folk Tradition (2004) · folklore pamphlets (colloidal silver, hydrogen peroxide, Making penicillium, Homeopathy for Trauma).

Deliberately excluded from content and best-books lists: the drug-synthesis and pharmaceutical-manufacturing titles (Organic Chemistry of Drug Synthesis, Synthetic Analgesics, Pharmaceutical Manufacturing Encyclopedia, Burger's), the PDR image dumps, and any antibiotic or prescription regimens from the books.

## Official sources: 51 ledger entries

`references/ledger-fragments/sv-med.json` holds 51 entries:

- **MedlinePlus (NIH/NLM):** 22 encyclopedia pages.
- **CDC:** 8 web pages and PDFs (wound care, frostbite/hypothermia, heat, handwashing, water and hygiene, cholera, after-disaster).
- **AHA:** the 2025 guidelines newsroom release.
- **ACS Stop the Bleed:** training page.
- **American Red Cross:** first aid kit page.
- **FDA:** 3 pages.
- **Ready.gov:** 2 pages.
- **NCCIH:** 6 pages.
- **SAMHSA, NIMH, WHO:** SAMHSA and NIMH 1 page each; WHO 2 pages.
- **ADA MouthHealthy:** 1 page.
- **Practitioner, not official:** OSU Wexner and St John NZ, both ledgered `practitioner` / `med`.

Fetch method:

- Most pages were fetched with curl.
- CDC web pages, Ready.gov and the AHA newsroom block curl, so those were read through the web-fetch tool.
- Pages that failed both ways are **not** in the ledger and are not cited: AHA Hands-Only CPR, Red Cross learn-first-aid, the CDC extreme-heat signs page (empty body), the CDC coping-with-stress page (404), and the WHO PFA PDF.

## Conflicts found: 34

All 34 are logged in `references/conflicts/sv-med.md` (claim | library path p. | current guidance + URL | verdict | note link). Verdicts: 18 outdated, 6 dangerous, 4 folklore, 6 still valid. The main ones:

- **Tourniquets:** "last resort" (WTND 2011, FM 4-25.11) and periodic release (Medical Emergencies handout, expedition chapter), both marked dangerous or outdated.
- **CPR:** WTND has mouth-to-mouth only, with no chest compressions, and choking by abdominal thrusts only; outdated by AHA 2025.
- **Burns:** ice, and tannic-acid dressings.
- **Hypothermia:** hot-water immersion and enemas.
- **Snakebite:** constricting bands and suction.
- **Fractures:** field traction by laypeople.
- **Medicines:** expired medicines "safe 12 months", and fish/veterinary antibiotics.
- **Folk remedies:** colloidal silver, homemade penicillin, homeopathy for trauma.
- **Knocked-out tooth:** a 12-hour window.
- **Heat stroke:** "always dry skin".

## Gaps / caveats

- **Childbirth has no official source.** No current CDC, ACOG or MedlinePlus page on lay emergency delivery was found. The note uses OSU Wexner, St John NZ, the AHA cord-clamping point and the ACNM library handout, and is marked `practitioner`.
- **Pages that would not load.** AHA Hands-Only CPR is blocked (403). CPR rate and depth come from MedlinePlus (reviewed 2/10/2026). The Red Cross "Check, Call, Care" page is blocked and is not cited. The WHO PFA full guide did not download, so the PFA steps in the mental-health note are labelled as a household summary.
- **Books not reviewed in depth:**
  - Scanned, with no text: *Ditch Medicine* (both copies) and the *US Army Special Forces Medical Handbook*.
  - Extraction errors: Auerbach *Wilderness Medicine* 5e (300 MB), WHO Monographs Vol 1, FM 21-10 (Bush Medicine copy; the Knowledge Libraries copy was used instead), and *Bush Med Care Made Simple*.
  - Not in the extraction manifest: the T1M HTML/PDF set, including Vital Signs and Resuscitation, Initial Burn Care, Coast Guard Medical Manual, Hospital Corpsman, and the old MedlinePlus/PDR snapshots. They are described in the hub as legacy or offline references only.
  - Extracted late and only cited, not mined: FM 21-76 Appendix B (Edible & Medicinal Plants), Henkel (1911), USMC Wilderness Medicine Course, and the Where There Is No Dentist 2010 edition (I cited the 1996 printing).
- **Unverified identifications.** The "Medical Emergencies" handout looks like a military survival-manual medicine chapter, but I have not confirmed which FM it comes from. Two other copies of *Survival and Austere Medicine* (`survival-medicine.pdf`, `Austere Medicine, Final 2.pdf`) are assumed to be the same work from their file size only.
- **Dangling links.** Notes link to other workers' hubs (Water, Shelter, NBC, Military). They dangle until those hubs exist, which the brief allows.
- **Debriefing question left open.** *Combat Stress* (2000) p.60 describes structured "Critical Event Debriefing". No official statement on debriefing was fetched, so this is recorded only as an open, `contested` question in the mental-health note and is not in the conflicts log.
- **Hydrogen peroxide verdict revised.** I first marked it folklore. MedlinePlus lists peroxide as one option for a kit antiseptic, so the note now says peroxide is a basic kit antiseptic option. The pamphlet's claims (soak infections, cures gangrene) are logged as folklore.

## Second pass (2026-12-09, after extraction completed)

**Scope check:**

- Medical-domain manifest: T1M 20,115 ok / 47 empty-or-scanned / 1 error; T1 116 ok / 5 error / 3 scanned.
- No `T2-hit` items are classified `medical`. The only medical-sounding T2 hits (an SAS urban-survival book, a USFWS wildlife report) belong to other workers.

**Notes deepened.** 13 guide notes got a "Second-pass library additions" block with page-cited material. No note was rewritten wholesale.

- **New body sections:**
  - First Aid Priorities: after explosions or crashes, using the CDC blast-injury fact sheet from the library.
  - Wound Care: animal bites and ticks.
  - Sanitation: caring for someone with flu or another infection at home.
- **New sources mined:**
  - US Army Medical Course subcourses: MD0532 CPR, MD0548 Environmental Injuries, MD0533 Fractures, MD0554 Wounds, IS0821 Self-Aid/Buddy-Aid, MD0905/0906 Nursing, MD0549 Psychosocial.
  - Navy *Hospital Corpsman* NAVEDTRA 14295 (2000).
  - CDC blast-injury primers (library copies).
  - The legacy MedlinePlus/ADAM snapshot (1999–2000).
  - *Emergency War Surgery* (2004).
  - eMedicine *Disaster and Trauma*.
  - HHS Pandemic Influenza Plan (2005), Pandemic Flu Citizen's Guide (2007), pandemic facemask guidance, isolation annex.
  - Firefighter Initial Burn Care.
  - Bush Medicine first-aid articles (bites, stings, burns).
  - USMC Wilderness Medicine Course (2002).
  - Ramawat *Herbal Drugs* (2009).
  - Survival Podcast plant guide.
  - Field-medicine sugar-for-wounds article.
  - DSM-5 and CBT texts (noted as professional only).
  - Stephens dental emergencies.

**New source notes (2; total now 8, the brief's maximum):**

- Source – US Army Medical Course and Navy Hospital Corpsman Manuals
- Source – Legacy Offline Medical Reference Set (T1M)

Both are linked from the Medical Hub, which also gained two best-books rows. The total is now **27 notes**: 19 domain notes and 8 source notes.

**Official sources: 5 added, ledger now 56.**

- MedlinePlus Animal bites – self-care, 000734 (reviewed 4/13/2026; I fetched and verified it myself).
- MedlinePlus Animal Bites topic page.
- CDC Flu: What To Do If You Get Sick.
- CDC Flu Treatment.
- CDC What to Do After a Tick Bite.

The CDC pages and the MedlinePlus topic page were read through the web-fetch tool because CDC blocks curl.

Fetches that failed and are not cited:

- CDC flu caregiver page (404).
- CDC rabies exposure page (404) and rabies when-to-seek-care page (empty body).
- MedlinePlus 000023 (404).
- CDC blast-injuries page (404).

**New conflicts: 5.** They are appended under "Second pass additions" in `references/conflicts/sv-med.md`, bringing the total to 39.

- **dangerous:** "full-thickness burns are extremely painful" (Bush Medicine burns article). MedlinePlus says the most serious burns can be painless.
- **outdated:** Army CPR subcourse MD0532 (15:2 at 80–100/min, carotid pulse checks).
- **outdated:** legacy MedlinePlus snapshot (CPR 15:2, Heimlich-only choking).
- **outdated:** Hospital Corpsman (tourniquet as "last resort").
- **outdated:** USMC Wilderness Medicine Course (remove the tourniquet "when feasible").

The validator now also checks the verdict values in the log. Result: 27 notes, 0 errors, and the only dangling link is Military Hub.

**Open / contested items not in the conflicts log:**

- Granulated sugar for infected wounds: the T1M article calls it "proven". No official source was fetched, so it is marked contested in the Wound Care note.
- The psychological-debriefing question from the first pass is unchanged.

**Remaining gaps:**

- *Complete Idiot's Guide to Herbal Remedies* extracted as garbled font-encoded text and cannot be cited.
- Still scanned or failed: *Ditch Medicine* ×2, *US Army Special Forces Medical Handbook*, Auerbach *Wilderness Medicine* 5e, WHO Monographs Vol 1, *Bush Med Care Made Simple*, 47 T1M scanned files.
- The ADAM encyclopedia's 15,900 pages were sampled (CPR, choking, bleeding, burns, frostbite), not audited in full.
- Coast Guard Medical Manual (COMDTINST M6000.1B): only its opening (an administrative change notice) was checked; not cited.
- USMC Wilderness Medicine hypothermia chapter text was sparse in extraction and was not cited.
- There is still no official US page on lay emergency childbirth.

# Worker report — sv-sustain

Date: 2026-12-09 · Subjects: water (Water Hub), food (Food Hub), homesteading-farming (Homesteading Hub)

## Summary

- **Notes created: 55** — 3 hubs, 29 guides, 6 checklists, 17 source notes.
  - Water: 1 hub, 8 guides, 2 checklists, 5 sources
  - Food: 1 hub, 14 guides, 3 checklists, 7 sources
  - Homesteading: 1 hub, 7 guides, 1 checklist, 5 sources
- **Official sources in ledger: 47** — every one was fetched on 2026-12-09 → `references/ledger-fragments/sv-sustain.json` (EPA, FDA, USDA/NCHFP, USDA FNS, USDA Forest Service NAC, TWDB, Utah DEQ, Wisconsin DHS, TTB, Eawag, plus extension services: USU, UGA, UMN, Illinois, Mississippi State, Missouri, UAF, Oregon State, UMaine, Penn State, Arkansas). All note `source_urls` are in the ledger.
- **Conflicts logged: 26** → `references/conflicts/sv-sustain.md`. Verdicts use only outdated / dangerous / folklore / still valid: 4 dangerous (water-bath canning of low-acid vegetables in *Every Step in Canning*, 1920; jerky with no 160°F kill step; the universal edibility test; the *Encyclopedia of Country Living* saying Salmonella is "extremely unlikely" in home flocks), 16 outdated (paraffin seals, the FEMA 2004 bleach dose of "16 drops = 1/8 tsp", FEMA advice against iodine, 10-minute boils and others), 3 folklore, 3 still valid.
- **Validation:** a script checked all 55 files for parsable YAML, the required fields, the exact domain string, plain allowed tags only (no `subject:`), 8 or more related links, and title = filename. Result: 0 problems and 0 unresolved wikilinks (Medical Hub already exists in the vault). The ledger JSON parses.
- **Convention change:** all notes follow the mid-run tag convention (plain subject tags). The homesteading tag is `homesteading`; the folder slug stays `homesteading-farming` per the brief.

## Books used (main)

**Food**
- USDA Complete Guide to Home Canning, Guide 1 (older edition) and Guide 6 (1995)
- PNW 421 (pressure canner) and PNW 238 (smoking fish)
- USU FN 502 *Food Storage in the Home* and USU FN-330 *Home Drying of Food*
- Agrodok 12 (fish and meat)
- UW B3345 (canning meat and game)
- LDS Preparedness Manual (2011)
- *Every Step in Canning* (1920; historic, contains dangerous methods)
- Food Fireless Cooker, Thermos cooking, Root Cellar Construction (Canada Plan Service)
- The Food Storage, Jerky and Curing folders

**Homesteading**
- *The Encyclopedia of Country Living* (50th anniversary edition)
- *The Backyard Homestead* (Storey)
- AVRDC *Saving Your Own Vegetable Seeds*
- UT Extension PB 901; Virginia Tech 426-335
- Agrodok 4 (chickens) and Agrodok 20 (rabbits)
- Alabama ANR-135 *Backyard Beekeeping*; Purdue E-201-W (mites)
- Burnett, *Permaculture: A Beginner's Guide*
- The Soil folder

**Water**
- EPA *Emergency Disinfection* (2006)
- FEMA/Red Cross *Food and Water in an Emergency* (2004)
- TWDB *Texas Manual on Rainwater Harvesting*, 3rd ed.
- Hesperian *Water for Life* (2005)
- Virginia Tech 356-481/485 (household water treatment and testing)
- *Slow Sand Filters*; biosand and bucket filter plans; SODIS leaflet; *Safe Water School Training Manual*
- Jiyani, *Survival Water Purification*
- Pump and well guides

## Gaps and caveats

- **Water books are catalogued under the wrong domain.** The catalog's `water` domain has only 3 items. The real water collection (`Knowledge Libraries/Survival Skills, Books/Water (50)/`, 50 files) is tagged `bushcraft-wilderness`, and so is the foraging collection. I read and cited both; the catalog needs a domain fix.
- **Blocked official sites.** CDC, Ready.gov, FSIS, CPSC, NRCS and FEMA's own site returned HTTP 403 to automated fetches, so they are **not** in the ledger. I used EPA, FDA, USDA/NCHFP, extension and state-agency equivalents instead. If the orchestrator can fetch them, the most useful additions are:
  - CDC emergency water supply and backyard poultry
  - CPSC carbon monoxide / charcoal indoors
  - FSIS power-outage guidance
- **Carbon monoxide sourcing is thinner than it should be.** The cooking note's CO guidance rests on EPA (generators indoors; unvented combustion sources). EPA's page does not explicitly cover charcoal grills or camp stoves indoors; the CPSC page that does was blocked.
- **Scanned or empty PDFs (no text):**
  - `Food Production - Gardening (103)/Basic Seed Saving.pdf`
  - `Algae From Biological Paths To Self Reliance.pdf`
  - `Greenhouses (10)/A Small Backyard Greenhouse for the Home Gardener.pdf`
  - `Tree Crops (12)/Top Working and Bridge Grafting in Fruit Trees.pdf`
  - `Food Storage (24)/Woodsmanship (1945).pdf`
  - `Preserving Meat (22)/Jerky Recipes.pdf`
  - `Tools and Equipment (13)/Cassette Fruit Dryer.pdf`
- **Not yet extracted while I worked:** the disorganized library (`Survival Library (disorganized)/Books/Survival/Farming, Animal Raising`, Self-Reliance, Floral & Fauna). That covers Seed to Seed, Mollison's *Designers' Manual*, Holzer, Square Foot Gardening, *The Resilient Gardener*, Thayer's *Forager's Harvest* and the Peterson mushroom guide. They are named in the hub and guide notes without page references; a follow-up pass could add pages.
- **Page numbers** are extracted page-chunk indices (form-feed splits), not the page numbers printed in the books.
- **Practitioner-level parts.** Several notes are practitioner confidence: permaculture, beekeeping, pumps, foraging. These sections of evidence-based notes are explicitly marked practitioner inside the text:
  - water-heater draining steps
  - boil-advisory ice-maker and flushing steps
  - retained-heat cooking times
  - the electric multicooker exclusion (an inference from USDA's canner-size requirement)
- **Excluded on purpose:** `Homesteading & Farming/Alcohol and Distillation (7)`. Home distilling of spirits is a federal crime without TTB qualification, so only a legal caveat appears (TTB URL in the ledger).
- **Files on disk are authoritative.** Tags in notes written before the convention change were converted by the orchestrator; later notes were generated in the new format. Many notes then received hand-applied fact corrections, so my scratchpad generator scripts are stale and must not be rerun.
- **Renamed note:** one water note originally had a colon in its title. It is now "Water – Private Wells, Testing and Flood Recovery"; all links were updated.

## Notes created

### `wiki/domains/water/` (11)

- [[Water Hub]]
- [[Water – Boil-Water Advisory and Outage Checklist]]
- [[Water – Disinfection Methods]]
- [[Water – Emergency Water Storage and Rotation]]
- [[Water – Filtration and Clarification]]
- [[Water – Finding Water at Home and Outdoors]]
- [[Water – Private Wells, Testing and Flood Recovery]]
- [[Water – Pumps and Moving Water Without Power]]
- [[Water – Rainwater Catchment and Cisterns]]
- [[Water – Solar Disinfection (SODIS) and Distillation]]
- [[Water – Storage and Treatment Checklist]]

### `wiki/domains/food/` (18)

- [[Food Hub]]
- [[Food – Building a Household Food Supply]]
- [[Food – Calories and Quantities per Person]]
- [[Food – Canning Day Safety Checklist]]
- [[Food – Cooking Without Power]]
- [[Food – Curing and Smoking Meat and Fish]]
- [[Food – Dehydrating Fruits, Vegetables and Jerky]]
- [[Food – Fermenting Vegetables]]
- [[Food – Foraging Basics]]
- [[Food – Home Canning Safety Principles]]
- [[Food – Packaging Dry Goods for Long-Term Storage]]
- [[Food – Pantry Stocking and Rotation Checklist]]
- [[Food – Power Outage Food Safety]]
- [[Food – Power Outage Fridge and Freezer Checklist]]
- [[Food – Pressure Canning Low-Acid Foods]]
- [[Food – Root Cellars and Cold Storage]]
- [[Food – Shelf Life and Rotation]]
- [[Food – Water-Bath Canning Fruits, Tomatoes, Jams and Pickles]]

### `wiki/domains/homesteading-farming/` (9)

- [[Homesteading Hub]]
- [[Homesteading – Backyard Chickens]]
- [[Homesteading – Beekeeping Basics]]
- [[Homesteading – Meat Rabbits and Small Livestock]]
- [[Homesteading – Permaculture and Food Forests]]
- [[Homesteading – Planning a Survival Garden]]
- [[Homesteading – Seasonal Garden and Livestock Checklist]]
- [[Homesteading – Seed Saving]]
- [[Homesteading – Soil Testing, Compost and Soil Health]]

### `wiki/sources/water/` (5)

- [[Water Source – EPA Emergency Disinfection of Drinking Water (2006 Library Copy)]]
- [[Water Source – FEMA and Red Cross Food and Water in an Emergency (2004)]]
- [[Water Source – Hesperian Water for Life (2005)]]
- [[Water Source – Survival Water Purification (Jiyani)]]
- [[Water Source – Texas Manual on Rainwater Harvesting (TWDB, 3rd Edition)]]

### `wiki/sources/food/` (7)

- [[Food Source – Agrodok 12 Preservation of Fish and Meat (2004)]]
- [[Food Source – Every Step in Canning (1920)]]
- [[Food Source – LDS Preparedness Manual (2011)]]
- [[Food Source – PNW Smoking Fish at Home Safely]]
- [[Food Source – USDA Complete Guide to Home Canning, Guide 1 (Library Copy)]]
- [[Food Source – USU Food Storage in the Home (1995)]]
- [[Food Source – USU Home Drying of Food (1994)]]

### `wiki/sources/homesteading-farming/` (5)

- [[Homesteading Source – Agrodok 4 Small-Scale Chicken Production]]
- [[Homesteading Source – Backyard Beekeeping (Alabama Extension ANR-135)]]
- [[Homesteading Source – Saving Your Own Vegetable Seeds (AVRDC)]]
- [[Homesteading Source – The Backyard Homestead (Storey)]]
- [[Homesteading Source – The Encyclopedia of Country Living (50th Anniversary Edition)]]
## Second pass (2026-12-09, after extraction completed)

**Scope check.** After the domain reclassification I re-filtered the catalog and manifest for `water`, `food` and `homesteading-farming`:
- 1,007 extracted (`ok`) files were not yet cited.
- After removing duplicates and out-of-scope titles (sewing, leather, archery, field guides to birds and insects, distilling, crafts), I triaged them by size and relevance.
- **T2-hit:** the two T2-hit files in my domains are misclassified and out of scope: a hacking talk ("Cooking the Cuckoo's Egg") and an Intel `RDSEED.html` page. Neither is cited.
- **T1M (sv-med set):** I used three relevant US Army Medical Course PDFs: IN0487 *Infantry Field Hygiene*, MD0708 *Food Containers* and MD0711 *Waterfoods*. MD0711 was reviewed, not cited. The MedlinePlus HTML pages (giardia, salmonella, food poisoning) belong to sv-med and were not used.

**New notes: 5 source notes** (total now **60 notes**: 3 hubs, 29 guides, 6 checklists, 22 sources):
- [[Food Source – Hagan Prudent Food Storage FAQ (1998)]]
- [[Water Source – US Army Infantry Field Hygiene IN0487 (1995)]]
- [[Water Source – When Technology Fails (Stein, 2000)]]
- [[Homesteading Source – SARE Building Soils for Better Crops]]
- [[Homesteading Source – MAAREC Beekeeping Basics]]

Source-note counts per subject now stay within the brief's 3–8: food 8, water 7, homesteading 7. Ball's *Complete Book of Home Preserving* is cited in the guides and hub, but did not get its own source note, to stay within the cap.

**Deepened notes.** Each addition is a section insert or appended page-cited bullets; no note was rewritten.

*Food*
- **Packaging:** new section on dry ice, nitrogen and oxygen absorbers (Hagan p.66, 73–74, 79–81).
- **Shelf Life:** table of can-defect classes (Army MD0708 p.45–51; Hagan p.49).
- **Household Food Supply:** honey must not be given to infants; USU FN 503 *Food Storage Cooking School*.
- **Canning:** Ball (p.7, 313, 415, 464), the 1994 USDA AIB 539 copy, and the *Prepper's Canning & Preserving Bible* cited in Canning Principles, Pressure and Water-Bath.
- **Dehydrating:** the Prepper's Bible's meat temperatures, plus one new conflict.
- **Foraging:** Peterson Field Guide to Mushrooms toxicity warnings (p.10–29); Saunders.

*Water*
- **Disinfection:** new section on Army canteen treatment and *Cryptosporidium*, plus 2 new conflicts.
- **Storage:** citations from Stein and the Army course.
- **Finding Water:** new greywater-reuse section (NMSU M-106 and Ohio State Extension).
- **Filtration:** citations from Stein and the Army course.

*Homesteading*
- **Soil:** new section from SARE and Solomon.
- **Beekeeping:** new MAAREC section.
- **Rabbits & Small Livestock:** goats and pigs (Belanger; *Raising Goats For Dummies*).
- **Garden:** Jeavons and *Square Foot Gardening*, plus 1 conflict.
- **Seed Saving:** *Saving Seeds*.
- **Permaculture:** Mollison's *Introduction to Permaculture*, *Sepp Holzer's Permaculture* and Crawford's *Creating a Forest Garden*.

**Hubs:** all three hubs got the new source notes in `related` and their "Source notes" line, plus new rows in the best-books table (6 for food, 3 for water, 6 for homesteading).

**New library books cited: ~25.** Main ones:
- Hagan *Prudent Food Storage FAQ*
- Ball *Complete Book of Home Preserving*
- *Prepper's Canning & Preserving Bible*
- USDA AIB 539 (1994)
- USU FN 503
- Army MD0708 and IN0487
- Peterson *Mushrooms*
- Saunders *Useful Wild Plants*
- Stein *When Technology Fails*
- NMSU M-106 greywater
- IRC *Purification of Water on a Small Scale*
- SARE *Building Soils*
- Solomon *Composting*
- MAAREC *Beekeeping Basics*
- Belanger *Small Livestock*
- *Raising Goats For Dummies*
- Jeavons *How to Grow More Vegetables*
- *All New Square Foot Gardening*
- *Saving Seeds*
- Mollison *Introduction to Permaculture*
- *Sepp Holzer's Permaculture*
- Crawford *Creating a Forest Garden*

**Official sources:** +2 fetched and added to the ledger, which now has **49** entries:
- Ohio State Extension, Gray Water Reuse
- SARE, *Building Soils for Better Crops* 4th-edition page

I re-mapped the ledger `notes` field with exact-URL matching. Every frontmatter `source_urls` entry is in the ledger.

**Conflicts:** +6 (rows 27–32, total **32**):
- Stein's bleach dose of 4 drops per quart: outdated.
- Stein's 3-minute boil only above 6,000 ft: outdated.
- Prepper's Bible saying a citric-acid dip "kills bacteria": folklore.
- Greywater on food crops: still valid, with restrictions.
- Jeavons' 4,000 sq ft per person: still valid as an expert best case.
- Seed moisture 8–15% vs. 7–8%: still valid.

**Validation:** 60 files checked. Result: 0 problems, 0 unresolved wikilinks, no duplicate related links; conflict-log links all resolve; ledger JSON parses.

**Remaining gaps:**
- **Scanned PDFs with no text:**
  - *Seed to Seed*
  - *The Resilient Gardener*
  - *Teaming with Microbes*
  - Mollison's *Permaculture: A Designers' Manual*
  - Thayer's *Forager's Harvest*
  - Elias & Dykeman's *Edible Wild Plants*
- **Other unusable extractions:** in `homesteading-farming`, 60 files came back empty/scanned and 20 errored.
- **Not cited:** about 900 lower-value extracted files (cookbooks, historic farming texts, Foxfire volumes, tropical livestock manuals) remain uncited.
- **Still not fetchable:** CDC, Ready.gov, FSIS and CPSC. For mushroom poisoning there is still no official fetched source beyond MSU Extension; the poison.org page returned 404.

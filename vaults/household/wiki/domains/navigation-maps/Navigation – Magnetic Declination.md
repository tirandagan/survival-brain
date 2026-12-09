---
type: "guide"
title: "Navigation – Magnetic Declination"
domain: "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"
status: "active"
created: "2026-12-09"
updated: "2026-12-09"
tags:
  - navigation
confidence: "evidence-based"
related:
  - "[[Navigation Hub]]"
  - "[[Navigation – Map and Compass Basics]]"
  - "[[Navigation – Topographic Map Reading]]"
  - "[[Navigation – Grid Coordinates and Plotting]]"
  - "[[Navigation – New Jersey Field Notes]]"
  - "[[Maps Library Index (NJ Quads)]]"
  - "[[Map Reading and Land Navigation (FM 3-25.26)]]"
  - "[[Navigation – Pre-Trip and Navigation Kit Checklist]]"
source_urls:
  - "https://www.usgs.gov/faqs/what-declination"
  - "https://www.ncei.noaa.gov/products/world-magnetic-model"
  - "https://www.ngdc.noaa.gov/geomag-web/calculators/calculateDeclination?lat1=40.65&lon1=-74.35&key=zNEw7&resultFormat=json"
  - "https://pubs.usgs.gov/fs/0079-99/report.pdf"
---
# Navigation – Magnetic Declination

**Answer first:** a compass points to magnetic north, not true north. The angle between the two is the **declination**, and it "varies with both geographic location and time" ([USGS](https://www.usgs.gov/faqs/what-declination)). In central New Jersey it is about **12.3° west** (NOAA WMM-2025, computed for 40.65°N 74.35°W, Dec 2026, ±0.4°). **Rule for NJ: map/true bearing + 12° = compass bearing. Compass bearing − 12° = map/true bearing.** The declination printed on an old map is likely wrong today. Use the current NOAA value.

## Converting bearings (west declination, as in NJ)

| You have | You want | Do this | Example |
|---|---|---|---|
| Map (true) bearing 090° | Compass bearing | **Add** 12° | 102° |
| Compass bearing 102° | Map bearing | **Subtract** 12° | 090° |

Memory aid: "declination west, magnetic best". With west declination the **magnetic** bearing is the larger number. If in doubt, draw the declination diagram the way FM 3-25.26 teaches (p.74). It shows at a glance whether to add or subtract.

A baseplate compass with **adjustable declination** removes the arithmetic. Set it once to 12° W and recheck every few years.

## Grid vs true north

USGS maps show three norths: true, grid (UTM) and magnetic. The diagram in the map margin gives the angles, but USGS FS 079-99 notes the diagram is "only representational", so take the numbers printed, not the drawn angle. In NJ the grid-to-true difference is small. FM 3-25.26 calls the grid-to-magnetic angle the **G-M angle** and warns that "A simple mistake of 1° could be significant in the field" (p.73, p.78).

## Why the printed value goes stale

- USGS collars show declination "at the center of the map the year that the map was made" ([USGS](https://www.usgs.gov/faqs/what-declination)).
- NOAA's World Magnetic Model is issued in five-year epochs. WMM2025 was "released on December 17, 2024, and will remain valid until late 2029" ([NCEI](https://www.ncei.noaa.gov/products/world-magnetic-model)). Recheck the NJ value when WMM2030 comes out.
- NJ's westerly declination is currently shrinking by about 0.04° per year (NOAA calculator, secular variation +0.037°/yr).

## Library sources

- FM 3-25.26 (2001) — `library: Knowledge Libraries/Military Manuals/Military Skills Manuals (15)/Map Reading And Land Navigation.pdf` p.73 (G-M angle), p.74 (drawing the declination diagram), p.78 (conversion caution). PDF page numbers.

- Townsend, *The Backpacker's Handbook* (2005) — `library: Survival Library (disorganized)/Books/Survival/Bushcraft/Townsend, Chris - The Backpacker's Handbook (3rd Edition).pdf` p.375: a civilian explanation of declination (variation, east vs west, near zero along a line through parts of the Midwest and Carolinas). See [[The Backpacker's Handbook (Townsend, 2005)]].

## Current official guidance

- [USGS – What is declination?](https://www.usgs.gov/faqs/what-declination)
- [NOAA NCEI – World Magnetic Model](https://www.ncei.noaa.gov/products/world-magnetic-model)
- [NOAA calculator result used here](https://www.ngdc.noaa.gov/geomag-web/calculators/calculateDeclination?lat1=40.65&lon1=-74.35&key=zNEw7&resultFormat=json)

## Conflicts with legacy guidance

| Claim | Library | Current | Verdict |
|---|---|---|---|
| Use the declination printed on your map | Older USGS sheets and FM examples carry the declination for their edition year | Declination changes with time; get the current value from NOAA | **outdated** for any map more than a few years old. Correct with NOAA. |

## Related

- [[Navigation Hub]]
- [[Navigation – Map and Compass Basics]]
- [[Navigation – Topographic Map Reading]]
- [[Navigation – Grid Coordinates and Plotting]]
- [[Navigation – New Jersey Field Notes]]
- [[Maps Library Index (NJ Quads)]]
- [[Map Reading and Land Navigation (FM 3-25.26)]]
- [[Navigation – Pre-Trip and Navigation Kit Checklist]]

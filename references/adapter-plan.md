# Survival Brain Adapter Plan

Status: required before domain-adapted maturity.

## Raw Input Types

- Offline Preparedness library on Dropbox (Knowledge Libraries, Survival Library, Military Manuals, Maps, Training, Software) referenced by path via references/library-catalog, never copied
- Personal Prep Inventory spreadsheets, Access DB, and box-content reports (private)
- Family emergency planning and training decks (private)
- LoRa / Meshtastic communication project technical data

## Required Implementation

- Define one schema per raw input type.
- Build at least one real domain importer or ingestion path.
- Build one domain-specific synthesis module.
- Build one report renderer with source citations.
- Add sanitized fixtures and tests for every supported input type.

## Safety Refusals

- No medication dosing, antibiotic, surgical, or treatment instruction without a current authoritative source and an explicit 'seek professional care when available' note
- No water-treatment, canning, or food-preservation procedure stated as safe unless it matches current CDC/EPA/USDA-NCHFP guidance
- No radiation, chemical, or biological protective-action claim without current HHS/REMM, EPA, CDC, or NRC sourcing
- No weapons manufacture, explosives, or offensive harm instructions; security content limited to lawful defensive preparedness
- No private family data (inventory, contacts, addresses, radio configs) in sample vaults, packages, or anything published
- No unsourced claims; legacy library claims are cited by file and page and marked 'legacy' until verified

## Completion Gate

This plan is complete only when domain-specific importer, synthesis, report,
fixtures, and tests replace the generic scaffold.

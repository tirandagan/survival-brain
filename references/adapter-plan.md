# Survival Brain Adapter Plan

Status: domain-adapted (first adapter shipped 2026-12-26). The audit reads
`references/adapter-manifest.json` for the authoritative list.

## Raw Input Types

- Offline Preparedness library on Dropbox (Knowledge Libraries, Survival Library, Military Manuals, Maps, Training, Software) referenced by path via references/library-catalog, never copied
- Personal Prep Inventory spreadsheets, Access DB, and box-content reports (private)
- Family emergency planning and training decks (private)
- LoRa / Meshtastic communication project technical data

## Implemented: Prep Inventory adapter

| Role | Path | What it does |
|---|---|---|
| Input schema | `references/schemas/prep-inventory.schema.json` | CSV columns, category enum, expiry format, unit conversion tables |
| Importer | `scripts/import_prep_inventory.py` | Validates the export, copies it into `.raw/sources/`, records household size in the raw manifest, writes `wiki/entities/Prep Inventory Snapshot.md`; refuses cleanly on malformed rows and on a missing `SURVIVAL_BRAIN_SYNC_TOKEN` when `--require-sync-token` is set |
| Synthesis | `scripts/synthesize_supply_gaps.py` | Compares water, food, light and prescription supply with the 72-hour and 2-week tiers (CDC water guidance, CDC kit checklist, Ready.gov power outages) and the 3-month practitioner tier; lists expired items and items due in the six-month rotation window; writes `wiki/reports/Supply Gap Report.md` with URLs and the raw-file sha256 |
| Renderer | `scripts/render_readiness_report.py` | Prints the report as sanitized HTML (`readiness-report.html`), local paths redacted |
| Fixtures | `tests/fixtures/sample-prep-inventory.csv`, `tests/fixtures/sample-malformed-inventory.csv` | Sanitized two-person household; one malformed export |
| Tests | `tests/test_domain_adapters.py` | Import, malformed rejection, missing credential, synthesis arithmetic, render without path leaks, vault lint |

Library intake (catalog, text extraction, OCR, ledger merge, research refs)
lives in `scripts/library/` and feeds the household vault; it is documented in
the README and is not part of the audited adapter manifest yet.

## Next adapters

- Family emergency plan deck importer (contacts, rally points, routes) with a redaction pass before any note is written.
- Meshtastic / LoRa node export importer feeding the Communications hub.

## Safety Refusals

- No medication dosing, antibiotic, surgical, or treatment instruction without a current authoritative source and an explicit 'seek professional care when available' note
- No water-treatment, canning, or food-preservation procedure stated as safe unless it matches current CDC/EPA/USDA-NCHFP guidance
- No radiation, chemical, or biological protective-action claim without current HHS/REMM, EPA, CDC, or NRC sourcing
- No weapons manufacture, explosives, or offensive harm instructions; security content limited to lawful defensive preparedness
- No private family data (inventory, contacts, addresses, radio configs) in sample vaults, packages, or anything published
- No unsourced claims; legacy library claims are cited by file and page and marked 'legacy' until verified

## Completion Gate

Each new adapter ships with a schema, an importer, a synthesis step, a cited
report, sanitized fixtures and tests before it is added to the manifest.

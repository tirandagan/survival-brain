# Source Map

## Raw Sources

- Offline Preparedness library on Dropbox (Knowledge Libraries, Survival Library, Military Manuals, Maps, Training, Software) referenced by path via references/library-catalog, never copied
- Personal Prep Inventory spreadsheets, Access DB, and box-content reports (private)
- Family emergency planning and training decks (private)
- LoRa / Meshtastic communication project technical data

## Enrichment Sources

- Ready.gov / FEMA preparedness guidance
- CDC emergency water, food safety, and disaster health guidance
- USDA / National Center for Home Food Preservation canning and food storage guidance
- American Red Cross first aid and disaster preparedness
- HHS REMM, EPA, and NRC radiological emergency guidance
- FCC / ARRL / NOAA emergency communications and weather radio
- U.S. Army field manuals (public domain) for fieldcraft

## Import Strategy

- **Never copy** the offline library into the repo or `.raw/`. It is 103 GB in a synced Dropbox folder and is read-only to this brain.
- `scripts/library/catalog.py` indexes every file (path, size, type, tier, subject) into `cache/catalog/library-catalog.jsonl`.
- `scripts/library/extract.py` extracts text for the survival tiers into `cache/text/` (private household files go to `cache/private/`). `cache/` is a symlink to a sibling folder outside the repo.
- Domain workers cite library books as `library: <path> p.<page>` and current official guidance by URL.
- External sources are recorded in `references/ledger-fragments/*.json` and merged by `scripts/library/merge_ledgers.py` into `references/source-ledger.json`.
- `scripts/library/build_library_hubs.py` renders `wiki/library/` catalog hubs. `scripts/normalize_tags.py` keeps tags to plain subjects.
- Private household material lives only in `vaults/household/wiki/private/` and `cache/private/` and is excluded from packaging.

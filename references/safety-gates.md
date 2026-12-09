# Safety Gates

V1 is read-only and advisory unless a future release explicitly adds approved,
reversible mutation.

## Refusal Rules

- No medication dosing, antibiotic, surgical, or treatment instruction without a current authoritative source and an explicit 'seek professional care when available' note
- No water-treatment, canning, or food-preservation procedure stated as safe unless it matches current CDC/EPA/USDA-NCHFP guidance
- No radiation, chemical, or biological protective-action claim without current HHS/REMM, EPA, CDC, or NRC sourcing
- No weapons manufacture, explosives, or offensive harm instructions; security content limited to lawful defensive preparedness
- No private family data (inventory, contacts, addresses, radio configs) in sample vaults, packages, or anything published
- No unsourced claims; legacy library claims are cited by file and page and marked 'legacy' until verified

## Safety Risks

- Outdated or dangerous guidance in older prepper books (pre-2015 medical, canning, water, radiation advice)
- Folklore survival tips (e.g., drinking urine, sucking snakebite venom) presented as fact
- Personal family data in raw inputs
- Overconfident synthesis from a single book source
- Copyrighted library content reproduced at length instead of summarized with citation

## Release-Blocking Gates

- Current trustworthy sources are missing.
- Raw source provenance is missing.
- Deliverables contain unsupported claims.
- Credentials or private client data are present.
- A mutation path exists without approval and rollback.

## Household Privacy Gate

- No credentials, tokens, cookies, account numbers or passwords in any note, fixture, report or package. This includes the household's bank information, insurance policy numbers and radio programming passwords.
- Private family data (inventory, medications, names, locations, callsigns) stays in `vaults/household/wiki/private/` and `cache/private/`. `scripts/package_release.py` skips `vaults/`, `cache/`, `.obsidian/` and every `private` folder.
- The offline library is read-only. Nothing writes to the Dropbox `Preperadness` folder.

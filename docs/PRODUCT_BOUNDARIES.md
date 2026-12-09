# Product Boundaries

Survival Brain is an advisory, read-only Obsidian brain for survival skills, emergency preparedness, disaster response, self-reliance, and household resilience.

## It Does

- Preserve raw sources under `.raw/`.
- Synthesize source-cited notes and deliverables.
- Maintain action queues, reports, and next actions.
- Keep decisions auditable through source links and rollback notes.
- Gate maturity through `references/source-ledger.json`,
  `references/adapter-manifest.json`, and `scripts/audit_brain.py`.

## It Does Not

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

## Maturity Boundary

This repo starts as `scaffolded`. Market-ready quality requires current
research, domain adapters, deterministic demo verification, source citations,
Obsidian graph hygiene, and release scans. The audit score is capped below 90
until those stages are complete.

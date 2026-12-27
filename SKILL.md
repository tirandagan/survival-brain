---
name: survival-brain
description: >
  Scaffold and operate Survival Brain, a source-cited Obsidian brain for survival skills, emergency preparedness, disaster response, self-reliance, and household resilience.
  Use when the user says "survival-brain", "Survival Brain", "create a survival skills, emergency preparedness, disaster response, self-reliance, and household resilience brain",
  "import sources", "synthesize plan", "render report", or wants a persistent
  vault-backed operating system for survival skills, emergency preparedness, disaster response, self-reliance, and household resilience.
argument-hint: "new | ingest | synthesize | report | visuals | lint | next | inventory | gaps | readiness"
license: Private - personal use
---

# Survival Brain

Operate the deployed vault first. Treat `CODEX.md`, `wiki/hot.md`, and
`wiki/index.md` as vault-root-relative paths, where the vault root is the
directory passed to `--vault` or opened in Obsidian. In this repo, the template
vault root is `assets/template-brain/` and the demo vault root is
`examples/sample-vault/`.

Secretary: use `agents/survival-secretary.md` for grounded answers, claim review,
and vault maintenance. That secretary reads the brain first, cites a vault note
and an official URL, and stays advisory and read-only.

## Commands

```bash
/survival-brain new <client-slug> --owner <name>
/survival-brain ingest --vault <path> --file <source>
/survival-brain synthesize --vault <path>
/survival-brain report --vault <path>
/survival-brain visuals --vault <path>
/survival-brain lint --vault <path>
/survival-brain next --vault <path>
```

Source checkout equivalent:

```bash
survival-brain new <client-slug> --owner <name>
survival-brain ingest --vault <path> --file <source>
survival-brain synthesize --vault <path>
survival-brain report --vault <path> --html-only
survival-brain inventory --vault <path> --file inventory.csv --household-size 4
survival-brain gaps --vault <path>
survival-brain readiness --vault <path>
```

## Required Operating Rules

1. Read `<vault>/CODEX.md`.
2. Read `<vault>/wiki/hot.md`.
3. Read `<vault>/wiki/index.md`.
4. Preserve `.raw/` as immutable source material.
5. Never store credentials in the vault.
6. Never make domain-specific claims without dated trustworthy sources.
7. Keep `hot`, `index`, `overview`, and `log` current.
8. Record research evidence in `references/source-ledger.json`.
9. Record domain adapter completion in `references/adapter-manifest.json`.

## Script Mapping

- `new` -> `python scripts/scaffold_vault.py`
- `ingest` -> `python scripts/ingest_source.py`
- `synthesize` -> `python scripts/synthesize_brain.py`
- `report` -> `python scripts/render_brain_report.py`
- `visuals` -> `python scripts/generate_vault_visuals.py`
- `lint` -> `python scripts/lint_vault.py`
- `next` -> `python scripts/guide_next_action.py`
- `inventory` -> `python scripts/import_prep_inventory.py`
- `gaps` -> `python scripts/synthesize_supply_gaps.py`
- `readiness` -> `python scripts/render_readiness_report.py`

## Quality Gates

- No medication dosing, antibiotic, surgical, or treatment instruction without a current authoritative source and an explicit 'seek professional care when available' note
- No water-treatment, canning, or food-preservation procedure stated as safe unless it matches current CDC/EPA/USDA-NCHFP guidance
- No radiation, chemical, or biological protective-action claim without current HHS/REMM, EPA, CDC, or NRC sourcing
- No weapons manufacture, explosives, or offensive harm instructions; security content limited to lawful defensive preparedness
- No private family data (inventory, contacts, addresses, radio configs) in sample vaults, packages, or anything published
- No unsourced claims; legacy library claims are cited by file and page and marked 'legacy' until verified

Do not call this brain market-ready unless `scripts/audit_brain.py --require
market-ready` passes. A scaffold is not a finished brain.

## Research Refresh

quarterly for official agency guidance (FEMA/Ready.gov, CDC, USDA/NCHFP, Red Cross, HHS/REMM, FCC/ARRL); before any change to medical, water-treatment, food-preservation, or radiation guidance

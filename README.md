<p align="center">
  <img src="assets/svg/hero-frontispiece.svg" alt="Survival Brain" width="100%"/>
</p>

<h1 align="center">Survival Brain</h1>

<p align="center">
  <b>An offline-first, source-cited Obsidian brain for survival skills, emergency readiness and household resilience.</b><br/>
  <sub>It turns a 103 GB preparedness library into checked guides, printable checklists and scenario playbooks, and records where old advice has gone wrong.</sub>
</p>

<p align="center">
  <img alt="maturity" src="https://img.shields.io/badge/maturity-researched-1E88E5?style=flat-square"/>
  <img alt="notes" src="https://img.shields.io/badge/notes-277-43A047?style=flat-square"/>
  <img alt="sources" src="https://img.shields.io/badge/sources-220-8E24AA?style=flat-square"/>
  <img alt="conflicts" src="https://img.shields.io/badge/guidance_conflicts-135-E53935?style=flat-square"/>
  <img alt="library" src="https://img.shields.io/badge/library-43%2C543_files-78909C?style=flat-square"/>
  <img alt="private" src="https://img.shields.io/badge/repo-private-546E7A?style=flat-square"/>
</p>

---

## Who it is for and what it outputs

**Buyer:** a household preparedness lead (and their family) who needs source-cited, offline-capable answers, checklists and plans for emergencies, grid-down scenarios, evacuation, sheltering in place and long-term self-reliance.

**Outputs:** a readiness scorecard by domain, kit and supply checklists with shelf-life tracking, twelve scenario playbooks, a family emergency plan template, a guidance conflict register (legacy book vs. current official guidance), and the **Supply Gap Report**: import a prep-inventory CSV and the brain compares it with the 72-hour, 2-week and 3-month tiers, flags expired items and renders a printable readiness report.

```bash
python3 scripts/import_prep_inventory.py --vault <vault> --file inventory.csv --household-size 4
python3 scripts/synthesize_supply_gaps.py --vault <vault>
python3 scripts/render_readiness_report.py --vault <vault>
```

The CSV columns are documented in `references/schemas/prep-inventory.schema.json`; a sanitized example is `tests/fixtures/sample-prep-inventory.csv`.

---

## Why this exists

Preparedness libraries are huge, unsorted and often out of date. A 1990s bleach dose, a "cut and suck" snakebite
remedy or a water-bath canning shortcut can do real harm. Survival Brain does three things:

1. **Indexes** every file in the offline library (books, field manuals, maps, datasheets) without copying or changing it.
2. **Synthesizes** the survival-relevant material into Obsidian notes: hubs, how-to guides, checklists, and
   scenario playbooks. Each note cites the **book and page** it draws on.
3. **Checks** high-stakes claims (medical, water, food safety, radiation, electrical) against **current official
   guidance** from Ready.gov/FEMA, CDC, EPA, FDA, USDA/NCHFP, NIH MedlinePlus, NRC, FCC, NOAA, USGS and US Army FMs.
   Where a book disagrees, the brain logs it in the **Guidance Conflict Register**, and current guidance wins.

> [!IMPORTANT]
> This is decision support, not professional advice. Medical notes say *seek professional care when available*;
> security content is lawful and defensive only. When an official source and a book disagree, follow the official source.

---

## What's inside

| | Subject | What you'll find |
|---|---|---|
| 💧 | **Water** | Storage and rotation, disinfection (EPA bleach table, boiling, filters, SODIS), wells, rain catchment |
| 🍽️ | **Food** | Long-term storage, shelf life, calories per person, USDA-tested canning, dehydrating, cooking without power, foraging safety |
| ⚕️ | **Medical** | Bleeding control and tourniquets, wounds, burns, fractures, CPR, heat and cold injury, sanitation, kits, austere care |
| 🏠 | **Shelter** | Home hardening, sheltering in place, wilderness shelters, workshop and construction skills |
| ⚡ | **Energy** | Generators and CO safety, transfer switches, batteries and power stations, fuel storage, heat and light off-grid |
| 📡 | **Communications** | NOAA radio, FRS/GMRS/MURS/CB, ham licensing, HF/NVIS, check-in schedules, the household **Meshtastic/LoRa** project |
| 🧭 | **Navigation** | Map and compass, declination, the offline **Maps** collection |
| 🛡️ | **Security** | Situational awareness, home security, lawful defensive preparedness |
| ☢️ | **NBC-EMP** | Radiological shelter-in-place, potassium iodide, chemical and biological incidents, pandemics, EMP facts and myths |
| 🌱 | **Homesteading** | Gardening, seed saving, soil, small livestock |
| 🔥 | **Bushcraft** | Fire, knots, signaling, plant and animal hazards, the Ten Essentials |
| 📋 | **Planning** | Household plan template, 72-hour / 2-week / 3-month supply levels, go-bags, documents, drills |
| 🎖️ | **Military Manuals** | An annotated index of the US Army field manuals in the library |
| 🌀 | **Scenarios** | 12 playbooks: power outage, winter storm, extreme heat, hurricane/flood, wildfire, earthquake, pandemic, nuclear, hazmat, civil unrest, EMP/grid-down, evacuation |
| 📚 | **Library** | **Library Map** plus 54 collection hubs covering all 43,543 files |

Every subject has a **Hub** note to start from. Graph view is colored by subject, so each subject shows as its own color.

---

## Quick start

### 1. Clone

```bash
gh repo clone tirandagan/survival-brain
cd survival-brain
python3 -m pip install -e .        # optional: installs the `survival-brain` CLI (Python 3.11+)
```

### 2. Open it in Obsidian

1. Open Obsidian, choose **Open folder as vault**, and pick the **`vaults/`** folder, not the repo root.
2. Trust the vault when asked. It ships with the **Darkyan** theme, a `brain.css` snippet and subject graph colors.
3. Open **`household/wiki/index.md`** and choose a subject hub.
4. Open **Graph view** (`Ctrl/Cmd+G`). Notes are colored by subject.

> [!TIP]
> If the graph shows plain grey circles after the color settings change, press **Ctrl/Cmd+P → "Reload app without
> saving"**. Obsidian reads `graph.json` only at startup and saves its in-memory copy over the file whenever a graph
> setting changes.

### 3. Optional: graph plugins (in development)

Two companion plugins live in [`tools/`](tools/). Enable them from **Settings → Community plugins** (turn off Restricted
mode first):

| Plugin | What it does |
|---|---|
| **Node Card** (`tools/obsidian-node-card`) | Clicking a node in Graph view, the local graph or Canvas opens a HUD-style card of the note instead of the note itself. The card shows subject chips, an evidence badge, links, sources and back/forward. Ctrl/Cmd+click opens the note normally. |
| **Graph Glyphs** (`tools/obsidian-graph-glyphs`) | Draws every node as an opaque subject-colored badge with an icon: waves for water, a radiation trefoil for NBC, a campfire for bushcraft, and so on. |

Build and install either plugin into the vault:

```bash
cd tools/obsidian-node-card && npm install && npm run build && npm run install-vault
```

> [!WARNING]
> Both plugins hook undocumented Obsidian graph internals, so an Obsidian update can break them. Turn the plugin off if the graph misbehaves.

---

## How the vault is organized

```text
vaults/                       ← open this folder in Obsidian
└── household/
    └── wiki/
        ├── index.md          start here
        ├── hot.md            current state and next actions
        ├── domains/<subject>/   hubs, guides, checklists, playbooks
        ├── sources/<subject>/   notes on the best books (era, reliability, best chapters)
        ├── library/          Library Map + 54 collection hubs (generated)
        ├── reports/          Guidance Conflict Register, weekly report
        ├── meta/             conventions, tag taxonomy, dashboard
        └── private/          household inventory and plans (git-ignored, never pushed)
```

**Note conventions**
- **Tags are plain subjects**, such as `tags: [water]` or `tags: [medical, planning]`. The first tag sets the graph color.
- `type:` (guide, checklist, playbook, source, hub…) and `confidence:` (`evidence-based`, `practitioner`, `contested`, `folklore`) are properties, not tags.
- Book citations look like `library: <path> p.<page>`; official guidance is cited by URL under `source_urls`.

---

## How the brain is built

```mermaid
flowchart LR
    L[("Offline library<br/>103 GB · read-only")] -->|catalog.py| C["Catalog<br/>43,543 files · tiers · subjects"]
    C -->|extract.py| T["Text cache<br/>outside the repo"]
    T --> W{{"5 domain agents<br/>(Claude Opus via Herdr)"}}
    O[("Official guidance<br/>FEMA · CDC · EPA · USDA · NRC · FCC…")] --> W
    W --> N["Vault notes<br/>hubs · guides · checklists · playbooks"]
    W --> S["Ledger fragments<br/>+ conflict logs"]
    S -->|merge_ledgers.py| R["source-ledger.json<br/>Guidance Conflict Register"]
    N -->|normalize_tags.py · lint| V[("Obsidian vault")]
    R --> V
```

| Script | Purpose |
|---|---|
| `scripts/library/catalog.py` | Index every library file (path, size, type, tier, subject). `--reclassify` re-applies the subject rules without re-scanning |
| `scripts/library/extract.py` | Extract text (PDF, EPUB, DOCX, PPTX, XLSX, HTML, CHM) into `cache/text/`. Resumable |
| `scripts/library/build_library_hubs.py` | Regenerate `wiki/library/` hubs and the Library Map |
| `scripts/library/merge_ledgers.py` | Merge agent ledger fragments and conflict logs into the official ledger and register |
| `scripts/library/render_research_refs.py` | Render `references/current-requirements.md` and related files from the ledger |
| `scripts/normalize_tags.py` | Convert any note to plain subject tags. Idempotent; run after agents write notes |
| `scripts/graph_colors.py` | Set graph coloring: `--mode subject \| type \| confidence` |
| `scripts/lint_vault.py` | Vault lint: frontmatter, links, placeholders |

### Re-building from your own library

The library root defaults to `/mnt/d/Dropbox/Preperadness` (WSL path to a Dropbox folder). Point it at yours:

```bash
python3 -I scripts/library/catalog.py --root "/path/to/your/library"
python3 -I scripts/library/extract.py --tiers T1,T2-hit,T1M --workers 6
python3 -I scripts/library/build_library_hubs.py
```

`cache/` holds gigabytes of copyrighted book text, so it is git-ignored. Locally it is a symlink to `../survival-brain-cache`.

### Adding knowledge with agents

Each domain agent follows [`references/orchestration/survival-worker-brief.md`](references/orchestration/survival-worker-brief.md),
writes only to its own subject folders and ledger fragment, and reports in `references/orchestration/reports/`.
The second-pass procedure is in [`references/orchestration/second-pass-runbook.md`](references/orchestration/second-pass-runbook.md).

---

## Privacy and safety boundaries

- **The library is read-only.** Nothing writes to the source library folder.
- **Household data stays local.** `wiki/private/` and `cache/private/` are git-ignored, and `scripts/package_release.py`
  also skips `vaults/`, `cache/` and every `private` folder, so they never ship in a release.
- **No credentials** in notes, fixtures or packages. See [`references/safety-gates.md`](references/safety-gates.md).
- **Medical, water, food-safety and radiation claims** need a current official source. Library-only claims are marked `practitioner`.
- **Short quotes only.** Books are summarized and cited by page, never reproduced at length.

---

## Quality gates

Built with [Brainstein](https://github.com/AgriciDaniel/Brainstein), which grades brains on a maturity ladder.

```bash
python3 tests/test_pipeline.py                     # pipeline tests
python3 tests/test_domain_adapters.py              # prep-inventory adapter tests
python3 -I scripts/lint_vault.py --vault vaults/household
knows audit . --json                               # maturity + 51-item rubric
```

| Gate | Status (2026-12-09) |
|---|---|
| Pipeline tests | ✅ passing |
| Vault lint | ✅ passing |
| Audit maturity | **researched** (74/100, the cap for that level). The next level, *domain-adapted*, needs real inventory importers and adapters |
| `brainstein validate` | ⚠️ one false positive: its secret scanner flags a CPSC recall URL ("…Ri**sk-of-Serious-Injury**…") |

**Known gaps**
- Library text extraction is complete (23,021 files); two synthesis passes have run.
- About 180 scanned PDFs need OCR.
- djvu, zip/rar, `.accdb` and `.pbix` files are not yet supported.
- Some CDC, Ready.gov and FEMA pages refuse automated fetches.

---

<p align="center"><sub>Private, personal-use brain · maintained by Tiran Dagan · built with Obsidian, Brainstein, Claude Code and Herdr</sub></p>

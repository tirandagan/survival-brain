#!/usr/bin/env python3
"""Render references/current-requirements.md, market-research.md and source-map.md
from the merged source ledger and library catalog. Re-run after merge_ledgers.py."""
from __future__ import annotations

import json
from collections import defaultdict
from datetime import date
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
REF = PROJECT / "references"
SUBJECT_LABEL = {
    "medical": "Medical & first aid", "water": "Water", "food": "Food & storage",
    "homesteading-farming": "Homesteading & farming", "shelter-construction": "Shelter & construction",
    "energy-electrical": "Energy & electrical", "communications": "Communications",
    "navigation-maps": "Navigation & maps", "security-defense": "Security & defense",
    "nbc-emp": "Nuclear / bio / chem / EMP", "bushcraft-wilderness": "Bushcraft & wilderness",
    "planning-checklists": "Planning & checklists", "planning": "Planning & checklists",
    "military-manuals": "Military manuals", "scenarios": "Scenario playbooks",
}


def cell(s: object) -> str:
    return str(s or "").replace("|", "/").replace("\n", " ").strip()


def main() -> int:
    ledger = json.loads((REF / "source-ledger.json").read_text(encoding="utf-8"))
    sources = ledger["sources"]
    today = date.today().isoformat()
    by_subj: dict[str, list[dict]] = defaultdict(list)
    for s in sources:
        subj = (s.get("subjects") or ["planning-checklists"])[0]
        by_subj[SUBJECT_LABEL.get(subj, subj)].append(s)

    # --- current-requirements.md
    out = ["# Current Requirements", "",
           f"Generated {today} from `references/source-ledger.json` ({len(sources)} sources, "
           f"{sum(1 for s in sources if s.get('source_type') not in ('practitioner', 'supporting', 'market'))} official/primary). "
           "These are the current official guidance documents the vault's procedural claims rest on, grouped by subject.", "",
           "## Refresh Cadence", "", ledger.get("refresh_cadence", ""), "",
           "## Source Standard", "",
           "Official agency guidance (Ready.gov/FEMA, CDC, EPA, FDA, USDA/NCHFP, HHS/NIH, NRC, FCC, NOAA, USGS, US Army) first; "
           "extension services and standards bodies second; practitioner sources only where no official guidance exists, "
           "and marked `practitioner` or `contested` in the notes. Legacy library books are cited by path and page and never "
           "override current official guidance (see `references/conflict-register.md`).", ""]
    for subj in sorted(by_subj):
        rows = sorted(by_subj[subj], key=lambda s: s.get("title", ""))
        out += [f"## {subj} ({len(rows)})", "",
                "| ID | Source | Publisher | Type | Retrieved | Refresh due | Confidence | Key claim |",
                "|---|---|---|---|---|---|---|---|"]
        for s in rows:
            claim = (s.get("claims") or [""])[0][:160]
            out.append(f"| {s['id']} | [{cell(s.get('title'))[:90]}]({s['url']}) | {cell(s.get('publisher'))} | "
                       f"{cell(s.get('source_type'))} | {cell(s.get('retrieved'))} | {cell(s.get('refresh_due'))} | "
                       f"{cell(s.get('confidence'))} | {cell(claim)} |")
        out.append("")
    (REF / "current-requirements.md").write_text("\n".join(out) + "\n", encoding="utf-8")

    # --- market-research.md (household-needs evidence; this is a private brain)
    kit = [s for s in sources if any(k in (s.get("title", "") + s.get("url", "")).lower()
                                     for k in ("build-a-kit", "kit", "water", "food", "plan"))
           and s.get("source_type") not in ("practitioner", "supporting")][:8]
    mr = ["# Market Research", "",
          "This is a **private household brain**: there is no market or buyer to research. This file therefore records the "
          "**household-needs evidence** that decides what the brain must cover, plus the official baselines it is measured "
          "against. (Required by the Brainstein research gate.)", "",
          "## Buyer", "",
          "The household preparedness lead and their extended family (several family bases in different states).", "",
          "## Needs Evidence", "",
          "| Evidence | Source | Retrieved | Confidence | Notes |", "|---|---|---:|---|---|",
          f"| Household supply checklist is not maintained | private household records (vault) | {today} | evidence-based | Primary household record; drives the inventory workflow |",
          f"| Medical kit inventory is more than 3 years old; some items have expiry dates | private household records (vault) | {today} | evidence-based | Drives the expiry-audit next action |",
          f"| Family comms plan lacks a frequency/time schedule; bases are hundreds of miles apart | private household records (vault) | {today} | evidence-based | Drives HF/NVIS and licensing guidance |",
          f"| Offline library of 43,543 files (103 GB) with no index | `cache/catalog/library-summary.json` | {today} | evidence-based | Drives the catalog, extraction and library hubs |",
          f"| About 106 library claims conflict with current official guidance | `references/conflict-register.md` | {today} | evidence-based | Drives the guidance-verification workflow |"]
    for s in kit:
        mr.append(f"| Official baseline: {cell(s.get('title'))[:80]} | {s['url']} | {cell(s.get('retrieved'))} | "
                  f"evidence-based | {cell((s.get('claims') or [''])[0])[:120]} |")
    mr += ["", "## What brings the household back", "",
           "- Quarterly inventory and shelf-life review.",
           "- Seasonal scenario playbooks (winter storm, hurricane, heat) before each season ([[Scenarios Hub]]).",
           "- Twice-yearly family radio trial runs."]
    (REF / "market-research.md").write_text("\n".join(mr) + "\n", encoding="utf-8")

    # --- source-map.md (accurate import strategy)
    sm = (REF / "source-map.md").read_text(encoding="utf-8")
    head = sm.split("## Import Strategy")[0]
    sm = head + "\n".join([
        "## Import Strategy", "",
        "- **Never copy** the offline library into the repo or `.raw/`. It is 103 GB in a synced Dropbox folder and is read-only to this brain.",
        "- `scripts/library/catalog.py` indexes every file (path, size, type, tier, subject) into `cache/catalog/library-catalog.jsonl`.",
        "- `scripts/library/extract.py` extracts text for the survival tiers into `cache/text/` (private household files go to `cache/private/`). `cache/` is a symlink to a sibling folder outside the repo.",
        "- Domain workers cite library books as `library: <path> p.<page>` and current official guidance by URL.",
        "- External sources are recorded in `references/ledger-fragments/*.json` and merged by `scripts/library/merge_ledgers.py` into `references/source-ledger.json`.",
        "- `scripts/library/build_library_hubs.py` renders `wiki/library/` catalog hubs. `scripts/normalize_tags.py` keeps tags to plain subjects.",
        "- Private household material lives only in `vaults/household/wiki/private/` and `cache/private/` and is excluded from packaging.", ""])
    (REF / "source-map.md").write_text(sm, encoding="utf-8")
    print(f"rendered current-requirements ({len(sources)} sources, {len(by_subj)} subjects), market-research, source-map")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

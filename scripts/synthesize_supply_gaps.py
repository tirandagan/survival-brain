#!/usr/bin/env python3
"""Synthesize the Supply Gap Report from the latest imported prep inventory.

Compares what the household has against the 72-hour and 2-week tiers (current
CDC and Ready.gov guidance) and the 3-month practitioner tier, and lists items
that are expired or due for the six-month rotation check. Advisory only: it
never gives medical dosing or treatment instructions.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _prep_inventory import (  # noqa: E402
    GUIDANCE,
    ROTATION_WINDOW_DAYS,
    append_log,
    compute_gaps,
    fmt,
    latest_inventory_entry,
    load_schema,
    note_frontmatter,
    parse_inventory_csv,
    today,
    write,
)

REPORT_REL = Path("wiki") / "reports" / "Supply Gap Report.md"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Compare the imported prep inventory with supply-tier guidance.")
    parser.add_argument("--vault", required=True)
    parser.add_argument("--date", default=None, help="Reference date YYYY-MM-DD for expiry checks (default: today)")
    parser.add_argument("--json", action="store_true", help="Print the computed gaps as JSON")
    args = parser.parse_args(argv)
    vault = Path(args.vault).expanduser().resolve()
    if not (vault / "CODEX.md").exists():
        print(f"ERROR: not a brain vault: {vault}", file=sys.stderr)
        return 2
    entry = latest_inventory_entry(vault)
    if entry is None:
        print("ERROR: no prep-inventory source in .raw/.manifest.json; run scripts/import_prep_inventory.py first", file=sys.stderr)
        return 2
    source = vault / str(entry.get("path", ""))
    schema = load_schema()
    rows, errors = parse_inventory_csv(source, schema)
    if errors:
        print("ERROR: stored inventory no longer validates: " + "; ".join(errors[:5]), file=sys.stderr)
        return 2
    household_size = int(entry.get("household_size") or 1)
    as_of = today(args.date)
    result = compute_gaps(rows, household_size, as_of, schema)
    result["source"] = {"path": entry.get("path"), "sha256": entry.get("sha256")}
    result["report"] = REPORT_REL.as_posix()
    write(vault / REPORT_REL, render_report(result, as_of))
    append_log(vault, as_of, f"Synthesized [[Supply Gap Report]]: {result['gaps_count']} tier gap(s), {len(result['expired'])} expired, {len(result['rotate_soon'])} due for rotation.")
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print(f"Supply Gap Report written: {result['gaps_count']} gap(s), {len(result['expired'])} expired, {len(result['rotate_soon'])} to rotate")
    return 0


def render_report(result: dict, as_of) -> str:
    tiers = result["tiers"]
    hs = result["household_size"]
    urls = [GUIDANCE[k]["url"] for k in ("cdc_water", "cdc_kit", "ready_power", "ready_pandemic")]
    related = [
        "[[Prep Inventory Snapshot]]",
        "[[Health Scorecard]]",
        "[[Action Roadmap]]",
        "[[Reporting Workflow]]",
        "[[Which inventory items are missing or expired relative to checklists]]",
        "[[What does a 72-hour vs. 2-week vs. 3-month household supply look like for this f]]",
        "[[Dashboard]]",
    ]
    front = note_frontmatter("report", "Supply Gap Report", confidence="practitioner", related=related, source_urls=urls, as_of=as_of)

    verdicts = []
    for key in ("72-hour", "2-week", "3-month"):
        tier = tiers[key]
        failing = [v for v in tier["lines"].values() if not v["ok"]]
        verdicts.append(f"**{key}: {'covered' if tier['ok'] else str(len(failing)) + ' gap(s)'}**")
    answer = (
        f"For a household of {hs} as of {as_of.isoformat()}: " + ", ".join(verdicts) + ". "
        f"{len(result['expired'])} item(s) are expired and {len(result['rotate_soon'])} fall due within the next {ROTATION_WINDOW_DAYS} days. "
        "The 72-hour and 2-week tiers follow current CDC and Ready.gov figures (evidence-based); the 3-month tier is a practitioner planning estimate."
    )

    sections = []
    for key in ("72-hour", "2-week", "3-month"):
        tier = tiers[key]
        basis = "; ".join(f"[{GUIDANCE[b]['title']}]({GUIDANCE[b]['url']})" for b in tier["basis"])
        rows = "\n".join(
            f"| {v['item']} | {fmt(v['have'])} | {fmt(v['need'])} | {fmt(v['gap'])} {v['unit']} | {'ok' if v['ok'] else 'GAP'} |"
            for v in tier["lines"].values()
        )
        sections.append(f"""## {key} tier ({tier['days']} days, confidence `{tier['confidence']}`)

| Need | Have | Target | Gap | Status |
|---|---:|---:|---:|---|
{rows}

Basis: {basis}.""")

    def row_list(items: list[dict]) -> str:
        if not items:
            return "- none"
        return "\n".join(f"- {r['item']} ({r['category']}, {fmt(r['quantity'])} {r['unit']}) expires {r['expires']}" for r in items)

    unq = result["unquantified"]
    unq_text = "- none" if not unq else "\n".join(
        f"- {r['item']} ({r['category']}): unit `{r['unit']}` is not convertible; record water in gal or L, food in person-days or meals, medicines in days, lights in each" for r in unq
    )
    guidance_lines = "\n".join(f"- [{g['title']}]({g['url']}): {g['claim']}" for g in GUIDANCE.values())
    src = result["source"]

    return f"""{front}

# Supply Gap Report

**Answer first:** {answer}

## Household totals

| Measure | Value |
|---|---:|
| Drinking water on hand | {fmt(result['totals']['water_gal'])} gal |
| Shelf-stable food on hand | {fmt(result['totals']['food_person_days'])} person-days |
| Light sources | {fmt(result['totals']['light_each'])} |
| Shortest prescription supply | {fmt(result['totals']['prescription_days_min'])} days |

{chr(10).join(sections)}

## Rotation (six-month check)

CDC asks households to check kits for expiry and function every six months and to replace self-filled stored water every six months.

### Expired as of {as_of.isoformat()}

{row_list(result['expired'])}

### Due within {ROTATION_WINDOW_DAYS} days

{row_list(result['rotate_soon'])}

## Rows not counted

{unq_text}

## Boundaries

- Advisory only. This report compares quantities; it gives no medication dosing, water-treatment or food-preservation instructions. Seek professional care when available.
- Quantities for infants, pregnancy, illness, pets and hot climates need more water than the baseline (CDC); treat the targets above as a floor.
- The 3-month tier can be met with stored water or a proven treatment method plus a source; see the Water Hub in the household vault.

## Sources

{guidance_lines}

Inventory evidence: `{src['path']}` (sha256 `{src['sha256']}`), summarized in [[Prep Inventory Snapshot]].

Related: [[Prep Inventory Snapshot]] | [[Health Scorecard]] | [[Action Roadmap]] | [[Reporting Workflow]]
"""


if __name__ == "__main__":
    raise SystemExit(main())

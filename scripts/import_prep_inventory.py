#!/usr/bin/env python3
"""Import a household prep-inventory CSV into a Survival Brain vault.

Validates the export against references/schemas/prep-inventory.schema.json,
copies it unchanged into .raw/sources/, records it in .raw/.manifest.json and
writes a local-only snapshot note under wiki/entities/. Nothing leaves the
machine; no credentials are read unless --require-sync-token is given, and
even then the token is only checked for presence, never stored.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _prep_inventory import (  # noqa: E402
    SOURCE_TYPE,
    append_log,
    fmt,
    load_schema,
    note_frontmatter,
    parse_inventory_csv,
    sha256_file,
    today,
    write,
)

SYNC_TOKEN_ENV = "SURVIVAL_BRAIN_SYNC_TOKEN"
NOTE_REL = Path("wiki") / "entities" / "Prep Inventory Snapshot.md"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Import a prep-inventory CSV export into a brain vault.")
    parser.add_argument("--vault", required=True)
    parser.add_argument("--file", required=True, help="CSV with columns item,category,quantity,unit,location,expires,notes")
    parser.add_argument("--household-size", type=int, default=1, help="People the inventory must cover (default 1)")
    parser.add_argument("--date", default=None, help="YYYY-MM-DD used for created/updated stamps (default: today)")
    parser.add_argument("--require-sync-token", action="store_true", help=f"Refuse to run unless {SYNC_TOKEN_ENV} is set (for synced inventory sources)")
    args = parser.parse_args(argv)

    vault = Path(args.vault).expanduser().resolve()
    source = Path(args.file).expanduser().resolve()
    if not (vault / "CODEX.md").exists():
        print(f"ERROR: not a brain vault: {vault}", file=sys.stderr)
        return 2
    if args.household_size < 1:
        print("ERROR: --household-size must be at least 1", file=sys.stderr)
        return 2
    if args.require_sync_token and not os.environ.get(SYNC_TOKEN_ENV):
        print(f"ERROR: missing credential {SYNC_TOKEN_ENV}; set it in the environment (never in the vault) or drop --require-sync-token", file=sys.stderr)
        return 2
    schema = load_schema()
    rows, errors = parse_inventory_csv(source, schema)
    if errors:
        print("ERROR: schema validation failed for prep inventory:", file=sys.stderr)
        for error in errors[:20]:
            print(f"  - {error}", file=sys.stderr)
        return 2

    as_of = today(args.date)
    raw_dir = vault / ".raw" / "sources"
    raw_dir.mkdir(parents=True, exist_ok=True)
    digest = sha256_file(source)
    target = collision_safe_path(raw_dir, source.name, digest)
    shutil.copy2(source, target)
    rel = target.relative_to(vault).as_posix()
    update_manifest(vault, rel, digest, args.household_size, as_of.isoformat())

    note = vault / NOTE_REL
    write(note, snapshot_note(rows, rel, digest, args.household_size, as_of))
    append_log(vault, as_of, f"Imported prep inventory ({len(rows)} rows, household of {args.household_size}) from `{rel}` into [[Prep Inventory Snapshot]].")
    print(json.dumps({
        "ingested": rel,
        "sha256": digest,
        "note": NOTE_REL.as_posix(),
        "rows": len(rows),
        "household_size": args.household_size,
    }, indent=2))
    return 0


def snapshot_note(rows: list[dict], rel: str, digest: str, household_size: int, as_of) -> str:
    by_category: dict[str, int] = {}
    for row in rows:
        by_category[row["category"]] = by_category.get(row["category"], 0) + 1
    table = "\n".join(
        f"| {escape(r['item'])} | {r['category']} | {fmt(r['quantity'])} | {escape(r['unit'])} | {escape(r['location']) or '-'} | {r['expires'] or '-'} |"
        for r in sorted(rows, key=lambda r: (r["category"], r["item"].lower()))
    )
    summary = ", ".join(f"{count} {cat}" for cat, count in sorted(by_category.items()))
    related = [
        "[[wiki/entities/_index|Entities Hub]]",
        "[[Source Manifest Guide]]",
        "[[Source Intake Workflow]]",
        "[[Which inventory items are missing or expired relative to checklists]]",
        "[[Dashboard]]",
    ]
    front = note_frontmatter("entity", "Prep Inventory Snapshot", confidence="evidence-based", related=related, source_urls=[], as_of=as_of)
    return f"""{front}

# Prep Inventory Snapshot

**Answer first:** {len(rows)} inventory rows for a household of {household_size}, imported {as_of.isoformat()} ({summary}). Run `synthesize_supply_gaps.py` to compare this against the 72-hour, 2-week and 3-month tiers.

> [!warning] Private household data
> This note is derived from a private inventory export. It stays in this local vault; `scripts/package_release.py` skips vault folders, and nothing here belongs in a sample vault or a published package.

## Source

- Raw copy: `{rel}`
- sha256: `{digest}`
- Imported: {as_of.isoformat()}
- Schema: `references/schemas/prep-inventory.schema.json`

## Items

| Item | Category | Quantity | Unit | Location | Expires |
|---|---|---:|---|---|---|
{table}

## Next

- Gap analysis: run `python scripts/synthesize_supply_gaps.py --vault <vault>` to write the Supply Gap Report.
- Open question tracked in [[Which inventory items are missing or expired relative to checklists]].

Related: [[Source Manifest Guide]] | [[Source Intake Workflow]] | [[wiki/entities/_index|Entities Hub]]
"""


def escape(value: str) -> str:
    return value.replace("|", "\\|")


def collision_safe_path(directory: Path, filename: str, digest: str) -> Path:
    name = re.sub(r"[^A-Za-z0-9._ -]+", "", Path(filename).name).strip()[:120] or "prep-inventory.csv"
    candidate = directory / name
    if not candidate.exists():
        return candidate
    stem, suffix = candidate.stem or "prep-inventory", candidate.suffix
    digest_name = directory / f"{stem}-{digest[:12]}{suffix}"
    if not digest_name.exists():
        return digest_name
    counter = 2
    while True:
        numbered = directory / f"{stem}-{digest[:12]}-{counter}{suffix}"
        if not numbered.exists():
            return numbered
        counter += 1


def update_manifest(vault: Path, rel: str, digest: str, household_size: int, retrieved: str) -> None:
    path = vault / ".raw" / ".manifest.json"
    data = {"sources": []}
    if path.exists():
        data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or not isinstance(data.get("sources", []), list):
        raise SystemExit(f"ERROR: raw manifest must be an object with a sources list: {path}")
    data.setdefault("sources", []).append({
        "path": rel,
        "sha256": digest,
        "retrieved": retrieved,
        "source_type": SOURCE_TYPE,
        "household_size": household_size,
    })
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    path.chmod(0o600)


if __name__ == "__main__":
    raise SystemExit(main())

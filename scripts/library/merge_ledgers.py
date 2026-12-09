#!/usr/bin/env python3
"""Merge worker ledger fragments and conflict logs (orchestrator-owned outputs).

Inputs:  references/ledger-fragments/*.json   (arrays of source objects)
         references/conflicts/*.md            (markdown tables from workers)
Outputs: references/source-ledger.json        (sources[] deduped by URL; status "researched")
         references/conflict-register.md      (concatenated, attributed)
         vaults/household/wiki/reports/Guidance Conflict Register.md
"""
from __future__ import annotations

import json
import sys
from datetime import date
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
PRIMARY = {"official", "primary", "vendor", "regulator", "government", "standards", "standards-body", "authority", "api-docs"}
ALLOWED = PRIMARY | {"market", "practitioner", "supporting", "fixture"}


def main() -> int:
    ledger_path = PROJECT / "references" / "source-ledger.json"
    ledger = json.loads(ledger_path.read_text(encoding="utf-8"))
    by_url: dict[str, dict] = {}
    problems: list[str] = []
    for frag in sorted((PROJECT / "references" / "ledger-fragments").glob("*.json")):
        try:
            items = json.loads(frag.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            problems.append(f"{frag.name}: invalid JSON ({e})")
            continue
        if isinstance(items, dict):
            items = items.get("sources", [])
        for s in items:
            url = (s.get("url") or "").strip()
            if not url.startswith(("http://", "https://")):
                problems.append(f"{frag.name}: skipped source without valid url: {s.get('title')}")
                continue
            st = str(s.get("source_type", "")).lower()
            if st not in ALLOWED:
                s["source_type"] = "supporting"
            s.setdefault("retrieved", date.today().isoformat())
            s.setdefault("refresh_due", "2027-03-09")
            s.setdefault("workers", [])
            s["workers"] = sorted(set(s["workers"]) | {frag.stem})
            if url in by_url:
                cur = by_url[url]
                cur["claims"] = list(dict.fromkeys((cur.get("claims") or []) + (s.get("claims") or [])))
                cur["subjects"] = sorted(set(cur.get("subjects") or []) | set(s.get("subjects") or []))
                cur["notes"] = sorted(set(cur.get("notes") or []) | set(s.get("notes") or []))
                cur["workers"] = sorted(set(cur["workers"]) | set(s["workers"]))
            else:
                by_url[url] = s
    sources = sorted(by_url.values(), key=lambda s: (",".join(s.get("subjects") or []), s.get("title", "")))
    for i, s in enumerate(sources, 1):
        s["id"] = f"S{i:03d}"
    ledger["sources"] = sources
    ledger["status"] = "researched" if sum(1 for s in sources if s["source_type"] in PRIMARY) >= 2 else "scaffold"
    ledger_path.write_text(json.dumps(ledger, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    parts = ["# Guidance Conflict Register", "",
             "Where the offline library disagrees with current official guidance, or contains outdated, dangerous, or folklore advice.",
             "Compiled from worker logs in `references/conflicts/`. Current official guidance wins.", ""]
    for c in sorted((PROJECT / "references" / "conflicts").glob("*.md")):
        parts += [f"## From {c.stem}", "", c.read_text(encoding="utf-8").strip(), ""]
    reg = "\n".join(parts) + "\n"
    (PROJECT / "references" / "conflict-register.md").write_text(reg, encoding="utf-8")

    fm = ["---", 'type: "report"', 'title: "Guidance Conflict Register"',
          'domain: "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"',
          'status: "active"', f'created: "{date.today().isoformat()}"', f'updated: "{date.today().isoformat()}"', "tags:",
          "  - planning", 'confidence: "evidence-based"', "related:",
          '  - "[[Index]]"', '  - "[[Medical Hub]]"', '  - "[[Water Hub]]"', '  - "[[Food Hub]]"',
          '  - "[[NBC-EMP Hub]]"', '  - "[[Communications Hub]]"', '  - "[[Energy Hub]]"', '  - "[[Library Map]]"',
          "source_urls: []", "---", ""]
    out = PROJECT / "vaults" / "household" / "wiki" / "reports" / "Guidance Conflict Register.md"
    out.write_text("\n".join(fm) + reg.replace("# Guidance Conflict Register", "# Guidance Conflict Register", 1), encoding="utf-8")
    print(json.dumps({"sources": len(sources), "primary": sum(1 for s in sources if s['source_type'] in PRIMARY),
                      "status": ledger["status"], "problems": problems}, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())

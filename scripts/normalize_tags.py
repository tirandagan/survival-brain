#!/usr/bin/env python3
"""Normalize vault note tags to simple subject tags (e.g. `food`, `medical`).

Rule: a note's `tags:` list holds ONLY plain subject tags. `type:` and `confidence:`
stay as frontmatter properties (the graph colors by them via [type:x] queries).
Old-style tags (#domain/..., #type/..., #confidence/..., #subject/...) and the
`subject:` property are folded into the simple form. Idempotent; safe to re-run
after any generator (synthesize, ingest, workers) writes notes.

Usage: python scripts/normalize_tags.py --vault vaults/household [--dry-run]
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from graph_colors import SUBJECTS  # noqa: E402  canonical subject tags

ALIASES = {
    "shelter-construction": "shelter", "energy-electrical": "energy", "navigation-maps": "navigation",
    "security-defense": "security", "homesteading-farming": "homesteading", "bushcraft-wilderness": "bushcraft",
    "planning-checklists": "planning", "military-manuals": "military", "library-reference": "library",
    "computing-tech": "library", "reference-general": "library", "politics-history": "library",
    "comms": "communications", "nbc": "nbc-emp", "emp": "nbc-emp", "maps": "navigation",
    "checklists": "planning", "scenario": "scenarios", "private": "household", "uncategorized": "library",
}
FOLDER_HINTS = [("wiki/private/", "household"), ("wiki/library/", "library")]


def canon(value: str) -> str | None:
    v = value.strip().strip("\"'").lstrip("#").lower()
    for prefix in ("subject/", "domain/"):
        if v.startswith(prefix):
            v = v[len(prefix):]
    if v.startswith(("type/", "confidence/")) or v.startswith("survival-skills-"):
        return None
    v = ALIASES.get(v, v)
    return v if v in SUBJECTS else None


def split_frontmatter(text: str) -> tuple[list[str], str] | None:
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---\n", 4)
    if end == -1:
        return None
    return text[4:end].split("\n"), text[end + 5:]


def pop_list(lines: list[str], key: str) -> tuple[list[str], list[str]]:
    """Remove `key:` (inline or block list) from frontmatter lines; return (values, remaining)."""
    out, vals, i = [], [], 0
    while i < len(lines):
        m = re.match(rf"^{key}:\s*(.*)$", lines[i])
        if not m:
            out.append(lines[i])
            i += 1
            continue
        inline = m.group(1).strip()
        if inline.startswith("["):
            vals += [x for x in re.split(r"\s*,\s*", inline.strip("[]")) if x]
        elif inline:
            vals.append(inline)
        i += 1
        while i < len(lines) and re.match(r"^\s+-\s*", lines[i]):
            vals.append(re.sub(r"^\s+-\s*", "", lines[i]))
            i += 1
    return vals, out


def subjects_for(path: Path, vault: Path, raw: list[str]) -> list[str]:
    found = [c for c in (canon(v) for v in raw) if c]
    rel = path.relative_to(vault).as_posix()
    m = re.match(r"wiki/(?:domains|sources)/([^/]+)/", rel)
    if m and canon(m.group(1)):
        found.insert(0, canon(m.group(1)))
    for prefix, subj in FOLDER_HINTS:
        if rel.startswith(prefix):
            # private notes are always household-first; library hubs keep their books' subject first
            found.insert(0, subj) if subj == "household" else found.append(subj)
    found = list(dict.fromkeys(found))
    return found or ["meta"]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--vault", required=True)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    vault = Path(args.vault).resolve()
    changed = 0
    counts: dict[str, int] = {}
    for p in sorted((vault / "wiki").rglob("*.md")):
        text = p.read_text(encoding="utf-8")
        parts = split_frontmatter(text)
        if parts is None:
            continue
        lines, body = parts
        tags, lines = pop_list(lines, "tags")
        subj, lines = pop_list(lines, "subject")
        subjects = subjects_for(p, vault, tags + subj)
        for s in subjects:
            counts[s] = counts.get(s, 0) + 1
        # insert tags where the old tags block was (after `updated:` if present)
        idx = next((i + 1 for i, ln in enumerate(lines) if ln.startswith("updated:")), len(lines))
        lines[idx:idx] = ["tags:"] + [f"  - {s}" for s in subjects]
        new = "---\n" + "\n".join(lines) + "\n---\n" + body
        if new != text:
            changed += 1
            if not args.dry_run:
                p.write_text(new, encoding="utf-8")
    print(f"{'would change' if args.dry_run else 'changed'} {changed} notes; tag counts: "
          + ", ".join(f"{k} {v}" for k, v in sorted(counts.items(), key=lambda x: -x[1])))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

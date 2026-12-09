#!/usr/bin/env python3
"""Set Obsidian graph-view color groups for a Survival Brain vault.

Obsidian colors a node by the FIRST color group whose query matches, so the
order of groups decides what the graph shows. Modes:

  subject     color by subject tag (food, medical, ...); type colors as fallback
  type        color by the `type:` property (guide, checklist, ...); subject as fallback
  confidence  color by the `confidence:` property

Usage:
  python scripts/graph_colors.py --vault vaults/household --mode subject
  python scripts/graph_colors.py --vault vaults/household --list
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path


# subject tag -> (label, hex color). Tags are plain (e.g. `food`, `medical`); see normalize_tags.py.
SUBJECTS: dict[str, tuple[str, int]] = {
    "water": ("Water", 0x1E88E5),
    "food": ("Food & storage", 0xFB8C00),
    "medical": ("Medical & first aid", 0xE53935),
    "shelter": ("Shelter & construction", 0x8D6E63),
    "energy": ("Energy & electrical", 0xFDD835),
    "communications": ("Communications", 0x8E24AA),
    "navigation": ("Navigation & maps", 0x00ACC1),
    "security": ("Security & defense", 0x546E7A),
    "nbc-emp": ("Nuclear / bio / chem / EMP", 0xC6FF00),
    "homesteading": ("Homesteading & farming", 0x43A047),
    "bushcraft": ("Bushcraft & wilderness", 0x1B5E20),
    "planning": ("Planning & checklists", 0xEC407A),
    "military": ("Military manuals", 0x827717),
    "scenarios": ("Scenario playbooks", 0x5C6BC0),
    "household": ("Household (private)", 0xF5F5F5),
    "library": ("Library catalog & reference", 0x78909C),
    "meta": ("Brain system notes (hubs, rules, flows)", 0x9E9E9E),
}

# `type:` property value(s) -> (label, hex color); matched with [type:x] property queries
TYPES: list[tuple[list[str], str, int]] = [
    (["hot", "index", "overview", "log", "meta", "hub"], "Navigation & meta", 0x9E9E9E),
    (["library"], "Library catalog hubs", 0x6D4C41),
    (["source"], "Source notes", 0xD7B377),
    (["concept", "guide"], "Guides & concepts", 0x26A69A),
    (["checklist"], "Checklists", 0xEC407A),
    (["playbook"], "Scenario playbooks", 0x5C6BC0),
    (["deliverable", "report"], "Deliverables & reports", 0xFFC107),
    (["decision"], "Decisions", 0xFF7043),
    (["question", "gap"], "Questions & gaps", 0xEF5350),
    (["experiment"], "Experiments", 0xAB47BC),
    (["flow"], "Flows", 0x29B6F6),
    (["entity", "account", "platform"], "Entities", 0x8D6E63),
]

CONFIDENCE: list[tuple[str, int]] = [
    ("evidence-based", 0x43A047),
    ("practitioner", 0x1E88E5),
    ("contested", 0xFB8C00),
    ("folklore", 0xE53935),
]


def group(query: str, rgb: int) -> dict:
    return {"query": query, "color": {"a": 1, "rgb": rgb}}


def subject_groups() -> list[dict]:
    return [group(f"tag:#{slug}", rgb) for slug, (_l, rgb) in SUBJECTS.items()]


def type_groups() -> list[dict]:
    return [group(" OR ".join(f"[type:{t}]" for t in tags), rgb) for tags, _l, rgb in TYPES]


def build(mode: str) -> list[dict]:
    if mode == "subject":
        groups = subject_groups() + type_groups()
    elif mode == "type":
        groups = type_groups() + subject_groups()
    elif mode == "confidence":
        groups = [group(f"[confidence:{c}]", rgb) for c, rgb in CONFIDENCE]
    else:
        raise SystemExit(f"unknown mode {mode}")
    return groups


def legend() -> str:
    lines = ["Subject tags (tag:#<slug>):"]
    lines += [f"  #{rgb:06X}  {slug:22s} {label}" for slug, (label, rgb) in SUBJECTS.items()]
    lines.append("Types (type: property):")
    lines += [f"  #{rgb:06X}  {'/'.join(tags):40s} {label}" for tags, label, rgb in TYPES]
    return "\n".join(lines)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--vault", help="vault root containing .obsidian/")
    ap.add_argument("--mode", choices=["subject", "type", "confidence"], default="subject")
    ap.add_argument("--list", action="store_true", help="print the color legend and exit")
    args = ap.parse_args()
    if args.list or not args.vault:
        print(legend())
        return 0
    path = Path(args.vault).expanduser() / ".obsidian" / "graph.json"
    data = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    data["colorGroups"] = build(args.mode)
    data["showTags"] = False  # tag nodes clutter the graph once colors carry the meaning
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"{path}: {len(data['colorGroups'])} color groups, mode={args.mode}")
    print("If this vault is open in Obsidian: Ctrl/Cmd+P -> 'Reload app without saving' "
          "(otherwise Obsidian overwrites graph.json with its in-memory settings).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Catalog the offline Preparedness library without copying or modifying it.

Walks the library root (read-only), and writes:
  cache/catalog/library-catalog.jsonl   one record per file
  cache/catalog/library-summary.json    counts by tier / domain / extension

Tiers:
  T1  deep: extract full text, synthesize into wiki domains
  T2  triage: extract only if the filename matches survival keywords
  T3  catalog-only: index entry and hub note, no extraction
  PRIVATE  household data: extract to cache/private, never packaged
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from collections import Counter
from pathlib import Path

DEFAULT_ROOT = "/mnt/d/Dropbox/Preperadness"

# (path-substring, tier) first match wins; matched against the relative path
TIER_RULES: list[tuple[str, str]] = [
    ("Personal Prep Inventory/", "PRIVATE"),
    ("Training/", "PRIVATE"),
    ("Knowledge Libraries/", "T1"),
    ("LoRa Communication Project/", "T1"),
    ("Books/Survival/Survival/Survival⁄Medicine", "T1M"),  # very large html medical set
    ("Books/Survival/", "T1"),
    ("Health &amp; medicine", "T1"),
    ("Mental health", "T1"),
    ("Fitness", "T1"),
    ("War &amp; military", "T2"),
    ("Gentoomen Library/", "T3"),
    ("Linguistics", "T3"),
    ("Encyclopedia Britannica", "T3"),
    ("Computer science", "T3"),
    ("Survival Library (disorganized)/Politics/", "T3"),
    ("Survival Library (disorganized)/Crypto/", "T3"),
    ("Survival Library (disorganized)/man_doc/", "T3"),
    ("Survival Library (disorganized)/Misc/", "T3"),
    ("Maps/", "T3"),
    ("Software/", "T3"),
    ("Survival Library (disorganized)/", "T2"),
]

DOMAIN_KEYWORDS: dict[str, list[str]] = {
    "water": ["water", "purif", "filter", "well ", "rain", "cistern", "desalin"],
    "food": ["food", "canning", "preserv", "dehydrat", "ferment", "recipe", "cook", "pantry",
             "storage", "grain", "wheat", "jerky", "smok", "nutrition", "forag", "edible"],
    "medical": ["medic", "first aid", "firstaid", "health", "wound", "trauma", "herb", "dental",
                "nurs", "doctor", "pharma", "drug", "emergency care", "disease", "midwi", "surg",
                "bush medicine", "anatomy", "remedies"],
    "shelter-construction": ["shelter", "construction", "build", "cabin", "house", "home",
                             "carpent", "masonry", "plumb", "workshop", "woodwork", "tool"],
    "energy-electrical": ["solar", "energy", "power", "electric", "battery", "generator", "wind",
                          "volt", "inverter", "fuel", "wood gas", "biogas"],
    "communications": ["radio", "ham", "comm", "lora", "meshtastic", "antenna", "frequen",
                       "t-beam", "morse", "signal"],
    "navigation-maps": ["map", "navigat", "compass", "orienteer", "gps", "topo", "land nav"],
    "security-defense": ["security", "defense", "defence", "firearm", "weapon", "combat",
                         "tactic", "bodyguard", "escape", "evasion", "self defense", "archery"],
    "nbc-emp": ["nuclear", "radiat", "fallout", "biolog", "chemic", "emp", "nbc", "cbrn",
                "pandemic", "decontam"],
    "homesteading-farming": ["farm", "garden", "homestead", "livestock", "animal", "seed",
                             "permaculture", "soil", "chicken", "goat", "bee", "crop", "raising"],
    "bushcraft-wilderness": ["bushcraft", "wilderness", "survival", "camp", "trap", "fire",
                             "knot", "track", "woods", "desert", "arctic", "jungle", "flora",
                             "fauna", "plant", "sas "],
    "planning-checklists": ["checklist", "plan", "bug out", "bugout", "bob", "edc", "kit",
                            "inventory", "prepar", "disaster", "emergency", "evacuat"],
    "military-manuals": ["fm ", "fm-", "fm_", "field manual", "army", "military", "marine",
                         "tc ", "stp "],
    "computing-tech": ["linux", "python", "java", "c++", "programming", "network", "hack",
                       "crypto", "software", "algorithm"],
}

FOLDER_DOMAIN_HINTS: list[tuple[str, str]] = [
    # specific Survival Skills subfolders must precede the general Survival Skills hint
    ("Survival Skills, Books/Water", "water"),
    ("Survival Skills, Books/Nuclear", "nbc-emp"),
    ("Survival Skills, Books/Disaster Preparation", "planning-checklists"),
    ("Survival Skills, Books/Urban Survival", "planning-checklists"),
    ("Foraging", "food"),
    ("Wild Edible", "food"),
    ("Knowledge Libraries/00 Checklists", "planning-checklists"),
    ("Knowledge Libraries/Alternative Energy", "energy-electrical"),
    ("Knowledge Libraries/Electrical", "energy-electrical"),
    ("Knowledge Libraries/Communications", "communications"),
    ("LoRa Communication Project", "communications"),
    ("Knowledge Libraries/Food", "food"),
    ("Food and Water", "food"),
    ("Knowledge Libraries/Health & Medicine", "medical"),
    ("Bush Medicine", "medical"),
    ("Survival⁄Medicine", "medical"),
    ("Health &amp; medicine", "medical"),
    ("Mental health", "medical"),
    ("Knowledge Libraries/Home and Shelter Construction", "shelter-construction"),
    ("Survival/Shelter", "shelter-construction"),
    ("Survival/Workshop", "shelter-construction"),
    ("Knowledge Libraries/Homesteading & Farming", "homesteading-farming"),
    ("Farming, Animal Raising", "homesteading-farming"),
    ("Self-Reliance", "homesteading-farming"),
    ("Knowledge Libraries/Maps", "navigation-maps"),
    ("Maps/", "navigation-maps"),
    ("Knowledge Libraries/Military Manuals", "military-manuals"),
    ("War &amp; military", "military-manuals"),
    ("Knowledge Libraries/Nuclear, Biological, and Chemical, EMP", "nbc-emp"),
    ("Knowledge Libraries/Security and Defense", "security-defense"),
    ("Archery", "security-defense"),
    ("Knowledge Libraries/Survival Skills, Books", "bushcraft-wilderness"),
    ("Bushcraft", "bushcraft-wilderness"),
    ("Floral & Fauna", "bushcraft-wilderness"),
    ("Dangerous Plants and Animals", "bushcraft-wilderness"),
    ("Tracking", "bushcraft-wilderness"),
    ("Knowledge Libraries/Tables & Lookups", "planning-checklists"),
    ("Personal Prep Inventory", "planning-checklists"),
    ("Training/", "planning-checklists"),
    ("Survival Library (disorganized)/Datasheets", "computing-tech"),
    ("Survival Library (disorganized)/Presentations", "computing-tech"),
    ("SIGINT Memetic Warfare", "computing-tech"),
    ("Survival Library (disorganized)/Academia", "reference-general"),
    ("Survival Library (disorganized)/Articles", "reference-general"),
    ("Gentoomen Library", "computing-tech"),
    ("Computer science", "computing-tech"),
    ("man_doc", "computing-tech"),
    ("Crypto", "computing-tech"),
    ("Whitepaper", "computing-tech"),
    ("Software/", "computing-tech"),
    ("Politics", "politics-history"),
    ("Ancient history", "politics-history"),
    ("Linguistics", "reference-general"),
    ("Encyclopedia Britannica", "reference-general"),
    ("Mathematics", "reference-general"),
    ("STEM", "reference-general"),
]

SURVIVAL_TRIAGE = re.compile(
    r"surviv|prepar|emergen|disaster|first.?aid|medic|wound|water|food|canning|garden|farm|"
    r"shelter|bushcraft|wilderness|radio|solar|nuclear|fallout|radiat|bug.?out|field manual|"
    r"\bfm[ -_]?\d|navigat|compass|map|knot|trap|forag|edible|herb|power|generator|battery|"
    r"defen[cs]e|security|evasion|escape|homestead|livestock|preserv|fema|red cross",
    re.I,
)

TEXT_EXT = {"pdf", "txt", "htm", "html", "xhtml", "epub", "docx", "doc", "rtf", "odt",
            "pptx", "xlsx", "xlsm", "csv", "chm", "md"}


def norm_ext(name: str) -> str:
    base = name.lower()
    if ".htm-topic=" in base:
        return "htm"
    return base.rsplit(".", 1)[-1] if "." in base else ""


def tier_for(rel: str) -> str:
    for needle, tier in TIER_RULES:
        if needle in rel:
            return tier
    return "T2"


def domain_for(rel: str) -> str:
    for needle, dom in FOLDER_DOMAIN_HINTS:
        if needle in rel:
            return dom
    # score keywords on the path below the generic top folders; "Survival Library (disorganized)"
    # itself contains "survival", which wrongly pulled unrelated files into bushcraft
    low = rel.lower().removeprefix("survival library (disorganized)/")
    best, score = "uncategorized", 0
    for dom, kws in DOMAIN_KEYWORDS.items():
        s = sum(1 for k in kws if k in low)
        if s > score:
            best, score = dom, s
    return best


def title_for(name: str) -> str:
    stem = name.rsplit(".", 1)[0] if "." in name else name
    stem = re.sub(r"[_]+", " ", stem)
    return re.sub(r"\s+", " ", stem).strip()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=DEFAULT_ROOT)
    ap.add_argument("--out", default=str(Path(__file__).resolve().parents[2] / "cache" / "catalog"))
    ap.add_argument("--reclassify", action="store_true",
                    help="re-apply tier/domain rules to the existing catalog without re-walking the library")
    args = ap.parse_args()
    if args.reclassify:
        cat = Path(args.out) / "library-catalog.jsonl"
        recs = [json.loads(l) for l in cat.open(encoding="utf-8")]
        changed = Counter()
        for r in recs:
            new = domain_for(r["rel"])
            if new != r["domain"]:
                changed[f"{r['domain']} -> {new}"] += 1
                r["domain"] = new
        cat.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in recs), encoding="utf-8")
        print(json.dumps(dict(changed), indent=2))
        return 0
    root = Path(args.root)
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    cat_path = out / "library-catalog.jsonl"
    tiers, doms, exts = Counter(), Counter(), Counter()
    tier_bytes: Counter = Counter()
    n = 0
    with cat_path.open("w", encoding="utf-8") as fh:
        for dirpath, _dirs, files in os.walk(root):
            for f in files:
                if f in ("desktop.ini",) or f.startswith("~$"):
                    continue
                p = Path(dirpath) / f
                rel = str(p.relative_to(root))
                try:
                    st = p.stat()
                except OSError:
                    continue
                ext = norm_ext(f)
                tier = tier_for(rel)
                if tier == "T2":
                    tier = "T2-hit" if SURVIVAL_TRIAGE.search(rel) else "T2-skip"
                dom = domain_for(rel)
                rec = {
                    "rel": rel,
                    "title": title_for(f),
                    "ext": ext,
                    "bytes": st.st_size,
                    "mtime": int(st.st_mtime),
                    "tier": tier,
                    "domain": dom,
                    "extractable": ext in TEXT_EXT,
                }
                fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
                tiers[tier] += 1
                tier_bytes[tier] += st.st_size
                doms[dom] += 1
                exts[ext] += 1
                n += 1
                if n % 5000 == 0:
                    print(f"cataloged {n}", file=sys.stderr, flush=True)
    summary = {
        "root": "Preperadness (Dropbox)",
        "files": n,
        "tiers": dict(tiers),
        "tier_gb": {k: round(v / 1e9, 2) for k, v in tier_bytes.items()},
        "domains": dict(doms.most_common()),
        "extensions": dict(exts.most_common(40)),
    }
    (out / "library-summary.json").write_text(json.dumps(summary, indent=2, ensure_ascii=False))
    print(json.dumps(summary, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

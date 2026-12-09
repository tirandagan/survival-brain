#!/usr/bin/env python3
"""Generate `wiki/library/` catalog hub notes from cache/catalog/library-catalog.jsonl.

One hub per library collection plus a top-level "Library Map". Hubs list titles
and library-relative paths (never file contents). PRIVATE-tier files are counted
but not listed. Re-run any time; output is fully regenerated.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
DOMAIN = "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"
sys.path.insert(0, str(PROJECT / "scripts"))
from normalize_tags import ALIASES  # noqa: E402  catalog domain -> simple subject tag
LIST_EXT = {"pdf", "epub", "chm", "djvu", "mobi", "doc", "docx", "txt", "htm", "html", "xlsx", "pptx", "zip", "rar", "stl", "kml", "kmz", "zim", "exe"}
MAX_LIST = 400

SUBJECT_MAP = {  # catalog domain -> graph subject slug
    "computing-tech": "library-reference", "reference-general": "library-reference",
    "politics-history": "library-reference", "uncategorized": "library-reference",
}
HUB_FOR_SUBJECT = {
    "water": "Water Hub", "food": "Food Hub", "medical": "Medical Hub",
    "shelter-construction": "Shelter Hub", "energy-electrical": "Energy Hub",
    "communications": "Communications Hub", "navigation-maps": "Navigation Hub",
    "security-defense": "Security Hub", "nbc-emp": "NBC-EMP Hub",
    "homesteading-farming": "Homesteading Hub", "bushcraft-wilderness": "Bushcraft Hub",
    "planning-checklists": "Planning Hub", "military-manuals": "Military Manuals Hub",
}


def clean(s: str) -> str:
    s = s.replace("⁄pdf⁄", "").replace("⁄", " / ").replace("&amp;", "&")
    return re.sub(r"\s+", " ", s).strip(" /")


def collection_key(rel: str) -> str:
    parts = rel.split("/")
    top = parts[0]
    if top == "Survival Library (disorganized)":
        sub = parts[1] if len(parts) > 2 else "(root)"
        if sub == "Books" and len(parts) > 3:
            if parts[2] == "Survival" and len(parts) > 4:
                return f"Survival Books / {parts[3]}"
            return f"Books / {clean(parts[2]).replace('Books / ', '')}"
        return clean(sub)
    if top in ("Knowledge Libraries",) and len(parts) > 2:
        return f"Knowledge / {parts[1]}"
    return top


def safe_title(key: str) -> str:
    t = re.sub(r"[\\/:#^\[\]|*\"<>?]", "-", key)
    t = re.sub(r"\s*-\s*", " - ", t)
    return "Library – " + re.sub(r"\s+", " ", t).strip(" -")


def fmt_bytes(n: int) -> str:
    for unit in ("B", "KB", "MB", "GB", "TB"):
        if n < 1024:
            return f"{n:.0f} {unit}" if unit == "B" else f"{n:.1f} {unit}"
        n /= 1024
    return f"{n:.1f} PB"


def frontmatter(title: str, subjects: list[str], related: list[str], ntype: str = "library") -> str:
    q = lambda v: json.dumps(v, ensure_ascii=False)  # noqa: E731
    tags = list(dict.fromkeys([ALIASES.get(s, s) for s in subjects] + ["library"]))  # plain subject tags only
    out = ["---", f"type: {q(ntype)}", f"title: {q(title)}", f"domain: {q(DOMAIN)}", 'status: "active"',
           'created: "2026-12-09"', 'updated: "2026-12-09"', "tags:"]
    out += [f"  - {t}" for t in tags]
    out += ['confidence: "practitioner"', "related:"] + [f"  - {q('[[' + r + ']]')}" for r in related]
    out += ["source_urls: []", "generated_by: \"scripts/library/build_library_hubs.py\"", "---", ""]
    return "\n".join(out)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--vault", default=str(PROJECT / "vaults" / "household"))
    args = ap.parse_args()
    vault = Path(args.vault)
    recs = [json.loads(l) for l in (PROJECT / "cache/catalog/library-catalog.jsonl").open(encoding="utf-8")]
    status: dict[str, str] = {}
    man = PROJECT / "cache/catalog/extract-manifest.jsonl"
    if man.exists():
        for l in man.open(encoding="utf-8"):
            d = json.loads(l)
            status[d["rel"]] = d["status"]
    groups: dict[str, list[dict]] = defaultdict(list)
    for r in recs:
        groups[collection_key(r["rel"])].append(r)
    out_dir = vault / "wiki" / "library"
    out_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob("Library – *.md"):
        old.unlink()
    map_rows = []
    for key in sorted(groups):
        items = groups[key]
        title = safe_title(key)
        doms = Counter(r["domain"] for r in items)
        tiers = Counter(r["tier"] for r in items)
        exts = Counter(r["ext"] for r in items)
        subj = [SUBJECT_MAP.get(d, d) for d, _ in doms.most_common(2)]
        subj = list(dict.fromkeys(subj))
        private = tiers.get("PRIVATE", 0) == len(items)
        if private:
            subj = ["household"] + [s for s in subj if s != "household"]
        hubs = [HUB_FOR_SUBJECT[s] for s in subj if s in HUB_FOR_SUBJECT]
        related = ["Library Map", "Index"] + hubs
        size = sum(r["bytes"] for r in items)
        extracted = sum(1 for r in items if status.get(r["rel"]) == "ok")
        body = [f"# {title}", ""]
        body.append(f"**Collection:** `{key}` · **files:** {len(items):,} · **size:** {fmt_bytes(size)} · "
                    f"**tiers:** {', '.join(f'{k} {v}' for k, v in tiers.most_common())} · "
                    f"**text extracted:** {extracted:,} (at generation time)")
        body.append("")
        tier_note = {
            "T1": "Deep tier: extracted and synthesized into subject notes.",
            "T1M": "Large medical HTML reference set: extracted for search; synthesized by the medical worker.",
            "T2-hit": "Triage tier: survival-relevant titles extracted.",
            "T2-skip": "Triage tier: titles did not match survival keywords; catalog only.",
            "T3": "Catalog-only tier: indexed here for discovery, not synthesized.",
            "PRIVATE": "Private household material: see [[Household Readiness Dashboard]].",
        }
        body.append("## Tier")
        body += [f"- {tier_note.get(t, t)}" for t, _ in tiers.most_common()]
        body.append("")
        body.append("## Subjects in this collection")
        body += [f"- `{d}`: {n:,} files" for d, n in doms.most_common(6)]
        if hubs:
            body.append("")
            body.append("Subject hubs: " + " · ".join(f"[[{h}]]" for h in hubs))
        body.append("")
        body.append("## File types")
        body.append(", ".join(f"{e or '(none)'} {n:,}" for e, n in exts.most_common(10)))
        body.append("")
        if private:
            body.append("## Contents")
            body.append("Not listed (private). See [[Household Readiness Dashboard]].")
        else:
            listable = sorted((r for r in items if r["ext"] in LIST_EXT), key=lambda r: r["rel"].lower())
            # for huge HTML sets, list folders instead of pages
            if len(listable) > MAX_LIST:
                folders = Counter("/".join(r["rel"].split("/")[:-1]) for r in items)
                body.append(f"## Folders ({len(folders):,}; top 60 by file count)")
                body += [f"- `{clean(f)}` ({n:,} files)" for f, n in folders.most_common(60)]
                books = [r for r in listable if r["ext"] in ("pdf", "epub", "chm", "djvu", "mobi")]
                body.append("")
                body.append(f"## Books ({len(books):,}; first {min(len(books), MAX_LIST)} alphabetically)")
                listable = books[:MAX_LIST]
            else:
                body.append(f"## Contents ({len(listable):,} documents)")
            body.append("")
            body.append("| Title | Type | Size | Text | Library path |")
            body.append("|---|---|---|---|---|")
            for r in listable:
                st = status.get(r["rel"], "—")
                t = r["title"].replace("|", "-")[:90]
                body.append(f"| {t} | {r['ext']} | {fmt_bytes(r['bytes'])} | {st} | `{r['rel'].replace('|', '-')}` |")
        body.append("")
        body.append("## Related")
        body.append(" · ".join(f"[[{x}]]" for x in related))
        (out_dir / f"{title}.md").write_text(frontmatter(title, subj, related) + "\n".join(body) + "\n", encoding="utf-8")
        map_rows.append((title, key, len(items), size, tiers.most_common(1)[0][0], subj[0]))
    # Library Map
    total = sum(r["bytes"] for r in recs)
    lines = ["# Library Map", "",
             f"**Answer first:** The offline Preparedness library holds **{len(recs):,} files ({fmt_bytes(total)})** "
             f"in {len(map_rows)} collections. Survival-relevant collections (tiers T1/T1M/T2-hit) are extracted to "
             "`cache/text/` for full-text search with `rg` and synthesized into subject hubs. Large general collections "
             "(programming, linguistics, encyclopedias, politics) are cataloged here for discovery only.", "",
             "Source root: the Dropbox `Preperadness` folder (read-only; never modified). Paths below are relative to it.", "",
             "## How to search the library", "",
             "- Full text: `rg -il \"<term>\" cache/text/` (run from the brain repo root).",
             "- Catalog: `cache/catalog/library-catalog.jsonl` (one JSON line per file: rel, title, ext, bytes, tier, domain).",
             "- Regenerate these hubs: `python scripts/library/build_library_hubs.py`.", "",
             "## Collections", "",
             "| Hub | Files | Size | Main tier | Subject |", "|---|---|---|---|---|"]
    for title, key, n, size, tier, subj in sorted(map_rows, key=lambda x: -x[3]):
        lines.append(f"| [[{title}]] | {n:,} | {fmt_bytes(size)} | {tier} | {subj} |")
    lines += ["", "## Related", "[[Index]] · [[Household Readiness Dashboard]] · " +
              " · ".join(f"[[{h}]]" for h in HUB_FOR_SUBJECT.values())]
    (out_dir / "Library Map.md").write_text(
        frontmatter("Library Map", ["library-reference", "planning-checklists"],
                    ["Index"] + list(HUB_FOR_SUBJECT.values()), ntype="hub") + "\n".join(lines) + "\n",
        encoding="utf-8")
    print(f"wrote {len(map_rows)} collection hubs + Library Map to {out_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Extract text from cataloged library files into cache/ (read-only on the source).

Output:
  cache/text/<rel>.txt       extracted text (PDF pages separated by form feed \\f)
  cache/private/<rel>.txt    PRIVATE-tier household files (never packaged)
  cache/catalog/extract-manifest.jsonl   one status line per attempted file

Resumable: files whose output already exists are skipped.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
import tempfile
import threading
import zipfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT_DEFAULT = "/mnt/d/Dropbox/Preperadness"
PROJECT = Path(__file__).resolve().parents[2]
CACHE = PROJECT / "cache"
LOCK = threading.Lock()


def html_to_text(raw: bytes) -> str:
    from bs4 import BeautifulSoup
    soup = BeautifulSoup(raw, "lxml")
    for t in soup(["script", "style", "noscript"]):
        t.decompose()
    text = soup.get_text("\n")
    lines = [ln.strip() for ln in text.splitlines()]
    return "\n".join(ln for ln in lines if ln)


def run(cmd: list[str], timeout: int = 180) -> str:
    r = subprocess.run(cmd, capture_output=True, timeout=timeout)
    if r.returncode != 0 and not r.stdout:
        raise RuntimeError(r.stderr.decode("utf-8", "replace")[:300])
    return r.stdout.decode("utf-8", "replace")


def ex_pdf(p: Path) -> str:
    return run(["pdftotext", "-enc", "UTF-8", str(p), "-"], timeout=300)


def ex_pandoc(p: Path) -> str:
    return run(["pandoc", "-t", "plain", "--wrap=none", str(p)], timeout=180)


def ex_doc(p: Path) -> str:
    return run(["catdoc", "-w", str(p)])


def ex_pptx(p: Path) -> str:
    ns = "{http://schemas.openxmlformats.org/drawingml/2006/main}t"
    out = []
    with zipfile.ZipFile(p) as z:
        slides = sorted((n for n in z.namelist() if n.startswith("ppt/slides/slide") and n.endswith(".xml")),
                        key=lambda n: int("".join(c for c in n if c.isdigit()) or 0))
        for i, n in enumerate(slides, 1):
            root = ET.fromstring(z.read(n))
            texts = [e.text for e in root.iter(ns) if e.text]
            out.append(f"--- slide {i} ---\n" + "\n".join(texts))
    return "\n\n".join(out)


def ex_xlsx(p: Path) -> str:
    import openpyxl
    wb = openpyxl.load_workbook(p, read_only=True, data_only=True)
    out = []
    for ws in wb.worksheets:
        out.append(f"=== sheet: {ws.title} ===")
        for row in ws.iter_rows(values_only=True):
            if any(c is not None and str(c).strip() for c in row):
                out.append("\t".join("" if c is None else str(c) for c in row))
    return "\n".join(out)


def ex_text(p: Path) -> str:
    return p.read_bytes().decode("utf-8", "replace")


def ex_html(p: Path) -> str:
    return html_to_text(p.read_bytes())


def ex_chm(p: Path) -> str:
    tmp = Path(tempfile.mkdtemp(prefix="chm-", dir=CACHE / "tmp"))
    try:
        subprocess.run(["7z", "x", "-y", f"-o{tmp}", str(p)], capture_output=True, timeout=300)
        parts = []
        for f in sorted(tmp.rglob("*")):
            if f.suffix.lower() in (".htm", ".html") and f.is_file():
                t = html_to_text(f.read_bytes())
                if t.strip():
                    parts.append(f"--- {f.relative_to(tmp)} ---\n{t}")
        return "\n\n".join(parts)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


METHODS = {
    "pdf": ex_pdf, "epub": ex_pandoc, "docx": ex_pandoc, "odt": ex_pandoc, "rtf": ex_pandoc,
    "doc": ex_doc, "pptx": ex_pptx, "xlsx": ex_xlsx, "xlsm": ex_xlsx,
    "txt": ex_text, "md": ex_text, "csv": ex_text,
    "htm": ex_html, "html": ex_html, "xhtml": ex_html, "chm": ex_chm,
}


def target_for(rec: dict) -> Path:
    base = CACHE / ("private" if rec["tier"] == "PRIVATE" else "text")
    return base / (rec["rel"] + ".txt")


def process(rec: dict, root: Path, manifest) -> str:
    out = target_for(rec)
    if out.exists():
        return "skip"
    fn = METHODS.get(rec["ext"])
    entry = {"rel": rec["rel"], "tier": rec["tier"], "domain": rec["domain"], "ext": rec["ext"]}
    if fn is None:
        entry.update(status="unsupported")
    else:
        try:
            text = fn(root / rec["rel"])
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(text, encoding="utf-8")
            entry.update(status="ok" if len(text.strip()) > 200 else "empty-or-scanned",
                         chars=len(text), pages=text.count("\f") + 1 if rec["ext"] == "pdf" else None,
                         out=str(out.relative_to(PROJECT)))
        except Exception as e:  # noqa: BLE001 - record and continue
            entry.update(status="error", error=str(e)[:300])
    with LOCK:
        manifest.write(json.dumps(entry, ensure_ascii=False) + "\n")
        manifest.flush()
    return entry["status"]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=ROOT_DEFAULT)
    ap.add_argument("--tiers", default="PRIVATE,T1,T2-hit,T1M")
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--limit", type=int, default=0)
    args = ap.parse_args()
    tiers = args.tiers.split(",")
    root = Path(args.root)
    (CACHE / "tmp").mkdir(parents=True, exist_ok=True)
    recs = [json.loads(l) for l in (CACHE / "catalog" / "library-catalog.jsonl").open(encoding="utf-8")]
    todo = [r for r in recs if r["tier"] in tiers and r["ext"] in METHODS]
    todo.sort(key=lambda r: (tiers.index(r["tier"]), r["rel"]))  # tier priority order
    if args.limit:
        todo = todo[: args.limit]
    print(f"to extract: {len(todo)} files (tiers {tiers})", flush=True)
    counts: dict[str, int] = {}
    with (CACHE / "catalog" / "extract-manifest.jsonl").open("a", encoding="utf-8") as manifest:
        with ThreadPoolExecutor(max_workers=args.workers) as pool:
            futs = [pool.submit(process, r, root, manifest) for r in todo]
            for i, f in enumerate(as_completed(futs), 1):
                s = f.result()
                counts[s] = counts.get(s, 0) + 1
                if i % 200 == 0 or i == len(futs):
                    print(f"[{i}/{len(futs)}] {counts}", flush=True)
    print("EXTRACTION DONE", counts, flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

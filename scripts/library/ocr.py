#!/usr/bin/env python3
"""OCR scanned (no-text) library PDFs with pdftoppm + tesseract. No extra installs needed.

Reads cache/catalog/ocr-candidates.json ([pages, tier, domain, rel] rows, written when sizing the job)
or rebuilds it from the extract manifest. Writes text to cache/text/<rel>.txt (pages separated by
form feed, matching extract.py) and appends an `ocr-ok` / `ocr-error` line to the extract manifest.
Resumable: files already OCR'd (cache/ocr-done/<rel>.done marker) are skipped. The source library
is read-only.

Usage: python3 -I scripts/library/ocr.py [--jobs 7] [--dpi 200] [--limit N]
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path("/mnt/d/Dropbox/Preperadness")
PROJECT = Path(__file__).resolve().parents[2]
CACHE = PROJECT / "cache"
SKIP_DOMAINS = {"computing-tech", "reference-general", "politics-history"}
LOCK = threading.Lock()
BATCH = 16  # pages rendered per pdftoppm call, bounds temp disk use


def ocr_file(pages: int, rel: str, dpi: int) -> tuple[str, int, int]:
    src = ROOT / rel
    out = CACHE / "text" / (rel + ".txt")
    done = CACHE / "ocr-done" / (rel + ".done")
    if done.exists():
        return rel, -1, 0
    tmp = Path(tempfile.mkdtemp(prefix="ocr-", dir=CACHE / "tmp"))
    env = dict(os.environ, OMP_THREAD_LIMIT="1")
    texts: list[str] = []
    try:
        for first in range(1, pages + 1, BATCH):
            last = min(first + BATCH - 1, pages)
            subprocess.run(["pdftoppm", "-r", str(dpi), "-gray", "-f", str(first), "-l", str(last),
                            str(src), str(tmp / "p")], capture_output=True, timeout=1800, check=False)
            for img in sorted(tmp.glob("p-*.pgm")):
                r = subprocess.run(["tesseract", str(img), "-", "-l", "eng", "--psm", "3"],
                                   capture_output=True, timeout=600, env=env, check=False)
                texts.append(r.stdout.decode("utf-8", "replace"))
                img.unlink()
        text = "\f".join(texts)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(text, encoding="utf-8")
        done.parent.mkdir(parents=True, exist_ok=True)
        done.write_text(str(len(text)))
        return rel, len(texts), len(text)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--jobs", type=int, default=7)
    ap.add_argument("--dpi", type=int, default=200)
    ap.add_argument("--limit", type=int, default=0)
    args = ap.parse_args()
    (CACHE / "tmp").mkdir(parents=True, exist_ok=True)
    rows = json.loads((CACHE / "catalog" / "ocr-candidates.json").read_text())
    todo = sorted(((n, rel) for n, _t, dom, rel in rows if n > 0 and dom not in SKIP_DOMAINS), reverse=True)
    if args.limit:
        todo = todo[: args.limit]
    total_pages = sum(n for n, _ in todo)
    print(f"OCR: {len(todo)} files, {total_pages} pages, jobs={args.jobs}, dpi={args.dpi}", flush=True)
    t0, pages_done, files_done = time.time(), 0, 0
    man = (CACHE / "catalog" / "extract-manifest.jsonl").open("a", encoding="utf-8")
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futs = {pool.submit(ocr_file, n, rel, args.dpi): (n, rel) for n, rel in todo}
        for f in as_completed(futs):
            n, rel = futs[f]
            try:
                _rel, npages, nchars = f.result()
                status = "ocr-ok" if npages != -1 and nchars > 200 else ("ocr-skip" if npages == -1 else "ocr-empty")
            except Exception as e:  # noqa: BLE001 - record and continue
                status, npages, nchars = "ocr-error", 0, 0
                print(f"error {rel}: {e}", flush=True)
            files_done += 1
            pages_done += n
            if status != "ocr-skip":
                with LOCK:
                    man.write(json.dumps({"rel": rel, "status": status, "pages": npages, "chars": nchars,
                                          "method": "tesseract"}, ensure_ascii=False) + "\n")
                    man.flush()
            rate = pages_done / max(time.time() - t0, 1)
            eta = (total_pages - pages_done) / max(rate, 0.01) / 60
            print(f"[{files_done}/{len(todo)}] {status} {n}p  {pages_done}/{total_pages} pages  "
                  f"{rate:.2f} p/s  eta {eta:.0f} min  {rel[-70:]}", flush=True)
    man.close()
    print("OCR DONE", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())

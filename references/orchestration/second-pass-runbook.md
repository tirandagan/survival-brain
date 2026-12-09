# Second Pass Runbook: mine books extracted after wave 1

Wave 1 (2026-12-09) ran while extraction was partial. The five workers mined about 2,000 extracted files. When extraction
prints `EXTRACTION DONE` in its pane, run this pass.

## 1. Confirm extraction finished

```bash
tail -1 cache/catalog/extract.log            # expect: EXTRACTION DONE {...}
```

If it was interrupted, rerun it. It resumes and skips files that are already extracted:
`python3 -I scripts/library/extract.py --tiers T1,T2-hit,T1M --workers 6`

## 2. Refresh the library hubs

```bash
python3 -I scripts/library/build_library_hubs.py
```

## 3. Prompt each worker (Herdr)

Worker agents: `sv-med`, `sv-sustain`, `sv-field`, `sv-grid`, `sv-plan`. If they were closed, start them again with
`herdr agent start <name> --kind claude --pane <pane> -- --model opus --permission-mode auto`, then send the brief first.

Prompt:

> Second pass. Re-read references/orchestration/survival-worker-brief.md (tags are plain subject tags now). Your earlier
> report is references/orchestration/reports/<you>.md. Using cache/catalog/extract-manifest.jsonl, find books in your
> subjects whose extraction status is `ok` and that you have not cited yet. That includes the T1M medical HTML set for
> sv-med and the T2-hit PDFs. Deepen your existing notes with page-cited material, add source notes for the best
> new books, append to your ledger fragment and conflict log, and append a "Second pass" section to your report.
> Do not rewrite notes wholesale.

## 4. Merge and check (orchestrator)

```bash
python3 -I scripts/normalize_tags.py --vault vaults/household
python3 -I scripts/library/merge_ledgers.py
python3 -I scripts/library/render_research_refs.py
python3 -I scripts/lint_vault.py --vault vaults/household
python3 tests/test_pipeline.py
```

Before any release, grep the zip contents (not just file names) for household data:
`for z in dist/*.zip; do unzip -p "$z" | grep -aicE '<family names|places|medications>'; done`

## Known gaps that need tools or decisions

- **Scanned PDFs with no text** (about 180, for example *Ditch Medicine* and the *Special Forces Medical Handbook*): these need OCR, for example `ocrmypdf`, which requires a package install.
- **Unsupported formats:** djvu (needs `djvulibre-bin`), zip/rar archives, the `.accdb` medical database (needs `mdbtools`), and the `.pbix` Power BI report.
- **Damaged in Dropbox:** some PDFs end in zero bytes (for example `Hoffman - Woodsman Crafts (1910).pdf`). Re-download them from the original source.
- **Official sites that block automated fetches:** some CDC, Ready.gov, FEMA, FSIS and CPSC pages return 403. Add them by hand where a note relies on a secondary source.

#!/usr/bin/env python3
"""Tests for the Survival Brain prep-inventory domain adapter.

Covers: valid import, malformed input rejection, missing-credential refusal,
supply-gap synthesis, HTML rendering without local-path leaks, and vault lint.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
PY = sys.executable
TOKEN = "SURVIVAL_BRAIN_SYNC_TOKEN"
DATE = "2026-12-09"


def run_py(args: list[str], *, expect_ok: bool = True, env: dict[str, str] | None = None) -> subprocess.CompletedProcess[str]:
    merged = {**os.environ, **(env or {})}
    if not env or TOKEN not in env:
        merged.pop(TOKEN, None)
    proc = subprocess.run([PY, *args], cwd=REPO, text=True, capture_output=True, env=merged, check=False)
    if expect_ok and proc.returncode != 0:
        raise AssertionError(f"expected success for {args}, got {proc.returncode}: {proc.stderr}")
    if not expect_ok and proc.returncode == 0:
        raise AssertionError(f"expected failure for {args}, got 0: {proc.stdout}")
    return proc


def main() -> int:
    with tempfile.TemporaryDirectory(prefix="survival-adapters-") as tmp:
        out_dir = Path(tmp) / "vaults"
        run_py(["scripts/scaffold_vault.py", "--client", "test-home", "--client-name", "Test Home", "--owner", "Test Owner", "--out-dir", str(out_dir)])
        vault = out_dir / "test-home"

        # 1. Malformed export is rejected cleanly with a schema message
        bad = run_py(["scripts/import_prep_inventory.py", "--vault", str(vault), "--file", "tests/fixtures/sample-malformed-inventory.csv"], expect_ok=False)
        assert "schema validation failed" in bad.stderr, bad.stderr
        assert not (vault / "wiki" / "entities" / "Prep Inventory Snapshot.md").exists()

        # 2. Missing credential refusal when a synced source demands a token
        no_cred = run_py(["scripts/import_prep_inventory.py", "--vault", str(vault), "--file", "tests/fixtures/sample-prep-inventory.csv", "--require-sync-token"], expect_ok=False)
        assert TOKEN in no_cred.stderr, no_cred.stderr
        with_cred = run_py(["scripts/import_prep_inventory.py", "--vault", str(vault), "--file", "tests/fixtures/sample-prep-inventory.csv", "--require-sync-token", "--household-size", "2", "--date", DATE], env={TOKEN: "test-token"})
        assert json.loads(with_cred.stdout)["rows"] == 10

        # 3. Valid import: raw copy, manifest entry, snapshot note, no token persisted
        imp = run_py(["scripts/import_prep_inventory.py", "--vault", str(vault), "--file", "tests/fixtures/sample-prep-inventory.csv", "--household-size", "2", "--date", DATE])
        payload = json.loads(imp.stdout)
        assert (vault / payload["ingested"]).is_file()
        note = vault / payload["note"]
        assert note.is_file()
        assert "Water bricks" in note.read_text(encoding="utf-8")
        manifest = json.loads((vault / ".raw" / ".manifest.json").read_text(encoding="utf-8"))
        inventory_entries = [e for e in manifest["sources"] if e.get("source_type") == "prep-inventory"]
        assert len(inventory_entries) == 2 and inventory_entries[-1]["household_size"] == 2
        assert "test-token" not in (vault / ".raw" / ".manifest.json").read_text(encoding="utf-8")

        # 4. Synthesis: gaps match the fixture arithmetic for a household of 2
        syn = run_py(["scripts/synthesize_supply_gaps.py", "--vault", str(vault), "--date", DATE, "--json"])
        data = json.loads(syn.stdout)
        tiers = data["tiers"]
        assert tiers["72-hour"]["lines"]["water"]["ok"], tiers["72-hour"]
        assert round(tiers["2-week"]["lines"]["water"]["gap"], 1) == 18.0, tiers["2-week"]
        assert tiers["2-week"]["lines"]["prescriptions"]["gap"] == 7.0
        assert tiers["72-hour"]["lines"]["light"]["gap"] == 1.0
        assert not tiers["3-month"]["ok"] and tiers["3-month"]["confidence"] == "practitioner"
        assert [r["item"] for r in data["expired"]] == ["Canned meals"]
        assert sorted(r["item"] for r in data["rotate_soon"]) == ["Prescription - sample daily medicine", "Water bricks"]
        assert [r["item"] for r in data["unquantified"]] == ["First aid kit"]
        report = vault / data["report"]
        text = report.read_text(encoding="utf-8")
        assert "cdc.gov" in text and "[[Prep Inventory Snapshot]]" in text
        assert "TODO" not in text

        # 5. Renderer: HTML exists and leaks no local paths
        ren = run_py(["scripts/render_readiness_report.py", "--vault", str(vault), "--date", DATE])
        html_rel = json.loads(ren.stdout)["html"]
        html_text = (vault / html_rel).read_text(encoding="utf-8")
        assert str(vault) not in html_text and "/Users/" not in html_text and "/home/" not in html_text
        assert "<table>" in html_text and "class='gap'" in html_text

        # 6. Missing inventory is a clean error on a fresh vault
        run_py(["scripts/scaffold_vault.py", "--client", "empty-home", "--owner", "Test Owner", "--out-dir", str(out_dir)])
        empty = run_py(["scripts/synthesize_supply_gaps.py", "--vault", str(out_dir / "empty-home")], expect_ok=False)
        assert "import_prep_inventory" in empty.stderr

        # 7. The resulting vault still lints
        run_py(["scripts/lint_vault.py", "--vault", str(vault)])
    print("Domain adapter tests passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

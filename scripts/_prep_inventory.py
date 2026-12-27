#!/usr/bin/env python3
"""Shared helpers for the Survival Brain prep-inventory adapter.

Used by import_prep_inventory.py, synthesize_supply_gaps.py and
render_readiness_report.py. Everything here is offline and deterministic.
"""
from __future__ import annotations

import csv
import hashlib
import json
import os
import re
from datetime import date, timedelta
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parent.parent
SCHEMA_PATH = REPO / "references" / "schemas" / "prep-inventory.schema.json"
SOURCE_TYPE = "prep-inventory"
MAX_BYTES = 10 * 1024 * 1024
DOMAIN = "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"
DOMAIN_SLUG = "survival-skills-emergency-preparedness-disaster-response-self-re"
ROTATION_WINDOW_DAYS = 180

# Current official guidance the gap analysis is anchored on. Each figure is
# quoted in the vault's "Planning - Supply Levels" note and re-cited here so
# the report stands on its own.
GUIDANCE = {
    "cdc_water": {
        "title": "CDC - Creating and Storing an Emergency Water Supply",
        "url": "https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html",
        "claim": "Store at least 1 gallon of water per person per day for 3 days; try to store a 2-week supply if possible; replace self-filled stored water every 6 months.",
    },
    "cdc_kit": {
        "title": "CDC - Emergency Kit Checklist for Families",
        "url": "https://www.cdc.gov/children-and-school-preparedness/resources/emergency-kit-checklist-pregnant-women-infants-and-children.html",
        "claim": "Keep a several-day supply of long-lasting food, at least a 2-week supply of prescription medicines, and check kits for expiry and function every six months.",
    },
    "ready_power": {
        "title": "Ready.gov - Power Outages",
        "url": "https://www.ready.gov/power-outages",
        "claim": "Keep flashlights and batteries for every household member; never use stoves, grills or generators indoors.",
    },
    "ready_pandemic": {
        "title": "Ready.gov - Pandemic",
        "url": "https://www.ready.gov/pandemic",
        "claim": "Stock supplies for several days or weeks and buy slowly so others can also prepare; the 3-month tier is a practitioner planning estimate, not an official quantity.",
    },
}

TIERS: list[dict[str, Any]] = [
    {"key": "72-hour", "days": 3, "confidence": "evidence-based", "basis": ["cdc_water", "cdc_kit", "ready_power"], "checks": ["water", "food", "light"]},
    {"key": "2-week", "days": 14, "confidence": "evidence-based", "basis": ["cdc_water", "cdc_kit"], "checks": ["water", "food", "prescriptions"]},
    {"key": "3-month", "days": 90, "confidence": "practitioner", "basis": ["ready_pandemic"], "checks": ["water", "food"]},
]


def today(value: str | None = None) -> date:
    """Explicit --date, else BRAIN_REFERENCE_DATE, else the real date."""
    chosen = value or os.environ.get("BRAIN_REFERENCE_DATE")
    return date.fromisoformat(chosen) if chosen else date.today()


def load_schema() -> dict[str, Any]:
    return json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def parse_inventory_csv(path: Path, schema: dict[str, Any] | None = None) -> tuple[list[dict[str, Any]], list[str]]:
    """Parse and validate an inventory CSV against the schema. Returns (rows, errors)."""
    schema = schema or load_schema()
    columns = list(schema["x-csv-columns"])
    required = list(schema["required"])
    categories = set(schema["properties"]["category"]["enum"])
    expires_pattern = re.compile(schema["properties"]["expires"]["pattern"])
    errors: list[str] = []
    if not path.is_file():
        return [], [f"file not found: {path}"]
    if path.stat().st_size > MAX_BYTES:
        return [], ["file too large (limit 10 MB)"]
    try:
        text = path.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError:
        return [], ["file is not UTF-8 text"]
    reader = csv.DictReader(text.splitlines())
    header = [h.strip().lower() for h in (reader.fieldnames or [])]
    missing = [c for c in required if c not in header]
    if missing:
        errors.append(f"missing required columns: {', '.join(missing)}")
    unknown = [h for h in header if h and h not in columns]
    if unknown:
        errors.append(f"unknown columns: {', '.join(unknown)}")
    if errors:
        return [], errors
    rows: list[dict[str, Any]] = []
    for number, raw in enumerate(reader, start=2):
        row = {k.strip().lower(): (v or "").strip() for k, v in raw.items() if k}
        label = f"row {number}"
        if not row.get("item"):
            errors.append(f"{label}: item is empty")
            continue
        category = row.get("category", "").lower()
        if category not in categories:
            errors.append(f"{label}: category '{row.get('category')}' not in {sorted(categories)}")
            continue
        try:
            quantity = float(row.get("quantity", ""))
        except ValueError:
            errors.append(f"{label}: quantity '{row.get('quantity')}' is not a number")
            continue
        if quantity < 0:
            errors.append(f"{label}: quantity must be >= 0")
            continue
        if not row.get("unit"):
            errors.append(f"{label}: unit is empty")
            continue
        expires = row.get("expires", "")
        if not expires_pattern.fullmatch(expires):
            errors.append(f"{label}: expires '{expires}' is not YYYY-MM-DD")
            continue
        if expires:
            try:
                date.fromisoformat(expires)
            except ValueError:
                errors.append(f"{label}: expires '{expires}' is not a real date")
                continue
        rows.append({
            "item": row["item"],
            "category": category,
            "quantity": quantity,
            "unit": row["unit"].lower(),
            "location": row.get("location", ""),
            "expires": expires,
            "notes": row.get("notes", ""),
        })
    if not rows and not errors:
        errors.append("no inventory rows found")
    return rows, errors


def latest_inventory_entry(vault: Path) -> dict[str, Any] | None:
    manifest = vault / ".raw" / ".manifest.json"
    if not manifest.exists():
        return None
    try:
        data = json.loads(manifest.read_text(encoding="utf-8"))
    except ValueError:
        return None
    entries = [e for e in data.get("sources", []) if isinstance(e, dict) and e.get("source_type") == SOURCE_TYPE]
    return entries[-1] if entries else None


def convert(schema: dict[str, Any], domain: str, quantity: float, unit: str) -> float | None:
    factors = schema["x-units"].get(domain, {})
    factor = factors.get(unit.lower())
    return None if factor is None else quantity * factor


def compute_gaps(rows: list[dict[str, Any]], household_size: int, as_of: date, schema: dict[str, Any] | None = None) -> dict[str, Any]:
    """Roll inventory rows up against the supply tiers and the rotation schedule."""
    schema = schema or load_schema()
    water_gal = 0.0
    food_person_days = 0.0
    light_each = 0.0
    prescription_days: list[float] = []
    unquantified: list[dict[str, Any]] = []
    for row in rows:
        cat, qty, unit = row["category"], row["quantity"], row["unit"]
        if cat == "water":
            value = convert(schema, "water", qty, unit)
            if value is None:
                unquantified.append(row)
            else:
                water_gal += value
        elif cat == "food":
            value = convert(schema, "food", qty, unit)
            if value is None:
                unquantified.append(row)
            else:
                food_person_days += value
        elif cat == "medical":
            value = convert(schema, "medical", qty, unit)
            if value is None:
                unquantified.append(row)
            else:
                prescription_days.append(value)
        elif cat == "light":
            value = convert(schema, "light", qty, unit)
            if value is None:
                unquantified.append(row)
            else:
                light_each += value
    rx_days = min(prescription_days) if prescription_days else 0.0

    def line(name: str, have: float, need: float, unit: str) -> dict[str, Any]:
        gap = max(0.0, need - have)
        return {"item": name, "have": round(have, 2), "need": round(need, 2), "gap": round(gap, 2), "unit": unit, "ok": gap == 0}

    tiers: dict[str, Any] = {}
    for tier in TIERS:
        days = tier["days"]
        lines: dict[str, Any] = {}
        if "water" in tier["checks"]:
            lines["water"] = line("Drinking water (1 gal per person per day)", water_gal, 1.0 * household_size * days, "gal")
        if "food" in tier["checks"]:
            lines["food"] = line("Shelf-stable food", food_person_days, 1.0 * household_size * days, "person-days")
        if "light" in tier["checks"]:
            lines["light"] = line("Light source per person", light_each, float(household_size), "each")
        if "prescriptions" in tier["checks"]:
            lines["prescriptions"] = line("Prescription medicines (shortest supply)", rx_days, 14.0, "days")
        tiers[tier["key"]] = {
            "days": days,
            "confidence": tier["confidence"],
            "basis": tier["basis"],
            "lines": lines,
            "ok": all(v["ok"] for v in lines.values()),
        }

    expired: list[dict[str, Any]] = []
    rotate_soon: list[dict[str, Any]] = []
    horizon = as_of + timedelta(days=ROTATION_WINDOW_DAYS)
    for row in rows:
        if not row["expires"]:
            continue
        when = date.fromisoformat(row["expires"])
        if when < as_of:
            expired.append(row)
        elif when <= horizon:
            rotate_soon.append(row)
    return {
        "household_size": household_size,
        "as_of": as_of.isoformat(),
        "totals": {"water_gal": round(water_gal, 2), "food_person_days": round(food_person_days, 2), "light_each": light_each, "prescription_days_min": rx_days},
        "tiers": tiers,
        "expired": expired,
        "rotate_soon": rotate_soon,
        "unquantified": unquantified,
        "gaps_count": sum(1 for t in tiers.values() for v in t["lines"].values() if not v["ok"]),
    }


def note_frontmatter(type_: str, title: str, *, confidence: str, related: list[str], source_urls: list[str], as_of: date, status: str = "active") -> str:
    def scalar(value: object) -> str:
        return json.dumps(str(value))

    def yaml_list(name: str, values: list[str]) -> str:
        if not values:
            return f"{name}: []"
        return "\n".join([f"{name}:", *(f"  - {scalar(v)}" for v in values)])

    tags = [f"#domain/{DOMAIN_SLUG}", f"#type/{type_}", f"#confidence/{confidence}"]
    return "\n".join([
        "---",
        f"type: {scalar(type_)}",
        f"title: {scalar(title)}",
        f"domain: {scalar(DOMAIN)}",
        f"status: {scalar(status)}",
        f"created: {scalar(as_of.isoformat())}",
        f"updated: {scalar(as_of.isoformat())}",
        yaml_list("tags", tags),
        f"confidence: {scalar(confidence)}",
        yaml_list("related", related),
        yaml_list("source_urls", source_urls),
        "---",
    ])


def append_log(vault: Path, as_of: date, message: str) -> None:
    log = vault / "wiki" / "log.md"
    if log.exists():
        log.write_text(log.read_text(encoding="utf-8").rstrip() + f"\n- {as_of.isoformat()} - {message}\n", encoding="utf-8")


def write(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.rstrip() + "\n", encoding="utf-8")


def fmt(value: float) -> str:
    return f"{value:g}" if abs(value - round(value)) < 1e-9 else f"{value:.1f}"

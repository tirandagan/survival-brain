#!/usr/bin/env python3
"""Render the Supply Gap Report as a printable, sanitized HTML readiness report.

Local filesystem paths are redacted so the HTML can be shared or printed
without leaking the vault location.
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _prep_inventory import today  # noqa: E402

LOCAL_PATH = re.compile(r"(?:/Users|/home|[A-Za-z]:\\Users)[^\s\"'<>)]*")
LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")
WIKILINK = re.compile(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]")
STRONG = re.compile(r"\*\*([^*]+)\*\*")
CODE = re.compile(r"`([^`]+)`")
REPORT_REL = Path("wiki") / "reports" / "Supply Gap Report.md"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Render the Supply Gap Report as HTML.")
    parser.add_argument("--vault", required=True)
    parser.add_argument("--out", default="", help="Output HTML path (default <vault>/readiness-report.html)")
    parser.add_argument("--date", default=None)
    args = parser.parse_args(argv)
    vault = Path(args.vault).expanduser().resolve()
    report = vault / REPORT_REL
    if not report.exists():
        print("ERROR: Supply Gap Report not found; run scripts/synthesize_supply_gaps.py first", file=sys.stderr)
        return 2
    out = Path(args.out).expanduser().resolve() if args.out else vault / "readiness-report.html"
    body = markdown_to_html(report.read_text(encoding="utf-8"))
    body = body.replace(html.escape(str(vault)), "[vault]").replace(str(vault), "[vault]")
    body = LOCAL_PATH.sub("[local-path-redacted]", body)
    page = (
        "<!doctype html><html lang='en'><head><meta charset='utf-8'><title>Readiness Report</title>"
        "<style>body{font:15px/1.5 system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem;color:#1b1b1b}"
        "table{border-collapse:collapse;margin:1rem 0}td,th{border:1px solid #ccc;padding:.3rem .6rem;text-align:left}"
        "th{background:#f3f3f3}td.gap{color:#b00020;font-weight:600}blockquote{border-left:4px solid #ccc;margin:1rem 0;padding:.2rem 1rem;color:#444}"
        "footer{margin-top:2rem;font-size:.85em;color:#555}</style></head><body>"
        f"{body}<footer>Rendered {today(args.date).isoformat()} by Survival Brain. Advisory only; no medical, water-treatment or food-preservation instructions.</footer></body></html>\n"
    )
    out.write_text(page, encoding="utf-8")
    print(json.dumps({"html": out.relative_to(vault).as_posix() if out.is_relative_to(vault) else str(out)}))
    return 0


def inline(text: str) -> str:
    escaped = html.escape(text, quote=False)
    escaped = LINK.sub(lambda m: f"<a href='{html.escape(m.group(2), quote=True)}'>{m.group(1)}</a>", escaped)
    escaped = WIKILINK.sub(lambda m: f"<em>{m.group(2) or m.group(1).split('/')[-1]}</em>", escaped)
    escaped = STRONG.sub(r"<strong>\1</strong>", escaped)
    escaped = CODE.sub(r"<code>\1</code>", escaped)
    return escaped


def markdown_to_html(text: str) -> str:
    lines = text.splitlines()
    if lines and lines[0].strip() == "---":
        try:
            end = lines.index("---", 1)
            lines = lines[end + 1:]
        except ValueError:
            pass
    out: list[str] = []
    table: list[str] = []
    in_list = False

    def flush_table() -> None:
        nonlocal table
        if not table:
            return
        rows = [r for r in table if not re.fullmatch(r"\|[\s:|-]+\|", r.strip())]
        parts = ["<table>"]
        for index, row in enumerate(rows):
            cells = [c.strip() for c in row.strip().strip("|").split("|")]
            tag = "th" if index == 0 else "td"
            rendered = "".join(
                f"<{tag} class='gap'>{inline(c)}</{tag}>" if tag == "td" and c == "GAP" else f"<{tag}>{inline(c)}</{tag}>" for c in cells
            )
            parts.append(f"<tr>{rendered}</tr>")
        parts.append("</table>")
        out.append("".join(parts))
        table = []

    def close_list() -> None:
        nonlocal in_list
        if in_list:
            out.append("</ul>")
            in_list = False

    for raw in lines:
        line = raw.rstrip()
        if line.startswith("|"):
            close_list()
            table.append(line)
            continue
        flush_table()
        if not line.strip():
            close_list()
            continue
        if line.startswith("### "):
            close_list()
            out.append(f"<h3>{inline(line[4:])}</h3>")
        elif line.startswith("## "):
            close_list()
            out.append(f"<h2>{inline(line[3:])}</h2>")
        elif line.startswith("# "):
            close_list()
            out.append(f"<h1>{inline(line[2:])}</h1>")
        elif line.startswith("> "):
            close_list()
            out.append(f"<blockquote>{inline(line[2:].replace('[!warning]', '').strip())}</blockquote>")
        elif line.startswith("- "):
            if not in_list:
                out.append("<ul>")
                in_list = True
            out.append(f"<li>{inline(line[2:])}</li>")
        else:
            close_list()
            out.append(f"<p>{inline(line)}</p>")
    flush_table()
    close_list()
    return "\n".join(out)


if __name__ == "__main__":
    raise SystemExit(main())

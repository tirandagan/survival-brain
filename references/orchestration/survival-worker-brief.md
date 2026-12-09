# Survival Brain — Worker Brief (shared by all domain workers)

You are a domain worker building part of a private household **Survival & Emergency Readiness brain**
(Obsidian vault). An orchestrator (another Claude session) assigned you a set of subjects. Stay strictly
inside your scope and your owned paths.

## Where things are (all paths relative to the project root = your cwd)

- Live vault: `vaults/household/` (Obsidian). Read `vaults/household/wiki/meta/CONVENTIONS.md` and
  `vaults/household/wiki/meta/Tag Taxonomy.md` FIRST and follow them exactly.
- Library catalog (all 43k files of the offline library, one JSON per line):
  `cache/catalog/library-catalog.jsonl` — fields: rel, title, ext, bytes, tier, domain, extractable.
  Filter by `domain` to find your books. Tiers: T1 deep, T1M large medical HTML set, T2-hit triaged,
  T3 catalog-only.
- Extracted text: `cache/text/<rel>.txt` (PDF pages separated by form-feed `\f`, so page N = Nth chunk).
  Extraction is STILL RUNNING in another pane; new files keep appearing. Status lines:
  `cache/catalog/extract-manifest.jsonl` (status ok | empty-or-scanned | error | unsupported).
  If a key book isn't extracted yet, work on something else and come back. Do NOT read from
  `/mnt/d/...` yourself and NEVER write anything there (it is a synced Dropbox folder).
- Use `rg` over `cache/text/` to find passages fast.
- `cache/private/` holds the family's own inventory/plans — NOT in your scope; do not read it.

## What to produce (owned paths only)

For each subject slug assigned to you, write into `vaults/household/wiki/domains/<subject-slug>/`:

1. `<Subject> Hub.md` (type `hub`) — answer-first overview of the subject for a household, links to every
   note in the folder, and a "Best books in the library" table (title, library path, why it is useful).
2. 6–15 **guide** notes (type `guide`) — the core skills/knowledge of the subject, e.g. for water:
   "Water Disinfection Methods", "Water Storage and Rotation", "Finding Water in the Wild". Each note:
   answer-first summary; step-by-step practical content; quantities/ratios where relevant; caveats;
   "Library sources" section citing `library: <rel path> p.<page>`; "Current official guidance" section
   with URLs; "Conflicts with legacy guidance" when a book disagrees with current guidance.
3. 1–3 **checklist** notes (type `checklist`) — printable checklists for the subject.
4. Source notes for the 3–8 most valuable library books in your subjects into
   `vaults/household/wiki/sources/<subject-slug>/` (type `source`): what it covers, its date/era,
   reliability, best chapters with page refs, what is outdated.

Frontmatter (flat YAML, follow CONVENTIONS): type, title, domain (copy exactly from CONVENTIONS), status, created/updated `2026-12-09`, tags (ONLY plain subject tags, e.g. `- food`; no '#', no prefixes; allowed: water, food, medical, shelter, energy, communications, navigation, security, nbc-emp, homesteading, bushcraft, planning, military, scenarios), confidence, related (wikilinks, aim for 8+), source_urls (official URLs). No `subject:` property and no #domain/#type/#confidence tags. Titles must be unique vault-wide — prefix
ambiguous titles with the subject (e.g. "Medical – Wound Care", not "Wound Care" if another domain
might use it). Link to `[[<Subject> Hub]]`, to sibling notes, and to other subjects' hubs where
relevant (hubs are named "Water Hub", "Food Hub", "Medical Hub", etc., per the title in the scope
message) — dangling links to other workers' hubs are fine.

## Research & verification (required)

- For high-stakes subjects (medical, water, food safety/canning, radiation/NBC, electrical safety),
  every procedural claim must be checked against CURRENT official guidance (Ready.gov/FEMA, CDC, EPA,
  USDA/NCHFP, Red Cross, HHS REMM, NRC, NOAA, FCC/ARRL, OSHA, NFPA, US Army FMs). Use WebSearch/WebFetch.
- Record each official source you rely on in `references/ledger-fragments/<your-worker-name>.json`:
  a JSON array of objects:
  `{"title", "url", "publisher", "source_type": "official"|"government"|"regulator"|"standards-body"|"primary"|"practitioner",
    "retrieved": "2026-12-09", "refresh_due": "2027-03-09", "confidence": "high"|"med"|"low",
    "subjects": [...], "claims": ["short claim this source supports", ...], "notes": [wiki note titles]}`
  Only real URLs you actually fetched. No placeholders.
- Log every case where a library book disagrees with current guidance (or is outdated/dangerous/folklore)
  in `references/conflicts/<your-worker-name>.md` as a table: claim | library source (path p.) |
  current guidance (URL) | verdict (outdated / dangerous / folklore / still valid) | note link.

## Rules

- Summarize and cite; short attributed quotes only. Never paste long passages from books.
- Medical: no dosing tables or prescription-drug regimens beyond what a current official source states;
  always include "seek professional care when available". Mark wilderness/austere-medicine content as such.
- Security/defense: lawful, defensive, household-level only. No weapon manufacture, explosives,
  or offensive guidance — skip such material in the library even if present.
- Confidence: `evidence-based` only when backed by a current official source; library-only = `practitioner`;
  disputed = `contested`; myths = `folklore`.
- Do NOT edit: `wiki/index.md`, `wiki/hot.md`, `wiki/log.md`, `wiki/overview.md`, anything in `wiki/meta/`,
  `references/source-ledger.json`, `references/claim-ledger.md`, `references/adapter-manifest.json`,
  other workers' folders, or anything outside your owned paths. The orchestrator merges.
- Do not install packages, do not run git, do not start other agents.
- Do not ask the user questions; if blocked, report the blocker.

## When done (or blocked)

Write `references/orchestration/reports/<your-worker-name>.md`: notes created (count + list), books
used, official sources count, conflicts found, gaps you could not fill (e.g. book not yet extracted,
scanned PDF without text). Then reply in your session with one line: `DONE <worker-name> <n notes>`.

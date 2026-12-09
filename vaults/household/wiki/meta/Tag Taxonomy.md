---
type: "meta"
title: "Tag Taxonomy"
domain: "survival skills, emergency preparedness, disaster response, self-reliance, and household resilience"
status: "evergreen"
created: "2026-12-09"
updated: "2026-12-09"
tags:
  - meta
confidence: "practitioner"
related:
  - "[[CONVENTIONS]]"
  - "[[Start Here]]"
  - "[[Index]]"
  - "[[Overview]]"
  - "[[Hot]]"
  - "[[Log]]"
  - "[[Dashboard]]"
  - "[[Tag Taxonomy]]"
  - "[[Source Intake Workflow]]"
  - "[[Research Refresh Workflow]]"
  - "[[Claim Verification Flow]]"
  - "[[Synthesis Workflow]]"
  - "[[Reporting Workflow]]"
  - "[[Source Manifest Guide]]"
  - "[[Best Practices Kernel]]"
  - "[[Health Scorecard]]"
  - "[[Action Roadmap]]"
  - "[[Weekly Report]]"
  - "[[Approval Queue]]"
  - "[[wiki/flows/_index|Flows Hub]]"
  - "[[wiki/sources/_index|Sources Hub]]"
  - "[[wiki/concepts/_index|Concepts Hub]]"
  - "[[wiki/decisions/_index|Decisions Hub]]"
  - "[[wiki/deliverables/_index|Deliverables Hub]]"
  - "[[wiki/reports/_index|Reports Hub]]"
  - "[[wiki/questions/_index|Questions Hub]]"
  - "[[wiki/gaps/_index|Gaps Hub]]"
  - "[[wiki/experiments/_index|Experiments Hub]]"
source_urls: []
---
# Tag Taxonomy

**Simple rule:** a note's `tags:` list holds **only plain subject tags**, such as `food`, `medical` or `shelter`. They have no `#` in frontmatter and no prefixes. A note can carry several; put the primary subject first, because the graph colors a node by its first matching group.

Document type and evidence level are **properties**, not tags: `type:` and `confidence:`.

## Subject tags

| Tag | Covers | Graph color |
|---|---|---|
| `water` | Water | `#1E88E5` |
| `food` | Food & storage | `#FB8C00` |
| `medical` | Medical & first aid | `#E53935` |
| `shelter` | Shelter & construction | `#8D6E63` |
| `energy` | Energy & electrical | `#FDD835` |
| `communications` | Communications | `#8E24AA` |
| `navigation` | Navigation & maps | `#00ACC1` |
| `security` | Security & defense | `#546E7A` |
| `nbc-emp` | Nuclear / bio / chem / EMP | `#C6FF00` |
| `homesteading` | Homesteading & farming | `#43A047` |
| `bushcraft` | Bushcraft & wilderness | `#1B5E20` |
| `planning` | Planning & checklists | `#EC407A` |
| `military` | Military manuals | `#827717` |
| `scenarios` | Scenario playbooks | `#5C6BC0` |
| `household` | Household (private) | `#F5F5F5` |
| `library` | Library catalog & reference | `#78909C` |
| `meta` | Brain system notes (hubs, rules, flows) | `#9E9E9E` |

Search a subject with `tag:#food` in Obsidian search or the graph filter.

## Type property

`type:` is one of `hot`, `index`, `overview`, `log`, `meta`, `hub`, `library`, `source`, `concept`, `guide`, `checklist`, `playbook`, `deliverable`, `report`, `decision`, `question`, `gap`, `experiment`, `flow`, `entity`, `account`, `platform`, plus the scaffold types (concept, entity, account, platform).

## Confidence property

`confidence:` is one of `evidence-based`, `practitioner`, `contested` or `folklore`. Source-ledger confidence maps high → evidence-based, med → practitioner, low → contested.

## Graph coloring

- `python scripts/graph_colors.py --vault vaults --mode subject` (default): colors by subject tag, with type as fallback.
- `--mode type`: colors by the `type:` property via `[type:guide]` queries.
- `--mode confidence`: colors by the `confidence:` property.

If the vault is open in Obsidian, run **Reload app without saving** afterwards.

## Keeping tags clean

`python scripts/normalize_tags.py --vault vaults/household` converts any old-style tags (`#domain/…`, `#type/…`, `#confidence/…`, `#subject/…`) and `subject:` properties to this scheme. It is idempotent; run it after generators or agents write notes.

## Related

- [[CONVENTIONS]]
- [[Dashboard]]
- [[Index]]
- [[Start Here]]

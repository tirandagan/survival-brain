# Survival Brain Operator Kit

## Five-Minute Path

```bash
python -m pip install -e .
survival-brain demo
survival-brain lint --vault examples/sample-vault
survival-brain report --vault examples/sample-vault --html-only
```

Open `examples/sample-vault/` in Obsidian and read:

1. `CODEX.md`
2. `wiki/hot.md`
3. `wiki/index.md`
4. `wiki/meta/dashboard.md`

## Obsidian Keyboard Shortcuts

Every shipped vault includes `.obsidian/hotkeys.json` with these shortcuts:

| Keys | Action |
| --- | --- |
| Alt+G | Graph view |
| Alt+L | Local graph for the current note |
| Alt+F | Search the vault |
| Alt+Q | Quick switcher (open a note by name) |
| Alt+P | Command palette |
| Alt+B | Backlinks |
| Alt+K | Outgoing links |
| Alt+O | Outline |
| Alt+T | Tags |
| Alt+E | File explorer |
| Alt+R | Reveal current file in explorer |
| Alt+M | Bookmarks |
| Alt+C | New canvas |
| Alt+D | Today's daily note |
| Alt+V | Toggle reading / editing view |
| Alt+[ / Alt+] | Toggle left / right sidebar |
| Alt+Left / Alt+Right | Navigate back / forward |

Change them in Obsidian under Settings > Hotkeys. A shortcut does nothing if
its core plugin is turned off in Settings > Core plugins.

## Client Vault

```bash
survival-brain new acme --client-name "Acme Co" --owner "Tiran Dagan" --out-dir ~/survival-brain-vaults
survival-brain ingest --vault ~/survival-brain-vaults/acme --file tests/fixtures/sample-source.md
survival-brain synthesize --vault ~/survival-brain-vaults/acme
survival-brain report --vault ~/survival-brain-vaults/acme --html-only
```

## Research Rule

Refresh current official or primary sources before turning this scaffold into a
domain-specific release. If the sources are not refreshed, keep the product in
generic scaffold status.

Research evidence must be written into `references/source-ledger.json` with
source URL, source type, retrieved date, refresh due date, confidence, and claim
coverage. Markdown research notes alone do not satisfy market-ready release.

## Adapter Rule

Domain-adapted status requires `references/adapter-manifest.json` to name real
schemas, importer paths, synthesis modules, report renderers, fixtures, and
tests. Generic scaffold scripts are intentionally capped below market-ready.

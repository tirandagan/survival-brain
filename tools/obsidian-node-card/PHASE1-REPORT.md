# Node Card — Phase 1 report (feasibility spike and scaffold)

Date: 2026-12-09. Phase 1 is complete. Phase 2 continued straight afterwards; see `PHASE2-REPORT.md`. Everything
below describes the **Phase 1 state**.

## What was built

`tools/obsidian-node-card/` uses the standard sample-plugin layout:

| File | Purpose |
|---|---|
| `manifest.json` | id `node-card`, `minAppVersion` 1.5.7 (the newest public API used is `getFrontMatterInfo`/`getFileByPath`, @since 1.5.7) |
| `package.json` | devDependencies only: `obsidian` 1.16.0, `typescript` 5.9.3, `esbuild` 0.25.12, `@types/node`, `monkey-around` 3.0.0 (bundled into main.js) |
| `tsconfig.json`, `esbuild.config.mjs` | sample-plugin build. Node built-ins come from `node:module`, so there is no `builtin-modules` dependency. |
| `scripts/install-to-vault.mjs` | copies `main.js`, `manifest.json` and `styles.css` to `vaults/.obsidian/plugins/node-card/`, and nothing else |
| `src/main.ts` | plugin and interception core (`handleGraphNodeClick`, `fallbackShouldIntercept`, `openCard`, `openNoteForReal`) |
| `src/graph.ts` | graph and local graph adapter (wraps `view.renderer.onNodeClick`) |
| `src/intercept.ts` | pointer tracker, plus the generic `openFile`/`openLinkText` fallback patches |
| `src/card.ts` | minimal card modal |
| `src/settings.ts` | settings and settings tab |
| `src/internals.ts` | typed shapes of the **undocumented** internals, all optional |
| `test/` | Node harness: a mock `obsidian` module and a fake DOM; it loads the real built `main.js` |
| `RESEARCH.md` | how each view opens files, the chosen hook, and which parts are undocumented |

### Phase 1 behaviour

- A plain click on a note node in **Graph view** or **local graph** opens a modal card. The note is rendered with
  `MarkdownRenderer.render`, without its frontmatter. The card has an **Open note** button (new tab) and closes on
  **Esc** or a backdrop click (native Modal behaviour). Internal links inside the card open that note's card.
- **Ctrl/Cmd-click** (configurable: Ctrl/Cmd, Alt or Shift) runs the native handler, so the note opens normally.
- Tag nodes, unresolved nodes and non-Markdown nodes keep their native behaviour.
- Settings: a master toggle, the escape modifier, and a view-type list with a toggle for each type plus add and
  remove. The defaults are `graph`, `localgraph`, `canvas`, `excalibrain` and `juggl`. There is also a command,
  "Toggle opening node cards".
- The generic fallback was already in place in Phase 1. It intercepts `openFile`/`openLinkText` only right after a
  click inside a listed view type, so third-party graph views are covered too. Canvas label handling came in Phase 2.

## What was verified (and what was not)

**Verified:**

1. `npm run build` passes: `tsc -noEmit` with no type errors, and esbuild produced `main.js` (9.2 KB).
2. `node test/interception.test.cjs` gave **22 passed, 0 failed**. The harness loads the real built `main.js` against a
   mock `obsidian` module. It checks that:
   - the graph and local graph renderers are wrapped;
   - a plain click opens the card and not the note, and the card renders the note body without frontmatter;
   - Ctrl-click runs the native handler and the fallback does not intercept that click a second time;
   - tag, non-Markdown and unresolved nodes pass through;
   - the fallback intercepts after a click in `excalibrain` only, not after a keypress (the Quick Switcher case), not
     for a click in a Markdown editor, not with the escape modifier, and not when that view type is disabled;
   - the master switch works;
   - unload restores the graph handler and both prototype methods, removes every window listener and closes the card.
3. `install-to-vault` produced a copy identical to the build (matching sha256).

**Untested:** I cannot click inside Obsidian. The real PIXI graph event path, real Modal and Markdown rendering, and the
undocumented property names were checked against the **1.15.1 app source** (see `RESEARCH.md`), not exercised live.
The mock harness proves the plugin's own logic, not Obsidian's behaviour.

## How to enable

1. In Obsidian, open the vault rooted at `…/survival-brain/vaults`.
2. Go to Settings → Community plugins, turn on community plugins if needed, then enable **Node Card**. I did not edit
   `community-plugins.json`.
3. If the plugin is not listed, use "Reload plugins" in that panel, or restart Obsidian.

> ⚠ **Vault-root finding:** `~/.config/obsidian/obsidian.json` lists three vaults. The one currently marked
> `open: true` is the **repo root** `…/survival-brain`, which has its own `.obsidian/` and plugins `folders2graph`,
> `orrery` and `vault-orrery`. It is **not** `…/survival-brain/vaults`. As the brief requires, the plugin was
> installed only into `vaults/.obsidian/plugins/node-card/`. If you actually browse the vault through the repo-root
> vault, the plugin will not appear there. Running `npm run install-vault` with the target changed to
> `<repo>/.obsidian/plugins/node-card` would fix that, but that is outside this brief's allowed paths, so I did not do it.

## Options and constraints that affect the design

- **Metadata for the card header** (`metadataCache.getFileCache(file).frontmatter`, all present in this vault): `title`,
  `type` (guide, concept, checklist, library, hub, …), `confidence` (practitioner 206, evidence-based 157,
  contested 16, folklore 0 notes today), `status`, `created`, `updated`, `tags` (plain subject tags such as
  `communications`), `related` (wikilinks) and `source_urls`. The body contains `library: <path> p.<n>` citations.
- **Node colour:** the graph engine computes colours internally, so the plugin re-derives them. It reads
  `.obsidian/graph.json` `colorGroups`. That file has 17 `tag:#…` groups and 12 `[type:…]` groups, so a note with no
  subject tag can still fall back to its type colour.
- **Graph node data:** the graph node gives only `id` (the path) and `type`. Everything else comes from the metadata cache.
- **Large notes:** the biggest notes are about 500 lines (the library index pages). A single
  `MarkdownRenderer.render` call on a note that size can block the main thread for a noticeable time. Phase 2 renders
  in chunks split at headings and yields between chunks.
- **Escape modifier:** Ctrl/Cmd keeps the native "open in new tab". With Alt or Shift, the native handler opens in the
  current leaf, which is the graph's own native behaviour for a plain click.
- **Fragility:** the hooks on `renderer.onNodeClick` and on the canvas internals are undocumented and can break on an
  Obsidian update. Every hook fails open, so notes still open normally if a hook breaks. The fallback also catches
  the graph's own `openLinkText` if the renderer hook disappears.
- **Third-party views** that call `getLeaf('tab')` before `openFile` leave an empty tab behind when their open is
  intercepted. This is documented, not auto-closed.

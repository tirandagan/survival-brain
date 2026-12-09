# Node Card (Obsidian plugin)

Clicking a note node in a **visualization** opens a HUD-style card of that note instead of opening the note.
Visualizations here are Graph view, local graph, Canvas, and any third-party graph view you add.
The card renders the note with Obsidian's own Markdown renderer, so callouts, tables, embeds and links work. It also
shows the note's metadata, links and sources. Clicks in the file explorer and in editors are unchanged.

Plugin id: `node-card`. Desktop. Not marked desktop-only, but untested on mobile. No network calls and no telemetry. It only reads the vault and
`.obsidian/graph.json`.

## Install / enable

```bash
cd tools/obsidian-node-card
npm install
npm run build          # type-check, then bundle into main.js
npm test               # Node harness and palette/citation checks over the real vault notes
npm run install-vault  # copies main.js, manifest.json, styles.css → vaults/.obsidian/plugins/node-card/
```

Then, in Obsidian: **Settings → Community plugins → Node Card → enable**. Use "Reload plugins" if it is not listed.
The install script never touches `community-plugins.json`.

## Usage

| Where | Action | Result |
|---|---|---|
| Graph view / local graph | click a note node | card opens |
| Canvas | click (or double-click) a **file node's title label** | card opens |
| Canvas | right-click a file node → **Open node card** | card opens |
| Canvas | click/drag/double-click the node **body** | unchanged: select, move, edit |
| Any listed view | **Ctrl/Cmd-click** (configurable) | note opens the normal way |
| Graph | tag nodes, unresolved nodes, attachments | unchanged |
| Command palette | "Node Card: Open card for the active note" | card for the current note |
| Command palette | "Node Card: Toggle opening node cards" | master switch |

**Inside the card:**

- Internal links and link chips open **that note's card**. Ctrl/Cmd-click opens the note itself instead.
  An unresolved link creates and opens the note the normal way.
- Back and forward buttons (also **Alt+←** and **Alt+→**) step through the cards visited in this session.
- **Open note** opens the note in a new tab.
- **Reveal in graph** centres and highlights the node in the graph the card came from, or in the global graph,
  which it opens if needed.
- **Esc** or a click on the dimmed backdrop closes the card.

**Card contents:**

- The title (frontmatter `title`, else the file name).
- Subject tag chips in their graph colours.
- A `type` badge and a `confidence` badge. Evidence-based is green, practitioner blue, contested amber and folklore red.
- The `updated` date.
- The rendered note, without its frontmatter.
- Outgoing links and backlinks as colour-tinted chips.
- A sources strip with `source_urls` (shown by domain) and `library: <path> p.<n>` citations from the body.

The card's glow colour is the note's subject colour from `.obsidian/graph.json` → `colorGroups`. The plugin uses the
first frontmatter tag that has a `tag:#…` group, then a `[type:…]` group, and falls back to cyan.

## Settings

- **Open node cards**: the master switch.
- **Open the note instead with**: the escape modifier, Ctrl/Cmd (default), Alt or Shift.
- **Views**: one toggle per view type, with add and remove. Defaults: `graph`, `localgraph`, `canvas`,
  `excalibrain`, `juggl`.

### Adding a third-party graph view

Install the plugin, then find its view type id. Open its view and run this in the developer console:
`app.workspace.activeLeaf.view.getViewType()`. Add that id under **Settings → Node Card → Views → Add view type**.

Views other than graph, local graph and canvas are handled by the **generic fallback**. A note open
(`WorkspaceLeaf.openFile` / `Workspace.openLinkText`) is replaced by the card only when:

- it happens within about 1.5 s of a mouse or touch event inside a leaf of that view type;
- no key was pressed in between;
- the escape modifier was not held.

Keyboard-driven opens, such as the Quick Switcher or commands, are never intercepted.

## How it hooks Obsidian, and what can break

Details are in [`RESEARCH.md`](RESEARCH.md). In short:

| Hook | Status |
|---|---|
| Graph and local graph: wraps the instance property `view.renderer.onNodeClick` | **undocumented internal** |
| Reveal in graph: `renderer.nodeLookup`, `setPan`, `setScale`, `scale`, `highlightNode` | **undocumented internal** |
| Canvas: `view.canvas.nodes`, `node.labelEl`, `.canvas-node-label`, the `canvas:node-menu` event | **undocumented internal** |
| Fallback: patches `WorkspaceLeaf.prototype.openFile` and `Workspace.prototype.openLinkText` with `monkey-around` | public methods, unofficial patching |
| Rendering: `MarkdownRenderer.render`, `getFrontMatterInfo`, `metadataCache.resolvedLinks`, `parseFrontMatterTags` | public API |

**Known fragility with Obsidian updates.** The undocumented members above were verified against Obsidian **1.15.1**.
Every hook **fails open**: if an internal is renamed, the click falls through to Obsidian's normal behaviour (the note
opens) instead of breaking. If the graph hook breaks, the generic fallback still catches the graph's own
`openLinkText`. If the reveal internals are missing, the button is hidden or shows a notice. On unload every patch is
removed, the original graph handlers are restored, and the card closes.

**Known limitations:**

- On Canvas, only the title label opens the card, because clicks on the node body are used for selecting and editing.
  If the canvas "card label" option is set to *never*, use the context-menu item.
- A third-party view that opens a new tab *before* opening the file leaves that empty tab behind when its open is
  intercepted.
- Each rendered chunk of a long note is its own Markdown context. A footnote or link-reference definition that is more
  than about 120 lines away from where it is used may not resolve. Long tables are split between rows and their
  repeated header is hidden.

## Files

```
src/main.ts       plugin, interception core, palette
src/graph.ts      graph/local graph hook and Reveal
src/canvas.ts     canvas label hook and context-menu item
src/intercept.ts  pointer tracker and generic openFile/openLinkText fallback
src/card.ts       the card (Modal): header, chunked body, links, sources, history
src/pure.ts       obsidian-free helpers: palette, citations, chunking (tested over the real vault)
src/settings.ts   settings and tab
src/internals.ts  typed shapes of the undocumented internals
styles.css        HUD styles
test/             Node harness (mock obsidian module and fake DOM) and vault checks
```

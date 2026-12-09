# Node Card — interception research (Phase 1)

Date: 2026-12-09. Researched against:

- **Obsidian app 1.15.1**: the running install's own bundle, `~/.config/obsidian/obsidian-1.15.1.asar`.
  I extracted `app.js` read-only into a scratch folder and read the minified source.
- **`obsidian` typings 1.16.0** from npm (`node_modules/obsidian/obsidian.d.ts`, `canvas.d.ts`).
- **Context7** `/obsidianmd/obsidian-api` for `MarkdownRenderer.render`.

Minified identifiers such as `fI`, `vf` and `X` are given only to locate the code. They change between
builds. The plugin never depends on them. It uses only **property names** (`renderer`, `onNodeClick`,
`nodeLookup`, …), which have been stable for a long time but are still **undocumented**.

Legend: **[public]** means in `obsidian.d.ts`. **[UNDOCUMENTED]** means an internal that was read from the app bundle and can
break on any Obsidian update.

---

## 1. Core Graph view (`graph`) and local graph (`localgraph`)

### How a node click opens a file (1.15.1)

```
GraphView (type "graph")        constructor: this.renderer = new GraphRenderer(contentEl,…)
                                             this.dataEngine = new GraphEngine(app, this, renderer)
LocalGraphView ("localgraph")   constructor: this.renderer = new GraphRenderer(…)
                                             this.engine     = new GraphEngine(app, this, renderer)   ← note: "engine", not "dataEngine"

GraphEngine constructor:  renderer.onNodeClick = this.onNodeClick.bind(this)      ← instance property, bound once
                          renderer.onNodeRightClick / onNodeHover / onNodeUnhover likewise

GraphRenderer (PIXI) on stage "pointerup":
   if (this.onNodeClick && ((MouseEvent && (button 0 || button 1) && !dragged) || TouchEvent))
       this.onNodeClick(evt, node.id, node.type)

GraphEngine.onNodeClick(evt, id, type):
   if (type === "tag")  → open global search "tag:" + id; return
   app.workspace.openLinkText(id, "", Keymap.isModEvent(evt))       [public API call]
```

- For files that exist, `id` is the **vault path** (for example `household/wiki/…/Note.md`). `type` is `""` for normal
  nodes, `"tag"` for tag nodes, `"unresolved"` for links to missing notes, and similar values for attachments.
- `Keymap.isModEvent(evt)` makes Ctrl/Cmd-click open the note in a new tab. That is already the native escape hatch.

### Least invasive hook (chosen)

Wrap the **instance property** `view.renderer.onNodeClick` of every `graph` and `localgraph` leaf **[UNDOCUMENTED]**.

- Patching the GraphEngine prototype would **not** work. The handler is `bind`-ed when the view is constructed, so a
  graph tab that is already open (this vault restores one from `workspace.json`) would keep the old function.
- The renderer reads `this.onNodeClick` each time it fires, so replacing the property affects existing views at once.
- Wrapping happens on `onLayoutReady`, on `layout-change`, and just in time on a capture-phase `pointerdown` inside
  a graph leaf. That last case covers deferred leaves that are only materialised when first shown. Wrapped renderers
  are tracked in a `WeakSet`. On unload the original function is restored.
- The wrapper passes through to the original handler for `tag` nodes, unresolved nodes, missing files, the escape
  modifier, and **any thrown error** (fail open). A broken internal therefore never stops notes from opening.
- Alternative considered: a capture-phase listener on the graph `<canvas>` plus `renderer.highlightNode` (the hovered
  node). It would have to re-implement drag detection, and touch has no hover, so it was rejected.

### "Reveal in graph" (Phase 2)

GraphRenderer has `nodeLookup[id] → node {x,y}`, `scale`, `targetScale`, `panX/panY`, `setPan(x,y)`, `width/height`
(CSS px), `highlightNode` and `changed()` **[UNDOCUMENTED]**. From the renderer the screen position is
`node.x * scale + panX` in device pixels. To centre a node:
`setPan(width/2*dpr - x*scale, height/2*dpr - y*scale)`, set `targetScale = scale` so a running zoom animation does not
fight the pan, set `highlightNode = node`, then call `changed()`. This is feasible but fragile. The button is shown only
when these members exist.

## 2. Canvas (`canvas`)

File nodes (class with `openInLeaf`) **[UNDOCUMENTED]**:

```
updateNodeLabel(): labelEl = nodeEl.createDiv("canvas-node-label")
   labelEl click    → onLabelClick(e):    let t = Keymap.isModEvent(e); t && this.openInLeaf(t)   // only Mod-click opens (new tab)
   labelEl dblclick → onLabelDblClick(e): this.openInLeaf(false)                                    // replaces the canvas tab!
openInLeaf(paneType): file ? workspace.getLeaf(paneType).openFile(file, {eState:{subpath}})
                           : workspace.getLeaf(paneType).openLinkText(filePath+subpath, canvasPath)
```

- A plain single click on the label does **nothing** natively. Clicks on the node **body** select it, drag it, or
  (with a double-click) start editing. Those must stay untouched.
- The label exists only while the canvas option `cardLabelVisibility !== "never"`.
- Nodes live in `view.canvas.nodes` (a `Map`). Each file node has `file: TFile`, `nodeEl` and `labelEl`.
- The canvas fires `workspace.trigger("canvas:node-menu", menu, node)` when a node's context menu opens
  **[UNDOCUMENTED event]**. A plugin can add an "Open node card" item there.
- Links clicked **inside** an embedded Markdown file node go through `openLinkText` / `openFile` from the canvas leaf,
  so the generic fallback (section 3) catches them.

**Chosen hook:** a capture-phase `click`/`dblclick` listener on the canvas leaf for `.canvas-node-label` of a file
node. It maps the label to its node through `canvas.nodes`. A plain click that did not move opens the card. A
double-click opens the card and is stopped before `openInLeaf` runs. The escape modifier passes through to the native
behaviour (a new tab). The node body is never intercepted, so selecting, dragging and editing keep working. There is
also an "Open node card" item in the canvas node context menu. No canvas prototype is patched.

## 3. Generic fallback (third-party graph views and anything missed)

Patch **`WorkspaceLeaf.prototype.openFile`** [public method] and **`Workspace.prototype.openLinkText`** [public method]
with `monkey-around`. The fallback intercepts only when all of the following hold:

1. Interception is enabled.
2. A **user pointer event** (`pointerdown`/`click`/`dblclick`, tracked in the capture phase on every window, popouts
   included) happened in the last ~1.5 s.
3. That event's target is inside a leaf (`target.closest(".workspace-leaf")`, matched against `iterateAllLeaves`)
   whose **view type is in the configurable list**.
4. The escape modifier was not held.
5. The re-entrancy/bypass flag is not set. The plugin's own "Open note" and the pass-through paths set it.

The pointer record is cleared on any `keydown`. Keyboard-driven opens therefore never qualify: with the graph focused,
Ctrl+O and Enter in the Quick Switcher, or commands, are not intercepted.

The source leaf comes from the **event target**, not from the active leaf, because third-party views such as
ExcaliBrain open notes in an *adjacent* leaf.

`openLinkText` passes through when the link does not resolve to an existing file, so creating a note for an
unresolved link stays native.

**Known limitation:** if a third-party view calls `getLeaf('tab'|true)` before `openFile`, the new empty tab already
exists when the plugin intercepts. The plugin leaves it alone (documented, not auto-closed).

## 4. Rendering the note

- `MarkdownRenderer.render(app, markdown, el, sourcePath, component)` [public, 1.5.7+ static `render`]. Each render
  gets its **own `Component`**: it is loaded before rendering and unloaded on navigation or close, so embeds and post-processors are cleaned up.
- Frontmatter is stripped with `getFrontMatterInfo(content).contentStart` [public 1.5.7].
- Internal links in statically rendered Markdown are **not** clickable by themselves. Only a `MarkdownPreviewView`
  wires them up. The card therefore delegates clicks on `a.internal-link`, reads `data-href`, and resolves it with
  `metadataCache.getFirstLinkpathDest(getLinkpath(href), sourcePath)`.
- Metadata for the header: `metadataCache.getFileCache(file).frontmatter` [public]. In this vault it holds `type`,
  `title`, `confidence`, `updated`, `created`, `status`, `tags`, `related`, `source_urls`. Tags come from
  `parseFrontMatterTags` [public] and are returned with a leading `#`.
- Links: `metadataCache.resolvedLinks` [public] gives outgoing links (`resolvedLinks[path]`) and backlinks (a scan of
  every source; 382 notes is trivial). `unresolvedLinks` gives the dangling targets.
- Palette: `.obsidian/graph.json` → `colorGroups[{query, color:{rgb}}]`, read through
  `vault.adapter.read(vault.configDir + "/graph.json")` [public].

## 5. Risks and fragility summary

| Hook | API status | Breaks if… | Failure mode |
|---|---|---|---|
| `view.renderer.onNodeClick` wrap | UNDOCUMENTED | renderer/property renamed | no card from the graph. The fallback still catches the `openLinkText` from the graph. |
| `view.engine` / `view.dataEngine` | not used | n/a | n/a |
| Graph reveal (`nodeLookup`, `setPan`, `scale`) | UNDOCUMENTED | renamed or reworked | button hidden |
| Canvas `canvas.nodes`, `labelEl`, `.canvas-node-label` | UNDOCUMENTED | renamed | label click falls back to native. The fallback still catches the double-click `openFile`. |
| `canvas:node-menu` event | UNDOCUMENTED | renamed | no menu item |
| `WorkspaceLeaf.openFile`, `Workspace.openLinkText` patch | public methods, patching is unofficial | signature change | wrapper fails open and calls the original |
| `.theme-dark` scoping of CSS variables | app CSS detail | variables moved to `body.theme-dark` | the card's own HUD variables still apply |

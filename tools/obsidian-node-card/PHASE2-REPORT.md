# Node Card — Phase 2 report

Date: 2026-12-09. Version 0.2.0, installed to `vaults/.obsidian/plugins/node-card/` (`main.js`, `manifest.json`,
`styles.css`; each is byte-identical to the build). `community-plugins.json` and every other `.obsidian` file were
left untouched. `PHASE2-SPEC.md` was implemented in full, and **Reveal in graph is included**. The undocumented-internals caveats are listed below.

## Spec coverage

| Spec item | Status |
|---|---|
| Graph view and local graph open the card | ✅ wraps `renderer.onNodeClick` per view, fails open |
| Canvas: file node title/open affordance opens the card; editing, dragging and selecting keep working | ✅ label click and label double-click open the card; context-menu item "Open node card". The node **body** is deliberately not intercepted (see "Design choices"). |
| Third-party graphs via a settings list and an `openFile`/`openLinkText` fallback | ✅ defaults `graph`, `localgraph`, `canvas`, `excalibrain`, `juggl`; add and remove in settings; documented in the README |
| Escape hatch: Ctrl/Cmd-click (configurable) and a toggle per view type | ✅ Ctrl/Cmd, Alt or Shift; per-view toggles plus a master switch and a command |
| HUD glass panel: blur, glow border in the note's subject colour (graph.json `tag:#…`, cyan fallback) | ✅ also falls back to `[type:…]` groups before cyan. Over the 382 real notes: 376 tag colour, 2 type colour, 4 cyan (CODEX, README, template, shipping-rules). |
| Corner brackets, grid/scan-line texture, monospace metadata, sans-serif body | ✅ CSS only |
| 180 ms scale-and-fade open/close; respects `prefers-reduced-motion` | ✅ the close is delayed for the animation, skipped under reduced motion and on unload |
| Dark and light themes | ✅ the card is forced dark: `.theme-dark` plus its own variables and `color-scheme: dark`. The backdrop is tuned for the light theme. |
| Markdown typography (headings, tables, callouts, code, lists) | ✅ 76ch measure, 15 px/1.68, styled tables, code, quotes and callouts. A duplicate leading `# Title` is hidden. |
| Centered card, ~860 px wide, 80vh tall; scrolling body; fixed header and footer; Esc or backdrop closes | ✅ a full-width sheet below 640 px |
| Header: title, tag chips in graph colours, `type`, `confidence` (green, blue, amber, red), `updated` | ✅ |
| Body via `MarkdownRenderer.render` without frontmatter; internal links open that note's card | ✅ |
| Links panel: backlinks and outgoing chips tinted by each note's colour; a click opens its card | ✅ unresolved targets are shown as dashed ghost chips. Lists over 40 get "+N more". |
| Sources strip: `source_urls` as domain chips, plus `library: <path> p.<n>` chips | ✅ |
| Back/Forward history, Open note (new tab), Reveal in graph | ✅ Alt+←/→ also navigates |
| No console errors; clean unload | ✅ in the harness: every patch removed, graph handlers restored, every window listener removed, card closed |
| Large note (500+ lines) must not freeze the UI | ✅ chunked rendering (see below) |
| README and this report | ✅ |

## What was verified

All of these were run and passed:

```
npm run build   → tsc --noEmit clean, esbuild main.js 24 KB (production, minified)
npm test        → test/pure-vault.test.cjs   all checks passed (8)
                  test/interception.test.cjs 22 passed, 0 failed
                  test/phase2.test.cjs       35 + 3 review checks passed ("38 passed, 0 failed")
install-vault   → 3 files copied; cmp identical
```

- **Real-vault checks** (`pure-vault.test.cjs`, over all 382 notes and the vault's own `graph.json`):
  - Palette: 17 tag colours and 22 type colours parsed.
  - Accent colour sources: 376 tag, 2 type, 4 fallback.
  - Confidence: 206 practitioner, 157 evidence-based, 16 contested, 3 without a value.
  - 814 `source_urls`; 229 paged library citations in 86 notes, including the en-dash `p.9–10` form.
  - Chunking re-joins to the exact body for every note.
  - The largest note (486 body lines, one big table) splits into 5 chunks, none over 121 lines.
- **Harness** (`phase2.test.cjs`): loads the real built `main.js` against a mock `obsidian` module and a fake DOM. It covers:
  - Canvas: label click and double-click open the card; body clicks, drags, Ctrl-click, attachments and the disabled toggle are left alone; the menu item works.
  - Header, badges, date, tag colours and accent; source domains and the library chip; link chips and their colours.
  - Chip navigation, back and forward, body internal links, and unresolved links opening natively.
  - Progressive rendering of a 520-line note (5 chunks, yielding between them).
  - Reveal maths: `x·scale + panX = width/2`, zoom to ≥ 0.9 and highlight.
  - The command, and clean unload.

- **Review fixes** (covered by the 3 extra checks):
  - Link clicks in the card body are now handled in the **capture phase**. The renderer attaches its own click handler
    to links (seen in the 1.15.1 source: `onClickEvent` → `openLinkText`), and that handler would otherwise also open the
    note behind the card.
  - A node click during the ~160 ms close animation now opens a fresh card instead of being lost.
  - Same-note heading links (`[[#Heading]]`) scroll inside the card. The vault has no heading links today.
- **`minAppVersion` raised to 1.7.2** because Reveal uses `workspace.revealLeaf` (public, @since 1.7.2). Your installed
  app is 1.15.1.
- **Icon names used** (`arrow-left`, `arrow-right`, `x`, `locate-fixed`, `file-symlink`, `panel-top-open`): each
  appears in the 1.15.1 bundle, so `setIcon` should not render empty buttons.

## What is untested (honestly)

I cannot click inside Obsidian, so none of the following has been seen working in the real app:

- **Visual result**: the HUD look, blur, glow, typography, light-theme behaviour and the animations. The CSS was
  checked against the 1.15.1 `app.css`: no stock modal rule overrides the card's size, padding or animation. It has
  never been rendered.
- **The real event paths**: the PIXI graph `pointerup` → `onNodeClick`, the canvas label listeners, the
  `canvas:node-menu` event, and Modal backdrop and Esc handling. These were derived from the 1.15.1 app source
  (`RESEARCH.md`) and simulated in the harness.
- **Reveal in graph**: the pan maths matches the renderer's own mouse-to-world conversion
  (`(cssX·dpr − panX)/scale`), but the force simulation or zoom animation may still nudge the view after the pan. The zoom
  target of 0.9 was chosen so labels appear (labels fade in above roughly 0.5). Your saved graph scale is 0.026, so reveal
  zooms in a lot. Adjust `centreOn` in `src/graph.ts` if that is too strong.
- **Third-party views** (ExcaliBrain, Juggl): not installed, so the generic fallback was only exercised against a fake
  `excalibrain` leaf.
- **Performance**: progressive rendering was shown to yield between chunks; it has not been timed in Obsidian.
- **Mobile**: `isDesktopOnly` is false and there is a small-screen layout, but it has not been run on a phone or tablet.
- **Popout windows**: listeners attach to popouts via `window-open`, but the card's reduced-motion and `window.open`
  calls use the main window object.

### Suggested first manual test (2 minutes)

1. Enable the plugin and open Graph view.
2. Click a node: the card should open. Ctrl-click a node: the note should open in a new tab.
3. In the card: click a link chip, then Back, then Reveal in graph.
4. Open `household/wiki/canvases/main.canvas`. Click a file node's title label: the card should open. Click and drag
   the node body: it should move as normal.
5. Open the developer console (Ctrl+Shift+I) and confirm there are no `[node-card]` errors.

## Design choices that need your eye

- **Canvas "click a file node"**: only the **title label** (single or double click) and the context menu open the card.
  Intercepting clicks on the node body would break selecting, dragging and editing, which the spec requires to keep working.
- **Escape modifier on Canvas**: Ctrl/Cmd-click on the label opens the note in a new tab, which is native. A double-click with
  the modifier opens it in place, which is also native.
- **Unresolved links** inside the card create and open the note natively in a new tab, then close the card.
  Unresolved graph nodes also keep their native behaviour.
- **Light theme**: the card stays dark and only the backdrop changes. Making it theme-adaptive would need a second palette.

## Constraints honoured

- Files written only in `tools/obsidian-node-card/` and `vaults/.obsidian/plugins/node-card/`.
- npm devDependencies only: `obsidian`, `typescript`, `esbuild`, `@types/node`, `monkey-around` (bundled).
- No git, no agents, no network at runtime.

> ⚠ **Carried over from Phase 1:** `~/.config/obsidian/obsidian.json` shows the vault currently marked open is the
> **repo root** (`…/survival-brain`, with its own `.obsidian/`), not `…/survival-brain/vaults` where the brief says
> to install. If the Node Card plugin is not listed in Community plugins, that is why. Open the `vaults` folder as the
> vault, or copy the three files into the repo-root vault's `.obsidian/plugins/node-card/`. That path is outside this
> brief's scope, so I did not do it.

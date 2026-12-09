# Brief: Obsidian "Node Card" plugin — Phase 1 (feasibility spike + scaffold)

You are building an Obsidian community-style plugin for the user's vault. **Phase 1 only**: work out the technical
approach and scaffold a working minimal plugin. The orchestrator is collecting the user's design choices; phase 2
(visual design and polish) will arrive as a follow-up prompt. Do not over-invest in styling yet.

## Goal (final product)

When the user clicks a node in a *visualization* view (core Graph view, local graph, Canvas, and possibly
third-party graph plugins), do NOT open the Markdown note. Instead, open an overlay **card** that renders that note's
content (Obsidian's own MarkdownRenderer, so callouts, links, tables and embeds work), styled as a high-tech,
sophisticated panel. From the card: open the note for real, follow links (open the linked note's card), and close it
(Esc or click outside). Normal clicks in the file explorer and in editors must stay unchanged.

## Phase 1 tasks

1. **Research the interception mechanism** for each view, using the current Obsidian API (`obsidian` npm typings,
   official docs, and established plugins as reference: e.g. how "Hover Editor" or "Graph Link Types" hook the
   graph). Determine and record for each view:
   - Core Graph view and local graph (type `graph` / `localgraph`): how a node click opens a file (graph renderer
     `onNodeClick`, `workspace.openLinkText`, or the leaf `openFile` path); the least invasive hook (e.g. a
     monkey-patch via `around` from `monkey-around`, or a capture-phase listener on the graph canvas plus the
     renderer's hovered node). Note fragility with Obsidian updates.
   - Canvas (type `canvas`): clicking a file node vs. its "open" button.
   - Generic fallback: patch `WorkspaceLeaf.openFile` / `Workspace.openLinkText` and only intercept when the
     *source* view is a visualization type (graph/localgraph/canvas or a configurable list of view types).
   Write findings to `tools/obsidian-node-card/RESEARCH.md` (approach per view, risks, which Obsidian internals
   are undocumented).
2. **Scaffold** in `tools/obsidian-node-card/` (TypeScript + esbuild, standard sample-plugin layout:
   `manifest.json` id `node-card`, `package.json`, `tsconfig.json`, `esbuild.config.mjs`, `src/main.ts`,
   `styles.css`). Implement a minimal working version: intercept node clicks in core Graph view (and local graph),
   show a plain modal/overlay with the rendered note, an "Open note" button, Esc to close, and a settings toggle to
   disable interception. A modifier key (e.g. Ctrl/Cmd-click) should still open the note normally.
3. **Build and install** into the vault the user opens: `vaults/.obsidian/plugins/node-card/` (copy `main.js`,
   `manifest.json`, `styles.css`). Do NOT edit `vaults/.obsidian/community-plugins.json` or any other file in
   `.obsidian/` — the user will enable the plugin themselves (Obsidian may be running and would overwrite it anyway).
4. Report: `tools/obsidian-node-card/PHASE1-REPORT.md` — what works, what was verified (build output; you cannot
   click in Obsidian, so state clearly what is untested), how to enable, and options/constraints that affect design
   (e.g. what node metadata is available for the card header, performance of rendering large notes).

## Constraints

- Work only inside `tools/obsidian-node-card/` and `vaults/.obsidian/plugins/node-card/`. Do not touch notes,
  other scripts, or other `.obsidian` files.
- `npm install` inside `tools/obsidian-node-card/` is allowed (devDependencies: obsidian, typescript, esbuild,
  @types/node, monkey-around if used). No global installs, no sudo.
- No network calls from the plugin at runtime. No telemetry.
- Use Context7 / official docs for the Obsidian API instead of guessing; mark any undocumented internals clearly.
- Do not run git. Do not start other agents. Do not ask the user questions; if blocked, write it in the report.
- When done, reply in your session with one line: `DONE obs-card phase1`.

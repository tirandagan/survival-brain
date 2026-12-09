# Node Card: Phase 2 spec (the user's decisions, 2026-12-09)

Start phase 2 only after Phase 1 is finished and `PHASE1-REPORT.md` is written. Keep the same constraints as BRIEF.md.

## Views that open the card instead of the note

1. **Core Graph view and local graph** (primary).
2. **Canvas**: clicking a file node, or its title or open affordance, opens the card. Editing, dragging and selecting cards on the canvas must keep working.
3. **Third-party graph plugins** (ExcaliBrain, Juggl and similar): none are installed yet. Implement this as a generic, settings-driven mechanism: a list of view types (default `graph`, `localgraph`, `canvas`, `excalibrain`, `juggl`), plus the `openFile`/`openLinkText` fallback that intercepts when the source leaf's view type is in the list. Document it in the README so the user can add view types later.
4. **Escape hatch:** Ctrl/Cmd+click (configurable) opens the note normally. There is also a settings toggle per view type.

## Visual style: HUD / sci-fi, high-tech and sophisticated

- Dark, translucent glass panel (`backdrop-filter: blur`) over the dimmed graph, with a thin glowing border tinted in the **note's primary subject color**. Read the palette from the vault's `.obsidian/graph.json` colorGroups: match the note's first tag to a `tag:#<tag>` query. Fall back to cyan.
- Corner bracket accents, a subtle grid or scan-line texture (CSS only, low contrast), monospace metadata (`var(--font-monospace)`), and a clean sans-serif body for readability.
- Animated open and close (scale and fade, about 180 ms; respect `prefers-reduced-motion`).
- It must work in dark and light themes. Use Obsidian CSS variables where possible; the HUD look may force dark styling inside the card.
- Polish matters: good typography for rendered Markdown (headings, tables, callouts, code, lists), with comfortable line length and spacing.

## Layout

A **centered card** of roughly 860 px max width and 80vh max height. The body scrolls inside; the header and footer stay fixed. Esc or clicking the backdrop closes it.

## Card contents

- **Metadata header:** the title, plus subject tag chips in their graph colors. Tags are plain frontmatter tags (`food`, `medical`…). Also show a `type` badge, a `confidence` badge (evidence-based is green, practitioner blue, contested amber, folklore red), and the `updated` date. Read these from `metadataCache.getFileCache(file).frontmatter`.
- **Body:** the note rendered with `MarkdownRenderer.render(app, markdown, el, sourcePath, component)` with the frontmatter stripped. Internal links inside the body open **that note's card**.
- **Links panel:** backlinks and outgoing links as clickable chips, each tinted by that note's subject color. Clicking a chip opens its card.
- **Sources strip** (footer): the `source_urls` from frontmatter as compact external-link chips (domain shown), plus any `library: <path> p.<n>` citations found in the body as plain chips.
- **Navigation:** Back and Forward history between cards in the session, **Open note** (opens in a new tab), and **Reveal in graph** (focus the node in the graph if feasible; otherwise omit it and say so in the report).

## Quality bar

- No errors in the console. Unload cleanly: remove patches and DOM on `onunload`.
- Rendering a large note (500+ lines) must not freeze the UI.
- Build with `npm run build`, then install to `vaults/.obsidian/plugins/node-card/` again.
- Update `README.md` (usage, settings, supported views, known fragility with Obsidian updates) and write `PHASE2-REPORT.md`. Say honestly what is untested, since you cannot click inside Obsidian.
- When done, reply with one line: `DONE obs-card phase2`.

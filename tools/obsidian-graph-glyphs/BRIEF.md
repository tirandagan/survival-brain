# Brief: Obsidian "Graph Glyphs" plugin

Make every node in Obsidian's **Graph view and local graph** look like a small badge: an **opaque filled circle** in the
note's subject color with a **clear, simple SVG icon** on top that illustrates the subject. For example, `water` shows
wavy water lines. The badges must stay distinguishable when nodes are close together.

Work in `tools/obsidian-graph-glyphs/` (TypeScript + esbuild, standard sample-plugin layout, manifest id
`graph-glyphs`). Install the build to `vaults/.obsidian/plugins/graph-glyphs/`. Another agent (`obs-card`) is building a
separate plugin in `tools/obsidian-node-card/`. **Do not touch its files.** Your plugin must coexist with it: it patches
graph *click* handling, and you patch node *rendering* only.

## How notes map to glyphs

- Tags in note frontmatter are plain subject tags (`tags: [food]`). The **first tag** decides the glyph and color.
- Colors come from the vault's graph settings: read `.obsidian/graph.json` `colorGroups` and match `tag:#<tag>` to the
  group color (an int `rgb`). Fall back to the palette below if a tag is missing there.
- Notes with no known tag, and unresolved or attachment nodes, keep Obsidian's default circle.

## Icon set: design every SVG yourself, carefully

Constraints:
- 24×24 viewBox, single-color strokes and fills (`currentColor`), 2 px stroke, round caps and joins.
- Simple bold silhouettes that read at about 10–14 px on screen. Avoid fine detail.
- Each icon must be distinct from the others at small sizes.
- No weapons. No Red Cross emblem (a protected symbol). No copyrighted or brand icons.
- You may adapt the style of permissive icon sets (Lucide/Tabler, both MIT) if you include their license in
  `THIRD_PARTY_NOTICES.md`.

| Tag | Glyph concept | Badge color | Icon color |
|---|---|---|---|
| water | 2–3 horizontal **wavy water lines**, optionally inside a droplet outline | #1E88E5 | white |
| food | **fork and spoon** crossed, or a bowl with steam | #FB8C00 | white |
| medical | **medical cross with a heartbeat line** through it (not the Red Cross emblem: use a rounded outline cross plus an ECG line) | #E53935 | white |
| shelter | **house/cabin** silhouette with a pitched roof and door | #8D6E63 | white |
| energy | **lightning bolt** | #FDD835 | dark (#1a1a1a) |
| communications | **radio mast with signal arcs** on both sides | #8E24AA | white |
| navigation | **compass**: ring plus diamond needle | #00ACC1 | white |
| security | **shield** (with a checkmark or keyhole) | #546E7A | white |
| nbc-emp | **radiation trefoil** (three blades around a center dot) | #C6FF00 | dark |
| homesteading | **sprout / seedling** (two leaves on a stem) | #43A047 | white |
| bushcraft | **campfire**: flame over crossed logs | #1B5E20 | white |
| planning | **clipboard with checkmark** | #EC407A | white |
| military | **rank chevrons** (two stacked chevrons) | #827717 | white |
| scenarios | **hurricane / cyclone spiral** symbol | #5C6BC0 | white |
| household | **padlock** (private household data) | #F5F5F5 | dark |
| library | **open book** | #78909C | white |
| meta | **hub/network glyph** (one center node connected to 3 nodes) | #9E9E9E | white |

Write each icon to `icons/<tag>.svg`. Then make `icons/preview.html`: a dark page with a light-background toggle that
shows every badge at 12, 16, 24 and 48 px. It also shows a "crowded" cluster of 30 random overlapping badges, to check
that close nodes stay distinguishable. Iterate on any icon that is unclear at 12 px.

## Rendering requirements

- Research how the core graph renders: it uses PIXI.js internally; the graph view's `renderer` has `nodes` with
  `circle` graphics, plus `px`/stage and `idleFrames`. This is **undocumented**. Find the least fragile approach, and use
  established plugins that draw on graph nodes, such as "Extended Graph", as reference for the technique (do not copy
  code without a compatible license). Record your findings in `RESEARCH.md`.
- Per node: draw an **opaque disc** in the badge color, a thin darker ring (about 1 px, the badge color darkened 35%)
  for separation, and the icon sprite centered on top at about 65% of the disc diameter. It scales with Obsidian's node
  size, including the node-size slider and link-count sizing, and with zoom. Rasterize each SVG once to a texture at
  high resolution (for example 128 px) and cache it; do not re-rasterize every frame.
- Keep Obsidian behavior intact: hover highlight and dimming of unrelated nodes (respect the node's alpha), labels,
  the search filter, local graph, dragging. Clicks are unaffected.
- Performance: the vault has about 400 notes now and may grow to several thousand. There must be no noticeable FPS drop.
  Update sprites only when nodes are added or removed or the renderer redraws.
- Settings tab: an enable toggle; icon scale; a ring on/off option; an option for whether non-tagged notes keep the
  default circle; and a table of tag → icon/color (read-only list with a "reload from graph.json" button is enough).
- Clean unload: remove all sprites and patches in `onunload`. No console errors. No network access. No telemetry.

## Deliverables

1. `icons/*.svg`, `icons/preview.html`, `src/main.ts`, `styles.css`, `manifest.json`, `package.json`, `README.md`
   (supported views, settings, how to add or change an icon, fragility note).
2. `npm run build` passes, and the build is copied to `vaults/.obsidian/plugins/graph-glyphs/` (`main.js`,
   `manifest.json`, `styles.css`).
3. `REPORT.md`: what works, what is verified, and what is **untested**. You cannot click inside Obsidian, so say so
   plainly. Include how the user enables it and the exact steps to visually verify it.

## Constraints

- Only write inside `tools/obsidian-graph-glyphs/` and `vaults/.obsidian/plugins/graph-glyphs/`. Do not edit notes,
  `.obsidian/*.json`, `community-plugins.json`, or the other plugin.
- `npm install` locally is allowed (obsidian, typescript, esbuild, @types/node; pixi typings only if needed). No global
  installs, no sudo.
- Use Context7 or official docs for any library API instead of guessing. Mark undocumented Obsidian internals clearly.
- Do not run git, start other agents, or ask the user questions. If you are blocked, write it in the report.
- When done, reply with one line: `DONE glyphs`.

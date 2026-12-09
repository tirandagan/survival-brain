# REPORT: Graph Glyphs (`graph-glyphs`), 2026-12-09

**I could not open or click inside Obsidian.** Nothing here was seen running in the real app. Everything
marked "verified" was checked in headless Chrome. Those checks used Obsidian 1.15.1's own `pixi.min.js`
(7.2.4) and mock graph nodes built the way the core's are, copied from the shipped `app.js`. The
real-app steps are at the end, for you to run.

I did not launch Obsidian on purpose. Opening a graph leaf rewrites `workspace.json`, and enabling a
plugin writes `community-plugins.json`. The brief forbids editing both.

## Deliverables

| Item | Path |
|---|---|
| 17 subject icons + 1 untagged fallback | `icons/*.svg` |
| Preview (dark/light, 12/16/24/48 px, 1x pixel zoom, 30-badge crowded cluster) | `icons/preview.html` (self-contained, generated) |
| Plugin source | `src/main.ts`, `graph.ts`, `textures.ts`, `badge.ts`, `palette.ts`, `icons.ts`, `settings.ts`, `patch.ts`, `color.ts` |
| Build files | `manifest.json`, `package.json`, `tsconfig.json`, `esbuild.config.mjs`, `styles.css` |
| Docs | `README.md`, `RESEARCH.md`, `THIRD_PARTY_NOTICES.md`, this file |
| Tests | `test/harness.ts`, `test/smoke.ts`, `test/obsidian-stub.ts`, `scripts/test-harness.mjs` |
| Installed build | `vaults/.obsidian/plugins/graph-glyphs/` (`main.js`, `manifest.json`, `styles.css`) |

## What works, and how it was verified

**Build.** `npm run build` passes: `tsc -noEmit` is clean, `main.js` is 18.7 KB, PIXI is not bundled
(it uses Obsidian's global), and the preview is regenerated. The installed `main.js` is byte-identical to the build
(`cmp`). `main.js` has no `fetch`, XHR or URLs except SVG `xmlns` strings.

**Renderer research** (`RESEARCH.md`). I read the graph node and renderer classes in the shipped
`app.js` of Obsidian 1.15.1. I checked the PIXI 7.2.4 behavior I depend on in the shipped
`pixi.min.js`. I looked at Extended Graph (GPL-3.0, reference only); it uses the same attach-to-`node.circle`
technique.

**Decorator harness** (`test/harness.ts`: 38 checks, all pass):
- Patching happens lazily. Patching the renderer's `setData` exposes the node class once nodes exist.
- Badges go on `""` and `focused` nodes only. Tag, unresolved and attachment nodes keep the core
  circle, and so do untagged notes.
- Pixel colors on screen equal the badge colors. The core's per-frame tint does not leak into the badge.
- Badge diameter equals `2·getSize()·nodeScale`. It follows the node-size slider, link-count sizing
  and graph zoom.
- Alpha is inherited (dimmed node: worldAlpha 0.2, composited exactly). PIXI hit-testing still
  returns the core circle, so clicks, hover and drag go where they did before.
- Two graph views share textures. `clearGraphics` destroys the sprite but keeps the texture.
  The core's `px.destroy(texture:true)` on one view does not break the other.
- Metadata change, enable/disable and dispose restore everything, including the core fill.
- If another plugin patches `initGraphics` after us, unload leaves its patch in place, and our
  wrapper becomes a pass-through.
- No console errors.

**Plugin smoke test** (`test/smoke.ts`: the real `src/main.ts` against a stub `obsidian` module and
the vault's real `graph.json`; 23 checks, all pass):
- All 17 tag colors are read from graph.json.
- Tag handling: first tag wins; `tags: "#food"` strings work; matching is case-insensitive; an unknown
  first tag or no tags keeps the default circle.
- A deferred local-graph leaf is skipped without errors.
- Metadata changes update the badge.
- Every setting works: untagged badge on/off, ring, icon scale, enable, and reload from graph.json.
- The settings table renders 18 rows. A graph opened later gets decorated.
- `onunload` restores the prototypes and removes all sprites, with no errors.

Run both with `npm run test:harness -- <pixi.min.js>`. Last run: both `SUMMARY ALL PASS`, exit 0.

**Performance.** 5,000 nodes, SwiftShader software WebGL:
- The stock graph uses 1 draw call per node: 5,000 per frame, ~520 ms per frame.
- With badges: **a handful of draw calls per frame instead of one per node** (2 measured on
  SwiftShader; GPUs with 16 texture units may split the 18 badge textures into a few more batches),
  and ~12–16 ms per frame. This is because the core's white disc is skipped under each badge (an
  instance-level `_render` no-op, which is fully reversible).

My first version (sprite only) doubled draw calls to 10,000. That finding drove the change. Software GL
exaggerates absolute numbers. On a real GPU, expect the badged graph to draw at least as fast
as the stock one. Nothing runs per frame: sprites are added or removed only in `initGraphics`, `clearGraphics`, on
metadata change and on settings change.

**Icons** (`icons/preview.html`, screenshots at 1x DPR on dark and light):
- All badges are clear at 24 and 48 px.
- At 12 px, the silhouettes read: bolt, house, trefoil, shield, padlock, chevrons, book, fork and
  spoon, and so on. I redrew water (3 → 2 bolder waves), library (outline → filled pages),
  communications (fewer arcs, no brace) and medical (larger cross, simpler ECG) after the first 12 px review.
- At 12 px, **medical** (outline cross + heartbeat) is still the busiest icon. The cross shape reads; the
  ECG line is mostly a hint at that size. Kept as specified: an outline cross plus an ECG line, not the
  Red Cross emblem.
- The crowded cluster stays distinguishable: colors plus the darker ring separate touching badges.

## Untested / known limits

- **Untested in the real Obsidian app**: rendering, settings tab layout, enable/disable from the
  plugin list, popout windows, mobile, other themes, coexistence with the Node Card plugin at runtime.
  Coexistence is designed for, and the stacking test passes. I have not seen it in the app.
- The mocks follow the 1.15.1 source closely but are not the core's code. The main risk is
  details of the real render loop I did not reproduce (text, links, iframe canvas).
- For badged nodes, the core's hover **fill color** is hidden. The hover ring, dimming and label
  still mark the hovered node.
- The ring is baked into the texture, so it scales with the node: about 1 px at 16–25 px nodes,
  thicker on big or zoomed nodes. It is not a constant 1 px.
- Colors are read from graph.json at startup and on "Reload from graph.json". Editing graph colors
  while the plugin runs needs that button (Obsidian sends no event for config files).
- Only frontmatter tags count. The first tag decides even if a later tag is a known subject.
- Depends on undocumented internals (see README, Fragility). Verified only against 1.15.1.

## How to enable it

1. Obsidian → open the vault at `vaults/`.
2. Settings → Community plugins. Turn off Restricted mode if it is on. Find **Graph Glyphs** in
   Installed plugins (reload the list if needed) and toggle it on.

## Exact steps to verify it visually

1. Open the Graph view (Ctrl/Cmd+G). Note nodes should be colored discs with white icons
   (dark icons on energy, nbc-emp and household). Tag, unresolved and attachment nodes stay plain circles.
2. Zoom in and out, and move the **Node size** slider in the graph settings. Badges should scale
   with the nodes, the ring should stay visible, and nothing should flicker.
3. Hover a node. Unrelated nodes should dim, the hover ring should show, and the label should brighten. Drag a node
   and click a node. The behavior should be unchanged, or the Node Card plugin's if that plugin is enabled.
4. Type a search filter in the graph settings. Filtered-out nodes should vanish and the remaining
   nodes keep their badges.
5. Open a note and its local graph (command "Open local graph"). The focused node and its neighbors
   should be badged.
6. Change a note's first tag (for example `water` → `energy`). Its node should switch to the yellow bolt.
7. Settings → Graph Glyphs: toggle Ring, move Icon scale, toggle "Untagged notes keep the default
   circle", press "Reload from graph.json". The graph should update each time. The table should show 17 tags
   plus the untagged row.
8. Open the developer console (Ctrl+Shift+I). There should be no `[graph-glyphs]` errors.
9. Disable the plugin. Every node should return to Obsidian's default circles with no reload.

If step 1 shows plain circles: check the console for a `[graph-glyphs]` message. It means the
graph internals changed in your Obsidian version. Then run step 9 and report the message.

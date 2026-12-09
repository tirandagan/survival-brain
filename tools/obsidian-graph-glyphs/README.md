# Graph Glyphs (Obsidian plugin, id `graph-glyphs`)

Turns each note node in Obsidian's **Graph view** and **local graph** into a small badge: an
opaque disc in the note's subject color, a thin darker ring, and a simple white or dark icon for
the subject. Water shows wavy lines, energy a lightning bolt, and so on.

Open `icons/preview.html` in a browser to see every badge at 12–48 px and in a crowded cluster.

## Supported views

| View | Status |
|---|---|
| Graph view (`graph`) | Badges on note nodes |
| Local graph (`localgraph`, sidebar or tab), including its focused node | Badges on note nodes |
| Tag nodes, unresolved links, attachments | Unchanged (default circle) |
| Canvas, Bases, other plugins' graphs | Not touched |

Hover, dimming of unrelated nodes, labels, search filter, color groups for non-badged nodes,
dragging and clicks keep working: the badge is a non-interactive child of the core node circle.
For badged nodes, the core's hover fill color is hidden under the badge. The hover outline ring
and the dimming still show which node is hovered.

## How a note gets its glyph

1. The **first tag in the note's frontmatter** decides (`tags: [food, water]` → food).
   `#` and case are ignored. Body tags are not used.
2. Known subjects: `water food medical shelter energy communications navigation security nbc-emp
   homesteading bushcraft planning military scenarios household library meta`.
3. Badge color: the Graph view color group whose query is exactly `tag:#<tag>` in
   `<vault>/.obsidian/graph.json` (read only). Tags without such a group use the built-in palette.
   Icon color (white or dark) follows the design table. If you recolor a tag in graph.json, the
   icon color is picked by contrast.
4. A first tag that is not a known subject, or no tags at all, counts as untagged. By default the note keeps
   Obsidian's circle. Optionally it gets a neutral grey page badge.

## Settings

| Setting | Default | Effect |
|---|---|---|
| Show glyph badges | on | Master switch; off restores every default circle immediately |
| Icon scale | 65% | Icon size as a share of the badge diameter (40–85%) |
| Outline ring | on | Ring in the badge color darkened 35%, to separate touching nodes |
| Untagged notes keep the default circle | on | Off: untagged notes get a grey page badge |
| Reload from graph.json | button | Re-reads the color groups (do this after changing graph colors) |

The settings tab also lists every tag with its badge, icon concept, color and color source.

## Build and install

```bash
cd tools/obsidian-graph-glyphs
npm install
npm run build          # typecheck + main.js + regenerates icons/preview.html
npm run install-vault  # copies main.js, manifest.json, styles.css to vaults/.obsidian/plugins/graph-glyphs/
```

Enable it in Obsidian: Settings → Community plugins → (turn off Restricted mode if needed) →
enable **Graph Glyphs**. Enabling it there writes `community-plugins.json`; the install script
does not.

Optional automated check (headless Chrome + software WebGL, uses Obsidian's own PIXI build):

```bash
npm run test:harness -- /path/to/pixi.min.js   # lib/pixi.min.js from Obsidian's .asar, or pixi.js@7.2.4
```

## Add or change an icon

1. Draw `icons/<tag>.svg`: `viewBox="0 0 24 24"`, `fill="none" stroke="currentColor"
   stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`, no `width`/`height`, single
   color via `currentColor`. Bold silhouettes; filled shapes and knock-outs (`fill-rule="evenodd"`
   or a `<mask>` with a unique id) read better at 12 px than thin outlines. No weapons, no Red Cross
   emblem, no brand icons.
2. Register it in `src/icons.ts`: import the file and add a `GLYPHS` entry (`tag`, `concept`,
   fallback `badge` color, `icon` color `LIGHT_ICON` or `DARK_ICON`).
3. `npm run build` (this also regenerates `icons/preview.html`, which inlines the icons), then open the preview.
   Check the 12 px column and the "12 px @1x, 4x zoom" column, on both backgrounds, and the
   crowded cluster.
4. `npm run install-vault`, then reload the plugin in Obsidian.

## How it works (short)

Each SVG is rasterized once (256 px). One badge canvas per subject (disc + ring + icon) becomes one
mipmapped PIXI texture, shared by all graph views. When the core creates a node's graphics, the
plugin adds one sprite as a child of the node's circle. The sprite inherits position, size (node-size
slider, link count, zoom), alpha (dimming) and culling, so nothing runs per frame. Details,
measurements and the internals used are in `RESEARCH.md`.

## Fragility note

The Graph view has **no public API**. This plugin depends on undocumented internals of Obsidian's
graph renderer (verified on **Obsidian 1.15.1 / PIXI 7.2.4**): `view.renderer`, the node class's
`initGraphics` and `clearGraphics`, `node.circle` geometry, and PIXI 7's `Container._render`.
An Obsidian update can break it. If the expected methods are missing it logs a single
`[graph-glyphs]` error and leaves the graph as it was. Disabling the plugin removes every sprite and
patch. Patches are restored without overwriting patches other plugins added after it
(for example the Node Card plugin's click handling).

No network access, no telemetry. The plugin reads `graph.json` and note metadata only; it never writes notes or
`.obsidian/*.json`.

Licence: MIT. See `THIRD_PARTY_NOTICES.md`.

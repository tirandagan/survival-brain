# Third-party notices: Graph Glyphs

## Icons

All 18 icons in `icons/*.svg` were drawn for this plugin: the geometry (paths, circles, masks) is
original. No path data was copied from Lucide, Tabler or any other icon set. The general style
(24×24 grid, 2 px round strokes, `currentColor`) is the common convention that those sets also
use. Because no third-party icon code is included, no third-party icon license applies.

(For the record: Lucide is licensed ISC, not MIT; Tabler Icons is MIT. Neither is redistributed here.)

The radiation trefoil and the medical cross are generic symbols. The medical icon is deliberately
an outlined cross crossed by a heartbeat line, not the Red Cross emblem (a red cross on white is a
protected emblem under the Geneva Conventions).

## Runtime

- **PixiJS 7.2.4** (MIT): not bundled. The plugin uses the copy that Obsidian already loads as the
  `PIXI` window global.
- **Obsidian API** (MIT, type definitions only): `obsidian` is an external at build time and is
  provided by the app.

## Build-time only (not shipped in `main.js`)

- esbuild (MIT), TypeScript (Apache-2.0), @types/node (MIT).

## Reference only

- **Extended Graph** by ElsaTam (GPL-3.0): read to confirm the attach-to-`node.circle` technique
  (see `RESEARCH.md`). No code was copied.

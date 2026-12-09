# Research: how the core Graph view renders nodes, and the least fragile hook

Date: 2026-12-09. Target: **Obsidian 1.15.1** (installer `obsidian-1.15.1.asar`) with the bundled
**PixiJS 7.2.4** (`/lib/pixi.min.js?7.2.4`).

> Everything below about the graph is **undocumented Obsidian internals**. The public API
> (`obsidian.d.ts`) has no graph renderer types. Findings come from reading the shipped, minified
> `app.js` of 1.15.1 locally. Minified local names (`vf`, `tN`, `bf`, …) change between builds and
> are **not** used by the plugin; only the readable property and method names listed under
> "What the plugin relies on" are.

## Method

1. Extracted `app.js` and `lib/pixi.min.js` from the local `obsidian-1.15.1.asar` (read-only, into
   a scratch folder) with a small asar reader.
2. Read the graph node class, link class and renderer class in `app.js`.
3. Read Extended Graph (ElsaTam/obsidian-extended-graph, branch `master`) for the established
   technique. **License: GPL-3.0** (`LICENSE`, README). This plugin is MIT, so Extended Graph was
   used as reference only; no code was copied.
4. Checked PixiJS 7.2.4 behavior in the shipped `pixi.min.js`: `Container.destroy`,
   `EventBoundary._interactivePrune`, `MIPMAP_MODES`. Context7 only indexes PixiJS v8 docs, which
   differ (in v8 tint is inherited by children, in v7 it is not), so the shipped v7 source was the
   reference.

## Graph views

- View types `graph` (global) and `localgraph` (local). Both create `this.renderer = new <Renderer>(contentEl, …)`.
- In 1.15 leaves can be deferred, so `leaf.view.renderer` can be `undefined` until the view loads.
- The canvas lives in an iframe, but `PIXI` is the **main-window global** loaded lazily
  (`Cd("/lib/pixi.min.js?7.2.4")`). All graph views share that one PIXI module, and each view has its own
  `PIXI.Application` (`renderer.px`).

## Node class (per graph node)

Fields: `id` (file path), `type` (`""`, `"focused"`, `"tag"`, `"unresolved"`, `"attachment"`),
`x`, `y`, `weight`, `color`, `rendered`, `fadeAlpha`, `circle`, `text`, `highlight`, `renderer`.

`initGraphics()` (returns `true` only when it creates graphics):

```text
circle = new PIXI.Graphics; eventMode="static"; beginFill(0xFFFFFF); drawCircle(100,100,100);
pivot = (100,100); cursor="pointer"; zIndex=1;
on pointerdown/pointerover/pointerout/click/rightclick → renderer handlers
circle.alpha = fill.a; circle.tint = fill.rgb; renderer.hanger.addChild(circle)
text = new PIXI.Text(...); zIndex=2; hanger.addChild(text)
```

`render()` (every frame while the renderer is not idle):

```text
size = getSize(); f = renderer.nodeScale
fadeAlpha → lerp toward 1, or toward 0.2 when another node is hovered and this one is unrelated
circle.tint  = lerp(circle.tint, getFillColor().rgb)     // color groups, hover = fillHighlight
circle.visible = inside viewport (culling)
circle.x/y = x/y; circle.scale = size/100*f; circle.alpha = fadeAlpha*fill.a
text below the circle at y + (size+5)*f
hovered node: separate `highlight` Graphics ring of radius size + 1px
```

`getSize() = fNodeSizeMult * clamp(sqrt(weight+1)*3, 8, 30)`. The node-size slider sets
`fNodeSizeMult`, link count sets `weight`, and zoom sets `hanger.scale` plus `nodeScale = sqrt(1/scale)`.

`clearGraphics()`: removes `circle`, `highlight`, `text` and calls `circle.destroy()` (no options).
In PIXI 7 that **removes children without destroying them**.

## Renderer

`nodes`, `nodeLookup` (id → node), `links`, `px` (PIXI.Application), `hanger` (PIXI.Container
for nodes and links), `scale`, `nodeScale`, `fNodeSizeMult`, `idleFrames`, `changed()` (resets
`idleFrames`, queues a frame), `setData(data)` (adds and removes nodes; calls `clearGraphics()` on
removed ones), `destroyGraphics()`, `destroyed`.

The render loop stops after `idleFrames > 60`. Anything changed outside of it needs
`renderer.changed()` to appear.

`renderCallback` lazily calls `initGraphics()` for nodes near the viewport (a few per frame),
then `render()` on everything, then `hanger.sortChildren()`.

`destroyGraphics()` calls `clearGraphics()` on links and nodes **first**, then
`px.destroy(true, {children:true, texture:true, baseTexture:true})`. Any texture still reachable
from the stage at that moment is destroyed. For a texture shared across views, that would break
every other open graph.

## Options considered

| Option | Verdict |
|---|---|
| Overlay `PIXI.Container` on `renderer.hanger`, sync position, scale and alpha each frame | Needs per-frame work for every node, and duplicates the culling and fade logic. More fragile. |
| Replace or redraw `node.circle` geometry | Fights the core, which re-tints the circle every frame. Hover and color groups get unpredictable. |
| Patch `node.render()` | Runs for every node every frame, so it costs per frame. Not needed. |
| **Child sprite of `node.circle`**, added in `initGraphics` and removed in `clearGraphics` | Chosen. Position, scale (slider, link count, zoom), alpha (hover dimming), visibility (culling) and z-order are all inherited. Zero per-frame work. |

Extended Graph uses the same core idea: in
`src/graph/graphicElements/nodes/nodeGraphicsWrapper.ts`, `connect()` calls
`pixiAddChild(coreElement.circle, pixiElement)` and positions it at `(NODE_CIRCLE_X, NODE_CIRCLE_Y)`
(= 100,100). It patches with JS `Proxy` objects (`src/proxysManager.ts`, which restores the
originals on unregister). Its README warns that the core graph "lacks an API and documentation,
many features are experimental".

## Facts verified in PIXI 7.2.4 (from the shipped source, then in the WebGL test harness)

- `tint` is **not inherited** by children in v7. The core's per-frame tint on `circle` does not
  recolor the badge.
- `alpha` and `visible` **are** inherited (`worldAlpha`, render skip).
- `EventBoundary._interactivePrune` skips `eventMode === "none"`, so a child with
  `eventMode="none"` is never a hit target. The circle keeps receiving clicks, hover and drag.
- `Container.destroy()` without options removes children and does not destroy them.
- `MIPMAP_MODES = {OFF:0, POW2:1, ON:2, ON_MANUAL:3}`. `Texture.from(canvas, {mipmap, scaleMode})`.
- One `BaseTexture` can be used by several renderers. Each renderer uploads it to its own GL context.

## Design consequences

1. Hook `initGraphics` and `clearGraphics` on the **node class prototype**, obtained from
   `Object.getPrototypeOf(renderer.nodes[0])`. The class is shared by global and local graphs.
   The prototype is only reachable once a node exists, so also hook the **renderer prototype's
   `setData`** and patch the node prototype the first time nodes appear.
2. One `PIXI.Sprite` per decorated node, parented to `node.circle` at local (100,100), size
   200 (same footprint as the default node). `eventMode="none"`.
2b. **Draw-call finding.** The core circle is a non-batchable Graphics (a radius-100 circle has too
   many vertices for PIXI's batcher), so the core already issues **one draw call per node**.
   A child sprite drawn between those circles adds a second draw call per node: measured 10,000 per frame
   for 5,000 nodes. Fix: a decorated circle gets an **instance-level** `_render = no-op`.
   PIXI 7's `Container.render` calls `this._render()` for its own geometry and then renders the children,
   so the hidden-anyway white fill is skipped and the badge sprites are drawn back to back and batch.
   Hit-testing is unaffected, because `Graphics.containsPoint` reads `graphicsData`, not the render
   output. Undecorating deletes the instance property, so the prototype method is back exactly.
   Measured (headless Chrome, SwiftShader software WebGL, 5,000 nodes, mock nodes built like the core):

   | | draw calls / frame | frame time | first init |
   |---|---|---|---|
   | core circles only | 5,000 | ~520 ms | ~1,000 ms |
   | badges, child sprite only | 10,000 | ~2,160 ms | ~2,600 ms |
   | **badges + skipped core fill (shipped)** | **2** (SwiftShader; a few more batches possible on GPUs with 16 texture units) | **~12–16 ms** | **~100 ms** |

   Software GL magnifies per-draw-call cost. The relative result (fewer draw calls than the stock
   graph) is what matters on a real GPU. Side effect: for badged nodes the core's hover fill color
   (`fillHighlight` tint) is not visible. The hover ring, dimming of unrelated nodes and label
   emphasis still work.
3. Destroy the sprite in `clearGraphics` **before** the core runs, without texture flags, so the
   core's `px.destroy(texture:true)` never reaches the shared textures.
4. Rasterize each SVG once (256 px, power of two) into a canvas, compose disc + ring + icon into one
   canvas per subject, and make one mipmapped texture per subject, shared by all views. One sprite per
   node, no per-frame code.
5. Call `renderer.changed()` after adding or removing sprites outside the render loop.
6. Unpatch safely: restore the original only if our wrapper is still installed. If another plugin
   (for example obs-card's click patch) wrapped on top, our wrapper turns into a pass-through.

## What the plugin relies on (break points if Obsidian changes)

`view.renderer`; `renderer.nodes`, `.nodeLookup`, `.setData`, `.changed`, `.destroyed`;
`node.id`, `.type`, `.rendered`, `.circle`, `.initGraphics`, `.clearGraphics`; the circle's local
geometry (center 100,100, radius 100); the global `PIXI` (v7 API: `Sprite`, `Texture.from`,
`MIPMAP_MODES`, `SCALE_MODES`, and the protected `Container._render` hook). If any of these disappear, the plugin logs one
`[graph-glyphs]` error and the graph renders as usual.

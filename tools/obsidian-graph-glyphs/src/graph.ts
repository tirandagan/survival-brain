/**
 * UNDOCUMENTED OBSIDIAN INTERNALS. Verified against Obsidian 1.15.1 (app.js) with PIXI 7.2.4.
 * See RESEARCH.md. Only non-minified property names are used:
 *   view.renderer (graph + localgraph views)
 *   renderer.nodes, renderer.nodeLookup, renderer.changed(), renderer.setData(), renderer.destroyed
 *   node.id, node.type, node.rendered, node.circle, node.initGraphics(), node.clearGraphics()
 * node.circle is a PIXI.Graphics: a white circle drawn at (100,100) r=100 with pivot (100,100),
 * scaled every frame to getSize()/100*nodeScale, alpha = fade * color.a, culled via `visible`.
 * A child of the circle inherits all of that, so the badge needs no per-frame work.
 * Decorated circles also get an instance-level `_render` no-op (see skipOwnFill), so the core's
 * white disc under the badge is not drawn; geometry and hit-testing stay untouched.
 */
import { patchMethod } from "./patch";

/** Local radius of node.circle in its own coordinates (core constant `bf = 100`). */
export const CORE_RADIUS = 100;
/** Badge diameter relative to the core circle. 1 = same footprint as the default node. */
export const BADGE_SCALE = 1;

/**
 * Instance-level replacement for the decorated circle's own `_render` (PIXI 7 Container.render
 * calls `this._render()` for its own geometry, then renders children). Skipping it hides the core
 * fill under the opaque badge, so badge sprites are drawn back to back and batch into a few draw
 * calls instead of 2 per node. Hit-testing is unaffected: Graphics.containsPoint uses the geometry
 * data, not rendering. Removing the instance property restores the prototype method exactly.
 */
function skipOwnFill(): void {
	/* intentionally empty */
}

export interface PixiSprite {
	texture: unknown;
	anchor: { set(x: number, y?: number): void };
	position: { set(x: number, y?: number): void };
	width: number;
	height: number;
	eventMode: string;
	interactiveChildren: boolean;
	parent: PixiContainer | null;
	destroyed: boolean;
	destroy(options?: unknown): void;
}
export interface PixiContainer {
	addChild(child: unknown): unknown;
	removeChild(child: unknown): unknown;
	destroyed?: boolean;
}
export interface PixiLike {
	Sprite: new (texture: unknown) => PixiSprite;
}

export interface GraphNode {
	id: string;
	type: string;
	rendered: boolean;
	circle: PixiContainer | null;
	renderer: GraphRenderer;
	initGraphics(): boolean;
	clearGraphics(): void;
}
export interface GraphRenderer {
	nodes: GraphNode[];
	nodeLookup: Record<string, GraphNode>;
	destroyed?: boolean;
	changed(): void;
	setData(data: unknown): void;
}

/** Node types that are real notes. Others (tag, unresolved, attachment) keep the core circle. */
const NOTE_TYPES = new Set(["", "focused"]);

export interface DecoratorHooks {
	/** Texture for this node, or null to keep the default circle. */
	textureFor(node: GraphNode): unknown | null;
	getPixi(): PixiLike | null;
	onError(err: unknown): void;
}

export class GraphDecorator {
	private badges = new WeakMap<GraphNode, PixiSprite>();
	private renderers = new Set<GraphRenderer>();
	private patchedProtos = new WeakSet<object>();
	private unpatches: Array<() => void> = [];
	private enabled = true;

	constructor(private hooks: DecoratorHooks) {}

	/** Register a renderer found on a graph/localgraph view; patches prototypes on first sight. */
	attach(renderer: GraphRenderer): void {
		if (!renderer || renderer.destroyed || !Array.isArray(renderer.nodes)) return;
		const isNew = !this.renderers.has(renderer);
		this.renderers.add(renderer);
		this.patchRendererProto(renderer);
		const proto = this.ensureNodeProto(renderer);
		if (isNew && !proto) this.decorateAll(renderer);
	}

	setEnabled(on: boolean): void {
		this.enabled = on;
		this.refreshAll();
	}

	/** Re-evaluate every rendered node of every live renderer. */
	refreshAll(): void {
		for (const r of this.liveRenderers()) this.decorateAll(r);
	}

	/** Re-evaluate the node for one file path (after a metadata change). */
	refreshPath(path: string): void {
		for (const r of this.liveRenderers()) {
			const node = r.nodeLookup?.[path];
			if (node?.rendered) {
				this.decorate(node);
				r.changed();
			}
		}
	}

	/** Remove every badge (keeps patches). Used before textures are rebuilt. */
	stripAll(): void {
		for (const r of this.liveRenderers()) {
			for (const n of r.nodes) this.undecorate(n);
			r.changed();
		}
	}

	/** Remove patches and badges. */
	dispose(): void {
		for (const u of this.unpatches.splice(0).reverse()) {
			try {
				u();
			} catch (e) {
				this.hooks.onError(e);
			}
		}
		this.stripAll();
		this.renderers.clear();
	}

	private *liveRenderers(): Iterable<GraphRenderer> {
		for (const r of Array.from(this.renderers)) {
			if (r.destroyed) this.renderers.delete(r);
			else yield r;
		}
	}

	private patchRendererProto(renderer: GraphRenderer): void {
		const proto = Object.getPrototypeOf(renderer);
		if (!proto || this.patchedProtos.has(proto) || typeof proto.setData !== "function") return;
		this.patchedProtos.add(proto);
		// eslint-disable-next-line @typescript-eslint/no-this-alias
		const self = this;
		this.unpatches.push(
			patchMethod(proto, "setData", (orig) =>
				function (this: GraphRenderer, ...args: unknown[]) {
					const result = orig.apply(this, args);
					try {
						self.renderers.add(this);
						self.ensureNodeProto(this);
					} catch (e) {
						self.hooks.onError(e);
					}
					return result;
				},
			),
		);
	}

	/** Patch the node class once a node instance exists. Returns true if it patched just now. */
	private ensureNodeProto(renderer: GraphRenderer): boolean {
		const first = renderer.nodes[0];
		if (!first) return false;
		const proto = Object.getPrototypeOf(first);
		if (!proto || this.patchedProtos.has(proto)) return false;
		if (typeof proto.initGraphics !== "function" || typeof proto.clearGraphics !== "function") {
			throw new Error("graph-glyphs: graph node class changed (initGraphics/clearGraphics missing)");
		}
		this.patchedProtos.add(proto);
		// eslint-disable-next-line @typescript-eslint/no-this-alias
		const self = this;
		this.unpatches.push(
			patchMethod(proto, "initGraphics", (orig) =>
				function (this: GraphNode, ...args: unknown[]) {
					const created = orig.apply(this, args);
					if (created) {
						try {
							self.decorate(this);
						} catch (e) {
							self.hooks.onError(e);
						}
					}
					return created;
				},
			),
			patchMethod(proto, "clearGraphics", (orig) =>
				function (this: GraphNode, ...args: unknown[]) {
					try {
						self.undecorate(this);
					} catch (e) {
						self.hooks.onError(e);
					}
					return orig.apply(this, args);
				},
			),
		);
		// Nodes rendered before the patch existed: decorate them now.
		for (const r of this.liveRenderers()) this.decorateAll(r);
		return true;
	}

	private decorateAll(renderer: GraphRenderer): void {
		for (const n of renderer.nodes) {
			if (n.rendered) this.decorate(n);
		}
		renderer.changed();
	}

	decorate(node: GraphNode): void {
		const circle = node.circle;
		const tex = this.enabled && circle && NOTE_TYPES.has(node.type) ? this.hooks.textureFor(node) : null;
		const existing = this.badges.get(node);
		if (!tex || !circle) {
			if (existing) this.undecorate(node);
			return;
		}
		if (existing && !existing.destroyed && existing.parent === circle) {
			if (existing.texture !== tex) existing.texture = tex;
			return;
		}
		if (existing) this.undecorate(node);
		const PIXI = this.hooks.getPixi();
		if (!PIXI) return;
		const sprite = new PIXI.Sprite(tex);
		sprite.anchor.set(0.5);
		sprite.position.set(CORE_RADIUS, CORE_RADIUS);
		sprite.width = sprite.height = 2 * CORE_RADIUS * BADGE_SCALE;
		sprite.eventMode = "none"; // never hit-tested: clicks, hover and drag stay on the core circle
		sprite.interactiveChildren = false;
		circle.addChild(sprite);
		(circle as unknown as { _render: unknown })._render = skipOwnFill;
		// Track every renderer that holds a sprite, so strip/refresh/dispose always reach it.
		if (node.renderer) this.renderers.add(node.renderer);
		this.badges.set(node, sprite);
	}

	undecorate(node: GraphNode): void {
		const sprite = this.badges.get(node);
		if (!sprite) return;
		this.badges.delete(node);
		const circle = sprite.parent as (PixiContainer & { _render?: unknown }) | null;
		if (circle) {
			circle.removeChild(sprite);
			if (Object.prototype.hasOwnProperty.call(circle, "_render") && circle._render === skipOwnFill) {
				delete circle._render;
			}
		}
		// No texture flags: the texture is shared and cached by the plugin.
		if (!sprite.destroyed) sprite.destroy();
	}
}

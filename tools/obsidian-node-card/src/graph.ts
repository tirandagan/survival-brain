import { Notice, TFile, WorkspaceLeaf } from "obsidian";
import type NodeCardPlugin from "./main";
import type { GraphLikeView, GraphNodeClickHandler, GraphRenderer, GraphRendererNode } from "./internals";

export const GRAPH_VIEW_TYPES = ["graph", "localgraph"];

interface WrapRecord {
	renderer: GraphRenderer;
	original: GraphNodeClickHandler;
	wrapper: GraphNodeClickHandler;
}

/**
 * Hooks core Graph view and local graph node clicks by wrapping the UNDOCUMENTED instance property
 * `view.renderer.onNodeClick` (bound by the graph engine at construction, read at every click).
 */
export class GraphAdapter {
	private wrapped = new WeakSet<GraphRenderer>();
	private records: WrapRecord[] = [];

	constructor(private plugin: NodeCardPlugin) {}

	/** Wrap every graph/localgraph leaf that is materialised. Safe to call often. */
	scan(): void {
		const { workspace } = this.plugin.app;
		for (const type of GRAPH_VIEW_TYPES) {
			for (const leaf of workspace.getLeavesOfType(type)) this.wrapLeaf(leaf);
		}
		this.records = this.records.filter((r) => !r.renderer.destroyed);
	}

	wrapLeaf(leaf: WorkspaceLeaf): void {
		const view = leaf.view as GraphLikeView;
		const renderer = view?.renderer;
		if (!renderer || this.wrapped.has(renderer)) return;
		const original = renderer.onNodeClick;
		if (typeof original !== "function") return;

		const plugin = this.plugin;
		const wrapper: GraphNodeClickHandler = function (this: unknown, evt, id, type) {
			try {
				if (plugin.handleGraphNodeClick(leaf, evt, id, type)) return;
			} catch (e) {
				console.error("[node-card] graph hook failed, opening normally", e);
			}
			return original.call(this, evt, id, type);
		};
		renderer.onNodeClick = wrapper;
		this.wrapped.add(renderer);
		this.records.push({ renderer, original, wrapper });
	}

	/** Restore every original handler that is still ours. */
	unload(): void {
		for (const r of this.records) {
			if (r.renderer.onNodeClick === r.wrapper) r.renderer.onNodeClick = r.original;
		}
		this.records = [];
		this.wrapped = new WeakSet();
	}

	/** Resolve a graph node id (a vault path for existing files) to a file. */
	resolveNode(id: string): TFile | null {
		const { vault, metadataCache } = this.plugin.app;
		const f = vault.getAbstractFileByPath(id);
		if (f instanceof TFile) return f;
		return metadataCache.getFirstLinkpathDest(id, "");
	}

	/** True when a renderer exposes everything "Reveal in graph" needs (UNDOCUMENTED members). */
	static canReveal(r: GraphRenderer | undefined): r is Required<Pick<GraphRenderer, "nodeLookup" | "setPan" | "changed">> & GraphRenderer {
		return !!r && typeof r.setPan === "function" && typeof r.changed === "function" && !!r.nodeLookup && typeof r.scale === "number";
	}

	/**
	 * Focus `file`'s node in a graph view: the card's source graph if the node is in it, else the global graph
	 * (opened through the core command if needed). Returns false when it could not be done.
	 */
	async reveal(file: TFile, preferLeaf?: WorkspaceLeaf | null): Promise<boolean> {
		const { workspace } = this.plugin.app;
		const nodeIn = (leaf: WorkspaceLeaf | null | undefined) => {
			const r = (leaf?.view as GraphLikeView | undefined)?.renderer;
			return GraphAdapter.canReveal(r) ? r.nodeLookup[file.path] ?? null : null;
		};
		let leaf: WorkspaceLeaf | null = null;
		if (preferLeaf && GRAPH_VIEW_TYPES.includes(preferLeaf.view.getViewType()) && nodeIn(preferLeaf)) leaf = preferLeaf;
		if (!leaf) leaf = workspace.getLeavesOfType("graph")[0] ?? null;
		if (!leaf) {
			const commands = (this.plugin.app as unknown as { commands?: { executeCommandById(id: string): boolean } }).commands;
			if (!commands?.executeCommandById("graph:open")) return false;
			for (let i = 0; i < 20 && !leaf; i++) {
				await sleep(100);
				leaf = workspace.getLeavesOfType("graph")[0] ?? null;
			}
			if (!leaf) return false;
		}
		await workspace.revealLeaf(leaf);
		// The simulation may still be placing nodes right after the view opens; retry briefly.
		for (let i = 0; i < 15; i++) {
			const r = (leaf.view as GraphLikeView).renderer;
			if (!GraphAdapter.canReveal(r)) {
				new Notice("Node Card: this Obsidian version does not expose the graph internals needed to reveal a node.");
				return false;
			}
			const node = r.nodeLookup[file.path];
			if (node && Number.isFinite(node.x) && Number.isFinite(node.y) && (r.width ?? 0) > 0) {
				this.centreOn(r, node);
				return true;
			}
			await sleep(120);
		}
		new Notice(`Node Card: "${file.basename}" is not in the graph (hidden by filters?).`);
		return false;
	}

	private centreOn(r: GraphRenderer, node: GraphRendererNode): void {
		const dpr = window.devicePixelRatio || 1;
		// Zoom in far enough for labels to show (Obsidian fades labels in above ~0.5), never zoom out.
		const scale = Math.max(r.scale ?? 1, 0.9);
		if (scale !== r.scale && typeof (r as { setScale?: (s: number) => void }).setScale === "function") {
			(r as { setScale: (s: number) => void }).setScale(scale);
		}
		r.targetScale = r.scale;
		r.panvX = 0;
		r.panvY = 0;
		const s = r.scale ?? scale;
		r.setPan!(((r.width ?? 0) / 2) * dpr - node.x * s, ((r.height ?? 0) / 2) * dpr - node.y * s);
		r.highlightNode = node;
		r.changed!();
	}
}

function sleep(ms: number): Promise<void> {
	return new Promise((resolve) => window.setTimeout(resolve, ms));
}

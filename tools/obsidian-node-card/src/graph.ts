import { TFile, WorkspaceLeaf } from "obsidian";
import type NodeCardPlugin from "./main";
import type { GraphLikeView, GraphNodeClickHandler, GraphRenderer } from "./internals";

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
}

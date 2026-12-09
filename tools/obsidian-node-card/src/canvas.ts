import { EventRef, Menu, TFile, WorkspaceLeaf } from "obsidian";
import type NodeCardPlugin from "./main";
import type { CanvasFileNode, CanvasLikeView } from "./internals";
import { leafForElement } from "./intercept";

/**
 * Canvas: a plain click (or double-click) on a file node's title label opens the card. The node body is never
 * intercepted, so selecting, dragging and editing keep working. Uses UNDOCUMENTED internals (`view.canvas.nodes`,
 * `node.labelEl`, the `.canvas-node-label` class and the `canvas:node-menu` event); everything fails open.
 */
export class CanvasAdapter {
	constructor(private plugin: NodeCardPlugin) {}

	/** Capture-phase listeners for one window (main or popout). */
	attach(win: Window): void {
		const opts = { capture: true } as AddEventListenerOptions;
		this.plugin.registerDomEvent(win, "click", (evt) => this.onLabelEvent(evt), opts);
		this.plugin.registerDomEvent(win, "dblclick", (evt) => this.onLabelEvent(evt), opts);
	}

	/** "Open node card" in the canvas node context menu. */
	registerMenu(): void {
		const ws = this.plugin.app.workspace as unknown as {
			on(name: string, cb: (menu: Menu, node: CanvasFileNode) => void): EventRef;
		};
		this.plugin.registerEvent(
			ws.on("canvas:node-menu", (menu, node) => {
				try {
					const file = node?.file;
					if (!(file instanceof TFile) || file.extension !== "md") return;
					menu.addItem((item) =>
						item
							.setTitle("Open node card")
							.setIcon("panel-top-open")
							.onClick(() => this.plugin.openCard(file, { origin: "canvas" })),
					);
				} catch (e) {
					console.error("[node-card] canvas menu failed", e);
				}
			}),
		);
	}

	private onLabelEvent(evt: MouseEvent): void {
		try {
			const target = evt.target;
			if (!(target instanceof Element)) return;
			const label = target.closest(".canvas-node-label");
			if (!label) return;
			const leaf = leafForElement(this.plugin, label);
			if (!leaf || leaf.view.getViewType() !== "canvas" || !this.plugin.isViewEnabled("canvas")) return;
			const file = this.fileForLabel(leaf, label);
			if (!file || file.extension !== "md") return;
			if (this.plugin.isEscape(evt)) {
				// Native behaviour: Mod-click opens in a new tab, double-click opens in place.
				this.plugin.tracker.clear();
				return;
			}
			if (evt.type === "click" && this.plugin.tracker.moved(evt)) return; // it was a drag of the label
			evt.preventDefault();
			evt.stopPropagation();
			this.plugin.tracker.clear();
			this.plugin.openCard(file, { origin: "canvas", sourceLeaf: leaf });
		} catch (e) {
			console.error("[node-card] canvas hook failed, leaving the click alone", e);
		}
	}

	private fileForLabel(leaf: WorkspaceLeaf, label: Element): TFile | null {
		const nodes = (leaf.view as CanvasLikeView).canvas?.nodes;
		if (!nodes || typeof nodes.values !== "function") return null;
		for (const node of nodes.values()) {
			if (node.labelEl === label || (node.nodeEl && node.nodeEl.contains(label))) {
				return node.file instanceof TFile ? node.file : null;
			}
		}
		return null;
	}
}

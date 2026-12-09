import { Keymap, Plugin, TFile, WorkspaceLeaf } from "obsidian";
import { CardModal } from "./card";
import { GraphAdapter, GRAPH_VIEW_TYPES } from "./graph";
import { PointerTracker, attachTracker, installFallbackPatches, leafForElement } from "./intercept";
import { NodeCardSettingTab, NodeCardSettings, mergeSettings } from "./settings";

export interface OpenCardContext {
	origin: "graph" | "canvas" | "fallback" | "command";
	sourceLeaf?: WorkspaceLeaf | null;
}

export default class NodeCardPlugin extends Plugin {
	settings!: NodeCardSettings;
	tracker = new PointerTracker();
	graph = new GraphAdapter(this);
	private card: CardModal | null = null;

	async onload(): Promise<void> {
		this.settings = mergeSettings(await this.loadData());
		this.addSettingTab(new NodeCardSettingTab(this.app, this));

		attachTracker(this, window);
		this.registerEvent(this.app.workspace.on("window-open", (_w, win) => attachTracker(this, win)));

		// Wrap graph renderers just before a click can reach them (covers leaves materialised late).
		this.registerDomEvent(
			window,
			"pointerdown",
			(evt) => this.wrapGraphUnder(evt.target),
			{ capture: true },
		);
		this.registerEvent(this.app.workspace.on("layout-change", () => this.graph.scan()));
		this.app.workspace.onLayoutReady(() => this.graph.scan());

		installFallbackPatches(this);

		this.addCommand({
			id: "toggle-interception",
			name: "Toggle opening node cards",
			callback: async () => {
				this.settings.enabled = !this.settings.enabled;
				await this.saveSettings();
			},
		});
	}

	onunload(): void {
		this.graph.unload();
		this.card?.close();
		this.card = null;
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}

	/** Is interception on for this view type? */
	isViewEnabled(type: string | undefined | null): boolean {
		if (!this.settings.enabled || !type) return false;
		return this.settings.viewTypes.some((v) => v.enabled && v.type === type);
	}

	isEscape(evt: MouseEvent | TouchEvent | KeyboardEvent | null | undefined): boolean {
		if (!evt) return false;
		try {
			return Keymap.isModifier(evt, this.settings.escapeModifier);
		} catch {
			return false;
		}
	}

	private wrapGraphUnder(target: EventTarget | null): void {
		if (!(target instanceof Element) || !target.closest(".workspace-leaf")) return;
		const leaf = leafForElement(this, target);
		if (leaf && GRAPH_VIEW_TYPES.includes(leaf.view.getViewType())) this.graph.wrapLeaf(leaf);
	}

	/** Called by the graph hook. Returns true when the click was consumed (card shown). */
	handleGraphNodeClick(leaf: WorkspaceLeaf, evt: MouseEvent | TouchEvent, id: string, type: string): boolean {
		const consumed = (() => {
			if (!this.isViewEnabled(leaf.view.getViewType())) return false;
			if (type === "tag") return false;
			if (this.isEscape(evt)) return false;
			const file = this.graph.resolveNode(id);
			if (!file || file.extension !== "md") return false;
			this.openCard(file, { origin: "graph", sourceLeaf: leaf });
			return true;
		})();
		// Either way this click is decided: the fallback must not decide it again.
		this.tracker.clear();
		return consumed;
	}

	/** Generic fallback decision for openFile/openLinkText. */
	fallbackShouldIntercept(file: TFile): boolean {
		if (!this.settings.enabled || file.extension !== "md") return false;
		const rec = this.tracker.recent();
		if (!rec || !rec.target) return false;
		const leaf = leafForElement(this, rec.target);
		if (!leaf || !this.isViewEnabled(leaf.view.getViewType())) return false;
		if (this.isEscape(rec.evt)) return false;
		this.tracker.clear();
		return true;
	}

	openCard(file: TFile, _ctx: OpenCardContext): void {
		if (!this.card) {
			this.card = new CardModal(this.app, this);
			this.card.open();
		}
		void this.card.show(file);
	}

	onCardClosed(card: CardModal): void {
		if (this.card === card) this.card = null;
	}

	/** Open the note for real in a new tab, bypassing interception. */
	openNoteForReal(file: TFile): void {
		this.tracker.clear();
		void this.app.workspace.getLeaf("tab").openFile(file);
	}
}

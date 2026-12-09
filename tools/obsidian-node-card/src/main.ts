import { Keymap, Plugin, TFile, WorkspaceLeaf, normalizePath, parseFrontMatterTags } from "obsidian";
import { CardModal } from "./card";
import { CanvasAdapter } from "./canvas";
import { GraphAdapter, GRAPH_VIEW_TYPES } from "./graph";
import { PointerTracker, attachTracker, installFallbackPatches, leafForElement } from "./intercept";
import { FALLBACK_ACCENT, Palette, emptyPalette, noteColour, normaliseTags, parsePalette, subjectTags } from "./pure";
import { NodeCardSettingTab, NodeCardSettings, mergeSettings } from "./settings";
import type { GraphLikeView } from "./internals";

export interface OpenCardContext {
	origin: "graph" | "canvas" | "fallback" | "command";
	sourceLeaf?: WorkspaceLeaf | null;
}

const PALETTE_TTL_MS = 5000;

export default class NodeCardPlugin extends Plugin {
	settings!: NodeCardSettings;
	tracker = new PointerTracker();
	graph = new GraphAdapter(this);
	canvas = new CanvasAdapter(this);
	private card: CardModal | null = null;
	private palette: Palette = emptyPalette();
	private paletteAt = 0;

	async onload(): Promise<void> {
		this.settings = mergeSettings(await this.loadData());
		this.addSettingTab(new NodeCardSettingTab(this.app, this));

		this.attachWindow(window);
		this.registerEvent(this.app.workspace.on("window-open", (_w, win) => this.attachWindow(win)));

		this.registerEvent(this.app.workspace.on("layout-change", () => this.graph.scan()));
		this.app.workspace.onLayoutReady(() => {
			this.graph.scan();
			void this.getPalette();
		});

		installFallbackPatches(this);
		this.canvas.registerMenu();

		this.addCommand({
			id: "toggle-interception",
			name: "Toggle opening node cards",
			callback: async () => {
				this.settings.enabled = !this.settings.enabled;
				await this.saveSettings();
			},
		});
		this.addCommand({
			id: "open-card-for-active-note",
			name: "Open card for the active note",
			checkCallback: (checking) => {
				const file = this.app.workspace.getActiveFile();
				if (!file || file.extension !== "md") return false;
				if (!checking) this.openCard(file, { origin: "command" });
				return true;
			},
		});
	}

	onunload(): void {
		this.graph.unload();
		this.card?.close(true);
		this.card = null;
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}

	private attachWindow(win: Window): void {
		attachTracker(this, win);
		this.canvas.attach(win);
		// Wrap graph renderers just before a click can reach them (covers leaves materialised late).
		this.registerDomEvent(win, "pointerdown", (evt) => this.wrapGraphUnder(evt.target), { capture: true });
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
		if (rec.target.closest(".node-card")) return false;
		const leaf = leafForElement(this, rec.target);
		if (!leaf || !this.isViewEnabled(leaf.view.getViewType())) return false;
		if (this.isEscape(rec.evt)) return false;
		this.tracker.clear();
		this.fallbackSource = leaf;
		return true;
	}
	private fallbackSource: WorkspaceLeaf | null = null;

	openCard(file: TFile, ctx: OpenCardContext): void {
		if (ctx.origin === "fallback" && !ctx.sourceLeaf) ctx.sourceLeaf = this.fallbackSource;
		this.fallbackSource = null;
		if (!this.card || this.card.isClosing) {
			this.card = new CardModal(this.app, this);
			this.card.open();
		}
		void this.card.navigate(file, ctx);
	}

	onCardClosed(card: CardModal): void {
		if (this.card === card) this.card = null;
	}

	/** Open the note for real in a new tab, bypassing interception. */
	openNoteForReal(file: TFile): void {
		this.tracker.clear();
		void this.app.workspace.getLeaf("tab").openFile(file);
	}

	/** Open a link the normal way (creates the note if it does not exist), bypassing interception. */
	async openLinkForReal(linktext: string, sourcePath: string): Promise<void> {
		this.tracker.clear();
		await this.app.workspace.openLinkText(linktext, sourcePath, "tab");
	}

	/** Graph colour groups from `<configDir>/graph.json`, cached for a few seconds. */
	async getPalette(): Promise<Palette> {
		if (Date.now() - this.paletteAt < PALETTE_TTL_MS) return this.palette;
		this.paletteAt = Date.now();
		try {
			const json = await this.app.vault.adapter.read(normalizePath(this.app.vault.configDir + "/graph.json"));
			this.palette = parsePalette(json);
		} catch {
			// No graph.json yet: keep the previous palette (empty → cyan accents).
		}
		return this.palette;
	}

	/** A note's subject colour from the cached palette (synchronous, for chips). */
	colourFor(file: TFile): string {
		if (file.extension !== "md") return FALLBACK_ACCENT;
		const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
		if (!fm) return FALLBACK_ACCENT;
		const tags = subjectTags(normaliseTags(parseFrontMatterTags(fm) ?? fm.tags));
		return noteColour(this.palette, tags, fm.type).color;
	}

	/** Whether "Reveal in graph" can work: the core graph plugin is on and no graph view lacks the internals. */
	canRevealInGraph(): boolean {
		const ip = (this.app as unknown as { internalPlugins?: { getEnabledPluginById(id: string): unknown } })
			.internalPlugins;
		if (ip && !ip.getEnabledPluginById("graph")) return false;
		const leaves = GRAPH_VIEW_TYPES.flatMap((t) => this.app.workspace.getLeavesOfType(t));
		const materialised = leaves.map((l) => (l.view as GraphLikeView).renderer).filter((r) => r);
		return materialised.every((r) => GraphAdapter.canReveal(r));
	}
}

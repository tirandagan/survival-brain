import { parseFrontMatterTags, Plugin, TFile } from "obsidian";
import { GraphDecorator, GraphNode, GraphRenderer, PixiLike } from "./graph";
import { GLYPH_BY_TAG, UNTAGGED_GLYPH } from "./icons";
import { hexToInt } from "./color";
import { parseGraphColorGroups, ResolvedGlyph, resolvePalette } from "./palette";
import { DEFAULT_SETTINGS, GlyphSettings, GlyphSettingTab } from "./settings";
import { getPixi, GlyphSpec, GlyphTextures } from "./textures";

const GRAPH_VIEW_TYPES = ["graph", "localgraph"];

export default class GraphGlyphsPlugin extends Plugin {
	settings: GlyphSettings = { ...DEFAULT_SETTINGS };
	palette: Map<string, ResolvedGlyph> = resolvePalette(new Map());
	glyphs = new GlyphTextures();
	private decorator!: GraphDecorator;
	private unloaded = false;
	private reported = new Set<string>();

	async onload(): Promise<void> {
		await this.loadSettings();
		this.decorator = new GraphDecorator({
			textureFor: (node) => this.textureFor(node),
			getPixi: () => getPixi() as unknown as PixiLike | null,
			onError: (e) => this.report(e),
		});
		this.decorator.setEnabled(this.settings.enabled);
		this.addSettingTab(new GlyphSettingTab(this.app, this));

		this.app.workspace.onLayoutReady(async () => {
			await this.reloadPalette();
			if (this.unloaded) return;
			this.scanViews();
			this.registerEvent(this.app.workspace.on("layout-change", () => this.scanViews()));
			this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.scanViews()));
			this.registerEvent(
				this.app.metadataCache.on("changed", (file: TFile) => this.decorator.refreshPath(file.path)),
			);
		});
	}

	onunload(): void {
		this.unloaded = true;
		this.decorator?.dispose();
		this.glyphs.destroy();
	}

	async loadSettings(): Promise<void> {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}

	/** Read colorGroups from <configDir>/graph.json (read only) and rebuild badge textures. */
	async reloadPalette(): Promise<void> {
		let groups = new Map<string, number>();
		const path = this.app.vault.configDir + "/graph.json";
		try {
			if (await this.app.vault.adapter.exists(path)) {
				groups = parseGraphColorGroups(await this.app.vault.adapter.read(path));
			}
		} catch (e) {
			this.report(e);
		}
		this.palette = resolvePalette(groups);
		await this.rebuildTextures();
	}

	async rebuildTextures(): Promise<void> {
		const specs: GlyphSpec[] = [...this.palette.values()].map((p) => ({ key: p.def.tag, def: p.def, badge: p.badge, icon: p.icon }));
		specs.push({ key: UNTAGGED_GLYPH.tag, def: UNTAGGED_GLYPH, badge: hexToInt(UNTAGGED_GLYPH.badge), icon: UNTAGGED_GLYPH.icon });
		// Remove sprites first: their textures are destroyed when the new canvases are swapped in.
		this.decorator.stripAll();
		try {
			const done = await this.glyphs.build(specs, { ring: this.settings.ring, iconScale: this.settings.iconScale });
			if (!done || this.unloaded) return;
		} catch (e) {
			this.report(e);
			return;
		}
		this.decorator.refreshAll();
	}

	applyEnabled(): void {
		this.decorator.setEnabled(this.settings.enabled);
	}

	refreshAll(): void {
		this.decorator.refreshAll();
	}

	private scanViews(): void {
		for (const type of GRAPH_VIEW_TYPES) {
			for (const leaf of this.app.workspace.getLeavesOfType(type)) {
				// Deferred (not yet loaded) views have no renderer: skip, a later layout-change catches them.
				const renderer = (leaf.view as unknown as { renderer?: GraphRenderer }).renderer;
				if (!renderer) continue;
				try {
					this.decorator.attach(renderer);
				} catch (e) {
					this.report(e);
				}
			}
		}
	}

	/** First frontmatter tag decides the glyph. Unknown first tag → untagged. */
	private glyphKeyFor(path: string): string | null {
		const fm = this.app.metadataCache.getCache(path)?.frontmatter;
		const first = parseFrontMatterTags(fm ?? null)?.[0]?.replace(/^#/, "").toLowerCase();
		if (first && GLYPH_BY_TAG.has(first)) return first;
		return this.settings.untaggedKeepDefault ? null : UNTAGGED_GLYPH.tag;
	}

	private textureFor(node: GraphNode): unknown | null {
		const key = this.glyphKeyFor(node.id);
		return key ? this.glyphs.texture(key) : null;
	}

	private report(e: unknown): void {
		const msg = e instanceof Error ? e.message : String(e);
		if (this.reported.has(msg)) return;
		this.reported.add(msg);
		console.error("[graph-glyphs]", e);
	}
}

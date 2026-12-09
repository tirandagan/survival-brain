import { App, PluginSettingTab, Setting } from "obsidian";
import type GraphGlyphsPlugin from "./main";
import { intToHex } from "./color";
import { UNTAGGED_GLYPH } from "./icons";

export interface GlyphSettings {
	enabled: boolean;
	/** Icon size as a fraction of the disc diameter. */
	iconScale: number;
	ring: boolean;
	/** true: notes without a known subject tag keep Obsidian's default circle. */
	untaggedKeepDefault: boolean;
}

export const DEFAULT_SETTINGS: GlyphSettings = {
	enabled: true,
	iconScale: 0.65,
	ring: true,
	untaggedKeepDefault: true,
};

export class GlyphSettingTab extends PluginSettingTab {
	constructor(app: App, private plugin: GraphGlyphsPlugin) {
		super(app, plugin);
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();
		const s = this.plugin.settings;

		new Setting(containerEl)
			.setName("Show glyph badges")
			.setDesc("Draw subject badges on Graph view and local graph nodes.")
			.addToggle((t) => t.setValue(s.enabled).onChange(async (v) => {
				s.enabled = v;
				await this.plugin.saveSettings();
				this.plugin.applyEnabled();
			}));

		new Setting(containerEl)
			.setName("Icon scale")
			.setDesc("Icon size as a share of the badge diameter (default 65%).")
			.addSlider((sl) => sl
				.setLimits(40, 85, 5)
				.setValue(Math.round(s.iconScale * 100))
				.setDynamicTooltip()
				.onChange(async (v) => {
					s.iconScale = v / 100;
					await this.plugin.saveSettings();
					await this.plugin.rebuildTextures();
					this.renderTable(tableHost);
				}));

		new Setting(containerEl)
			.setName("Outline ring")
			.setDesc("Thin ring in the badge color darkened 35%, to separate touching nodes.")
			.addToggle((t) => t.setValue(s.ring).onChange(async (v) => {
				s.ring = v;
				await this.plugin.saveSettings();
				await this.plugin.rebuildTextures();
				this.renderTable(tableHost);
			}));

		new Setting(containerEl)
			.setName("Untagged notes keep the default circle")
			.setDesc("Off: notes whose first tag is not a known subject get a neutral grey page badge.")
			.addToggle((t) => t.setValue(s.untaggedKeepDefault).onChange(async (v) => {
				s.untaggedKeepDefault = v;
				await this.plugin.saveSettings();
				this.plugin.refreshAll();
			}));

		new Setting(containerEl)
			.setName("Subject colors")
			.setDesc("Badge colors come from the Graph view color groups (tag:#<tag>) in graph.json; tags missing there use the built-in palette.")
			.addButton((b) => b.setButtonText("Reload from graph.json").onClick(async () => {
				b.setDisabled(true);
				try {
					await this.plugin.reloadPalette();
				} finally {
					b.setDisabled(false);
					this.renderTable(tableHost);
				}
			}));

		const tableHost = containerEl.createDiv({ cls: "graph-glyphs-table-host" });
		this.renderTable(tableHost);
	}

	private renderTable(host: HTMLElement): void {
		host.empty();
		const table = host.createEl("table", { cls: "graph-glyphs-table" });
		const head = table.createEl("thead").createEl("tr");
		for (const h of ["Badge", "Tag", "Icon", "Color", "Source"]) head.createEl("th", { text: h });
		const body = table.createEl("tbody");
		const rows = [...this.plugin.palette.values()].map((p) => ({
			key: p.def.tag, tag: "#" + p.def.tag, concept: p.def.concept, color: intToHex(p.badge), source: p.source as string,
		}));
		rows.push({
			key: UNTAGGED_GLYPH.tag, tag: "(no known tag)", concept: UNTAGGED_GLYPH.concept, color: UNTAGGED_GLYPH.badge,
			source: this.plugin.settings.untaggedKeepDefault ? "off (default circle)" : "built-in",
		});
		for (const r of rows) {
			const tr = body.createEl("tr");
			const cell = tr.createEl("td");
			const canvas = this.plugin.glyphs.canvas(r.key);
			if (canvas) cell.createEl("img", { cls: "graph-glyphs-badge", attr: { src: canvas.toDataURL("image/png"), alt: r.tag } });
			tr.createEl("td", { text: r.tag });
			tr.createEl("td", { text: r.concept });
			const c = tr.createEl("td");
			c.createSpan({ cls: "graph-glyphs-swatch" }).style.setProperty("--gg-swatch", r.color);
			c.appendText(" " + r.color);
			tr.createEl("td", { text: r.source });
		}
	}
}

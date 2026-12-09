import { App, Modifier, PluginSettingTab, Setting } from "obsidian";
import type NodeCardPlugin from "./main";

export interface ViewTypeSetting {
	type: string;
	enabled: boolean;
}

export interface NodeCardSettings {
	/** Master switch for all interception. */
	enabled: boolean;
	/** Modifier that bypasses the card and opens the note the normal way. */
	escapeModifier: Modifier;
	/** View types whose node clicks open the card. */
	viewTypes: ViewTypeSetting[];
}

export const DEFAULT_VIEW_TYPES = ["graph", "localgraph", "canvas", "excalibrain", "juggl"];

export const DEFAULT_SETTINGS: NodeCardSettings = {
	enabled: true,
	escapeModifier: "Mod",
	viewTypes: DEFAULT_VIEW_TYPES.map((type) => ({ type, enabled: true })),
};

export function mergeSettings(saved: Partial<NodeCardSettings> | null | undefined): NodeCardSettings {
	const s: NodeCardSettings = Object.assign({}, DEFAULT_SETTINGS, saved ?? {});
	if (!Array.isArray(s.viewTypes)) s.viewTypes = DEFAULT_SETTINGS.viewTypes.map((v) => ({ ...v }));
	s.viewTypes = s.viewTypes
		.filter((v) => v && typeof v.type === "string" && v.type.trim())
		.map((v) => ({ type: v.type.trim(), enabled: v.enabled !== false }));
	return s;
}

const MODIFIER_LABELS: Record<string, string> = {
	Mod: "Ctrl / Cmd",
	Alt: "Alt / Option",
	Shift: "Shift",
};

export class NodeCardSettingTab extends PluginSettingTab {
	constructor(app: App, private plugin: NodeCardPlugin) {
		super(app, plugin);
	}

	display(): void {
		const { containerEl } = this;
		const s = this.plugin.settings;
		containerEl.empty();

		new Setting(containerEl)
			.setName("Open node cards")
			.setDesc("When on, clicking a note node in the views below opens a card instead of the note.")
			.addToggle((t) =>
				t.setValue(s.enabled).onChange(async (v) => {
					s.enabled = v;
					await this.plugin.saveSettings();
				}),
			);

		new Setting(containerEl)
			.setName("Open the note instead with")
			.setDesc("Hold this key while clicking a node to open the note the normal way.")
			.addDropdown((d) => {
				for (const [k, label] of Object.entries(MODIFIER_LABELS)) d.addOption(k, label);
				d.setValue(s.escapeModifier).onChange(async (v) => {
					s.escapeModifier = v as Modifier;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl).setName("Views").setHeading();
		containerEl.createEl("p", {
			cls: "setting-item-description",
			text:
				"Clicks on note nodes in these view types open the card. Graph, local graph and Canvas have dedicated " +
				"hooks; any other view type is handled by a generic fallback that catches the note being opened from " +
				"a click inside that view.",
		});

		s.viewTypes.forEach((vt, i) => {
			new Setting(containerEl)
				.setName(vt.type)
				.addToggle((t) =>
					t.setValue(vt.enabled).onChange(async (v) => {
						vt.enabled = v;
						await this.plugin.saveSettings();
					}),
				)
				.addExtraButton((b) =>
					b
						.setIcon("trash")
						.setTooltip("Remove view type")
						.onClick(async () => {
							s.viewTypes.splice(i, 1);
							await this.plugin.saveSettings();
							this.display();
						}),
				);
		});

		let draft = "";
		new Setting(containerEl)
			.setName("Add view type")
			.setDesc("The internal view type id, for example from a third-party graph plugin.")
			.addText((t) => t.setPlaceholder("view-type").onChange((v) => (draft = v.trim())))
			.addButton((b) =>
				b.setButtonText("Add").onClick(async () => {
					if (!draft || s.viewTypes.some((v) => v.type === draft)) return;
					s.viewTypes.push({ type: draft, enabled: true });
					await this.plugin.saveSettings();
					this.display();
				}),
			);
	}
}

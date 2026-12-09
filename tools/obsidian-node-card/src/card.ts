import { App, Component, MarkdownRenderer, Modal, TFile, getFrontMatterInfo, getLinkpath } from "obsidian";
import type NodeCardPlugin from "./main";

/** Phase 1 card: a plain modal that renders the note with Obsidian's own Markdown renderer. */
export class CardModal extends Modal {
	private file: TFile | null = null;
	private renderComponent: Component | null = null;
	private bodyEl!: HTMLElement;

	constructor(app: App, private plugin: NodeCardPlugin) {
		super(app);
		this.modalEl.addClass("node-card");
	}

	onOpen(): void {
		this.contentEl.empty();
		const footer = this.modalEl.createDiv("node-card-footer");
		footer.createEl("button", { text: "Open note", cls: "mod-cta" }).addEventListener("click", () => {
			if (this.file) this.plugin.openNoteForReal(this.file);
			this.close();
		});
		this.bodyEl = this.contentEl.createDiv("node-card-body markdown-rendered");
		this.bodyEl.addEventListener("click", (evt) => this.onBodyClick(evt));
	}

	async show(file: TFile): Promise<void> {
		this.file = file;
		this.setTitle(file.basename);
		this.renderComponent?.unload();
		const component = (this.renderComponent = new Component());
		component.load();
		this.bodyEl.empty();
		const raw = await this.app.vault.cachedRead(file);
		if (this.renderComponent !== component) return;
		const md = raw.slice(getFrontMatterInfo(raw).contentStart);
		await MarkdownRenderer.render(this.app, md, this.bodyEl, file.path, component);
	}

	private onBodyClick(evt: MouseEvent): void {
		const a = (evt.target as HTMLElement).closest("a.internal-link");
		if (!a || !this.file) return;
		const href = a.getAttribute("data-href") ?? a.getAttribute("href") ?? "";
		const dest = this.app.metadataCache.getFirstLinkpathDest(getLinkpath(href), this.file.path);
		evt.preventDefault();
		if (dest && dest.extension === "md") void this.show(dest);
	}

	onClose(): void {
		this.renderComponent?.unload();
		this.renderComponent = null;
		this.contentEl.empty();
		this.plugin.onCardClosed(this);
	}
}

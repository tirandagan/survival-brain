import {
	App,
	Component,
	MarkdownRenderer,
	Modal,
	TFile,
	getFrontMatterInfo,
	getLinkpath,
	parseFrontMatterTags,
	setIcon,
} from "obsidian";
import type NodeCardPlugin from "./main";
import type { OpenCardContext } from "./main";
import {
	confidenceKind,
	domainOf,
	hexToRgbTriplet,
	libraryCitations,
	noteColour,
	normaliseTags,
	sourceUrls,
	splitMarkdown,
	subjectTags,
} from "./pure";

const ANIM_MS = 180;
/** Clicks on the backdrop this soon after opening are ignored (the 2nd click of a double-click). */
const BACKDROP_GRACE_MS = 400;
const CHIP_LIMIT = 40;

/**
 * The node card: a centered HUD panel that renders a note with Obsidian's MarkdownRenderer.
 * One instance stays open while the user navigates between notes (back / forward history).
 */
export class CardModal extends Modal {
	file: TFile | null = null;
	private ctx: OpenCardContext | null = null;
	private back: string[] = [];
	private forward: string[] = [];
	private renderComponent: Component | null = null;
	private renderToken = 0;
	private openedAt = 0;
	private closing = false;

	/** True once close() has started (the element may still be animating out). */
	get isClosing(): boolean {
		return this.closing;
	}

	private headerEl!: HTMLElement;
	private scrollEl!: HTMLElement;
	private bodyEl!: HTMLElement;
	private linksEl!: HTMLElement;
	private sourcesEl!: HTMLElement;
	private backBtn!: HTMLButtonElement;
	private fwdBtn!: HTMLButtonElement;
	private revealBtn!: HTMLButtonElement;

	constructor(app: App, private plugin: NodeCardPlugin) {
		super(app);
		this.modalEl.addClass("node-card", "theme-dark");
		this.containerEl.addClass("node-card-container");
		this.scope.register(["Alt"], "ArrowLeft", () => (this.goBack(), false));
		this.scope.register(["Alt"], "ArrowRight", () => (this.goForward(), false));
	}

	onOpen(): void {
		this.openedAt = Date.now();
		this.closing = false;
		if (prefersReducedMotion()) this.modalEl.addClass("is-reduced-motion");

		// Swallow the second click of a double-click that lands on the freshly shown backdrop.
		const guard = (evt: Event) => {
			const t = evt.target;
			if (Date.now() - this.openedAt < BACKDROP_GRACE_MS && t instanceof Element && t.hasClass("modal-bg")) {
				evt.stopImmediatePropagation();
				evt.preventDefault();
			}
		};
		for (const type of ["pointerdown", "mousedown", "click", "dblclick"]) {
			this.containerEl.addEventListener(type, guard, { capture: true });
		}

		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass("node-card-content");
		for (const pos of ["tl", "tr", "bl", "br"]) contentEl.createDiv(`node-card-corner mod-${pos}`);

		// Header ---------------------------------------------------------------------------------------------
		const top = contentEl.createDiv("node-card-topbar");
		const nav = top.createDiv("node-card-nav");
		this.backBtn = iconButton(nav, "arrow-left", "Back (Alt+←)", () => this.goBack());
		this.fwdBtn = iconButton(nav, "arrow-right", "Forward (Alt+→)", () => this.goForward());
		top.createDiv("node-card-path");
		iconButton(top, "x", "Close (Esc)", () => this.close()).addClass("node-card-close");
		this.headerEl = contentEl.createDiv("node-card-header");

		// Body -----------------------------------------------------------------------------------------------
		this.scrollEl = contentEl.createDiv("node-card-scroll");
		this.bodyEl = this.scrollEl.createDiv("node-card-body markdown-rendered");
		// Capture phase: runs before any handler the renderer attached to the link itself.
		this.bodyEl.addEventListener("click", (evt) => this.onBodyClick(evt), { capture: true });
		this.bodyEl.addEventListener("auxclick", (evt) => this.onBodyClick(evt), { capture: true });
		this.linksEl = this.scrollEl.createDiv("node-card-links");

		// Footer ---------------------------------------------------------------------------------------------
		const footer = contentEl.createDiv("node-card-footer");
		this.sourcesEl = footer.createDiv("node-card-sources");
		const actions = footer.createDiv("node-card-actions");
		this.revealBtn = textButton(actions, "locate-fixed", "Reveal in graph", () => void this.reveal());
		textButton(actions, "file-symlink", "Open note", () => this.openNote()).addClass("mod-cta");
	}

	/** Show a note. `push` adds the current note to the back history. */
	async navigate(file: TFile, ctx: OpenCardContext | null, push = true): Promise<void> {
		if (this.file && this.file.path === file.path) return;
		if (push && this.file) {
			this.back.push(this.file.path);
			this.forward = [];
		}
		if (ctx) this.ctx = ctx;
		this.file = file;
		await this.render(file);
	}

	private goBack(): void {
		const path = this.back.pop();
		if (!path || !this.file) return;
		this.forward.push(this.file.path);
		this.jumpTo(path);
	}

	private goForward(): void {
		const path = this.forward.pop();
		if (!path || !this.file) return;
		this.back.push(this.file.path);
		this.jumpTo(path);
	}

	private jumpTo(path: string): void {
		const f = this.app.vault.getAbstractFileByPath(path);
		if (!(f instanceof TFile)) return this.updateNav();
		this.file = f;
		void this.render(f);
	}

	private updateNav(): void {
		this.backBtn.toggleClass("is-disabled", this.back.length === 0);
		this.fwdBtn.toggleClass("is-disabled", this.forward.length === 0);
		this.backBtn.disabled = this.back.length === 0;
		this.fwdBtn.disabled = this.forward.length === 0;
	}

	// Rendering ------------------------------------------------------------------------------------------------

	private async render(file: TFile): Promise<void> {
		const token = ++this.renderToken;
		this.updateNav();
		this.renderComponent?.unload();
		const component = (this.renderComponent = new Component());
		component.load();

		const palette = await this.plugin.getPalette();
		if (token !== this.renderToken) return;
		const fm = this.app.metadataCache.getFileCache(file)?.frontmatter ?? {};
		const tags = subjectTags(normaliseTags(parseFrontMatterTags(fm) ?? fm.tags));
		const accent = noteColour(palette, tags, fm.type).color;
		this.modalEl.style.setProperty("--nc-accent", accent);
		this.modalEl.style.setProperty("--nc-accent-rgb", hexToRgbTriplet(accent));

		this.renderHeader(file, fm, tags, palette);
		this.renderLinks(file);
		this.bodyEl.empty();
		this.sourcesEl.empty();
		this.scrollEl.scrollTop = 0;
		this.revealBtn.toggle(this.plugin.canRevealInGraph());

		const raw = await this.app.vault.cachedRead(file);
		if (token !== this.renderToken) return;
		const body = raw.slice(getFrontMatterInfo(raw).contentStart);
		this.renderSources(fm, body);

		// Progressive rendering: one chunk per frame so a 500-line note never blocks the UI for long.
		const loading = this.bodyEl.createDiv({ cls: "node-card-loading", text: "Rendering…" });
		const chunks = splitMarkdown(body, 120);
		for (let i = 0; i < chunks.length; i++) {
			if (token !== this.renderToken) return;
			const el = this.bodyEl.createDiv("node-card-chunk");
			if (chunks[i].tableContinuation) el.addClass("is-table-continuation");
			this.bodyEl.appendChild(loading);
			try {
				await MarkdownRenderer.render(this.app, chunks[i].md, el, file.path, component);
			} catch (e) {
				console.error("[node-card] render failed", e);
				el.setText(chunks[i].md);
			}
			if (i === 0) this.hideDuplicateTitle(el, file);
			if (i < chunks.length - 1) await nextFrame();
		}
		if (token === this.renderToken) loading.remove();
	}

	/** Notes usually start with `# Title`; the card header already shows it. */
	private hideDuplicateTitle(chunkEl: HTMLElement, file: TFile): void {
		const h1 = chunkEl.querySelector("h1");
		if (!h1) return;
		const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();
		const text = norm(h1.textContent ?? "");
		const title = norm(this.headerEl.querySelector(".node-card-title")?.textContent ?? "");
		if (text !== title && text !== norm(file.basename)) return;
		// Hide the whole top-level block that holds the heading (the renderer may wrap it in a div).
		let block: HTMLElement = h1 as HTMLElement;
		while (block.parentElement && block.parentElement !== chunkEl) block = block.parentElement;
		if (block.parentElement === chunkEl && block === chunkEl.firstElementChild) block.addClass("node-card-dup-title");
	}

	private renderHeader(
		file: TFile,
		fm: Record<string, unknown>,
		tags: string[],
		palette: Awaited<ReturnType<NodeCardPlugin["getPalette"]>>,
	): void {
		const pathEl = this.contentEl.querySelector(".node-card-path");
		if (pathEl instanceof HTMLElement) {
			pathEl.setText(file.parent && file.parent.path !== "/" ? file.parent.path + "/" : "");
			pathEl.setAttr("title", file.path);
		}
		const h = this.headerEl;
		h.empty();
		const title = typeof fm.title === "string" && fm.title.trim() ? fm.title.trim() : file.basename;
		h.createDiv({ cls: "node-card-title", text: title });

		const meta = h.createDiv("node-card-meta");
		if (typeof fm.type === "string" && fm.type) meta.createSpan({ cls: "node-card-badge mod-type", text: fm.type });
		if (typeof fm.confidence === "string" && fm.confidence) {
			meta.createSpan({
				cls: `node-card-badge mod-confidence is-${confidenceKind(fm.confidence)}`,
				text: fm.confidence,
			});
		}
		const updated = fm.updated ?? fm.created;
		if (updated) meta.createSpan({ cls: "node-card-date", text: `UPD ${String(updated)}` });
		for (const t of tags) {
			const chip = meta.createSpan({ cls: "node-card-tag", text: `#${t}` });
			const c = palette.tags.get(t);
			if (c) chip.style.setProperty("--chip-color", c);
		}
	}

	private renderLinks(file: TFile): void {
		const { metadataCache } = this.app;
		const outgoing = Object.keys(metadataCache.resolvedLinks[file.path] ?? {}).filter((p) => p !== file.path);
		const unresolved = Object.keys(metadataCache.unresolvedLinks?.[file.path] ?? {});
		const backlinks: string[] = [];
		for (const [src, targets] of Object.entries(metadataCache.resolvedLinks)) {
			if (src !== file.path && targets && file.path in targets) backlinks.push(src);
		}
		this.linksEl.empty();
		this.linkGroup("Outgoing", outgoing, unresolved);
		this.linkGroup("Backlinks", backlinks, []);
	}

	private linkGroup(label: string, paths: string[], unresolved: string[]): void {
		const group = this.linksEl.createDiv("node-card-linkgroup");
		const head = group.createDiv("node-card-section-label");
		head.createSpan({ text: label });
		head.createSpan({ cls: "node-card-count", text: String(paths.length) });
		const list = group.createDiv("node-card-chips");
		if (!paths.length && !unresolved.length) {
			list.createSpan({ cls: "node-card-empty", text: "none" });
			return;
		}
		const items = paths
			.map((p) => this.app.vault.getAbstractFileByPath(p))
			.filter((f): f is TFile => f instanceof TFile)
			.map((f) => ({ f, name: this.displayName(f) }))
			.sort((a, b) => a.name.localeCompare(b.name));
		const add = (from: number, to: number) => {
			for (const { f, name } of items.slice(from, to)) {
				const chip = list.createEl("button", { cls: "node-card-chip", text: name, attr: { title: f.path } });
				chip.style.setProperty("--chip-color", this.plugin.colourFor(f));
				if (f.extension === "md") {
					chip.addEventListener("click", (evt) => {
						if (this.plugin.isEscape(evt)) return this.plugin.openNoteForReal(f);
						void this.navigate(f, null);
					});
				} else {
					chip.addClass("is-attachment");
					chip.addEventListener("click", () => this.plugin.openNoteForReal(f));
				}
			}
		};
		add(0, CHIP_LIMIT);
		if (items.length > CHIP_LIMIT) {
			const more = list.createEl("button", {
				cls: "node-card-chip mod-more",
				text: `+${items.length - CHIP_LIMIT} more`,
			});
			more.addEventListener("click", () => {
				more.remove();
				add(CHIP_LIMIT, items.length);
			});
		}
		for (const u of unresolved.slice(0, CHIP_LIMIT)) {
			list.createSpan({ cls: "node-card-chip is-unresolved", text: u, attr: { title: "Not created yet" } });
		}
	}

	private renderSources(fm: Record<string, unknown>, body: string): void {
		const urls = sourceUrls(fm.source_urls);
		const cites = libraryCitations(body);
		this.sourcesEl.empty();
		this.sourcesEl.toggleClass("is-empty", !urls.length && !cites.length);
		if (!urls.length && !cites.length) return;
		this.sourcesEl.createSpan({ cls: "node-card-section-label", text: `Sources ${urls.length + cites.length}` });
		for (const url of urls) {
			const a = this.sourcesEl.createEl("a", {
				cls: "node-card-source external-link",
				text: domainOf(url),
				href: url,
				attr: { title: url, target: "_blank", rel: "noopener" },
			});
			a.addEventListener("click", (evt) => {
				evt.preventDefault();
				window.open(url, "_blank");
			});
		}
		for (const c of cites) {
			const short = c.split("/").pop() ?? c;
			this.sourcesEl.createSpan({ cls: "node-card-source mod-library", text: short, attr: { title: `library: ${c}` } });
		}
	}

	private displayName(f: TFile): string {
		const t = this.app.metadataCache.getFileCache(f)?.frontmatter?.title;
		return typeof t === "string" && t.trim() ? t.trim() : f.basename;
	}

	// Interaction ----------------------------------------------------------------------------------------------

	private onBodyClick(evt: MouseEvent): void {
		const target = evt.target;
		if (!(target instanceof Element) || !this.file) return;
		const a = target.closest("a.internal-link");
		if (!a) return;
		const href = a.getAttribute("data-href") ?? a.getAttribute("href") ?? "";
		evt.preventDefault();
		evt.stopPropagation();
		if (href.startsWith("#")) {
			this.scrollToHeading(href.slice(1));
			return;
		}
		const dest = this.app.metadataCache.getFirstLinkpathDest(getLinkpath(href), this.file.path);
		if (this.plugin.isEscape(evt) || !dest || dest.extension !== "md") {
			// Escape key, unresolved link or attachment: open the normal way (creates the note if missing).
			this.plugin.tracker.clear();
			void this.plugin.openLinkForReal(href, this.file.path);
			this.close();
			return;
		}
		void this.navigate(dest, null);
	}

	private scrollToHeading(heading: string): void {
		const want = heading.replace(/\s+/g, " ").trim().toLowerCase();
		for (const h of Array.from(this.bodyEl.querySelectorAll("h1, h2, h3, h4, h5, h6"))) {
			if ((h.textContent ?? "").replace(/\s+/g, " ").trim().toLowerCase() === want) {
				h.scrollIntoView({ block: "start", behavior: "smooth" });
				return;
			}
		}
	}

	private openNote(): void {
		if (this.file) this.plugin.openNoteForReal(this.file);
		this.close();
	}

	private async reveal(): Promise<void> {
		const file = this.file;
		if (!file) return;
		const source = this.ctx?.sourceLeaf ?? null;
		this.close();
		await this.plugin.graph.reveal(file, source);
	}

	/** Animated close. `immediate` skips the animation (unload, reduced motion). */
	close(immediate?: unknown): void {
		if (this.closing) return;
		if (immediate === true || prefersReducedMotion()) {
			this.closing = true;
			super.close();
			return;
		}
		this.closing = true;
		this.modalEl.addClass("is-closing");
		this.containerEl.addClass("is-closing");
		window.setTimeout(() => super.close(), ANIM_MS - 20);
	}

	onClose(): void {
		this.renderToken++;
		this.renderComponent?.unload();
		this.renderComponent = null;
		this.contentEl.empty();
		this.plugin.onCardClosed(this);
	}
}

function prefersReducedMotion(): boolean {
	try {
		return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	} catch {
		return false;
	}
}

function nextFrame(): Promise<void> {
	return new Promise((resolve) => window.requestAnimationFrame(() => window.setTimeout(resolve, 0)));
}

function iconButton(parent: HTMLElement, icon: string, label: string, onClick: () => void): HTMLButtonElement {
	const b = parent.createEl("button", { cls: "node-card-icon-btn clickable-icon", attr: { "aria-label": label } });
	setIcon(b, icon);
	b.addEventListener("click", onClick);
	return b;
}

function textButton(parent: HTMLElement, icon: string, label: string, onClick: () => void): HTMLButtonElement {
	const b = parent.createEl("button", { cls: "node-card-btn" });
	setIcon(b.createSpan("node-card-btn-icon"), icon);
	b.createSpan({ text: label });
	b.addEventListener("click", onClick);
	return b;
}

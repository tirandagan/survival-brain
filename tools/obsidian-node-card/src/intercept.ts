import { OpenViewState, PaneType, TFile, Workspace, WorkspaceLeaf, getLinkpath } from "obsidian";
import { around } from "monkey-around";
import type NodeCardPlugin from "./main";

/** How long after a pointer event an open request still counts as caused by that click. */
const POINTER_WINDOW_MS = 1500;

export interface PointerRecord {
	time: number;
	type: string;
	target: Element | null;
	evt: MouseEvent;
	x: number;
	y: number;
}

/**
 * Remembers the last user pointer event (capture phase, all windows). The generic fallback uses it to decide
 * whether an openFile/openLinkText call was caused by a click inside a visualization view. Any key press clears
 * it, so keyboard-driven opens (Quick Switcher, commands) are never intercepted.
 */
export class PointerTracker {
	private last: PointerRecord | null = null;
	/** Position of the last pointerdown, used to tell a click from a drag. */
	downX = 0;
	downY = 0;

	record(evt: MouseEvent): void {
		if (evt.type === "pointerdown") {
			this.downX = evt.clientX;
			this.downY = evt.clientY;
		}
		const t = evt.target;
		this.last = {
			time: Date.now(),
			type: evt.type,
			target: t instanceof Element ? t : null,
			evt,
			x: evt.clientX,
			y: evt.clientY,
		};
	}

	onKey(evt: KeyboardEvent): void {
		if (["Control", "Meta", "Alt", "Shift"].includes(evt.key)) return;
		this.clear();
	}

	clear(): void {
		this.last = null;
	}

	recent(): PointerRecord | null {
		if (!this.last) return null;
		if (Date.now() - this.last.time > POINTER_WINDOW_MS) {
			this.last = null;
			return null;
		}
		return this.last;
	}

	/** True when the pointer moved more than a few pixels between pointerdown and this event (a drag). */
	moved(evt: MouseEvent): boolean {
		return Math.abs(evt.clientX - this.downX) > 4 || Math.abs(evt.clientY - this.downY) > 4;
	}
}

/** Window-level listeners for the tracker, registered on the main window and every popout window. */
export function attachTracker(plugin: NodeCardPlugin, win: Window): void {
	const opts = { capture: true, passive: true } as AddEventListenerOptions;
	const onPointer = (e: Event) => plugin.tracker.record(e as MouseEvent);
	plugin.registerDomEvent(win, "pointerdown", onPointer, opts);
	plugin.registerDomEvent(win, "click", onPointer, opts);
	plugin.registerDomEvent(win, "dblclick", onPointer, opts);
	plugin.registerDomEvent(win, "auxclick", onPointer, opts);
	plugin.registerDomEvent(win, "keydown", (e: KeyboardEvent) => plugin.tracker.onKey(e), opts);
}

/** The leaf whose view contains `el`, or null. */
export function leafForElement(plugin: NodeCardPlugin, el: Element | null): WorkspaceLeaf | null {
	if (!el) return null;
	let found: WorkspaceLeaf | null = null;
	plugin.app.workspace.iterateAllLeaves((leaf) => {
		if (!found && leaf.view?.containerEl?.contains(el)) found = leaf;
	});
	return found;
}

/**
 * Generic fallback: patch WorkspaceLeaf.openFile and Workspace.openLinkText so that an open caused by a recent
 * click inside a listed view type shows the card instead. Fails open: any error calls the original.
 */
export function installFallbackPatches(plugin: NodeCardPlugin): void {
	plugin.register(
		around(WorkspaceLeaf.prototype, {
			openFile(next) {
				return function (this: WorkspaceLeaf, file: TFile, openState?: OpenViewState) {
					try {
						if (file instanceof TFile && plugin.fallbackShouldIntercept(file)) {
							plugin.openCard(file, { origin: "fallback" });
							return Promise.resolve();
						}
					} catch (e) {
						console.error("[node-card] openFile fallback failed, opening normally", e);
					}
					return next.call(this, file, openState);
				};
			},
		}),
	);

	plugin.register(
		around(Workspace.prototype, {
			openLinkText(next) {
				return function (
					this: Workspace,
					linktext: string,
					sourcePath: string,
					newLeaf?: PaneType | boolean,
					openViewState?: OpenViewState,
				) {
					try {
						const dest = plugin.app.metadataCache.getFirstLinkpathDest(getLinkpath(linktext), sourcePath ?? "");
						if (dest && plugin.fallbackShouldIntercept(dest)) {
							plugin.openCard(dest, { origin: "fallback" });
							return Promise.resolve();
						}
						// Passing through (unresolved link, escape key, not a listed view): make sure the inner
						// openFile of this same call does not decide again.
						plugin.tracker.clear();
					} catch (e) {
						console.error("[node-card] openLinkText fallback failed, opening normally", e);
					}
					return next.call(this, linktext, sourcePath, newLeaf, openViewState);
				};
			},
		}),
	);
}

/**
 * Pure helpers with no dependency on the `obsidian` module, so they can be tested in Node against real notes.
 */

export const FALLBACK_ACCENT = "#22d3ee"; // cyan

export interface Palette {
	/** lower-case tag without '#' → hex colour */
	tags: Map<string, string>;
	/** lower-case frontmatter `type` value → hex colour */
	types: Map<string, string>;
}

export function emptyPalette(): Palette {
	return { tags: new Map(), types: new Map() };
}

export function rgbToHex(rgb: number): string {
	return "#" + (rgb >>> 0 & 0xffffff).toString(16).padStart(6, "0");
}

export function hexToRgbTriplet(hex: string): string {
	const n = parseInt(hex.replace("#", ""), 16);
	return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

/**
 * Parse `.obsidian/graph.json` colour groups. `tag:#water` queries map tags; `[type:x] OR [type:y]` queries map
 * frontmatter types. Earlier groups win, like in the graph (the first matching group colours a node).
 */
export function parsePalette(graphJson: string): Palette {
	const palette = emptyPalette();
	let data: unknown;
	try {
		data = JSON.parse(graphJson);
	} catch {
		return palette;
	}
	const groups = (data as { colorGroups?: unknown })?.colorGroups;
	if (!Array.isArray(groups)) return palette;
	for (const g of groups) {
		const query = typeof g?.query === "string" ? g.query.trim() : "";
		const rgb = g?.color?.rgb;
		if (!query || typeof rgb !== "number") continue;
		const hex = rgbToHex(rgb);
		const tag = /^tag:\s*#?([^\s()]+)$/i.exec(query);
		if (tag) {
			const key = tag[1].toLowerCase();
			if (!palette.tags.has(key)) palette.tags.set(key, hex);
			continue;
		}
		for (const m of query.matchAll(/\[type:\s*"?([^\]"]+)"?\]/gi)) {
			const key = m[1].trim().toLowerCase();
			if (!palette.types.has(key)) palette.types.set(key, hex);
		}
	}
	return palette;
}

/** Normalise frontmatter tags (string or list, with or without '#') to lower-case names without '#'. */
export function normaliseTags(raw: unknown): string[] {
	const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(/[,\s]+/) : [];
	const out: string[] = [];
	for (const t of list) {
		if (typeof t !== "string") continue;
		const name = t.trim().replace(/^#/, "").toLowerCase();
		if (name && !out.includes(name)) out.push(name);
	}
	return out;
}

/** Subject tags are the plain ones (`food`, `medical`); nested tags such as `type/note` are bookkeeping. */
export function subjectTags(tags: string[]): string[] {
	return tags.filter((t) => !t.includes("/"));
}

export interface NoteColour {
	color: string;
	source: "tag" | "type" | "fallback";
	tag?: string;
}

/** The note's primary subject colour: first tag with a colour group, else its type's group, else cyan. */
export function noteColour(palette: Palette, tags: string[], type?: unknown): NoteColour {
	for (const t of tags) {
		const c = palette.tags.get(t);
		if (c) return { color: c, source: "tag", tag: t };
	}
	if (typeof type === "string") {
		const c = palette.types.get(type.trim().toLowerCase());
		if (c) return { color: c, source: "type" };
	}
	return { color: FALLBACK_ACCENT, source: "fallback" };
}

export type ConfidenceKind = "evidence-based" | "practitioner" | "contested" | "folklore" | "other";

export function confidenceKind(raw: unknown): ConfidenceKind {
	const v = typeof raw === "string" ? raw.trim().toLowerCase() : "";
	if (v === "evidence-based" || v === "practitioner" || v === "contested" || v === "folklore") return v;
	return "other";
}

/** Normalise `source_urls` (list or single string) to http(s) URLs. */
export function sourceUrls(raw: unknown): string[] {
	const list = Array.isArray(raw) ? raw : typeof raw === "string" ? [raw] : [];
	const out: string[] = [];
	for (const u of list) {
		if (typeof u !== "string") continue;
		const s = u.trim();
		if (/^https?:\/\//i.test(s) && !out.includes(s)) out.push(s);
	}
	return out;
}

export function domainOf(url: string): string {
	try {
		return new URL(url).hostname.replace(/^www\./, "");
	} catch {
		return url;
	}
}

const PAGE = String.raw`p{1,2}\.\s?\d+(?:\s?[–—-]\s?\d+)?`;
const LIBRARY_RE = new RegExp(String.raw`library:\s*([^\n();]+?)\s+(${PAGE}(?:\s?,\s?${PAGE})*)`, "g");

/** `library: <path> p.<n>` citations in the note body, de-duplicated, in order of appearance. */
export function libraryCitations(body: string): string[] {
	const out: string[] = [];
	for (const m of body.matchAll(LIBRARY_RE)) {
		const cite = `${m[1].trim()} ${m[2].replace(/\s+/g, " ").trim()}`;
		if (!out.includes(cite)) out.push(cite);
	}
	return out;
}

export interface MarkdownChunk {
	md: string;
	/** The chunk starts in the middle of a table; its first two lines are the repeated table header. */
	tableContinuation: boolean;
}

const TABLE_SEP_RE = /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/;

/**
 * Split Markdown into chunks of roughly `targetLines` lines so a large note can be rendered progressively.
 * Splits only at block boundaries outside fenced code / math: before a heading, after a blank line, or before a
 * top-level list item. Never inside a blockquote/callout run. A long table is split between rows and the next
 * chunk repeats the table header (flagged with `tableContinuation`).
 */
export function splitMarkdown(md: string, targetLines = 120): MarkdownChunk[] {
	const lines = md.split("\n");
	if (lines.length <= targetLines) return [{ md, tableContinuation: false }];
	const chunks: MarkdownChunk[] = [];
	let start = 0;
	let prefix: string[] = [];
	let fence: string | null = null;
	let math = false;
	let tableHeader: string[] | null = null;
	const isRow = (l: string | undefined) => !!l && /^\s*\|/.test(l);
	const isQuote = (l: string | undefined) => !!l && /^\s*>/.test(l);
	const flush = (end: number, nextPrefix: string[]) => {
		chunks.push({ md: prefix.concat(lines.slice(start, end)).join("\n"), tableContinuation: prefix.length > 0 });
		start = end;
		prefix = nextPrefix;
	};
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		const f = /^\s*(`{3,}|~{3,})/.exec(line);
		if (f) {
			if (!fence) fence = f[1][0];
			else if (f[1][0] === fence) fence = null;
		} else if (!fence && /^\s*\$\$\s*$/.test(line)) {
			math = !math;
		}
		if (fence || math) continue;
		// Track the header of the table we are in.
		if (isRow(line)) {
			if (!isRow(lines[i - 1]) && TABLE_SEP_RE.test(lines[i + 1] ?? "")) tableHeader = [line, lines[i + 1]];
		} else {
			tableHeader = null;
		}
		const size = i + 1 - start + prefix.length;
		if (size < targetLines || i + 1 >= lines.length) continue;
		const next = lines[i + 1];
		if (isRow(line) && isRow(next)) {
			// Inside a table: split between body rows (never right after the header or separator).
			if (tableHeader && !TABLE_SEP_RE.test(line) && line !== tableHeader[0]) flush(i + 1, tableHeader.slice());
			continue;
		}
		if (isQuote(line) && isQuote(next)) continue;
		const boundary =
			(line.trim() === "" && !isQuote(next) && !/^\s+\S/.test(next)) ||
			/^#{1,6}\s/.test(next) ||
			(/^([-*+]|\d+[.)])\s/.test(next) && !isRow(line) && !isQuote(line));
		if (boundary) flush(i + 1, []);
	}
	if (start < lines.length) flush(lines.length, []);
	return chunks;
}

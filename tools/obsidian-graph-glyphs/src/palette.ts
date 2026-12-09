import { GLYPHS, GlyphDef, DARK_ICON, LIGHT_ICON } from "./icons";
import { hexToInt, luminance } from "./color";

export interface ResolvedGlyph {
	def: GlyphDef;
	badge: number; // 0xRRGGBB
	icon: string; // CSS color used to rasterize the icon
	source: "graph.json" | "fallback";
}

/** Extract `tag:#name` → rgb from graph.json colorGroups. Only exact single-tag queries count. */
export function parseGraphColorGroups(json: string): Map<string, number> {
	const out = new Map<string, number>();
	let data: unknown;
	try {
		data = JSON.parse(json);
	} catch {
		return out;
	}
	const groups = (data as { colorGroups?: unknown }).colorGroups;
	if (!Array.isArray(groups)) return out;
	for (const g of groups) {
		const query = typeof g?.query === "string" ? g.query.trim() : "";
		const m = /^tag:#([^\s#"()[\]]+)$/i.exec(query);
		const rgb = g?.color?.rgb;
		if (!m || typeof rgb !== "number") continue;
		const tag = m[1].toLowerCase();
		if (!out.has(tag)) out.set(tag, rgb & 0xffffff); // first group wins, as in Obsidian
	}
	return out;
}

export function resolvePalette(groups: Map<string, number>): Map<string, ResolvedGlyph> {
	const out = new Map<string, ResolvedGlyph>();
	for (const def of GLYPHS) {
		const fallback = hexToInt(def.badge);
		const fromGraph = groups.get(def.tag);
		if (fromGraph === undefined || fromGraph === fallback) {
			out.set(def.tag, { def, badge: fallback, icon: def.icon, source: fromGraph === undefined ? "fallback" : "graph.json" });
		} else {
			// The user recolored this tag: pick the icon color by contrast.
			out.set(def.tag, { def, badge: fromGraph, icon: luminance(fromGraph) > 0.45 ? DARK_ICON : LIGHT_ICON, source: "graph.json" });
		}
	}
	return out;
}

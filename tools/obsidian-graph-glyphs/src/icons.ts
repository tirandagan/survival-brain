// Icon sources are bundled as text by esbuild (loader ".svg": "text").
import water from "../icons/water.svg";
import food from "../icons/food.svg";
import medical from "../icons/medical.svg";
import shelter from "../icons/shelter.svg";
import energy from "../icons/energy.svg";
import communications from "../icons/communications.svg";
import navigation from "../icons/navigation.svg";
import security from "../icons/security.svg";
import nbcEmp from "../icons/nbc-emp.svg";
import homesteading from "../icons/homesteading.svg";
import bushcraft from "../icons/bushcraft.svg";
import planning from "../icons/planning.svg";
import military from "../icons/military.svg";
import scenarios from "../icons/scenarios.svg";
import household from "../icons/household.svg";
import library from "../icons/library.svg";
import meta from "../icons/meta.svg";
import note from "../icons/note.svg";

export const DARK_ICON = "#1a1a1a";
export const LIGHT_ICON = "#ffffff";

export interface GlyphDef {
	/** Subject tag without "#", lower case. */
	tag: string;
	/** What the icon shows, for the settings table and preview. */
	concept: string;
	/** SVG source (24x24 viewBox, currentColor). */
	svg: string;
	/** Fallback badge color when graph.json has no `tag:#<tag>` group. */
	badge: string;
	/** Icon color from the design table. */
	icon: string;
}

/** Order matters only for display. */
export const GLYPHS: GlyphDef[] = [
	{ tag: "water", concept: "wavy water lines", svg: water, badge: "#1E88E5", icon: LIGHT_ICON },
	{ tag: "food", concept: "fork and spoon", svg: food, badge: "#FB8C00", icon: LIGHT_ICON },
	{ tag: "medical", concept: "outline cross + heartbeat", svg: medical, badge: "#E53935", icon: LIGHT_ICON },
	{ tag: "shelter", concept: "house with door", svg: shelter, badge: "#8D6E63", icon: LIGHT_ICON },
	{ tag: "energy", concept: "lightning bolt", svg: energy, badge: "#FDD835", icon: DARK_ICON },
	{ tag: "communications", concept: "radio mast + signal arcs", svg: communications, badge: "#8E24AA", icon: LIGHT_ICON },
	{ tag: "navigation", concept: "compass", svg: navigation, badge: "#00ACC1", icon: LIGHT_ICON },
	{ tag: "security", concept: "shield with check", svg: security, badge: "#546E7A", icon: LIGHT_ICON },
	{ tag: "nbc-emp", concept: "radiation trefoil", svg: nbcEmp, badge: "#C6FF00", icon: DARK_ICON },
	{ tag: "homesteading", concept: "seedling", svg: homesteading, badge: "#43A047", icon: LIGHT_ICON },
	{ tag: "bushcraft", concept: "campfire", svg: bushcraft, badge: "#1B5E20", icon: LIGHT_ICON },
	{ tag: "planning", concept: "clipboard with check", svg: planning, badge: "#EC407A", icon: LIGHT_ICON },
	{ tag: "military", concept: "rank chevrons", svg: military, badge: "#827717", icon: LIGHT_ICON },
	{ tag: "scenarios", concept: "cyclone symbol", svg: scenarios, badge: "#5C6BC0", icon: LIGHT_ICON },
	{ tag: "household", concept: "padlock", svg: household, badge: "#F5F5F5", icon: DARK_ICON },
	{ tag: "library", concept: "open book", svg: library, badge: "#78909C", icon: LIGHT_ICON },
	{ tag: "meta", concept: "hub network", svg: meta, badge: "#9E9E9E", icon: LIGHT_ICON },
];

/** Used for notes without a known subject tag when "keep default circle" is off. */
export const UNTAGGED_GLYPH: GlyphDef = {
	tag: "(untagged)",
	concept: "note page",
	svg: note,
	badge: "#616161",
	icon: LIGHT_ICON,
};

export const GLYPH_BY_TAG: Map<string, GlyphDef> = new Map(GLYPHS.map((g) => [g.tag, g]));

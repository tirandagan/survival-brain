// DOM-only badge composition (no PIXI). Shared by the plugin and icons/preview.html.
import { darken, intToHex } from "./color";

/** Texture edge length. Power of two so the GPU can build mipmaps. */
export const TEXTURE_SIZE = 256;
/** Ring width as a fraction of the badge diameter (~1 px for a 16-25 px node). */
export const RING_FRACTION = 0.045;
/** Ring color = badge color darkened by this much. */
export const RING_DARKEN = 0.35;

export interface BadgeLook {
	badge: number; // 0xRRGGBB
	ring: boolean;
	/** Icon size as a fraction of the disc diameter (brief default 0.65). */
	iconScale: number;
}

/**
 * Rasterize an SVG (24x24 viewBox, currentColor) once, at `px` pixels, in a fixed color.
 * `currentColor` does not inherit into an <img>, so it is substituted in the source.
 */
export async function rasterizeSvg(svg: string, color: string, px = TEXTURE_SIZE): Promise<HTMLImageElement> {
	const src = svg
		.replace(/currentColor/g, color)
		.replace("<svg ", `<svg width="${px}" height="${px}" `);
	const img = new Image(px, px);
	img.decoding = "async";
	img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
	await img.decode();
	return img;
}

/** Draw disc + optional ring + icon into a square canvas. */
export function composeBadge(icon: CanvasImageSource, look: BadgeLook, size = TEXTURE_SIZE, doc: Document = document): HTMLCanvasElement {
	const canvas = doc.createElement("canvas");
	canvas.width = canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("graph-glyphs: 2D canvas unavailable");
	const c = size / 2;
	const r = c - 1; // keep 1 px for the antialiased edge
	ctx.beginPath();
	ctx.arc(c, c, r, 0, Math.PI * 2);
	ctx.fillStyle = intToHex(look.badge);
	ctx.fill();
	if (look.ring) {
		const w = Math.max(1, RING_FRACTION * size);
		ctx.beginPath();
		ctx.arc(c, c, r - w / 2, 0, Math.PI * 2);
		ctx.lineWidth = w;
		ctx.strokeStyle = intToHex(darken(look.badge, RING_DARKEN));
		ctx.stroke();
	}
	const s = Math.round(size * look.iconScale);
	ctx.imageSmoothingEnabled = true;
	ctx.imageSmoothingQuality = "high";
	ctx.drawImage(icon, (size - s) / 2, (size - s) / 2, s, s);
	return canvas;
}

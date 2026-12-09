import { BadgeLook, composeBadge, rasterizeSvg, TEXTURE_SIZE } from "./badge";
import { GlyphDef } from "./icons";

/** The parts of PIXI 7.2.4 this plugin touches. Obsidian loads PIXI as a window global. */
export interface PixiTexture {
	destroy(destroyBase?: boolean): void;
}
export interface PixiGlobal {
	Sprite: new (texture: unknown) => never;
	Texture: { from(source: HTMLCanvasElement, options?: Record<string, unknown>): PixiTexture };
	MIPMAP_MODES?: { ON: number };
	SCALE_MODES?: { LINEAR: number };
}

export function getPixi(): PixiGlobal | null {
	const w = window as unknown as { PIXI?: PixiGlobal };
	return w.PIXI && typeof w.PIXI.Texture?.from === "function" ? w.PIXI : null;
}

export interface GlyphSpec {
	key: string;
	def: GlyphDef;
	badge: number;
	icon: string;
}

/**
 * Icons are rasterized once per (svg, icon color) at TEXTURE_SIZE.
 * Badge canvases (disc + ring + icon) are recomposed only when the palette or look settings change.
 * GPU textures are created lazily on first use and shared by every graph view.
 */
export class GlyphTextures {
	private icons = new Map<string, HTMLImageElement>();
	private canvases = new Map<string, HTMLCanvasElement>();
	private textures = new Map<string, PixiTexture>();
	private generation = 0;

	async build(specs: GlyphSpec[], look: Omit<BadgeLook, "badge">): Promise<boolean> {
		const gen = ++this.generation;
		const next = new Map<string, HTMLCanvasElement>();
		for (const s of specs) {
			const iconKey = s.def.tag + "|" + s.icon;
			let img = this.icons.get(iconKey);
			if (!img) {
				img = await rasterizeSvg(s.def.svg, s.icon, TEXTURE_SIZE);
				this.icons.set(iconKey, img);
			}
			if (gen !== this.generation) return false; // superseded by a newer build
			next.set(s.key, composeBadge(img, { ...look, badge: s.badge }));
		}
		this.destroyTextures();
		this.canvases = next;
		return true;
	}

	canvas(key: string): HTMLCanvasElement | undefined {
		return this.canvases.get(key);
	}

	texture(key: string): PixiTexture | null {
		const cached = this.textures.get(key);
		if (cached) return cached;
		const canvas = this.canvases.get(key);
		const PIXI = getPixi();
		if (!canvas || !PIXI) return null;
		const tex = PIXI.Texture.from(canvas, {
			mipmap: PIXI.MIPMAP_MODES?.ON ?? 2,
			scaleMode: PIXI.SCALE_MODES?.LINEAR ?? 1,
		});
		this.textures.set(key, tex);
		return tex;
	}

	/** Call only after every sprite using these textures has been removed. */
	destroyTextures(): void {
		for (const t of this.textures.values()) t.destroy(true);
		this.textures.clear();
	}

	destroy(): void {
		this.generation++;
		this.destroyTextures();
		this.canvases.clear();
		this.icons.clear();
	}
}

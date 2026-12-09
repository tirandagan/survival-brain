// Bundled into icons/preview.html by scripts/build-preview.mjs. Uses the same composer as the plugin.
import { composeBadge, rasterizeSvg, TEXTURE_SIZE } from "./badge";
import { GLYPHS, UNTAGGED_GLYPH, GlyphDef } from "./icons";
import { hexToInt } from "./color";

const SIZES = [12, 16, 24, 48];
const ALL: GlyphDef[] = [...GLYPHS, UNTAGGED_GLYPH];
const icons = new Map<string, HTMLImageElement>();
let badges = new Map<string, HTMLCanvasElement>();
let seed = 7;

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** Repeated halving then a final step: close to what GPU mipmapping does when minifying. */
function downscale(src: HTMLCanvasElement, px: number): HTMLCanvasElement {
	let cur = src;
	while (cur.width / 2 >= px) {
		const c = document.createElement("canvas");
		c.width = c.height = Math.max(1, Math.round(cur.width / 2));
		const x = c.getContext("2d")!;
		x.imageSmoothingQuality = "high";
		x.drawImage(cur, 0, 0, c.width, c.height);
		cur = c;
	}
	const out = document.createElement("canvas");
	out.width = out.height = px;
	const x = out.getContext("2d")!;
	x.imageSmoothingQuality = "high";
	x.drawImage(cur, 0, 0, px, px);
	return out;
}

function look() {
	return {
		ring: $<HTMLInputElement>("ring").checked,
		iconScale: Number($<HTMLInputElement>("scale").value) / 100,
	};
}

async function rebuild() {
	const l = look();
	$("scaleOut").textContent = Math.round(l.iconScale * 100) + "%";
	const next = new Map<string, HTMLCanvasElement>();
	for (const g of ALL) {
		let img = icons.get(g.tag);
		if (!img) {
			img = await rasterizeSvg(g.svg, g.icon, TEXTURE_SIZE);
			icons.set(g.tag, img);
		}
		next.set(g.tag, composeBadge(img, { ...l, badge: hexToInt(g.badge) }));
	}
	badges = next;
	renderTable();
	renderCluster();
}

function badgeCanvas(tag: string, css: number): HTMLCanvasElement {
	const dpr = window.devicePixelRatio || 1;
	const c = downscale(badges.get(tag)!, Math.round(css * dpr));
	c.style.width = c.style.height = css + "px";
	return c;
}

function renderTable() {
	const tbody = $("rows");
	tbody.replaceChildren();
	for (const g of ALL) {
		const tr = document.createElement("tr");
		const name = document.createElement("td");
		name.innerHTML = `<b>${g.tag}</b><br><small>${g.concept} · ${g.badge}</small>`;
		tr.appendChild(name);
		for (const s of SIZES) {
			const td = document.createElement("td");
			td.appendChild(badgeCanvas(g.tag, s));
			tr.appendChild(td);
		}
		// 12 px at 1x device pixels, magnified 4x with nearest neighbour: the real pixels.
		const td = document.createElement("td");
		const one = downscale(badges.get(g.tag)!, 12);
		const big = document.createElement("canvas");
		big.width = big.height = 48;
		const x = big.getContext("2d")!;
		x.imageSmoothingEnabled = false;
		x.drawImage(one, 0, 0, 48, 48);
		big.className = "pixel";
		td.appendChild(big);
		tr.appendChild(td);
		tbody.appendChild(tr);
	}
}

function rand() {
	// mulberry32
	seed |= 0;
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function renderCluster() {
	const W = 260, H = 160;
	const dpr = window.devicePixelRatio || 1;
	const host = $("cluster");
	const c = document.createElement("canvas");
	c.width = W * dpr;
	c.height = H * dpr;
	c.style.width = W + "px";
	c.style.height = H + "px";
	const ctx = c.getContext("2d")!;
	const s0 = seed;
	const placed: Array<{ x: number; y: number; d: number; tag: string }> = [];
	for (let i = 0; i < 30; i++) {
		const g = ALL[Math.floor(rand() * GLYPHS.length)];
		const d = 12 + Math.round(rand() * 10);
		placed.push({ x: 40 + rand() * (W - 80), y: 30 + rand() * (H - 60), d, tag: g.tag });
	}
	// a few link lines, like the graph
	ctx.strokeStyle = document.body.classList.contains("light") ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.2)";
	ctx.lineWidth = dpr;
	for (let i = 1; i < placed.length; i += 2) {
		ctx.beginPath();
		ctx.moveTo(placed[i].x * dpr, placed[i].y * dpr);
		ctx.lineTo(placed[i - 1].x * dpr, placed[i - 1].y * dpr);
		ctx.stroke();
	}
	for (const p of placed) {
		const b = downscale(badges.get(p.tag)!, Math.round(p.d * dpr));
		ctx.drawImage(b, (p.x - p.d / 2) * dpr, (p.y - p.d / 2) * dpr);
	}
	seed = s0;
	host.replaceChildren(c);
	const zoom = document.createElement("canvas");
	zoom.width = W * 2 * dpr;
	zoom.height = H * 2 * dpr;
	zoom.style.width = W * 2 + "px";
	zoom.style.height = H * 2 + "px";
	const z = zoom.getContext("2d")!;
	z.imageSmoothingEnabled = false;
	z.drawImage(c, 0, 0, zoom.width, zoom.height);
	host.appendChild(zoom);
}

$("bg").addEventListener("change", (e) => {
	document.body.classList.toggle("light", (e.target as HTMLInputElement).checked);
	renderCluster();
});
$("ring").addEventListener("change", rebuild);
$("scale").addEventListener("input", rebuild);
$("shuffle").addEventListener("click", () => {
	seed = Math.floor(Math.random() * 1e9);
	renderCluster();
});
if (location.hash === "#light") {
	$<HTMLInputElement>("bg").checked = true;
	document.body.classList.add("light");
}
rebuild().catch((e) => {
	$("err").textContent = "Preview failed: " + e;
});

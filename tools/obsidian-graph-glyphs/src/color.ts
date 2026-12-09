export function hexToInt(hex: string): number {
	return parseInt(hex.replace("#", ""), 16) & 0xffffff;
}

export function intToHex(n: number): string {
	return "#" + (n & 0xffffff).toString(16).padStart(6, "0").toUpperCase();
}

/** Multiply each channel by (1 - amount). darken(c, 0.35) = 35% darker. */
export function darken(rgb: number, amount: number): number {
	const k = 1 - amount;
	const r = Math.round(((rgb >> 16) & 255) * k);
	const g = Math.round(((rgb >> 8) & 255) * k);
	const b = Math.round((rgb & 255) * k);
	return (r << 16) | (g << 8) | b;
}

/** WCAG relative luminance, 0..1. */
export function luminance(rgb: number): number {
	const lin = (c: number) => {
		const s = c / 255;
		return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
	};
	return 0.2126 * lin((rgb >> 16) & 255) + 0.7152 * lin((rgb >> 8) & 255) + 0.0722 * lin(rgb & 255);
}

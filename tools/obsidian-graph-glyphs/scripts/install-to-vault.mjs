// Copies the built plugin into the vault: <repo>/vaults/.obsidian/plugins/graph-glyphs/
// Writes only main.js, manifest.json, styles.css. Does NOT enable the plugin
// (community-plugins.json is left untouched on purpose).
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dest = resolve(root, "../../vaults/.obsidian/plugins/graph-glyphs");
for (const f of ["main.js", "manifest.json", "styles.css"]) {
	if (!existsSync(join(root, f))) throw new Error(`${f} missing: run npm run build first`);
}
mkdirSync(dest, { recursive: true });
for (const f of ["main.js", "manifest.json", "styles.css"]) copyFileSync(join(root, f), join(dest, f));
console.log("installed to " + dest);

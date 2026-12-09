// Copies the built plugin into the survival-brain vault. Only main.js, manifest.json and styles.css.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const target = path.resolve(root, "../../vaults/.obsidian/plugins/node-card");

if (!fs.existsSync(path.resolve(target, "../.."))) {
  console.error(`Vault config folder not found: ${path.resolve(target, "../..")}`);
  process.exit(1);
}
fs.mkdirSync(target, { recursive: true });
for (const f of ["main.js", "manifest.json", "styles.css"]) {
  fs.copyFileSync(path.join(root, f), path.join(target, f));
  console.log(`copied ${f} -> ${path.join(target, f)}`);
}

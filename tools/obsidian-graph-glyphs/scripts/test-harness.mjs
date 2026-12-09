// Runs test/harness.ts (decorator vs. core-shaped mock nodes) and test/smoke.ts (full plugin vs.
// stub obsidian module) in headless Chrome with software WebGL, using Obsidian's own PIXI 7.2.4.
//
//   node scripts/test-harness.mjs --pixi /path/to/pixi.min.js [--chrome google-chrome]
//
// pixi.min.js: extract lib/pixi.min.js from Obsidian's obsidian-<ver>.asar, or use pixi.js@7.2.4's
// dist/pixi.min.js. It is not committed here.
import esbuild from "esbuild";
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const pixi = arg("--pixi");
const chrome = arg("--chrome", "google-chrome");
if (!pixi) { console.error("usage: node scripts/test-harness.mjs --pixi <pixi.min.js>"); process.exit(2); }
const out = join(root, "test/build");
mkdirSync(out, { recursive: true });
copyFileSync(pixi, join(out, "pixi.min.js"));
for (const name of ["harness", "smoke"]) {
	await esbuild.build({
		entryPoints: [join(root, `test/${name}.ts`)], bundle: true, format: "iife", outfile: join(out, `${name}.js`),
		loader: { ".svg": "text", ".json": "text" }, alias: { obsidian: join(root, "test/obsidian-stub.ts") }, logLevel: "warning",
	});
	writeFileSync(join(out, `${name}.html`), `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><script src="pixi.min.js"></script><script src="${name}.js"></script></body></html>`);
}
const server = createServer((req, res) => {
	let body;
	const f = join(out, req.url.split("?")[0]);
	try { body = readFileSync(f); } catch { res.writeHead(404); res.end(); return; }
	res.writeHead(200, { "content-type": extname(f) === ".html" ? "text/html" : "text/javascript" });
	res.end(body);
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const port = server.address().port;
let failed = false;
for (const name of ["harness", "smoke"]) {
	// Async: the HTTP server above runs on this event loop and must keep serving while Chrome runs.
	const dom = await new Promise((resolve) => {
		execFile(chrome, ["--headless=new", "--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
			"--virtual-time-budget=90000", "--dump-dom", `http://127.0.0.1:${port}/${name}.html`],
			{ encoding: "utf8", timeout: 280000, maxBuffer: 16 << 20 },
			(err, stdout) => resolve(stdout || String(err)));
	});
	const m = /<pre id="out">([\s\S]*?)<\/pre>/.exec(dom);
	const text = m ? m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") : "no output (page did not finish)";
	console.log(`== ${name}\n${text}\n`);
	if (!/SUMMARY ALL PASS/.test(text)) failed = true;
}
server.close();
process.exit(failed ? 1 : 0);

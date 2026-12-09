import GraphGlyphsPlugin from "../src/main";
import { Events, TFile, controls } from "obsidian";
import graphJson from "../../../vaults/.obsidian/graph.json";
declare const PIXI: any;
const out: string[] = []; let fails = 0; const errs: string[] = [];
const oe = console.error; console.error = (...a: any[]) => { errs.push(a.map(String).join(" ")); oe(...a); };
const check = (n: string, ok: boolean, d = "") => { out.push((ok ? "PASS " : "FAIL ") + n + (d ? "  [" + d + "]" : "")); if (!ok) fails++; };

class Node { rendered = false; circle: any = null; x = 0; y = 0; weight = 0;
  constructor(public renderer: any, public id: string, public type: string) {}
  initGraphics() { if (this.rendered) return false; this.rendered = true; const e = this.circle = new PIXI.Graphics(); e.eventMode = "static"; e.beginFill(0xffffff); e.drawCircle(100, 100, 100); e.endFill(); e.pivot.set(100, 100); this.renderer.hanger.addChild(e); return true; }
  clearGraphics() { if (!this.rendered) return; this.rendered = false; const t = this.circle; this.circle = null; t.parent?.removeChild(t); t.destroy(); }
  render() { const s = Math.max(8, Math.min(Math.sqrt(this.weight + 1) * 3, 30)); this.circle.position.set(this.x, this.y); this.circle.scale.set(s / 100); }
}
class Renderer { nodes: Node[] = []; nodeLookup: Record<string, Node> = {}; destroyed = false; app: any; hanger: any;
  constructor() { this.app = new PIXI.Application({ width: 200, height: 100, autoStart: false, preserveDrawingBuffer: true }); this.hanger = new PIXI.Container(); this.app.stage.addChild(this.hanger); }
  changed() {} setData(ids: Array<[string, string]>) { ids.forEach(([id, t], i) => { const n = new Node(this, id, t); n.x = 20 + i * 30; n.y = 50; this.nodes.push(n); this.nodeLookup[id] = n; }); }
  frame() { for (const n of this.nodes) { n.initGraphics(); n.render(); } this.app.renderer.render(this.app.stage); }
}
const fm: Record<string, any> = {
  "w.md": { tags: ["water", "food"] }, "f.md": { tags: "#food" }, "x.md": { tags: ["#domain/foo", "water"] },
  "n.md": {}, "h.md": { tags: ["household"] }, "Cap.md": { tags: ["Medical"] },
};
const meta = new Events() as any; meta.getCache = (p: string) => (p in fm ? { frontmatter: fm[p] } : null);
const ws = new Events() as any; const leaves: any[] = [];
ws.onLayoutReady = (cb: any) => setTimeout(cb, 0); ws.getLeavesOfType = (t: string) => leaves.filter((l) => l.type === t);
const app = { vault: { configDir: ".obsidian", adapter: { exists: async (p: string) => p === ".obsidian/graph.json", read: async () => graphJson } }, metadataCache: meta, workspace: ws };

(async () => {
  const R = new Renderer(); R.setData([["w.md", ""], ["f.md", ""], ["x.md", ""], ["n.md", ""], ["h.md", "focused"], ["Cap.md", ""], ["tag", "tag"]]); R.frame();
  leaves.push({ type: "graph", view: { renderer: R } }, { type: "localgraph", view: {} /* deferred: no renderer */ });
  const plugin = new (GraphGlyphsPlugin as any)(app, { id: "graph-glyphs" });
  const origInit = Node.prototype.initGraphics;
  await plugin.onload();
  await new Promise((r) => setTimeout(r, 50)); // onLayoutReady + async palette
  for (let i = 0; i < 50 && !plugin.glyphs.canvas("water"); i++) await new Promise((r) => setTimeout(r, 50));
  R.frame();
  const has = (id: string) => (R.nodeLookup[id].circle.children.length === 1);
  const tex = (id: string) => R.nodeLookup[id].circle.children[0]?.texture;
  check("palette read from graph.json", [...plugin.palette.values()].filter((p: any) => p.source === "graph.json").length === 17, String([...plugin.palette.values()].filter((p: any) => p.source === "graph.json").length));
  check("first tag wins (water,food → water)", has("w.md") && tex("w.md") === plugin.glyphs.texture("water"));
  check("string tag '#food' works", has("f.md") && tex("f.md") === plugin.glyphs.texture("food"));
  check("unknown first tag keeps default", !has("x.md"));
  check("no tags keeps default", !has("n.md"));
  check("focused node badged (household)", has("h.md"));
  check("tag case-insensitive (Medical)", has("Cap.md"));
  check("tag node untouched", !has("tag"));
  check("deferred localgraph leaf skipped without error", errs.length === 0);
  // metadata change
  fm["n.md"] = { tags: ["energy"] }; meta.trigger("changed", new TFile("n.md"));
  check("metadata change adds badge", has("n.md") && tex("n.md") === plugin.glyphs.texture("energy"));
  // settings: untagged off → note badge
  plugin.tabs[0].display();
  await controls["Untagged notes keep the default circle"].fire(false);
  check("untagged option off → x.md gets note badge", has("x.md") && tex("x.md") === plugin.glyphs.texture("(untagged)"));
  check("tag node still untouched", !has("tag"));
  await controls["Untagged notes keep the default circle"].fire(true);
  check("untagged option back on → default circle", !has("x.md"));
  // ring + scale rebuild
  const before = tex("w.md");
  await controls["Outline ring"].fire(false);
  check("ring toggle rebuilds texture (old one freed)", has("w.md") && tex("w.md") !== before && before.baseTexture === null);
  await controls["Icon scale"].fire(50);
  check("icon scale rebuilds", has("w.md") && plugin.settings.iconScale === 0.5);
  await controls["Show glyph badges"].fire(false);
  check("enable toggle off removes badges", R.nodes.every((n) => n.circle.children.length === 0));
  await controls["Show glyph badges"].fire(true);
  check("enable toggle on restores", has("w.md"));
  await controls["Subject colors"].fire();
  check("reload from graph.json keeps badges", has("w.md"));
  check("settings table rendered", plugin.tabs[0].containerEl.querySelectorAll("tbody tr").length === 18, String(plugin.tabs[0].containerEl.querySelectorAll("tbody tr").length));
  // new graph view opened later
  const R2 = new Renderer(); leaves.push({ type: "localgraph", view: { renderer: R2 } }); ws.trigger("layout-change");
  R2.setData([["f.md", ""]]); R2.frame();
  check("view opened later is decorated", R2.nodeLookup["f.md"].circle.children.length === 1);
  plugin.onunload();
  check("unload restores node prototype", Node.prototype.initGraphics === origInit);
  check("unload removes all badges + fill skip", [...R.nodes, ...R2.nodes].every((n) => n.circle.children.length === 0 && !Object.prototype.hasOwnProperty.call(n.circle, "_render")));
  R.frame(); R2.frame();
  check("rendering after unload has no errors", errs.length === 0, errs.join(" | "));
})().catch((e) => check("smoke crashed", false, String(e?.stack || e))).finally(() => {
  const pre = document.createElement("pre"); pre.id = "out"; pre.textContent = out.join("\n") + `\nSUMMARY ${fails ? fails + " FAILED" : "ALL PASS"}`; document.body.appendChild(pre);
});

import { GraphDecorator, GraphNode, GraphRenderer, PixiLike } from "../src/graph";
import { GlyphTextures, getPixi } from "../src/textures";
import { GLYPHS } from "../src/icons";
import { hexToInt } from "../src/color";
declare const PIXI: any;

const results: string[] = [];
let failures = 0;
const errors: string[] = [];
const origErr = console.error;
console.error = (...a: unknown[]) => { errors.push(a.map(String).join(" ")); origErr(...a); };
window.addEventListener("error", (e) => errors.push("window.error " + e.message));
function check(name: string, ok: boolean, detail = "") { results.push((ok ? "PASS " : "FAIL ") + name + (detail ? "  [" + detail + "]" : "")); if (!ok) failures++; }

// ---- mock of the core node / renderer, mirroring Obsidian 1.15.1 app.js (see RESEARCH.md) ----
const R = 100;
class MockNode {
  rendered = false; circle: any = null; weight = 0; x = 0; y = 0; fade = 1;
  constructor(public renderer: MockRenderer, public id: string, public type: string) {}
  initGraphics() {
    if (this.rendered) return false;
    this.rendered = true;
    const e = this.circle = new PIXI.Graphics();
    e.eventMode = "static"; e.beginFill(0xffffff); e.drawCircle(R, R, R); e.endFill();
    e.pivot.x = R; e.pivot.y = R; e.zIndex = 1; e.alpha = 1; e.tint = 0x888888;
    this.renderer.hanger.addChild(e);
    return true;
  }
  clearGraphics() {
    if (!this.rendered) return;
    this.rendered = false;
    const t = this.circle; this.circle = null;
    if (t) { t.parent && t.parent.removeChild(t); t.destroy(); }
  }
  getSize() { return this.renderer.fNodeSizeMult * Math.max(8, Math.min(Math.sqrt(this.weight + 1) * 3, 30)); }
  render() {
    const c = this.getSize(), f = this.renderer.nodeScale, r = this.circle;
    r.x = this.x; r.y = this.y; r.scale.x = r.scale.y = c / 100 * f; r.alpha = this.fade;
  }
}
class MockRenderer {
  nodes: MockNode[] = []; nodeLookup: Record<string, MockNode> = {}; destroyed = false; changedCount = 0;
  fNodeSizeMult = 1; nodeScale = 1; app: any; hanger: any;
  constructor(w = 300, h = 200) {
    this.app = new PIXI.Application({ width: w, height: h, backgroundColor: 0x1e1e1e, antialias: false, preserveDrawingBuffer: true, autoStart: false });
    document.body.appendChild(this.app.view);
    this.hanger = new PIXI.Container(); this.hanger.sortableChildren = true;
    this.app.stage.eventMode = "static"; this.app.stage.addChild(this.hanger);
  }
  changed() { this.changedCount++; }
  setData(d: { nodes: Array<[string, string, number, number, number?]> }) {
    for (const [id, type, x, y, w] of d.nodes) {
      const n = new MockNode(this, id, type); n.x = x; n.y = y; n.weight = w ?? 0;
      this.nodes.push(n); this.nodeLookup[id] = n;
    }
  }
  frame() { for (const n of this.nodes) { n.initGraphics(); n.render(); } this.app.renderer.render(this.app.stage); }
  destroyGraphics() { for (const n of this.nodes) n.clearGraphics(); this.app.destroy(true, { children: true, texture: true, baseTexture: true }); this.destroyed = true; }
}
// -----------------------------------------------------------------------------------------------

function pixel(r: MockRenderer, x: number, y: number): number[] {
  const c = document.createElement("canvas"); c.width = r.app.view.width; c.height = r.app.view.height;
  const ctx = c.getContext("2d")!; ctx.drawImage(r.app.view, 0, 0);
  return Array.from(ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data);
}
const near = (p: number[], rgb: number, tol = 12) => Math.abs(p[0] - ((rgb >> 16) & 255)) <= tol && Math.abs(p[1] - ((rgb >> 8) & 255)) <= tol && Math.abs(p[2] - (rgb & 255)) <= tol;

async function main() {
  const tags: Record<string, string> = { "a.md": "water", "b.md": "energy", "c.md": "household", "e.md": "medical", "f.md": "food" };
  const glyphs = new GlyphTextures();
  const palette = new Map(GLYPHS.map((g) => [g.tag, g]));
  await glyphs.build(GLYPHS.map((g) => ({ key: g.tag, def: g, badge: hexToInt(g.badge), icon: g.icon })), { ring: true, iconScale: 0.65 });
  const deco = new GraphDecorator({
    textureFor: (n: GraphNode) => (tags[n.id] ? glyphs.texture(tags[n.id]) : null),
    getPixi: () => getPixi() as unknown as PixiLike,
    onError: (e) => console.error("[deco]", e),
  });

  const origInit = MockNode.prototype.initGraphics, origClear = MockNode.prototype.clearGraphics, origSetData = MockRenderer.prototype.setData;
  const A = new MockRenderer(), B = new MockRenderer();
  deco.attach(A as unknown as GraphRenderer); // no nodes yet: only setData patched
  check("renderer setData patched", MockRenderer.prototype.setData !== origSetData);
  check("node proto not patched before nodes exist", MockNode.prototype.initGraphics === origInit);
  A.setData({ nodes: [["a.md", "", 60, 60, 20], ["b.md", "", 150, 60, 30], ["c.md", "focused", 240, 60], ["t", "tag", 60, 150], ["u.md", "unresolved", 150, 150], ["img.png", "attachment", 240, 150], ["d.md", "", 200, 110]] });
  check("node proto patched via setData", MockNode.prototype.initGraphics !== origInit && MockNode.prototype.clearGraphics !== origClear);
  A.frame();
  const kids = (id: string) => A.nodeLookup[id].circle.children.length;
  check("tagged '' node gets badge", kids("a.md") === 1);
  check("focused node gets badge", kids("c.md") === 1);
  check("tag/unresolved/attachment untouched", kids("t") + kids("u.md") + kids("img.png") === 0);
  check("untagged note untouched", kids("d.md") === 0);
  const sp = A.nodeLookup["a.md"].circle.children[0];
  check("sprite not interactive", sp.eventMode === "none");
  check("decorated circle skips own fill", Object.prototype.hasOwnProperty.call(A.nodeLookup["a.md"].circle, "_render"));
  check("undecorated circle keeps own fill", !Object.prototype.hasOwnProperty.call(A.nodeLookup["d.md"].circle, "_render"));

  // colors: sample inside disc, outside icon (0.8 radius straight up)
  const na = A.nodeLookup["a.md"]; const rad = na.getSize() * A.nodeScale;
  A.nodeLookup["a.md"].circle.tint = 0xff00ff; A.app.renderer.render(A.app.stage);
  const pa = pixel(A, na.x, na.y - rad * 0.8);
  check("disc shows badge color, not core tint (tint does not inherit)", near(pa, 0x1e88e5), "px=" + pa.slice(0, 3));
  const nb = A.nodeLookup["b.md"]; const pb = pixel(A, nb.x, nb.y - nb.getSize() * 0.75);
  check("energy disc yellow", near(pb, 0xfdd835), "px=" + pb.slice(0, 3));
  const pd = pixel(A, A.nodeLookup["d.md"].x, A.nodeLookup["d.md"].y);
  check("untagged keeps core circle (tint 0x888888)", near(pd, 0x888888), "px=" + pd.slice(0, 3));
  // scale follows getSize/nodeScale
  const exp = (n: MockNode) => 2 * n.getSize() * A.nodeScale;
  const b1 = sp.getBounds().clone();
  check("badge diameter = 2*getSize*nodeScale", Math.abs(b1.width - exp(na)) < 0.5, `${b1.width.toFixed(2)} vs ${exp(na).toFixed(2)}`);
  A.fNodeSizeMult = 1.8; A.nodeScale = 0.7; A.frame();
  const b2 = sp.getBounds();
  check("badge follows node-size slider and zoom nodeScale", Math.abs(b2.width - exp(na)) < 0.5 && Math.abs(b2.width - b1.width) > 1, `${b1.width.toFixed(1)}→${b2.width.toFixed(1)} (exp ${exp(na).toFixed(1)})`);
  na.weight = 80; A.frame();
  check("badge follows link-count sizing", Math.abs(sp.getBounds().width - exp(na)) < 0.5, sp.getBounds().width.toFixed(1));
  na.weight = 20; A.hanger.scale.set(1.5); A.frame();
  check("badge follows graph zoom (hanger scale)", Math.abs(sp.getBounds().width - exp(na) * 1.5) < 0.8, sp.getBounds().width.toFixed(1));
  A.hanger.scale.set(1);
  A.fNodeSizeMult = 1; A.nodeScale = 1; A.frame();
  // alpha + visibility inherit
  na.fade = 0.2; A.frame(); sp.updateTransform?.();
  check("alpha inherits (dimming)", Math.abs(sp.worldAlpha - 0.2) < 0.01, "worldAlpha=" + sp.worldAlpha);
  const pdim = pixel(A, na.x, na.y - rad * 0.8);
  check("dimmed badge is darker on screen", pdim[2] < pa[2] * 0.5, "px=" + pdim.slice(0, 3));
  na.fade = 1; A.frame();
  // hit test returns the core circle
  A.app.renderer.events.rootBoundary.rootTarget = A.app.stage;
  const hit = A.app.renderer.events.rootBoundary.hitTest(na.x, na.y);
  check("hit test returns core circle (clicks/hover/drag unaffected)", hit === na.circle, hit ? hit.constructor.name : "null");

  // second renderer shares textures
  deco.attach(B as unknown as GraphRenderer);
  B.setData({ nodes: [["a.md", "", 60, 60], ["e.md", "", 150, 60], ["f.md", "", 240, 60]] }); B.frame();
  check("second view decorated", B.nodeLookup["e.md"].circle.children.length === 1);
  const tex = B.nodeLookup["a.md"].circle.children[0].texture;
  check("texture shared across views", tex === sp.texture);

  // clearGraphics destroys sprite, keeps texture
  na.clearGraphics();
  check("clearGraphics destroys badge sprite", sp.destroyed === true);
  check("shared texture survives clearGraphics", !tex.baseTexture.destroyed && tex.baseTexture.valid);
  A.frame();
  check("re-init redecorates", A.nodeLookup["a.md"].circle.children.length === 1);
  // core teardown with texture:true must not kill shared textures
  A.destroyGraphics();
  check("shared texture survives core px.destroy(texture:true)", !tex.baseTexture.destroyed && tex.baseTexture.valid);
  B.frame();
  const pB = pixel(B, 60, 60 - B.nodeLookup["a.md"].getSize() * 0.8);
  check("other view still draws badge after a view is destroyed", near(pB, 0x1e88e5), "px=" + pB.slice(0, 3));

  // metadata change → refreshPath
  tags["e.md"] = "water"; deco.refreshPath("e.md");
  check("refreshPath swaps texture", B.nodeLookup["e.md"].circle.children[0].texture === glyphs.texture("water"));
  delete tags["f.md"]; deco.refreshPath("f.md");
  check("refreshPath removes badge when tag dropped", B.nodeLookup["f.md"].circle.children.length === 0);
  // enable toggle
  deco.setEnabled(false);
  check("disable removes all badges", B.nodes.every((n) => n.circle.children.length === 0));
  check("disable restores core fill", B.nodes.every((n) => !Object.prototype.hasOwnProperty.call(n.circle, "_render")));
  B.frame(); const pOff = pixel(B, 60, 60);
  check("disabled node draws core circle again", near(pOff, 0x888888), "px=" + pOff.slice(0, 3));
  deco.setEnabled(true);
  check("enable restores badges", B.nodeLookup["a.md"].circle.children.length === 1);

  // another plugin wraps after us; dispose must not clobber it
  const ours = MockNode.prototype.initGraphics; let theirCalls = 0;
  MockNode.prototype.initGraphics = function (this: MockNode) { theirCalls++; return ours.call(this); };
  const theirs = MockNode.prototype.initGraphics;
  deco.dispose();
  check("dispose keeps a later patch from another plugin", MockNode.prototype.initGraphics === theirs);
  check("dispose restores clearGraphics + setData", MockNode.prototype.clearGraphics === origClear && MockRenderer.prototype.setData === origSetData);
  check("dispose removes all badges", B.nodes.every((n) => n.circle.children.length === 0 && !Object.prototype.hasOwnProperty.call(n.circle, "_render")));
  B.nodeLookup["a.md"].clearGraphics(); B.frame();
  check("our wrapper is pass-through after dispose", theirCalls > 0 && B.nodeLookup["a.md"].circle.children.length === 0);
  MockNode.prototype.initGraphics = origInit;
  B.destroyGraphics();

  // performance: 5000 nodes, init + frame, with and without decorator
  async function perf(decorated: boolean, oneTex = false) {
    const P = new MockRenderer(800, 600);
    const d2 = new GraphDecorator({ textureFor: (n) => glyphs.texture(oneTex ? "water" : GLYPHS[n.id.length % GLYPHS.length].tag), getPixi: () => getPixi() as unknown as PixiLike, onError: (e) => console.error(e) });
    if (decorated) d2.attach(P as unknown as GraphRenderer);
    const nodes: Array<[string, string, number, number]> = [];
    for (let i = 0; i < 5000; i++) nodes.push(["n" + "x".repeat(i % 17) + i + ".md", "", Math.random() * 800, Math.random() * 600]);
    P.setData({ nodes });
    const t0 = performance.now(); P.frame(); const t1 = performance.now();
    const gl = P.app.renderer.gl; let draws = 0; const de = gl.drawElements.bind(gl); gl.drawElements = (...a: any[]) => { draws++; return (de as any)(...a); };
    let frames = 0; const t2 = performance.now(); while (frames < 30) { for (const n of P.nodes) n.render(); P.app.renderer.render(P.app.stage); frames++; } P.app.renderer.gl.finish(); const t3 = performance.now();
    d2.dispose(); P.destroyGraphics();
    return { init: t1 - t0, frame: (t3 - t2) / frames, draws: draws / frames };
  }
  const base = await perf(false), withB = await perf(true), one = await perf(true, true);
  results.push(`INFO draw calls/frame: core-only ${base.draws}, badges ${withB.draws}, badges single-texture ${one.draws}; frame single-texture ${one.frame.toFixed(1)} ms`);
  results.push(`INFO 5000 nodes init: core-only ${base.init.toFixed(0)} ms, with badges ${withB.init.toFixed(0)} ms`);
  results.push(`INFO 5000 nodes per-frame (software GL): core-only ${base.frame.toFixed(1)} ms, with badges ${withB.frame.toFixed(1)} ms`);
  glyphs.destroy();
  check("no console errors", errors.length === 0, errors.join(" | "));
}
main().catch((e) => { check("harness crashed", false, String(e && e.stack || e)); }).finally(() => {
  const pre = document.createElement("pre"); pre.id = "out"; pre.textContent = results.join("\n") + `\nSUMMARY ${failures === 0 ? "ALL PASS" : failures + " FAILED"}`; document.body.appendChild(pre);
  document.title = "DONE";
});

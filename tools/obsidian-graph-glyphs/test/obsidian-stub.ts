// Minimal stand-in for the `obsidian` module (test only).
type Cb = (...a: any[]) => any;
export class Events { private h: Record<string, Cb[]> = {}; on(n: string, cb: Cb) { (this.h[n] ||= []).push(cb); return { n, cb }; } trigger(n: string, ...a: any[]) { for (const cb of this.h[n] || []) cb(...a); } }
export class TFile { constructor(public path: string) {} }
export function parseFrontMatterTags(fm: any): string[] | null {
  if (!fm || fm.tags == null) return null;
  const arr = Array.isArray(fm.tags) ? fm.tags : String(fm.tags).split(/[,\s]+/);
  return arr.filter(Boolean).map((t: string) => (t.startsWith("#") ? t : "#" + t));
}
export class Plugin {
  data: any = null; tabs: any[] = []; events: any[] = [];
  constructor(public app: any, public manifest: any) {}
  async loadData() { return this.data; } async saveData(d: any) { this.data = d; }
  addSettingTab(t: any) { this.tabs.push(t); } registerEvent(e: any) { this.events.push(e); }
}
export class PluginSettingTab { containerEl: any; constructor(public app: any, public plugin: any) { const d: any = document.createElement("div"); d.empty = () => { d.innerHTML = ""; }; this.containerEl = d; } }
class Comp { private v: any; private cb?: Cb; setValue(v: any) { this.v = v; return this; } onChange(cb: Cb) { this.cb = cb; return this; } setLimits() { return this; } setDynamicTooltip() { return this; } setButtonText() { return this; } onClick(cb: Cb) { this.cb = cb; return this; } setDisabled() { return this; } fire(v?: any) { return this.cb?.(v); } }
export const controls: Record<string, Comp> = {};
export class Setting { name = ""; constructor(_el: any) {} setName(n: string) { this.name = n; return this; } setDesc() { return this; }
  private add(cb: Cb) { const c = new Comp(); controls[this.name] = c; cb(c); return this; }
  addToggle(cb: Cb) { return this.add(cb); } addSlider(cb: Cb) { return this.add(cb); } addButton(cb: Cb) { return this.add(cb); } }
// Obsidian augments HTMLElement globally; minimal polyfill for the settings tab.
const EP: any = HTMLElement.prototype;
EP.createEl = function (tag: string, o?: any) { const el = document.createElement(tag); if (o?.cls) el.className = o.cls; if (o?.text) el.textContent = o.text; if (o?.attr) for (const k in o.attr) el.setAttribute(k, o.attr[k]); this.appendChild(el); return el; };
EP.createDiv = function (o?: any) { return this.createEl("div", o); };
EP.createSpan = function (o?: any) { return this.createEl("span", o); };
EP.empty = function () { this.replaceChildren(); };
EP.appendText = function (t: string) { this.appendChild(document.createTextNode(t)); };

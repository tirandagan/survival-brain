// Minimal stand-in for the `obsidian` module so main.js can be loaded and exercised in Node (no DOM rendering).
class Events { constructor(){ this._h = {}; } on(n, cb){ (this._h[n] ||= []).push(cb); return { n, cb }; } trigger(n, ...a){ (this._h[n]||[]).forEach(cb=>cb(...a)); } offref(){} }
class Component { constructor(){ this._loaded=false; this._cleanups=[]; this._children=[]; } load(){ this._loaded=true; this.onload && this.onload(); } unload(){ this._cleanups.splice(0).reverse().forEach(f=>f()); this._children.splice(0).forEach(c=>c.unload()); this._loaded=false; this.onunload && this.onunload(); } register(fn){ this._cleanups.push(fn); } registerEvent(){ } registerDomEvent(el, type, cb, opts){ el.addEventListener(type, cb, opts); this.register(()=>el.removeEventListener(type, cb, opts)); } registerInterval(){} addChild(c){ this._children.push(c); c.load(); return c; } removeChild(c){ c.unload(); } }
class TAbstractFile {}
class TFile extends TAbstractFile { constructor(path){ super(); this.path=path; this.name=path.split('/').pop(); this.extension=this.name.split('.').pop(); this.basename=this.name.replace(/\.[^.]+$/,''); } }
class WorkspaceLeaf { constructor(view){ this.view=view; if (view) view.leaf=this; this.opened=[]; } async openFile(file){ this.opened.push(file.path); } }
class Workspace extends Events { constructor(){ super(); this.leaves=[]; this.lastLinkOpen=null; } iterateAllLeaves(cb){ this.leaves.forEach(cb); } getLeavesOfType(t){ return this.leaves.filter(l=>l.view.getViewType()===t); } onLayoutReady(cb){ cb(); } getLeaf(){ const l=new WorkspaceLeaf({getViewType:()=>'empty', containerEl:{contains:()=>false}}); this.leaves.push(l); return l; }
  async revealLeaf(l){ this.revealed=l; } getActiveFile(){ return this.activeFile ?? null; } async openLinkText(linktext, sourcePath){ this.lastLinkOpen=linktext; const f=globalThis.__app.metadataCache.getFirstLinkpathDest(linktext, sourcePath); if (f) return this.getLeaf().openFile(f); } }
const Keymap = { isModifier(evt, m){ return m==='Mod' ? !!(evt.ctrlKey||evt.metaKey) : m==='Alt' ? !!evt.altKey : !!evt.shiftKey; }, isModEvent(evt){ return !!(evt && (evt.ctrlKey||evt.metaKey)); } };
class Modal { constructor(app){ this.app=app; const mk=()=>globalThis.__mkEl(); this.containerEl=mk(); this.modalEl=mk(); this.titleEl=mk(); this.contentEl=mk(); this.scope={ register(){} }; this.isOpenFlag=false; } open(){ this.isOpenFlag=true; globalThis.__modals.push(this); this.onOpen && this.onOpen(); } close(){ if(!this.isOpenFlag) return; this.isOpenFlag=false; this.onClose && this.onClose(); } setTitle(t){ this.titleText=t; return this; } }
class PluginSettingTab { constructor(app, plugin){ this.app=app; this.plugin=plugin; } }
class Setting {}
class Notice { constructor(m){ globalThis.__notices.push(m); } }
class Menu { constructor(){ this.items=[]; } addItem(cb){ const it={ title:'', setTitle(t){ this.title=t; return this; }, setIcon(){ return this; }, onClick(f){ this.click=f; return this; }, setSection(){ return this; } }; cb(it); this.items.push(it); return this; } }
class Plugin extends Component { constructor(app, manifest){ super(); this.app=app; this.manifest=manifest; this._data=null; } addSettingTab(){} addCommand(c){ (this.commands ||= []).push(c); } async loadData(){ return this._data; } async saveData(d){ this._data=JSON.parse(JSON.stringify(d)); } registerEvent(){} registerHoverLinkSource(){} }
const MarkdownRenderer = { async render(app, md, el){ globalThis.__renders.push(md.length); el.textContent = md.slice(0, 40); } };
function getLinkpath(l){ const i=l.search(/[#^]/); return i===-1?l:l.slice(0,i); }
function getFrontMatterInfo(c){ const m=/^---\n[\s\S]*?\n---\n?/.exec(c); return { exists: !!m, contentStart: m? m[0].length : 0, frontmatter: '' }; }
function parseFrontMatterTags(fm){ if(!fm||!fm.tags) return null; const t=Array.isArray(fm.tags)?fm.tags:[fm.tags]; return t.map(x=>x.startsWith('#')?x:'#'+x); }
function setIcon(){}
function normalizePath(p){ return p.replace(/\/+/g,'/'); }
const Platform = { isMobile:false };
function debounce(fn){ return fn; }
module.exports = { Events, Component, TAbstractFile, TFile, WorkspaceLeaf, Workspace, Keymap, Modal, PluginSettingTab, Setting, Notice, Menu, Plugin, MarkdownRenderer, getLinkpath, getFrontMatterInfo, parseFrontMatterTags, setIcon, normalizePath, Platform, debounce, sanitizeHTMLToDom: s=>s };

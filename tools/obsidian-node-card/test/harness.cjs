// Shared harness: loads ../main.js against mock-obsidian + fake DOM and builds a small fake vault.
const path = require('node:path'); const Module = require('node:module');
const dom = require('./fake-dom.cjs'); dom.install();
const mockPath = path.join(__dirname, 'mock-obsidian.cjs');
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (req, ...rest) { return req === 'obsidian' ? mockPath : origResolve.call(this, req, ...rest); };
const ob = require(mockPath);
globalThis.__modals = []; globalThis.__renders = []; globalThis.__notices = [];

function makeApp(files) {
  const byPath = new Map(Object.entries(files).map(([p, c]) => [p, { file: new ob.TFile(p), content: c }]));
  const fmOf = (c) => { const m = /^---\n([\s\S]*?)\n---/.exec(c); if (!m) return undefined; const fm = {}; let key = null;
    for (const line of m[1].split('\n')) { const kv = /^(\w[\w-]*):\s*(.*)$/.exec(line); if (kv) { key = kv[1]; fm[key] = kv[2] ? kv[2].replace(/^"|"$/g, '') : []; } else { const li = /^\s+-\s+(.*)$/.exec(line); if (li && key) fm[key].push(li[1].replace(/^"|"$/g, '')); } } return fm; };
  const resolvedLinks = {};
  for (const [p, { content }] of byPath) { resolvedLinks[p] = {}; for (const m of content.matchAll(/\[\[([^\]|#]+)/g)) { const t = [...byPath.keys()].find(k => k.endsWith('/' + m[1] + '.md') || k === m[1] + '.md'); if (t) resolvedLinks[p][t] = (resolvedLinks[p][t] || 0) + 1; } }
  const workspace = new ob.Workspace();
  const app = {
    workspace,
    vault: { configDir: '.obsidian', getAbstractFileByPath: (p) => byPath.get(p)?.file ?? null, getFileByPath: (p) => byPath.get(p)?.file ?? null,
      cachedRead: async (f) => byPath.get(f.path).content, getMarkdownFiles: () => [...byPath.values()].map(v => v.file),
      adapter: { read: async (p) => { if (p === '.obsidian/graph.json') return JSON.stringify({ colorGroups: [ { query: 'tag:#water', color: { a: 1, rgb: 0x1e88e5 } }, { query: 'tag:#food', color: { a: 1, rgb: 0xfb8c00 } }, { query: '[type:concept] OR [type:guide]', color: { a: 1, rgb: 0x26a69a } } ] }); throw new Error('nope'); } } },
    metadataCache: { resolvedLinks, unresolvedLinks: {},
      getFirstLinkpathDest: (lp) => { const k = [...byPath.keys()].find(k => k === lp || k.endsWith('/' + lp + '.md') || k === lp + '.md' || k.endsWith('/' + lp)); return k ? byPath.get(k).file : null; },
      getFileCache: (f) => ({ frontmatter: fmOf(byPath.get(f.path).content) }) },
    commands: { executeCommandById: () => true },
    internalPlugins: { getEnabledPluginById: () => null },
  };
  globalThis.__app = app;
  return app;
}

function makeLeaf(app, type, extra = {}) {
  const containerEl = new dom.Element('div'); containerEl.addClass('workspace-leaf-content');
  const leafEl = new dom.Element('div'); leafEl.addClass('workspace-leaf'); leafEl.appendChild(containerEl);
  const view = Object.assign({ getViewType: () => type, containerEl }, extra);
  const leaf = new ob.WorkspaceLeaf(view); app.workspace.leaves.push(leaf);
  return leaf;
}

let fails = 0, passes = 0;
function check(name, cond) { if (cond) { passes++; console.log('  ok   ' + name); } else { fails++; console.log('  FAIL ' + name); } }
function summary() { console.log(`\n${passes} passed, ${fails} failed`); process.exitCode = fails ? 1 : 0; }
const tick = () => new Promise(r => setTimeout(r, 5));

module.exports = { ob, dom, makeApp, makeLeaf, check, summary, tick, loadPlugin: () => require(path.join(__dirname, '..', 'main.js')).default };

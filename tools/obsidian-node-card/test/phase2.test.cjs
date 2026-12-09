const { ob, dom, makeApp, makeLeaf, check, summary, tick, loadPlugin } = require('./harness.cjs');
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const findAll = (el, pred, out = []) => { for (const c of el.children) { if (pred(c)) out.push(c); findAll(c, pred, out); } return out; };
const byClass = (el, c) => findAll(el, x => x.classes.has(c));
(async () => {
  const bigBody = Array.from({ length: 520 }, (_, i) => (i % 40 === 0 ? `## Section ${i}` : i % 9 === 0 ? '' : `- line ${i}`)).join('\n');
  const app = makeApp({
    'household/a.md': '---\ntitle: "Alpha Water"\ntype: "guide"\nupdated: "2026-12-09"\ntags:\n  - water\n  - food\nconfidence: "evidence-based"\nsource_urls:\n  - "https://www.ready.gov/water"\n  - "https://cdc.gov/x"\n---\n# Alpha Water\nSee [[b]] and [[big]]. (library: Books/Water.pdf p.4–6)',
    'household/b.md': '---\ntype: "concept"\ntags:\n  - food\n---\n# B\nback to [[a]]',
    'household/big.md': '---\ntags:\n  - water\n---\n' + bigBody,
    'household/c.md': 'no frontmatter, links to [[a]]',
  });
  const Plugin = loadPlugin();
  // Canvas leaf with two nodes (one file node with label, one attachment)
  const canvasLeaf = makeLeaf(app, 'canvas');
  const mkNode = (path) => { const nodeEl = canvasLeaf.view.containerEl.createDiv('canvas-node'); const labelEl = nodeEl.createDiv('canvas-node-label'); const body = nodeEl.createDiv('canvas-node-content'); return { file: app.vault.getAbstractFileByPath(path), nodeEl, labelEl, body }; };
  const nA = mkNode('household/a.md'); const nPic = { file: new ob.TFile('household/pic.png'), ...(() => { const nodeEl = canvasLeaf.view.containerEl.createDiv('canvas-node'); return { nodeEl, labelEl: nodeEl.createDiv('canvas-node-label') }; })() };
  canvasLeaf.view.canvas = { nodes: new Map([['1', nA], ['2', nPic]]) };
  const nativeLabelClicks = []; nA.labelEl.addEventListener('click', () => nativeLabelClicks.push('click')); nA.labelEl.addEventListener('dblclick', () => nativeLabelClicks.push('dblclick'));
  const nativeBody = []; nA.body.addEventListener('click', () => nativeBody.push('click'));
  // Graph leaf with a reveal-capable renderer
  const renderer = { onNodeClick() {}, nodeLookup: { 'household/b.md': { id: 'household/b.md', x: 100, y: -50 } }, scale: 0.026, targetScale: 0.026, panX: 0, panY: 0, width: 800, height: 600, highlightNode: null,
    setPan(x, y) { this.panX = x; this.panY = y; }, setScale(s) { this.scale = s; }, changed() { this.changedCalls = (this.changedCalls || 0) + 1; } };
  const graphLeaf = makeLeaf(app, 'graph', { renderer });
  app.internalPlugins.getEnabledPluginById = (id) => id === 'graph' ? {} : null;

  const plugin = new Plugin(app, { id: 'node-card' }); await plugin.onload(); await tick();
  const modal = () => globalThis.__modals.filter(m => m.isOpenFlag).slice(-1)[0];

  console.log('Canvas');
  nA.labelEl.dispatch('pointerdown', { clientX: 10, clientY: 10 });
  nA.labelEl.dispatch('click', { clientX: 10, clientY: 10 }); await wait(30);
  check('plain label click opens card for the file node', modal() && modal().file?.path === 'household/a.md');
  check('label click did not reach the native label handler', nativeLabelClicks.length === 0);
  modal().close(true);
  nA.body.dispatch('pointerdown'); nA.body.dispatch('click');
  check('clicks on the node body are left alone (selection keeps working)', nativeBody.length === 1 && !modal());
  nA.labelEl.dispatch('pointerdown', { clientX: 10, clientY: 10 }); nA.labelEl.dispatch('click', { clientX: 60, clientY: 10 });
  check('dragging the label does not open the card', !modal() && nativeLabelClicks.length === 1);
  nA.labelEl.dispatch('pointerdown', { clientX: 10, clientY: 10 }); nA.labelEl.dispatch('dblclick', { clientX: 10, clientY: 10 }); await wait(30);
  check('double-click on label opens the card instead of replacing the canvas', modal()?.file?.path === 'household/a.md' && !nativeLabelClicks.includes('dblclick'));
  modal().close(true);
  nA.labelEl.dispatch('pointerdown', { ctrlKey: true }); nA.labelEl.dispatch('click', { ctrlKey: true });
  check('Ctrl-click on label is passed to the native handler', nativeLabelClicks.filter(x => x === 'click').length === 2 && !modal());
  nPic.labelEl.dispatch('pointerdown'); nPic.labelEl.dispatch('click');
  check('non-markdown file node is left alone', !modal());
  const menu = new ob.Menu(); app.workspace.trigger('canvas:node-menu', menu, nA);
  check('canvas node menu gets "Open node card"', menu.items.length === 1 && menu.items[0].title === 'Open node card');
  menu.items[0].click(); await wait(30);
  check('menu item opens the card', modal()?.file?.path === 'household/a.md');
  plugin.settings.viewTypes.find(v => v.type === 'canvas').enabled = false; modal().close(true);
  nA.labelEl.dispatch('pointerdown'); nA.labelEl.dispatch('dblclick'); await wait(10);
  check('canvas toggle off: native double-click runs', nativeLabelClicks.includes('dblclick') && !modal());
  plugin.settings.viewTypes.find(v => v.type === 'canvas').enabled = true;

  console.log('Card content');
  plugin.openCard(app.vault.getAbstractFileByPath('household/a.md'), { origin: 'graph', sourceLeaf: graphLeaf }); await wait(40);
  const m = modal(); const root = m.contentEl;
  const titleEl = byClass(root, 'node-card-title')[0];
  check('header title from frontmatter', titleEl?.textContent === 'Alpha Water');
  const badges = byClass(root, 'node-card-badge');
  check('type and confidence badges', badges.some(b => b.textContent === 'guide') && badges.some(b => b.classes.has('is-evidence-based')));
  check('updated date shown', byClass(root, 'node-card-date')[0]?.textContent === 'UPD 2026-12-09');
  const tagChips = byClass(root, 'node-card-tag');
  check('subject tag chips in graph colours', tagChips.length === 2 && tagChips[0].style['--chip-color'] === '#1e88e5' && tagChips[1].style['--chip-color'] === '#fb8c00');
  check('card accent = first tag colour (water)', m.modalEl.style['--nc-accent'] === '#1e88e5');
  const sources = byClass(root, 'node-card-source');
  check('source chips show domains', sources.filter(s => s.tagName === 'A').map(s => s.textContent).join(',') === 'ready.gov,cdc.gov');
  check('library citation chip', sources.some(s => s.classes.has('mod-library') && s.textContent === 'Water.pdf p.4–6'));
  const chips = byClass(root, 'node-card-chip');
  const outgoing = chips.filter(c => c.attrs.title && c.attrs.title !== 'Not created yet');
  check('links panel: outgoing + backlinks chips', outgoing.some(c => c.attrs.title === 'household/b.md') && outgoing.some(c => c.attrs.title === 'household/c.md'));
  check('chip tinted by that note\'s colour (b: food → orange)', outgoing.find(c => c.attrs.title === 'household/b.md').style['--chip-color'] === '#fb8c00');
  check('note without tags falls back to type colour or cyan', plugin.colourFor(app.vault.getAbstractFileByPath('household/c.md')) === '#22d3ee');

  console.log('Navigation');
  outgoing.find(c => c.attrs.title === 'household/b.md').dispatch('click'); await wait(40);
  check('clicking a chip opens that note\'s card', m.file.path === 'household/b.md' && modal() === m);
  check('accent switches to the new note (concept type has no tag colour → food tag)', m.modalEl.style['--nc-accent'] === '#fb8c00');
  const back = findAll(root, x => x.attrs['aria-label'] === 'Back (Alt+←)')[0];
  const fwd = findAll(root, x => x.attrs['aria-label'] === 'Forward (Alt+→)')[0];
  back.dispatch('click'); await wait(40);
  check('Back returns to the previous card', m.file.path === 'household/a.md');
  fwd.dispatch('click'); await wait(40);
  check('Forward goes forward again', m.file.path === 'household/b.md');
  // internal link in rendered body
  const body = byClass(root, 'node-card-body')[0];
  const link = body.createEl('a', { cls: 'internal-link', attr: { 'data-href': 'a' } });
  const ev = link.dispatch('click'); await wait(40);
  check('internal link in body opens that card (and is not followed)', m.file.path === 'household/a.md' && ev.defaultPrevented);
  const ghost = body.createEl('a', { cls: 'internal-link is-unresolved', attr: { 'data-href': 'Nope' } });
  ghost.dispatch('click'); await wait(220);
  check('unresolved link opens natively (creates note) and closes the card', app.workspace.lastLinkOpen === 'Nope' && !modal());

  console.log('Large note');
  globalThis.__renders.length = 0;
  plugin.openCard(app.vault.getAbstractFileByPath('household/big.md'), { origin: 'graph' });
  await wait(5);
  const early = globalThis.__renders.length;
  await wait(150);
  check(`520-line note renders progressively (${globalThis.__renders.length} chunks, ${early} before the first yield)`, globalThis.__renders.length >= 4 && early < globalThis.__renders.length);
  check('largest rendered chunk is under a third of the note', Math.max(...globalThis.__renders) < bigBody.length / 3);

  console.log('Reveal in graph');
  modal().close(true);
  plugin.openCard(app.vault.getAbstractFileByPath('household/b.md'), { origin: 'graph', sourceLeaf: graphLeaf }); await wait(40);
  const revealBtn = findAll(modal().contentEl, x => x.classes.has('node-card-btn') && findAll(x, y => y.textContent === 'Reveal in graph').length)[0];
  revealBtn.dispatch('click'); await wait(300);
  check('reveal closes the card and reveals the graph leaf', !modal() && app.workspace.revealed === graphLeaf);
  check('reveal centres the node (x*scale + panX = width/2)', Math.abs(100 * renderer.scale + renderer.panX - 400) < 1e-6 && Math.abs(-50 * renderer.scale + renderer.panY - 300) < 1e-6);
  check('reveal zooms in to a readable scale and highlights', renderer.scale >= 0.9 && renderer.highlightNode?.id === 'household/b.md' && renderer.changedCalls > 0);

  console.log('Command and unload');
  app.workspace.activeFile = app.vault.getAbstractFileByPath('household/a.md');
  const cmd = plugin.commands.find(c => c.id === 'open-card-for-active-note');
  check('command available for a markdown note', cmd.checkCallback(true) === true);
  cmd.checkCallback(false); await wait(30);
  check('command opens the card', modal()?.file?.path === 'household/a.md');
  m.close; plugin.unload(); await wait(5);
  check('unload closes the card immediately', !modal());
  check('unload removes all window listeners', Object.values(window.listeners).every(a => a.length === 0));
  summary();
})().catch(e => { console.error(e); process.exitCode = 1; });
// ---- regression checks added after review ----
(async () => {
  await new Promise(r => setTimeout(r, 1500));
  const { makeApp, check, summary, loadPlugin } = require('./harness.cjs');
  console.log('Review fixes');
  const app = makeApp({ 'n/a.md': '# A\n## Part\n[[b]]', 'n/b.md': '# B' });
  const P = loadPlugin(); const plugin = new P(app, { id: 'node-card' }); await plugin.onload();
  const open = () => globalThis.__modals.filter(m => m.isOpenFlag);
  plugin.openCard(app.vault.getAbstractFileByPath('n/a.md'), { origin: 'graph' }); await new Promise(r => setTimeout(r, 40));
  const first = open().slice(-1)[0];
  first.close(); // animated close starts
  plugin.openCard(app.vault.getAbstractFileByPath('n/b.md'), { origin: 'graph' }); await new Promise(r => setTimeout(r, 250));
  const now = open();
  check('a click during the close animation opens a fresh card', now.length === 1 && now[0] !== first && now[0].file.path === 'n/b.md');
  const body = now[0].contentEl.children.find(c => c.classes.has('node-card-scroll')).children[0];
  const targetHandler = []; const link = body.createEl('a', { cls: 'internal-link', attr: { 'data-href': 'a' } });
  link.addEventListener('click', () => targetHandler.push(1));
  link.dispatch('click'); await new Promise(r => setTimeout(r, 40));
  check('body link handled in capture phase; the link\'s own handler never runs', targetHandler.length === 0 && now[0].file.path === 'n/a.md');
  const hl = body.createEl('a', { cls: 'internal-link', attr: { 'data-href': '#Part' } });
  hl.dispatch('click'); await new Promise(r => setTimeout(r, 40));
  check('same-note heading link stays in the card', open().length === 1 && now[0].file.path === 'n/a.md' && app.workspace.leaves.every(l => l.opened.length === 0));
  plugin.unload();
  summary();
})();

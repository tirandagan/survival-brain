const { ob, dom, makeApp, makeLeaf, check, summary, tick, loadPlugin } = require('./harness.cjs');
(async () => {
  const app = makeApp({
    'household/a.md': '---\ntype: "guide"\ntags:\n  - water\nconfidence: "practitioner"\n---\n# A\nLinks to [[b]].',
    'household/b.md': '---\ntags:\n  - food\n---\n# B\nback to [[a]]',
    'household/pic.png': '',
  });
  const origOpenFile = ob.WorkspaceLeaf.prototype.openFile, origOLT = ob.Workspace.prototype.openLinkText;
  const nativeClicks = [];
  const renderer = { onNodeClick(evt, id, type) { nativeClicks.push([id, type]); app.workspace.openLinkText(id, '', false); } };
  const originalHandler = renderer.onNodeClick;
  const graphLeaf = makeLeaf(app, 'graph', { renderer });
  const local = makeLeaf(app, 'localgraph', { renderer: { onNodeClick() { nativeClicks.push(['local']); } } });
  const exLeaf = makeLeaf(app, 'excalibrain');
  const mdLeaf = makeLeaf(app, 'markdown');
  const Plugin = loadPlugin();
  const plugin = new Plugin(app, { id: 'node-card' });
  await plugin.onload();
  console.log('Graph hook');
  check('graph renderer wrapped on layout ready', renderer.onNodeClick !== originalHandler);
  check('local graph renderer wrapped', local.view.renderer.onNodeClick.name !== 'onNodeClick');
  const graphTarget = graphLeaf.view.containerEl.createDiv('graph-canvas');
  graphTarget.dispatch('pointerdown');
  renderer.onNodeClick(new dom.FakeEvent('pointerup', { target: graphTarget }), 'household/a.md', '');
  await tick();
  check('plain node click opens a card', globalThis.__modals.length === 1 && globalThis.__modals[0].isOpenFlag);
  check('plain node click does not open the note', nativeClicks.length === 0 && app.workspace.leaves.every(l => l.opened.length === 0));
  check('card rendered note body without frontmatter', globalThis.__renders.length >= 1 && globalThis.__renders[0] === '# A\nLinks to [[b]].'.length);
  graphTarget.dispatch('pointerdown', { ctrlKey: true });
  renderer.onNodeClick(new dom.FakeEvent('pointerup', { target: graphTarget, ctrlKey: true }), 'household/b.md', '');
  await tick();
  check('Ctrl-click passes to native handler', nativeClicks.length === 1 && nativeClicks[0][0] === 'household/b.md');
  check('Ctrl-click opens the note (fallback did not re-intercept)', app.workspace.leaves.some(l => l.opened.includes('household/b.md')));
  renderer.onNodeClick(new dom.FakeEvent('pointerup', { target: graphTarget }), 'survival', 'tag');
  check('tag node passes through', nativeClicks.length === 2);
  renderer.onNodeClick(new dom.FakeEvent('pointerup', { target: graphTarget }), 'household/pic.png', '');
  check('non-markdown node passes through', nativeClicks.length === 3);
  renderer.onNodeClick(new dom.FakeEvent('pointerup', { target: graphTarget }), 'Missing note', 'unresolved');
  check('unresolved node passes through', nativeClicks.length === 4);

  console.log('Generic fallback');
  const opened0 = app.workspace.leaves.reduce((n, l) => n + l.opened.length, 0);
  const exTarget = exLeaf.view.containerEl.createDiv('excalibrain-node');
  exTarget.dispatch('pointerdown');
  const someLeaf = app.workspace.getLeaf();
  await someLeaf.openFile(app.vault.getAbstractFileByPath('household/b.md'));
  check('openFile right after a click in excalibrain is intercepted', someLeaf.opened.length === 0);
  await someLeaf.openFile(app.vault.getAbstractFileByPath('household/b.md'));
  check('a second openFile without a new click is not intercepted', someLeaf.opened.length === 1);
  exTarget.dispatch('pointerdown'); window.listeners.keydown.forEach(l => l.cb({ key: 'Enter' }));
  await app.workspace.openLinkText('a', '');
  check('keyboard after the click cancels interception (Quick Switcher case)', app.workspace.leaves.reduce((n, l) => n + l.opened.length, 0) === opened0 + 2);
  mdLeaf.view.containerEl.createDiv('cm-link').dispatch('pointerdown');
  const l2 = app.workspace.getLeaf(); await l2.openFile(app.vault.getAbstractFileByPath('household/a.md'));
  check('clicks in a markdown editor are never intercepted', l2.opened.length === 1);
  exTarget.dispatch('pointerdown', { ctrlKey: true });
  const l3 = app.workspace.getLeaf(); await l3.openFile(app.vault.getAbstractFileByPath('household/a.md'));
  check('escape modifier in fallback opens normally', l3.opened.length === 1);
  plugin.settings.viewTypes.find(v => v.type === 'excalibrain').enabled = false;
  exTarget.dispatch('pointerdown');
  const l4 = app.workspace.getLeaf(); await l4.openFile(app.vault.getAbstractFileByPath('household/a.md'));
  check('disabled view type is not intercepted', l4.opened.length === 1);
  plugin.settings.enabled = false;
  graphTarget.dispatch('pointerdown');
  const before = nativeClicks.length; renderer.onNodeClick(new dom.FakeEvent('pointerup', { target: graphTarget }), 'household/a.md', '');
  check('master switch off: graph opens natively', nativeClicks.length === before + 1);
  plugin.settings.enabled = true;

  console.log('Unload');
  plugin.unload();
  check('graph handler restored', renderer.onNodeClick === originalHandler);
  check('WorkspaceLeaf.openFile restored', ob.WorkspaceLeaf.prototype.openFile === origOpenFile);
  check('Workspace.openLinkText restored', ob.Workspace.prototype.openLinkText === origOLT);
  check('window listeners removed', Object.values(window.listeners).every(a => a.length === 0));
  check('card closed', globalThis.__modals.every(m => !m.isOpenFlag));
  summary();
})().catch(e => { console.error(e); process.exitCode = 1; });

// Runs the pure helpers over every real note in the vault and reports coverage.
const fs = require('node:fs'); const path = require('node:path');
const P = require('./.pure.cjs');
const vault = path.resolve(__dirname, '../../../vaults');
const palette = P.parsePalette(fs.readFileSync(path.join(vault, '.obsidian/graph.json'), 'utf8'));
const files = []; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.name.startsWith('.')) continue; const p = path.join(d, e.name); e.isDirectory() ? walk(p) : p.endsWith('.md') && files.push(p); } })(vault);
const fmOf = (c) => { const m = /^---\n([\s\S]*?)\n---/.exec(c); if (!m) return {}; const fm = {}; let key = null;
  for (const line of m[1].split('\n')) { const kv = /^(\w[\w-]*):\s*(.*)$/.exec(line); if (kv) { key = kv[1]; let v = kv[2]; fm[key] = v === '' ? [] : v === '[]' ? [] : v.replace(/^"|"$/g, ''); } else { const li = /^\s+-\s+(.*)$/.exec(line); if (li && key && Array.isArray(fm[key])) fm[key].push(li[1].replace(/^"|"$/g, '')); } } return fm; };
let fails = 0; const check = (n, c) => { console.log((c ? '  ok   ' : '  FAIL ') + n); if (!c) fails++; };
console.log(`palette: ${palette.tags.size} tag colours, ${palette.types.size} type colours`);
const src = { tag: 0, type: 0, fallback: 0 }; const fallbackNotes = []; let cites = 0, notesWithCites = 0, urls = 0, rawLibraryLines = 0, missedCites = [];
let maxChunkLines = 0, maxChunks = 0, maxLines = 0, chunkMismatch = 0; const conf = {};
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8'); const fm = fmOf(c);
  const tags = P.subjectTags(P.normaliseTags(fm.tags));
  const col = P.noteColour(palette, tags, fm.type); src[col.source]++; if (col.source === 'fallback') fallbackNotes.push(path.relative(vault, f));
  conf[P.confidenceKind(fm.confidence)] = (conf[P.confidenceKind(fm.confidence)] || 0) + 1;
  urls += P.sourceUrls(fm.source_urls).length;
  const body = c.replace(/^---\n[\s\S]*?\n---\n?/, '');
  const lc = P.libraryCitations(body); cites += lc.length; if (lc.length) notesWithCites++;
  for (const line of body.split('\n')) if (/library:\s/.test(line)) { rawLibraryLines++; if (!P.libraryCitations(line).length) missedCites.push(line.trim().slice(0, 140)); }
  const ch = P.splitMarkdown(body, 120); if (ch.map(x => x.tableContinuation ? x.md.split('\n').slice(2).join('\n') : x.md).join('\n') !== body) chunkMismatch++; for (const x of ch) maxChunkLines = Math.max(maxChunkLines, x.md.split('\n').length); maxChunks = Math.max(maxChunks, ch.length); maxLines = Math.max(maxLines, body.split('\n').length);
}
console.log(`notes: ${files.length}`);
console.log(`accent colour source: ${JSON.stringify(src)}`);
console.log(`confidence: ${JSON.stringify(conf)}`);
console.log(`source_urls total: ${urls}`);
console.log(`library citations: ${cites} in ${notesWithCites} notes; lines containing "library: " ${rawLibraryLines}, lines with no citation parsed ${missedCites.length}`);
missedCites.slice(0, 8).forEach(l => console.log('    miss: ' + l));
console.log(`largest body ${maxLines} lines -> max ${maxChunks} chunks; largest single chunk ${maxChunkLines} lines`);
if (fallbackNotes.length) console.log('    cyan fallback e.g.: ' + fallbackNotes.slice(0, 5).join(' | '));
check('palette parsed tag groups (17)', palette.tags.size === 17);
check('palette parsed type groups', palette.types.size >= 20);
check('chunks re-join to the exact body for every note', chunkMismatch === 0);
check('Reticulum citation with en-dash range', JSON.stringify(P.libraryCitations('(library: LoRa Communication Project/Reticulum Manual.pdf p.3, p.9–10). ')) === JSON.stringify(['LoRa Communication Project/Reticulum Manual.pdf p.3, p.9–10']));
check('domainOf strips www', P.domainOf('https://www.law.cornell.edu/cfr/text/47/97.113') === 'law.cornell.edu');
check('fences are never split', P.splitMarkdown(Array.from({ length: 300 }, (_, i) => i === 5 ? '```' : i === 290 ? '```' : (i % 7 ? 'x' : '')).join('\n'), 50).length <= 2);
const big = Array.from({ length: 600 }, (_, i) => `- item ${i}`).join('\n'); check('600-line tight list splits into ~5 chunks', P.splitMarkdown(big, 120).length >= 4 && P.splitMarkdown(big, 120).every(c => !c.tableContinuation));
const tbl = ['| a | b |', '| --- | --- |', ...Array.from({ length: 400 }, (_, i) => `| ${i} | x |`)].join('\n'); const tc = P.splitMarkdown(tbl, 100);
check('400-row table splits with repeated header', tc.length >= 4 && tc.slice(1).every(c => c.tableContinuation && c.md.startsWith('| a | b |\n| --- | --- |\n| ')));
check('every chunk stays near the target (largest chunk <= 160 lines)', maxChunkLines <= 160);
check('quote/callout runs never split', P.splitMarkdown(Array.from({ length: 300 }, () => '> x').join('\n'), 50).length === 1);
console.log(fails ? `\n${fails} failed` : '\nall checks passed'); process.exitCode = fails ? 1 : 0;

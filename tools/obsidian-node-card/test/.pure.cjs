var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/pure.ts
var pure_exports = {};
__export(pure_exports, {
  FALLBACK_ACCENT: () => FALLBACK_ACCENT,
  confidenceKind: () => confidenceKind,
  domainOf: () => domainOf,
  emptyPalette: () => emptyPalette,
  hexToRgbTriplet: () => hexToRgbTriplet,
  libraryCitations: () => libraryCitations,
  normaliseTags: () => normaliseTags,
  noteColour: () => noteColour,
  parsePalette: () => parsePalette,
  rgbToHex: () => rgbToHex,
  sourceUrls: () => sourceUrls,
  splitMarkdown: () => splitMarkdown,
  subjectTags: () => subjectTags
});
module.exports = __toCommonJS(pure_exports);
var FALLBACK_ACCENT = "#22d3ee";
function emptyPalette() {
  return { tags: /* @__PURE__ */ new Map(), types: /* @__PURE__ */ new Map() };
}
function rgbToHex(rgb) {
  return "#" + (rgb >>> 0 & 16777215).toString(16).padStart(6, "0");
}
function hexToRgbTriplet(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}`;
}
function parsePalette(graphJson) {
  const palette = emptyPalette();
  let data;
  try {
    data = JSON.parse(graphJson);
  } catch {
    return palette;
  }
  const groups = data?.colorGroups;
  if (!Array.isArray(groups)) return palette;
  for (const g of groups) {
    const query = typeof g?.query === "string" ? g.query.trim() : "";
    const rgb = g?.color?.rgb;
    if (!query || typeof rgb !== "number") continue;
    const hex = rgbToHex(rgb);
    const tag = /^tag:\s*#?([^\s()]+)$/i.exec(query);
    if (tag) {
      const key = tag[1].toLowerCase();
      if (!palette.tags.has(key)) palette.tags.set(key, hex);
      continue;
    }
    for (const m of query.matchAll(/\[type:\s*"?([^\]"]+)"?\]/gi)) {
      const key = m[1].trim().toLowerCase();
      if (!palette.types.has(key)) palette.types.set(key, hex);
    }
  }
  return palette;
}
function normaliseTags(raw) {
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(/[,\s]+/) : [];
  const out = [];
  for (const t of list) {
    if (typeof t !== "string") continue;
    const name = t.trim().replace(/^#/, "").toLowerCase();
    if (name && !out.includes(name)) out.push(name);
  }
  return out;
}
function subjectTags(tags) {
  return tags.filter((t) => !t.includes("/"));
}
function noteColour(palette, tags, type) {
  for (const t of tags) {
    const c = palette.tags.get(t);
    if (c) return { color: c, source: "tag", tag: t };
  }
  if (typeof type === "string") {
    const c = palette.types.get(type.trim().toLowerCase());
    if (c) return { color: c, source: "type" };
  }
  return { color: FALLBACK_ACCENT, source: "fallback" };
}
function confidenceKind(raw) {
  const v = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (v === "evidence-based" || v === "practitioner" || v === "contested" || v === "folklore") return v;
  return "other";
}
function sourceUrls(raw) {
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? [raw] : [];
  const out = [];
  for (const u of list) {
    if (typeof u !== "string") continue;
    const s = u.trim();
    if (/^https?:\/\//i.test(s) && !out.includes(s)) out.push(s);
  }
  return out;
}
function domainOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
var PAGE = String.raw`p{1,2}\.\s?\d+(?:\s?[–—-]\s?\d+)?`;
var LIBRARY_RE = new RegExp(String.raw`library:\s*([^\n();]+?)\s+(${PAGE}(?:\s?,\s?${PAGE})*)`, "g");
function libraryCitations(body) {
  const out = [];
  for (const m of body.matchAll(LIBRARY_RE)) {
    const cite = `${m[1].trim()} ${m[2].replace(/\s+/g, " ").trim()}`;
    if (!out.includes(cite)) out.push(cite);
  }
  return out;
}
var TABLE_SEP_RE = /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/;
function splitMarkdown(md, targetLines = 120) {
  const lines = md.split("\n");
  if (lines.length <= targetLines) return [{ md, tableContinuation: false }];
  const chunks = [];
  let start = 0;
  let prefix = [];
  let fence = null;
  let math = false;
  let tableHeader = null;
  const isRow = (l) => !!l && /^\s*\|/.test(l);
  const isQuote = (l) => !!l && /^\s*>/.test(l);
  const flush = (end, nextPrefix) => {
    chunks.push({ md: prefix.concat(lines.slice(start, end)).join("\n"), tableContinuation: prefix.length > 0 });
    start = end;
    prefix = nextPrefix;
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const f = /^\s*(`{3,}|~{3,})/.exec(line);
    if (f) {
      if (!fence) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
    } else if (!fence && /^\s*\$\$\s*$/.test(line)) {
      math = !math;
    }
    if (fence || math) continue;
    if (isRow(line)) {
      if (!isRow(lines[i - 1]) && TABLE_SEP_RE.test(lines[i + 1] ?? "")) tableHeader = [line, lines[i + 1]];
    } else {
      tableHeader = null;
    }
    const size = i + 1 - start + prefix.length;
    if (size < targetLines || i + 1 >= lines.length) continue;
    const next = lines[i + 1];
    if (isRow(line) && isRow(next)) {
      if (tableHeader && !TABLE_SEP_RE.test(line) && line !== tableHeader[0]) flush(i + 1, tableHeader.slice());
      continue;
    }
    if (isQuote(line) && isQuote(next)) continue;
    const boundary = line.trim() === "" && !isQuote(next) && !/^\s+\S/.test(next) || /^#{1,6}\s/.test(next) || /^([-*+]|\d+[.)])\s/.test(next) && !isRow(line) && !isQuote(line);
    if (boundary) flush(i + 1, []);
  }
  if (start < lines.length) flush(lines.length, []);
  return chunks;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  FALLBACK_ACCENT,
  confidenceKind,
  domainOf,
  emptyPalette,
  hexToRgbTriplet,
  libraryCitations,
  normaliseTags,
  noteColour,
  parsePalette,
  rgbToHex,
  sourceUrls,
  splitMarkdown,
  subjectTags
});

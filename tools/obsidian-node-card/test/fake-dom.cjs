// Very small fake DOM: enough for the plugin's element-building calls and for containment checks.
class FakeEvent { constructor(type, init={}){ Object.assign(this, { type, bubbles:true, defaultPrevented:false, propagationStopped:false, clientX:0, clientY:0, ctrlKey:false, metaKey:false, altKey:false, shiftKey:false, button:0 }, init); }
  preventDefault(){ this.defaultPrevented=true; } stopPropagation(){ this.propagationStopped=true; } stopImmediatePropagation(){ this.propagationStopped=true; } }
class Element {
  constructor(tag='div', parentEl=null){ this.tagName=tag.toUpperCase(); this.parentEl=parentEl; this.parentElement=parentEl; this.children=[]; this.classes=new Set(); this.attrs={}; this.listeners={}; this.style={ setProperty(k,v){ this[k]=v; } }; this.dataset={}; this.textContent=''; this.win=globalThis.window; this.doc=globalThis.document; this.isConnected=true;
    return new Proxy(this, { get(t, p){ if (p in t) return t[p]; if (typeof p==='symbol') return undefined; return (...a)=>t.createDiv(); } }); }
  createDiv(o, cb){ return this.createEl('div', o, cb); }
  createSpan(o, cb){ return this.createEl('span', o, cb); }
  createEl(tag, o, cb){ const c=new Element(tag, this); this.children.push(c); if (typeof o==='string') c.addClass(o); else if (o){ if (o.cls) (Array.isArray(o.cls)?o.cls:o.cls.split(' ')).forEach(x=>c.addClass(x)); if (o.text!=null) c.textContent=String(o.text); if (o.attr) Object.assign(c.attrs, o.attr); if (o.href) c.attrs.href=o.href; if (o.title) c.attrs.title=o.title; } if (cb) cb(c); return c; }
  appendChild(c){ c.parentEl=this; c.parentElement=this; this.children.push(c); return c; }
  addClass(...c){ c.forEach(x=>x&&x.split(' ').forEach(y=>y&&this.classes.add(y))); } removeClass(...c){ c.forEach(x=>this.classes.delete(x)); } toggleClass(c,on){ on?this.classes.add(c):this.classes.delete(c); } hasClass(c){ return this.classes.has(c); }
  get classList(){ const s=this; return { add:(...c)=>s.addClass(...c), remove:(...c)=>s.removeClass(...c), contains:(c)=>s.classes.has(c), toggle:(c,on)=>s.toggleClass(c,on) }; }
  setText(t){ this.textContent=String(t); } setAttr(k,v){ this.attrs[k]=String(v); } setAttribute(k,v){ this.attrs[k]=String(v); } getAttribute(k){ return k in this.attrs ? this.attrs[k] : null; } removeAttribute(k){ delete this.attrs[k]; }
  empty(){ this.children=[]; this.textContent=''; } detach(){ if (this.parentEl) this.parentEl.children=this.parentEl.children.filter(c=>c!==this); this.parentEl=null; } remove(){ this.detach(); }
  contains(x){ while (x){ if (x===this || (x && x.__self === this.__self && this.__self)) return true; x=x.parentEl; } return false; }
  matches(sel){ return sel.split(',').some(s=>{ s=s.trim(); const m=/^([a-z]*)((?:\.[\w-]+)*)$/i.exec(s); if(!m) return false; if (m[1] && m[1].toUpperCase()!==this.tagName) return false; return m[2].split('.').filter(Boolean).every(c=>this.classes.has(c)); }); }
  closest(sel){ let x=this; while (x){ if (x.matches && x.matches(sel)) return x; x=x.parentEl; } return null; }
  querySelectorAll(sel){ const out=[]; const walk=(e)=>{ for (const c of e.children){ if (c.matches(sel)) out.push(c); walk(c); } }; walk(this); return out; }
  querySelector(sel){ return this.querySelectorAll(sel)[0] ?? null; }
  addEventListener(type, cb, opts){ (this.listeners[type] ||= []).push({cb, capture: !!(opts && (opts===true || opts.capture))}); }
  removeEventListener(type, cb){ this.listeners[type]=(this.listeners[type]||[]).filter(l=>l.cb!==cb); }
  dispatch(type, init={}){ const e=new FakeEvent(type, { target:this, ...init }); const chain=[]; let x=this; while (x){ chain.push(x); x=x.parentEl; } chain.push(globalThis.window);
    for (const n of [...chain].reverse()) for (const l of (n.listeners[type]||[])) if (l.capture && !e.propagationStopped) l.cb(e);
    for (const n of chain) for (const l of (n.listeners[type]||[])) if (!l.capture && !e.propagationStopped) l.cb(e); return e; }
  getBoundingClientRect(){ return { width:100, height:100, top:0, left:0 }; }
  scrollTo(){} focus(){} blur(){}
}
function install(){
  const listeners={};
  const win = { listeners, addEventListener(t,cb,o){ (listeners[t] ||= []).push({cb, capture: !!(o && (o===true||o.capture))}); }, removeEventListener(t,cb){ listeners[t]=(listeners[t]||[]).filter(l=>l.cb!==cb); },
    matchMedia: ()=>({ matches:false }), setTimeout, clearTimeout, requestAnimationFrame: (cb)=>setTimeout(cb,0), devicePixelRatio:1, open(u){ (globalThis.__opened ||= []).push(u); } };
  globalThis.window=win; globalThis.activeWindow=win; globalThis.Element=Element; globalThis.HTMLElement=Element; globalThis.MouseEvent=FakeEvent; globalThis.KeyboardEvent=FakeEvent;
  globalThis.document={ body: null, createDocumentFragment(){ return new Element('fragment'); } }; globalThis.activeDocument=globalThis.document;
  globalThis.document.body=new Element('body'); globalThis.createDiv=(o)=>globalThis.document.body.createDiv(o); globalThis.createEl=(t,o)=>globalThis.document.body.createEl(t,o); globalThis.createFragment=(cb)=>{ const f=new Element('fragment'); cb&&cb(f); return f; };
  globalThis.requestAnimationFrame=win.requestAnimationFrame; globalThis.requestIdleCallback=undefined;
  globalThis.__mkEl=()=>new Element('div');
}
module.exports = { Element, FakeEvent, install };

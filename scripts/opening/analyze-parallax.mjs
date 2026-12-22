// PHÂN TÍCH parallax (chỉ đọc; không đổi mã/nội dung mẫu nào).
//  A) Phần tử ChungDoi có parallax: phần tử mang translateY(...) trong templates/<Key>/html/opened.html (hook gốc ghi style.transform).
//  B) Phần tử tương ứng trong DOM KetDuyen (/templateDemo/<Key>, reduced-motion): cùng thẻ + cùng tập lớp + cùng ảnh (SHA-256).
//  C) Tham số hook (speed/template/maxPx/origin) trích tĩnh bằng AST từ chunk module mẫu (không chạy mã tải về).
// Cần dev server (BASE) và acorn (NODE_PATH). Kết quả: D:/chungdoi-recovery/phase4-results/parallax-analysis.json
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const BASE = process.env.BASE || 'http://localhost:3000';
const acorn = require('acorn');
const { chromium } = require('./test-pilots.cjs');
const mapping = JSON.parse(fs.readFileSync(path.join(here, 'source/mapping.json'), 'utf8'));
const keys = process.env.KEYS ? process.env.KEYS.split(',') : mapping.map((r) => r.key);

// ---------- C) tham số hook từ chunk ----------
const jsDir = path.join(REC, 'shared/js');
const chunk = (re) => fs.readFileSync(path.join(jsDir, fs.readdirSync(jsDir).find((f) => re.test(f))), 'utf8');
const walk = (node, fn, parents = []) => {
  if (!node || typeof node.type !== 'string') return;
  fn(node, parents);
  parents.push(node);
  for (const k in node) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach((c) => walk(c, fn, parents));
    else if (v && typeof v.type === 'string') walk(v, fn, parents);
  }
  parents.pop();
};
const parse = (src) => acorn.parse(src, { ecmaVersion: 'latest' });
// id ChungDoi -> số module (bảng id: X.export trong chunk đăng ký, X = a(<module>))
const regSrc = chunk(/^78bde2dc_/);
const idToModule = {};
{
  const alias = {};
  for (const m of regSrc.matchAll(/\b([A-Za-z_$][\w$]*)=[a-z]\((\d+)\)/g)) alias[m[1]] = m[2];
  for (const m of regSrc.matchAll(/\b([a-z][a-z0-9_]+):([A-Za-z_$][\w$]*)\.[\w$]+[,}]/g)) if (alias[m[2]]) (idToModule[m[1]] ||= alias[m[2]]);
}
const hookSrc = chunk(/^df8c0822_/);
const modules = {};
walk(parse(hookSrc), (n) => {
  if (n.type === 'Property' && n.key.type === 'Literal' && typeof n.key.value === 'number' && /Function/.test(n.value.type)) modules[n.key.value] = n.value;
});
const lit = (e) => {
  if (!e) return undefined;
  if (e.type === 'Literal') return e.value;
  if (e.type === 'UnaryExpression' && e.operator === '-') return -lit(e.argument);
  if (e.type === 'UnaryExpression' && e.operator === 'void') return null;
  if (e.type === 'BinaryExpression' && e.operator === '/') return lit(e.left) / lit(e.right);
  if (e.type === 'TemplateLiteral' && !e.expressions.length) return e.quasis[0].value.cooked;
  return '(động)';
};
const hookCalls = (fnNode) => {
  const vars = new Set();
  walk(fnNode, (n) => {
    // A = (0, m.dD)()
    if (n.type === 'VariableDeclarator' && n.init?.type === 'CallExpression') {
      const c = n.init.callee.type === 'SequenceExpression' ? n.init.callee.expressions.at(-1) : n.init.callee;
      if (c.type === 'MemberExpression' && c.property.name === 'dD') vars.add(n.id.name);
    }
  });
  const calls = [];
  const strings = (e) => { const o = []; walk(e, (x) => { if (x.type === 'Literal' && typeof x.value === 'string') o.push(x.value); if (x.type === 'TemplateElement') o.push(x.value.cooked); }); return o.join(' ').split(/\s+/).filter(Boolean); };
  walk(fnNode, (n, parents) => {
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && vars.has(n.callee.name)) {
      const [s, t, max, origin] = n.arguments;
      // object literal chứa thuộc tính ref: gần nhất -> lớp CSS của phần tử nhận ref
      let classTokens = [];
      for (let i = parents.length - 1; i > 0; i--) {
        if (parents[i].type === 'Property' && parents[i].key?.name === 'ref' && parents[i - 1].type === 'ObjectExpression') {
          for (const p of parents[i - 1].properties) if (/^(className|boxClassName)$/.test(p.key?.name || '')) classTokens.push(...strings(p.value));
          break;
        }
      }
      calls.push({ speed: lit(s), template: t ? lit(t) : 'translateY({y})', maxPx: max ? lit(max) : null, origin: origin ? lit(origin) : 'page', classTokens });
    }
  });
  return calls;
};

// ---------- A + B) đối chiếu DOM ----------
// KetDuyen đã nén lại ảnh (khác byte) nên so bằng điểm ảnh: thu về 32×32 RGBA, cùng tỉ lệ khung và sai số trung bình nhỏ.
const idxFiles = JSON.parse(fs.readFileSync(path.join(REC, 'shared/assets-index.json'), 'utf8')).files;
const fileByPath = {};
for (const [u, v] of Object.entries(idxFiles)) { const p = new URL(u).pathname; fileByPath[p] = fileByPath[decodeURIComponent(p)] = path.join(REC, 'shared', v.file); }
const theirFile = (p) => fileByPath[p] ?? fileByPath[decodeURIComponent(p)] ?? null;
const ourFile = (p) => { const f = path.join(root, 'frontend/public', decodeURIComponent(p)); return fs.existsSync(f) ? f : null; };
const thumbs = new Map();
let painter;
const thumb = async (f) => {
  if (!f) return null;
  if (!thumbs.has(f)) {
    const type = /\.svg$/i.test(f) ? 'svg+xml' : /\.png$/i.test(f) ? 'png' : /\.jpe?g$/i.test(f) ? 'jpeg' : 'webp';
    thumbs.set(f, await painter.evaluate((u) => new Promise((ok) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 32, 32); ok({ ar: i.naturalWidth / i.naturalHeight, px: [...x.getImageData(0, 0, 32, 32).data] }); }; i.onerror = () => ok(null); i.src = u; }), 'data:image/' + type + ';base64,' + fs.readFileSync(f).toString('base64')));
  }
  return thumbs.get(f);
};
const similar = (a, b) => !!a && !!b && Math.abs(a.ar / b.ar - 1) < 0.02 && a.px.reduce((t, v, i) => t + Math.abs(v - b.px[i]), 0) / a.px.length < 8;
const collect = () => {
  const cls = (el) => [...el.classList].filter((c) => !/^jsx-/.test(c)).sort().join(' ');
  const imgs = (el) => [...(el.matches('img') ? [el] : el.querySelectorAll('img'))].map((i) => new URL(i.getAttribute('src') || '', 'http://x/').pathname);
  const up = (el, f) => { for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) if (f(e)) return true; return false; };
  return [...document.querySelectorAll('body *')].map((el) => { const cs = getComputedStyle(el); const armed = (e) => !!e.__armed; return { tag: el.tagName, cls: cls(el), imgs: imgs(el), style: el.getAttribute('style') || '', transform: cs.transform, anim: cs.animationName, dataFx: el.hasAttribute('data-fx'), selfReveal: armed(el), inReveal: up(el, armed), ancestorAnim: up(el, (e) => getComputedStyle(e).animationName !== 'none') }; });
};

const b = await chromium.launch();
painter = await b.newPage();
const offline = await b.newContext({ javaScriptEnabled: false });
await offline.route('**/*', (r) => r.abort());
const live = await b.newContext({ viewport: { width: 430, height: 900 }, reducedMotion: 'reduce' });
// lượt thứ hai BẬT chuyển động: đánh dấu mọi phần tử từng được lớp reveal của KetDuyen (kit/Motion.tsx) chọn làm đích
const moving = await b.newContext({ viewport: { width: 430, height: 900 }, reducedMotion: 'no-preference' });
await moving.addInitScript(() => { new MutationObserver((l) => { for (const m of l) if (/vows(Fx|Slide|Rise)(Armed|Shown)?/.test((m.target.getAttribute('class') || '') + ' ' + (m.oldValue || ''))) m.target.__armed = true; }).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true }); });
const out = {};
for (const key of keys) {
  const row = mapping.find((r) => r.key === key);
  const mod = idToModule[row.id];
  const calls = mod && modules[mod] ? hookCalls(modules[mod]) : null;
  const res = (out[key] = { id: row.id, module: mod ?? null, hookCalls: calls ? calls.length : null, origins: calls ? [...new Set(calls.map((c) => c.origin))] : [], dynamicArgs: calls ? calls.filter((c) => Object.values(c).includes('(động)')).length : 0, calls });
  const file = path.join(REC, 'templates', key, 'html/opened.html');
  if (!fs.existsSync(file)) { res.error = 'thiếu opened.html'; continue; }
  const p1 = await offline.newPage();
  await p1.setContent(fs.readFileSync(file, 'utf8'), { waitUntil: 'domcontentloaded' }).catch(() => {});
  const targets = (await p1.evaluate(collect)).filter((e) => /translateY\(-?[\d.]+(e-?\d+)?px\)/.test(e.style));
  await p1.close();
  res.domTargets = targets.length;
  if (!targets.length) continue;
  const p2 = await live.newPage();
  try {
    await p2.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
    let fr;
    for (let n = 0; n < 80; n++) { fr = p2.frames().find((f) => f !== p2.mainFrame()); if (fr && (await fr.evaluate(() => document.querySelectorAll('img').length).catch(() => 0)) > 0) break; await new Promise((r) => setTimeout(r, 250)); }
    await new Promise((r) => setTimeout(r, 1200));
    const ours = await fr.evaluate(collect);
    const p3 = await moving.newPage();
    await p3.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
    let fr3;
    for (let n = 0; n < 80; n++) { fr3 = p3.frames().find((f) => f !== p3.mainFrame()); if (fr3 && (await fr3.evaluate(() => document.querySelectorAll('img').length).catch(() => 0)) > 0) break; await new Promise((r) => setTimeout(r, 250)); }
    await new Promise((r) => setTimeout(r, 1500));
    const live3 = (await fr3.evaluate(collect)).filter((o) => !/(^| )cdo/.test(o.cls));
    await p3.close();
    res.elements = [];
    res.match = { unique: 0, ambiguous: 0, none: 0, classOnly: 0, hasOwnTransform: 0 };
    res.unmatched = [];
    for (const t of targets) {
      const same = ours.filter((o) => o.tag === t.tag && o.cls === t.cls);
      const want = [];
      for (const s of t.imgs) { const th = await thumb(theirFile(s)); if (th) want.push(th); }
      let byImg = same;
      if (want.length) {
        byImg = [];
        for (const o of same) { const have = []; for (const s of o.imgs) have.push(await thumb(ourFile(s))); if (want.every((w) => have.some((h) => similar(w, h)))) byImg.push(o); }
      }
      let pool = byImg;
      if (!pool.length && same.length) { pool = same; res.match.classOnly++; }
      // nhiều phần tử giống hệt: chỉ chấp nhận khi số lượng hai bên bằng nhau (ghép theo thứ tự)
      const twins = targets.filter((x) => x.tag === t.tag && x.cls === t.cls && x.imgs.join() === t.imgs.join()).length;
      const status = !pool.length ? 'none' : pool.length === 1 || pool.length === twins ? (byImg.length ? 'unique' : 'classOnly') : 'ambiguous';
      if (status === 'none') { res.match.none++; res.unmatched.push({ tag: t.tag, cls: t.cls.slice(0, 160), imgs: t.imgs.slice(0, 2) }); }
      else if (status === 'ambiguous') res.match.ambiguous++;
      else { res.match.unique++; if (/transform\s*:/.test(pool[0].style)) res.match.hasOwnTransform++; }
      const el = { status, cls: t.cls, tag: t.tag, theirY: Number(/translateY\((-?[\d.]+(?:e-?\d+)?)px\)/.exec(t.style)?.[1]), theirTransform: /(?:^|;)\s*transform:\s*([^;]+)/.exec(t.style)?.[1] ?? null };
      // điểm gọi hook ứng với phần tử: mọi lớp của props phải có trên phần tử; lấy điểm gọi khớp nhiều lớp nhất và duy nhất
      const tk = t.cls.split(' ');
      const cand = (calls ?? []).map((c, i) => ({ i, n: c.classTokens.length, ok: c.classTokens.length && c.classTokens.every((x) => tk.includes(x)) })).filter((c) => c.ok).sort((a, b) => b.n - a.n);
      el.call = cand.length && (cand.length === 1 || cand[0].n > cand[1].n) ? cand[0].i : null;
      if (status !== 'none' && status !== 'ambiguous') {
        const o = pool[0];
        const m = live3.find((x) => x.tag === o.tag && x.cls.split(' ').filter((c) => !/^vows/.test(c)).join(' ') === o.cls) ?? o;
        const inline = /(?:^|;)\s*transform:\s*([^;]+)/.exec(o.style)?.[1] ?? null;
        // phép biến đổi nền (bỏ translateY của parallax): gốc có mà KetDuyen không có nghĩa là bật hook sẽ đổi hình ngay ở scrollY = 0
        const base = (v) => (v ?? '').replace(/translateY\(-?[\d.]+(e-?\d+)?px\)/g, '').replace(/\s+/g, ' ').trim();
        Object.assign(el, { inlineTransform: inline, cssTransform: !inline && o.transform !== 'none', ownAnimation: m.anim !== 'none' ? m.anim : null, dataFx: m.dataFx, selfReveal: m.selfReveal, inReveal: m.inReveal, ancestorAnim: m.ancestorAnim, baseMismatch: base(el.theirTransform) !== base(inline) });
      }
      res.elements.push(el);
    }
  } catch (e) { res.error = String(e.message).slice(0, 160); }
  await p2.close();
}
await b.close();
fs.writeFileSync(path.join(REC, 'phase4-results/parallax-analysis.json'), JSON.stringify(out, null, 1));
const v = Object.values(out);
const sum = (f) => v.reduce((t, x) => t + (f(x) || 0), 0);
const withDom = v.filter((x) => x.domTargets > 0);
const full = withDom.filter((x) => x.match && x.match.unique === x.domTargets && !x.match.classOnly);
console.log(JSON.stringify({
  templates: v.length, moduleResolved: v.filter((x) => x.hookCalls !== null).length, templatesWithHookCalls: v.filter((x) => x.hookCalls > 0).length, hookCalls: sum((x) => x.hookCalls), callsWithDynamicArgs: sum((x) => x.dynamicArgs),
  templatesWithDomTargets: withDom.length, domTargets: sum((x) => x.domTargets), unique: sum((x) => x.match?.unique), ambiguous: sum((x) => x.match?.ambiguous), none: sum((x) => x.match?.none), classOnly: sum((x) => x.match?.classOnly), targetsWithOwnInlineTransform: sum((x) => x.match?.hasOwnTransform),
  templatesFullyMatched: full.length, errors: v.filter((x) => x.error).length,
}, null, 1));
console.log('khớp đủ:', full.map((x) => x.id).slice(0, 80).join(' '));

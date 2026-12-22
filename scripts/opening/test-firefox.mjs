// Kiểm thử bìa trên FIREFOX đã cài sẵn trên máy, điều khiển bằng WebDriver BiDi (WebSocket có sẵn của Node), KHÔNG tải thêm gì.
// Dùng hồ sơ tạm riêng (không đụng hồ sơ Firefox của người dùng). Cần server KetDuyen (BASE).
//   node scripts/opening/test-firefox.mjs                 bìa: mọi mẫu trong opening/Registry.ts, khung 430 và 1280
//   MODE=edit node scripts/opening/test-firefox.mjs       edit mode (cần trang harness /zz-cdo-harness trong bản đang chạy)
//   KEYS=a,b  WIDTHS=430  CONC=3  TAG=x
// Kết quả: phase4-results/results-firefox[-edit][-TAG].json; ảnh ở phase4-results/firefox/.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const BASE = process.env.BASE || 'http://localhost:3100';
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const FIREFOX = process.env.FIREFOX || 'C:/Program Files/Mozilla Firefox/firefox.exe';
const MODE = process.env.MODE || 'cover';
const CONC = +(process.env.CONC || 3);
const PORT = +(process.env.PORT || 9333);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reg = fs.readFileSync(path.join(root, 'frontend/app/templates/opening/Registry.ts'), 'utf8');
const keys = process.env.KEYS ? process.env.KEYS.split(',') : [...reg.matchAll(/^\s+(\w+): \(\) =>/gm)].map((m) => m[1]);
const widths = (process.env.WIDTHS || (MODE === 'edit' ? '430' : '430,1280')).split(',').map(Number);
const SHOTS = new Set(['DoubleDragonRed', 'BohoFloralGreen', 'GlassGardenBlue', 'DoubleCraneRed', 'HoaKhoV2Blue', 'BaroqueBlue']);
const cfgOf = (key) => JSON.parse(/const config: OpeningConfig = (\{[\s\S]*?\n\});\nexport default/.exec(fs.readFileSync(path.join(root, 'frontend/app/templates/opening/configs', key + '.ts'), 'utf8'))[1]);
// đối chiếu tập hoạt ảnh cdo-* với lượt chạy Chromium production (nếu có)
const refFile = path.join(OUT, process.env.REF || 'results-prod-103.json');
const ref = fs.existsSync(refFile) ? JSON.parse(fs.readFileSync(refFile, 'utf8')) : {};
fs.mkdirSync(path.join(OUT, 'firefox'), { recursive: true });

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cdo-ff-'));
fs.writeFileSync(path.join(profile, 'user.js'), ['user_pref("media.autoplay.default", 0);', 'user_pref("browser.shell.checkDefaultBrowser", false);', 'user_pref("app.update.auto", false);', 'user_pref("datareporting.policy.dataSubmissionEnabled", false);', 'user_pref("toolkit.telemetry.reportingpolicy.firstRun", false);'].join('\n'));
const ff = spawn(FIREFOX, ['--headless', '-no-remote', '-profile', profile, '--remote-debugging-port', String(PORT)], { stdio: 'ignore' });

let ws;
for (let i = 0; i < 60 && !ws; i++) {
  await sleep(500);
  await new Promise((ok) => { const s = new WebSocket(`ws://127.0.0.1:${PORT}/session`); s.onopen = () => { ws = s; ok(); }; s.onerror = () => ok(); });
}
if (!ws) { ff.kill(); throw new Error('không nối được WebDriver BiDi'); }
let seq = 0;
const pending = new Map();
const logs = []; // { ctx, text }
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id !== undefined) { const p = pending.get(m.id); pending.delete(m.id); if (p) m.type === 'error' ? p.no(new Error(m.error + ': ' + m.message)) : p.ok(m.result); }
  else if (m.method === 'log.entryAdded' && m.params.level === 'error') logs.push({ ctx: m.params.source.context, text: m.params.text });
  else if (m.method === 'network.responseCompleted' && m.params.response.status >= 400 && !/\/api\//.test(m.params.request.url)) logs.push({ ctx: m.params.context, text: m.params.response.status + ' ' + m.params.request.url });
};
const send = (method, params = {}) => new Promise((ok, no) => { const id = ++seq; pending.set(id, { ok, no }); ws.send(JSON.stringify({ id, method, params })); setTimeout(() => pending.has(id) && (pending.delete(id), no(new Error('hết giờ ' + method))), 90000); });

const session = await send('session.new', { capabilities: {} });
await send('session.subscribe', { events: ['log.entryAdded', 'network.responseCompleted'] });
// đếm số AudioContext được tạo trong mọi khung (chime phải tạo đúng 1 lần dù bấm nhiều)
await send('script.addPreloadScript', { functionDeclaration: '() => { window.__ac = 0; const A = window.AudioContext; if (A) window.AudioContext = class extends A { constructor(...a) { super(...a); window.__ac++; } }; }' });

async function makeTab() {
  const { context } = await send('browsingContext.create', { type: 'window' });
  // biểu thức chạy với d/w = tài liệu/cửa sổ của iframe thiệp (cùng origin); trả JSON
  const run = async (expr) => {
    const r = await send('script.evaluate', { expression: `(async()=>{const f=document.querySelector('iframe');const d=f&&f.contentDocument,w=f&&f.contentWindow;return JSON.stringify(await (async()=>{${expr}})())})()`, target: { context }, awaitPromise: true });
    if (r.type !== 'success') throw new Error(r.exceptionDetails?.text ?? 'lỗi script');
    return r.result.value === undefined ? null : JSON.parse(r.result.value);
  };
  const shot = async (name) => fs.writeFileSync(path.join(OUT, 'firefox', name + '.png'), Buffer.from((await send('browsingContext.captureScreenshot', { context })).data, 'base64'));
  const contexts = async () => { const t = await send('browsingContext.getTree', { root: context }); const ids = []; const walk = (n) => { ids.push(n.context); (n.children || []).forEach(walk); }; t.contexts.forEach(walk); return new Set(ids); };
  return { context, run, shot, contexts };
}

const SIG = `(()=>{const els=[...d.body.querySelectorAll('*')].filter(e=>!e.closest('.cdo-root,[data-cdo-veil]'));return {n:els.length,imgs:els.filter(e=>e.tagName==='IMG').length,text:d.body.innerText.length?els.filter(e=>!e.children.length).map(e=>e.textContent).join('|').replace(/\\d+/g,'#'):''}})()`;

async function cover(tab, key, width) {
  const { context, run, shot } = tab;
  const cfg = cfgOf(key);
  const c = {};
  let info = {};
  await send('browsingContext.navigate', { context, url: `${BASE}/templateDemo/${key}`, wait: 'complete' });
  let phase = null;
  for (let i = 0; i < 120 && phase !== 'idle'; i++) { await sleep(250); phase = await run(`return d?.querySelector('[data-cdo]')?.getAttribute('data-cdo') ?? null`).catch(() => null); }
  c.coverShown = phase === 'idle';
  await sleep(1200);
  const idle = await run(`await d.fonts.ready; const b=d.querySelector('.cdo-btn'); const r=b?.getBoundingClientRect(); const root=d.querySelector('.cdo-root'); const imgs=[...root.querySelectorAll('img')];
    const st=(s,p)=>{const e=d.querySelector(s);return e?w.getComputedStyle(e).getPropertyValue(p):null};
    return { btn: !!r && r.width>0 && r.top>=0 && r.bottom<=w.innerHeight, badImgs: imgs.filter(i=>!(i.complete&&i.naturalWidth>0)).length, overflowX: d.documentElement.scrollWidth > w.innerWidth+1,
      fontErr: [...d.fonts].filter(f=>f.status==='error').length, names: [...d.querySelectorAll('.cdo-name')].map(e=>({ t:e.textContent, fit: e.getBoundingClientRect().right <= w.innerWidth+1 })),
      inert: d.querySelectorAll('[inert]').length, rootPos: w.getComputedStyle(root).position, mask: [...root.querySelectorAll('*')].some(e=>w.getComputedStyle(e).maskImage!=='none'),
      glass: st('.cdo-glass','backdrop-filter'), cardBackdrop: st('.cdo-cardbg','backdrop-filter'), sig: ${SIG} }`);
  Object.assign(c, {
    css: idle.rootPos === 'fixed',
    buttonVisible: idle.btn,
    images: idle.badImgs === 0,
    noOverflowX: !idle.overflowX,
    fonts: idle.fontErr === 0,
    names: idle.names.length >= 2 && idle.names.every((n) => n.t && n.fit),
    inertWhileIdle: idle.inert > 0,
    sealMask: cfg.seal.kind !== 'mask' || idle.mask,
    glass: !cfg.theme.glass || (!!idle.glass && idle.glass !== 'none'),
    cardBackdrop: !cfg.theme.cardBackdrop || (!!idle.cardBackdrop && idle.cardBackdrop !== 'none'),
  });
  if (SHOTS.has(key)) await shot(`${key}-idle-${width}`);
  const pt = await run(`const b=d.querySelector('.cdo-btn').getBoundingClientRect(), o=f.getBoundingClientRect(); return {x:Math.round(o.x+b.x+b.width/2), y:Math.round(o.y+b.y+b.height/2)}`);
  await run(`w.__seen={}; w.__removed=null; const fr=[]; const tick=(n)=>{fr.push(n); for(const a of d.getAnimations()){ const nm=a.animationName; if(nm) w.__seen[nm]=1; } if(!d.querySelector('.cdo-root')&&w.__removed===null) w.__removed=Math.round(w.performance.now()-w.__t0); if(n-fr[0]<3000) w.requestAnimationFrame(tick); else w.__frames=fr};
    d.querySelector('.cdo-btn').addEventListener('click',()=>{ if(w.__t0) return; w.__t0=w.performance.now(); for(const a of d.getAnimations()){ if(a.animationName) w.__seen[a.animationName]=1; } w.requestAnimationFrame(tick)},{capture:true}); return 1`);
  const click = [{ type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 }, { type: 'pause', duration: 90 }];
  await send('input.performActions', { context, actions: [{ type: 'pointer', id: 'm', actions: [{ type: 'pointerMove', x: pt.x, y: pt.y }, ...click, ...click, ...click, ...click] }] });
  await sleep(3400);
  const after = await run(`const fr=w.__frames||[]; const dt=fr.slice(1).map((v,i)=>v-fr[i]).sort((a,b)=>a-b);
    return { seen: Object.keys(w.__seen||{}), removed: w.__removed, ac: w.__ac, cover: !!d.querySelector('.cdo-root'), veil: !!d.querySelector('[data-cdo-veil]'), lock: d.documentElement.classList.contains('cdo-lock'), inert: d.querySelectorAll('[inert]').length, fps: dt.length? Math.round(1000/dt[Math.floor(dt.length/2)]) : null }`);
  const need = ['cdo-seal-break', 'cdo-seal-ring', 'cdo-burst', 'cdo-away'];
  c.sequence = need.every((n) => after.seen.includes(n)) && after.removed !== null && after.removed < 2500;
  c.chimeOnce = after.ac === 1;
  c.cleanAfter = !after.cover && !after.veil && !after.lock && after.inert === 0;
  await sleep(2400);
  const end = await run(`return { y: Math.round(w.scrollY), sig: ${SIG} }`);
  c.autoScroll = end.y > 20;
  c.contentUnchanged = end.sig.n === idle.sig.n && end.sig.imgs === idle.sig.imgs && end.sig.text === idle.sig.text;
  const mine = after.seen.filter((n) => n.startsWith('cdo-')).sort();
  const theirs = ref[key]?.[width < 600 ? 'm430' : 'd1280']?.rec?.anims;
  const expected = theirs ? Object.keys(theirs).filter((n) => n.startsWith('cdo-')).sort() : null;
  if (expected) c.sameAnimationsAsChromium = expected.join() === mine.join();
  if (SHOTS.has(key)) await shot(`${key}-opened-${width}`);
  info = { removedAt: after.removed, fpsHeadless: after.fps, scrollY: end.y, anims: mine, ...(expected && expected.join() !== mine.join() ? { chromiumAnims: expected } : {}), ...(c.contentUnchanged ? {} : { sigBefore: { n: idle.sig.n, imgs: idle.sig.imgs }, sigAfter: { n: end.sig.n, imgs: end.sig.imgs } }) };
  return { c, info };
}

async function edit(tab, key, mode) {
  const { context, run } = tab;
  await send('browsingContext.navigate', { context, url: `${BASE}/zz-cdo-harness?mode=${mode}&key=${key}`, wait: 'complete' });
  let n = 0;
  for (let i = 0; i < 80 && !n; i++) { await sleep(250); n = await run(`return d?.querySelectorAll('[data-edit]').length ?? 0`).catch(() => 0); }
  await sleep(3500);
  const r = await run(`return { cover: !!d.querySelector('.cdo-root'), veil: !!d.querySelector('[data-cdo-veil]'), css: !!d.getElementById('cdo-css'), lock: d.documentElement.classList.contains('cdo-lock'), inert: d.querySelectorAll('[inert]').length, dataEdit: d.querySelectorAll('[data-edit]').length }`);
  await sleep(5200);
  const y = await run(`return Math.round(w.scrollY)`);
  return { c: { noCover: !r.cover && !r.veil, noCss: !r.css, noLock: !r.lock, noInert: r.inert === 0, editable: r.dataEdit > 0, noAutoScroll: y === 0 }, info: { dataEdit: r.dataEdit } };
}

const R = {};
const file = path.join(OUT, `results-firefox${MODE === 'edit' ? '-edit' : ''}${process.env.TAG ? '-' + process.env.TAG : ''}.json`);
const jobs = MODE === 'edit' ? keys.flatMap((k) => ['edit', 'editflag'].map((m) => [k, m, 430])) : widths.flatMap((w) => keys.map((k) => [k, 'w' + w, w]));
let next = 0;
let done = 0;
async function worker() {
  const tab = await makeTab();
  let cur = 0;
  while (next < jobs.length) {
    const [key, label, width] = jobs[next++];
    let c = {};
    let info = {};
    const from = logs.length;
    try {
      if (cur !== width) await send('browsingContext.setViewport', { context: tab.context, viewport: { width, height: width < 600 ? 900 : 800 } });
      cur = width;
      ({ c, info } = MODE === 'edit' ? await edit(tab, key, label) : await cover(tab, key, width));
    } catch (e) { info.exception = String(e.message).slice(0, 200); }
    const mine = await tab.contexts().catch(() => new Set([tab.context]));
    const errors = logs.slice(from).filter((l) => mine.has(l.ctx)).map((l) => l.text.slice(0, 200));
    c.noErrors = errors.length === 0;
    const pass = !info.exception && Object.values(c).every(Boolean);
    (R[key] ||= {})[label] = { pass, checks: c, ...info, errors: errors.slice(0, 5) };
    if (!pass) await tab.shot(`FAIL-${MODE}-${key}-${label}`).catch(() => {});
    console.log(`[${++done}/${jobs.length}] ${key} ${label} ${pass ? 'ok' : 'FAIL ' + Object.entries(c).filter(([, v]) => !v).map(([k]) => k).join(',') + ' ' + (info.exception ?? '') + ' ' + errors.slice(0, 2).join(' | ').slice(0, 200)}`);
    fs.writeFileSync(file, JSON.stringify({ browser: session.capabilities.browserName + ' ' + session.capabilities.browserVersion, base: BASE, mode: MODE, conc: CONC, templates: R }, null, 1));
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
await send('session.end').catch(() => {});
ws.close();
// chỉ dừng tiến trình Firefox do chính script này mở (theo PID)
try { execFileSync('taskkill', ['/PID', String(ff.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {}
await sleep(1500);
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
const bad = Object.entries(R).filter(([, v]) => Object.values(v).some((x) => !x.pass));
console.log(`FIREFOX ${session.capabilities.browserVersion} (${MODE}): mẫu ${keys.length}, PASS ${keys.length - bad.length}, FAIL ${bad.length}`);
for (const [k, v] of bad) console.log('  ', k, Object.entries(v).filter(([, x]) => !x.pass).map(([l, x]) => l + ':' + Object.entries(x.checks).filter(([, y]) => !y).map(([n]) => n).join('+') + (x.exception ? ' ' + x.exception : '')).join(' ; '));
process.exit(0);

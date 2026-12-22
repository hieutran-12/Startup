// THỬ NGHIỆM parallax RIÊNG cho tối đa 2 mẫu: tiêm từ ngoài vào trang đang chạy trong trình duyệt test, KHÔNG sửa mã/nội dung ứng dụng.
// Dùng tham số hook gốc và ghép phần tử trong parallax-analysis.json. Chứng minh:
//  (1) ở scrollY = 0, ảnh chụp toàn trang trước và sau khi gắn hook trùng từng điểm ảnh;
//  (2) khi cuộn, mọi phần tử KHÔNG phải đích giữ nguyên hộp bố cục, chiều cao trang không đổi, không tràn ngang, chữ không đổi;
//  (3) transform của từng đích đúng công thức gốc: y = scrollY · speed (kẹp maxPx).
// Chạy: BASE=http://localhost:3100 node scripts/opening/parallax-experiment.mjs  -> phase4-results/parallax-experiment/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium, sleep, frameOf } = require('./test-pilots.cjs');
const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const BASE = process.env.BASE || 'http://localhost:3100';
const OUT = path.join(REC, 'phase4-results/parallax-experiment');
fs.mkdirSync(OUT, { recursive: true });
const analysis = JSON.parse(fs.readFileSync(path.join(REC, 'phase4-results/parallax-analysis.json'), 'utf8'));
const keys = (process.env.KEYS || 'LienHoaPink,DragonPhoenixV3Red').split(',');

// đóng băng hoạt ảnh/chuyển tiếp của nội dung để so ảnh từng điểm ảnh
const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';
const attach = (specs) => {
  const cls = (el) => [...el.classList].sort().join(' ');
  const items = [];
  const seen = new Map();
  for (const s of specs) {
    const same = [...document.querySelectorAll('body ' + s.tag.toLowerCase())].filter((el) => cls(el) === s.cls);
    const n = seen.get(s.tag + s.cls) ?? 0;
    seen.set(s.tag + s.cls, n + 1);
    const count = specs.filter((x) => x.tag === s.tag && x.cls === s.cls).length;
    if (same.length !== count) return { ok: false, why: 'số phần tử khớp ' + same.length + ' ≠ ' + count + ' cho ' + s.cls.slice(0, 60) };
    items.push({ el: same[n], ...s, before: same[n].style.transform });
  }
  const update = () => {
    for (const i of items) {
      let y = window.scrollY * i.speed;
      if (i.maxPx != null) y = Math.min(y, i.maxPx);
      i.el.style.transform = i.template.replace('{y}', y + 'px');
    }
  };
  window.__px = { items, update }; // mới định vị đích, CHƯA ghi gì
  return { ok: true, n: items.length };
};
const layout = () => {
  const targets = new Set((window.__px?.items ?? []).map((i) => i.el));
  const inTarget = (e) => { for (let x = e; x; x = x.parentElement) if (targets.has(x)) return true; return false; };
  return {
    h: document.documentElement.scrollHeight,
    overflowX: document.documentElement.scrollWidth > innerWidth + 1,
    boxes: [...document.body.querySelectorAll('*')].filter((e) => !inTarget(e)).map((e) => [e.offsetLeft, e.offsetTop, e.offsetWidth, e.offsetHeight].join()).join(';'),
    text: document.body.textContent.replace(/\d+/g, '#'),
  };
};

const b = await chromium.launch();
const R = {};
for (const key of keys) {
  const a = analysis[key];
  const specs = a.elements.map((e) => ({ tag: e.tag, cls: e.cls, ...a.calls[e.call] }));
  R[key] = { elements: specs.length, viewports: {} };
  for (const [vn, vp] of Object.entries({ m430: { width: 430, height: 900 }, d1280: { width: 1280, height: 800 } })) {
    const ctx = await b.newContext({ viewport: vp, reducedMotion: 'reduce' }); // reduced-motion: không bìa, không reveal, không tự cuộn
    const page = await ctx.newPage();
    const errors = [];
    await page.clock.setFixedTime(new Date('2026-12-22T09:00:00+07:00')); // đồng hồ đếm ngược đứng yên, không làm đổi độ rộng chữ giữa các lần đo
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
    await sleep(4000);
    const fr = frameOf(page);
    await fr.addStyleTag({ content: FREEZE });
    // tải hết ảnh lazy trước khi chụp, rồi về đầu trang
    await fr.evaluate(async () => { for (const i of document.querySelectorAll('img')) i.loading = 'eager'; for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    await sleep(2500);
    const shot = () => page.screenshot({ animations: 'disabled' });
    const s0 = await shot();
    const s0b = await shot(); // nhiễu nền (đồng hồ đếm ngược, v.v.)
    const att = await fr.evaluate(attach, specs);
    const before = await fr.evaluate(layout); // cùng tập phần tử (đã loại đích) với các lần đo sau
    const o = (R[key].viewports[vn] = { attached: att, errors });
    if (att.ok) {
      await fr.evaluate(() => { addEventListener('scroll', window.__px.update, { passive: true }); window.__px.update(); });
      await sleep(600);
      const s1 = await shot();
      o.identicalAtTop = s1.equals(s0) || s1.equals(s0b);
      fs.writeFileSync(path.join(OUT, `${key}-${vn}-top-before.png`), s0);
      fs.writeFileSync(path.join(OUT, `${key}-${vn}-top-after.png`), s1);
      const at = await fr.evaluate(layout);
      o.layoutSameAtTop = at.h === before.h && at.text === before.text && !at.overflowX;
      o.steps = [];
      const max = await fr.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      for (const f of [0.25, 0.5, 0.75, 1]) {
        await fr.evaluate((y) => scrollTo(0, y), Math.round(max * f));
        await sleep(500);
        const l = await fr.evaluate(layout);
        const math = await fr.evaluate(() => window.__px.items.map((i) => { let y = scrollY * i.speed; if (i.maxPx != null) y = Math.min(y, i.maxPx); const probe = document.createElement('div'); probe.style.transform = i.template.replace('{y}', y + 'px'); return i.el.style.transform === probe.style.transform; }));
        o.steps.push({ at: f, scrollY: await fr.evaluate(() => scrollY), sameHeight: l.h === before.h, noOverflowX: !l.overflowX, textSame: l.text === before.text, transformsCorrect: math.every(Boolean) });
      }
      // so hộp bố cục của mọi phần tử khác: cùng vị trí cuộn, có và không có hook
      const withHook = await fr.evaluate(layout); // cuối trang, hook đang chạy
      await fr.evaluate(() => { removeEventListener('scroll', window.__px.update); for (const i of window.__px.items) i.el.style.transform = i.before; });
      const restored = await fr.evaluate(layout);
      // so tại CÙNG vị trí cuộn: đầu trang (trước/sau khi gắn) và cuối trang (có/không có hook)
      o.otherBoxesUnchanged = at.boxes === before.boxes && withHook.boxes === restored.boxes;
      o.boxDetail = { top: at.boxes === before.boxes, bottom: withHook.boxes === restored.boxes };
      if (!o.otherBoxesUnchanged) { const [p, q] = o.boxDetail.top ? [withHook.boxes, restored.boxes] : [before.boxes, at.boxes]; const x = p.split(';'), y = q.split(';'); const idx = x.map((v, i) => (v !== y[i] ? i : -1)).filter((i) => i >= 0); o.diffCount = idx.length; o.diff = await fr.evaluate((ids) => { const t = new Set(window.__px.items.map((i) => i.el)); const inT = (e) => { for (let k = e; k; k = k.parentElement) if (t.has(k)) return true; return false; }; const all = [...document.body.querySelectorAll('*')].filter((e) => !inT(e)); return ids.slice(0, 5).map((i) => all[i] ? all[i].tagName + ' ' + getComputedStyle(all[i]).position + ' ' + (all[i].getAttribute('class') || '').slice(0, 80) : '?'); }, idx); o.sample = idx.slice(0, 5).map((i) => [x[i], y[i]]); }
      await fr.evaluate(() => scrollTo(0, 0));
      await sleep(600);
      const s2 = await shot();
      o.identicalAfterRemove = s2.equals(s0) || s2.equals(s0b);
    }
    await ctx.close();
    console.log(key, vn, JSON.stringify({ att: att.ok || att.why, top: o.identicalAtTop, layoutTop: o.layoutSameAtTop, boxes: o.otherBoxesUnchanged, removed: o.identicalAfterRemove, steps: (o.steps || []).every((s) => s.sameHeight && s.noOverflowX && s.textSame && s.transformsCorrect) }));
  }
}
await b.close();
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 1));

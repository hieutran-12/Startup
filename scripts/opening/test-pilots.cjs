// Kiểm thử Playwright cho 3 pilot Opening Engine. Chạy: node scripts/opening/test-pilots.cjs  (cần dev server ở :3000)
// Playwright lấy từ D:/chungdoi-recovery/node_modules (đã cài cho crawler). Kết quả: D:/chungdoi-recovery/pilot-results/<Mẫu>/*
const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.PW || 'D:/chungdoi-recovery/node_modules/playwright');
const BASE = process.env.BASE || 'http://localhost:3000';
const OUT = process.env.OUT || 'D:/chungdoi-recovery/pilot-results';
const PILOTS = ['BohoFloralGreen', 'DragonPhoenixV4Red', 'DesertBloomBrown'];
const VPS = { m430: { width: 430, height: 900 }, d1280: { width: 1280, height: 800 } };
const CRAWL = 'D:/chungdoi-recovery/templates';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const result = {};
const frameOf = (p) => p.frames().find((f) => f !== p.mainFrame());
const NOISE = /\/api\/auth\/restore|\/api\//; // backend không chạy trong môi trường này: lỗi proxy /api/* là nhiễu có sẵn, báo riêng

async function newCtx(browser, vp, opts = {}) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: opts.reduced ? 'reduce' : 'no-preference', deviceScaleFactor: 1 });
  await ctx.addInitScript(() => {
    window.__ac = 0;
    const A = window.AudioContext;
    if (A) window.AudioContext = class extends A { constructor(...a) { super(...a); window.__ac++; } };
  });
  const page = await ctx.newPage();
  const errs = { console: [], page: [], failed: [], http: [], external: [] };
  page.on('console', (m) => { if (m.type() === 'error') errs.console.push(m.text()); });
  page.on('pageerror', (e) => errs.page.push(e.message));
  page.on('requestfailed', (r) => errs.failed.push(r.url() + ' ' + (r.failure() || {}).errorText));
  page.on('response', (r) => { if (r.status() >= 400) errs.http.push(r.status() + ' ' + r.url()); });
  page.on('request', (r) => { if (!/^https?:\/\/(localhost|127\.0\.0\.1)/.test(r.url()) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) errs.external.push(r.url()); });
  return { ctx, page, errs };
}
const summarizeErrs = (e) => ({
  console_errors: e.console.filter((x) => !/Failed to load resource/.test(x)),
  page_errors: e.page,
  failed_requests: e.failed,
  http_4xx_5xx_cover_related: e.http.filter((x) => !NOISE.test(x)),
  http_backend_proxy_noise: e.http.filter((x) => NOISE.test(x)).length,
  external_requests: e.external,
});
async function waitIdle(page) {
  const f = () => frameOf(page);
  await page.waitForFunction(() => document.querySelectorAll('iframe').length > 0, null, { timeout: 60000 });
  for (let i = 0; i < 120; i++) {
    const fr = f();
    if (fr && (await fr.evaluate(() => !!document.querySelector('[data-cdo="idle"]')).catch(() => false))) return fr;
    await sleep(250);
  }
  throw new Error('bìa không xuất hiện (idle)');
}
const probe = (fr) =>
  fr.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const r = q('.cdo-root');
    const doc = document.documentElement;
    return {
      cover: !!r, phase: r && r.getAttribute('data-cdo'), veil: !!q('[data-cdo-veil]'), link: !!document.getElementById('cdo-css'), lock: doc.classList.contains('cdo-lock'),
      cdoNodes: document.querySelectorAll('[class*="cdo"]').length, overflowX: doc.scrollWidth > innerWidth + 1, scrollW: doc.scrollWidth, innerW: innerWidth,
      fontsOK: ['Lora', 'Playfair Display', 'Carattere', 'Viaoda Libre', 'Ms Madi'].filter((f) => document.fonts.check(`16px "${f}"`)).length,
      imgs: [...document.querySelectorAll('.cdo-root img')].map((i) => ({ src: i.getAttribute('src').split('/').pop(), ok: i.complete && i.naturalWidth > 0, w: Math.round(i.getBoundingClientRect().width), h: Math.round(i.getBoundingClientRect().height) })),
      btn: (() => { const b = q('.cdo-btn'); if (!b) return null; const c = getComputedStyle(b); const rc = b.getBoundingClientRect(); return { bg: c.backgroundColor, color: c.color, font: c.fontFamily.slice(0, 40), x: Math.round(rc.x), y: Math.round(rc.y), w: Math.round(rc.width), h: Math.round(rc.height), visible: rc.bottom <= innerHeight && rc.top >= 0 }; })(),
      frame: (() => { const e = q('.cdo-frame'); if (!e) return null; const c = e.getBoundingClientRect(); return { x: Math.round(c.x), y: Math.round(c.y), w: Math.round(c.width), h: Math.round(c.height) }; })(),
      names: [...document.querySelectorAll('.cdo-name')].map((e) => e.textContent), date: (q('.cdo-date') || {}).textContent || null,
      ambient: document.querySelectorAll('.cdo-ambient .cdo-p').length,
    };
  });
// Ghi lại hoạt ảnh trong iframe kể từ lúc bấm: tên, thời lượng, easing, mốc bắt đầu, số phần tử, mốc gỡ bìa, FPS.
const installRecorder = (fr) =>
  fr.evaluate(() => {
    window.__r = { t0: null, anims: {}, frames: [], removed: null, clicks: 0 };
    const btn = document.querySelector('.cdo-btn');
    btn.addEventListener('click', () => { window.__r.clicks++; if (window.__r.t0 === null) { window.__r.t0 = performance.now(); loop(); } }, true);
    const seen = new WeakSet();
    function loop() {
      const R = window.__r;
      const t = performance.now();
      R.frames.push(t);
      for (const a of document.getAnimations()) {
        if (seen.has(a)) continue;
        seen.add(a);
        const tm = a.effect && a.effect.getTiming ? a.effect.getTiming() : {};
        const n = a.animationName || a.transitionProperty || 'anim';
        const tgt = a.effect && a.effect.target; const tf = tgt ? getComputedStyle(tgt).animationTimingFunction : ''; const e = (R.anims[n] = R.anims[n] || { count: 0, firstAt: Math.round(t - R.t0), duration: tm.duration, timingFn: tf.split(/,(?![^(]*\))/).map((x) => x.trim()), easing: tm.easing, delays: [], iterations: tm.iterations, fill: tm.fill });
        e.count++;
        e.delays.push(tm.delay);
      }
      if (R.removed === null && !document.querySelector('.cdo-root')) R.removed = Math.round(t - R.t0);
      if (t - R.t0 < 3500) requestAnimationFrame(loop);
    }
  });
const readRecorder = (fr) =>
  fr.evaluate(() => {
    const R = window.__r;
    const f = R.frames;
    const d = [];
    for (let i = 1; i < f.length; i++) d.push(f[i] - f[i - 1]);
    const open = f.filter((t) => t - R.t0 <= (R.removed ?? 1400) + 60);
    const od = [];
    for (let i = 1; i < open.length; i++) od.push(open[i] - open[i - 1]);
    od.sort((a, b) => a - b);
    const med = od.length ? od[Math.floor(od.length / 2)] : 0;
    return { clicks: R.clicks, anims: R.anims, removedAt: R.removed, frames: open.length, medianFrameMs: +med.toFixed(1), fpsMedian: med ? +(1000 / med).toFixed(1) : 0, droppedOver25ms: od.filter((x) => x > 25).length, worstFrameMs: od.length ? +od[od.length - 1].toFixed(1) : 0, audioContexts: window.__ac };
  });

// So sánh hai ảnh PNG bằng canvas (trong trang trống): tỉ lệ điểm ảnh khác (>24/255) và ảnh ghép A | B | khác biệt.
async function compare(browser, a, b, out, ignore = []) {
  const pg = await browser.newPage();
  const A = fs.readFileSync(a).toString('base64');
  const B = fs.readFileSync(b).toString('base64');
  const r = await pg.evaluate(async ({ A, B, ignore }) => {
    const load = (s) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = 'data:image/png;base64,' + s; });
    const [ia, ib] = await Promise.all([load(A), load(B)]);
    const w = Math.min(ia.width, ib.width), h = Math.min(ia.height, ib.height);
    const cv = (img) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, w, h); };
    const da = cv(ia), db = cv(ib);
    const dc = document.createElement('canvas'); dc.width = w * 3; dc.height = h; const dx = dc.getContext('2d');
    dx.drawImage(ia, 0, 0); dx.drawImage(ib, w, 0);
    const diff = dx.createImageData(w, h);
    let bad = 0, cnt = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const skip = ignore.some(([x0, y0, x1, y1]) => x >= x0 && x < x1 && y >= y0 && y < y1);
      const m = Math.max(Math.abs(da.data[i] - db.data[i]), Math.abs(da.data[i + 1] - db.data[i + 1]), Math.abs(da.data[i + 2] - db.data[i + 2]));
      const d = !skip && m > 24;
      if (!skip) cnt++;
      if (d) bad++;
      diff.data[i] = d ? 255 : 0; diff.data[i + 1] = d ? 0 : skip ? 90 : 0; diff.data[i + 2] = 0; diff.data[i + 3] = 255;
    }
    dx.putImageData(diff, w * 2, 0);
    return { ratio: bad / cnt, w, h, sizeA: [ia.width, ia.height], sizeB: [ib.width, ib.height], png: dc.toDataURL('image/png').split(',')[1] };
  }, { A, B, ignore });
  fs.writeFileSync(out, Buffer.from(r.png, 'base64'));
  await pg.close();
  return { diffRatio: +r.ratio.toFixed(4), compared: r.w + 'x' + r.h, sizeA: r.sizeA, sizeB: r.sizeB };
}

async function main() {
  const browser = await chromium.launch();
  for (const key of PILOTS) {
    const dir = path.join(OUT, key);
    fs.mkdirSync(dir, { recursive: true });
    const R = (result[key] = {});
    for (const [vn, vp] of Object.entries(VPS)) {
      const V = (R[vn] = {});
      const { ctx, page, errs } = await newCtx(browser, vp);
      await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
      let fr = await waitIdle(page);
      await sleep(600);
      V.idle = await probe(fr);
      await page.screenshot({ path: path.join(dir, `01-idle-${vn}.png`) });
      await installRecorder(fr);
      // --- bấm mở: nhiều lần liên tiếp (5 click + 1 phím) để kiểm tra chỉ chạy một lần
      const btn = fr.locator('.cdo-btn');
      await btn.click();
      const stamp = () => fr.evaluate(() => Math.round(performance.now() - window.__r.t0)).catch(() => null);
      V.shots = {};
      await sleep(90); V.shots['02-opening'] = await stamp(); await page.screenshot({ path: path.join(dir, `02-opening-${vn}.png`) });
      for (let i = 0; i < 4; i++) await btn.click({ force: true, noWaitAfter: true, timeout: 400 }).catch(() => undefined);
      await sleep(250); V.shots['03-flying'] = await stamp(); await page.screenshot({ path: path.join(dir, `03-flying-${vn}.png`) });
      await sleep(250); V.shots['04-away'] = await stamp(); await page.screenshot({ path: path.join(dir, `04-away-${vn}.png`) });
      await sleep(300); V.shots['05-closing'] = await stamp(); await page.screenshot({ path: path.join(dir, `05-closing-${vn}.png`) });
      // 06-opened chụp trước mốc tự cuộn (≈3340 ms sau lúc bấm) để so với ảnh 'không bìa' ở scrollY = 0
      await sleep(600);
      V.after = await probe(fr);
      await page.screenshot({ path: path.join(dir, `06-opened-${vn}.png`) });
      await sleep(1700);
      V.rec = await readRecorder(fr);
      V.errors = summarizeErrs(errs);
      await ctx.close();
    }
    // --- đường cơ sở KHÔNG bìa (prefers-reduced-motion) để so với thiệp sau khi mở
    for (const [vn, vp] of Object.entries(VPS)) {
      const { ctx, page } = await newCtx(browser, vp, { reduced: true });
      await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
      await sleep(4000);
      const fr = frameOf(page);
      R[vn].reduced = await probe(fr);
      await page.screenshot({ path: path.join(dir, `00-baseline-nocover-${vn}.png`) });
      await ctx.close();
      R[vn].cmpOpenedVsBaseline = await compare(browser, path.join(dir, `00-baseline-nocover-${vn}.png`), path.join(dir, `06-opened-${vn}.png`), path.join(dir, `cmp-opened-vs-baseline-${vn}.png`));
    }
    // --- so cạnh bìa idle ở 430 với ảnh crawl ChungDoi (initial.png) cùng 430x900
    R.m430.cmpIdleVsChungDoi = await compare(browser, path.join(CRAWL, key, 'screenshots/initial.png'), path.join(dir, '01-idle-m430.png'), path.join(dir, 'cmp-idle-vs-chungdoi-m430.png'));
    console.log('xong', key);
  }
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(result, null, 1));
  await browser.close();
}
module.exports = { chromium, BASE, OUT, PILOTS, VPS, sleep, frameOf, newCtx, summarizeErrs, waitIdle, probe, installRecorder, readRecorder, compare };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });

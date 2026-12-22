// Quét Playwright toàn bộ mẫu có bìa (Giai đoạn 4): mỗi mẫu × 430 px / 1280 px.
//   node scripts/opening/test-all.cjs              (cần dev server :3000, hoặc BASE=http://localhost:3100 cho bản production)
//   KEYS=A,B  chỉ chạy các khoá liệt kê   |  CONC=3 số luồng   |  OUT=thư mục kết quả   |  SKIP_BASE=1 bỏ so sánh với đường cơ sở không bìa
// Mỗi lượt: bìa hiện (idle) -> phông/ảnh/tràn ngang/nút/tên -> bấm mở (nhiều lần) -> chuỗi hoạt ảnh -> gỡ sạch -> thiệp sau khi mở so với đường cơ sở KHÔNG bìa -> tự cuộn bắt đầu -> lỗi console/mạng.
// Kết quả: OUT/<Mẫu>/{idle,opened}-<vp>.png, OUT/results-<tag>.json. KHÔNG đánh PASS khi thiếu bằng chứng: mọi tiêu chí được ghi riêng trong `checks`.
const fs = require('fs');
const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, sleep, frameOf, newCtx, summarizeErrs, probe, installRecorder, readRecorder, compare } = L;
const BASE = process.env.BASE || 'http://localhost:3000';
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const TAG = process.env.TAG || (BASE.includes('3100') ? 'prod' : 'dev');
const CONC = +(process.env.CONC || 3);
const VPS = { m430: { width: 430, height: 900 }, d1280: { width: 1280, height: 800 } };
const mapping = JSON.parse(fs.readFileSync(path.join(__dirname, 'source/mapping.json'), 'utf8'));
const reg = fs.readFileSync(path.join(__dirname, '../../frontend/app/templates/opening/Registry.ts'), 'utf8');
const enabled = mapping.filter((m) => new RegExp(`\\b${m.key}: \\(\\) =>`).test(reg));
const keys = process.env.KEYS ? process.env.KEYS.split(',') : enabled.map((m) => m.key);
fs.mkdirSync(OUT, { recursive: true });

async function waitCover(page, ms = 40000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const fr = frameOf(page);
    if (fr && (await fr.evaluate(() => !!document.querySelector('[data-cdo="idle"]')).catch(() => false))) return fr;
    await sleep(200);
  }
  return null;
}
// Kiểm tra bìa idle: mọi phông khai báo trong cấu hình đã nạp, mọi ảnh giải mã được, không tràn ngang, nút trong khung nhìn
const FREEZE = () => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}'; document.head.appendChild(s); };
const deep = (fr) =>
  fr.evaluate(async () => {
    const root = document.querySelector('.cdo-root');
    const fams = new Set();
    root.querySelectorAll('*').forEach((e) => {
      const f = getComputedStyle(e).fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, '');
      if (e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) fams.add(f);
    });
    await document.fonts.ready;
    const fontStatus = {};
    for (const f of fams) fontStatus[f] = ['Times New Roman', 'Baskerville', 'serif', 'cursive', 'sans-serif'].includes(f) ? 'system' : document.fonts.check(`16px "${f}"`) ? 'ok' : 'MISSING';
    const imgs = [...root.querySelectorAll('img')];
    await Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => null) : null)));
    const bad = imgs.filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.getAttribute('src'));
    const b = document.querySelector('.cdo-btn').getBoundingClientRect();
    const names = [...root.querySelectorAll('.cdo-name')].map((e) => ({ t: e.textContent, fs: getComputedStyle(e).fontSize, sw: e.scrollWidth, cw: e.clientWidth }));
    return { fontStatus, badImgs: bad, imgCount: imgs.length, overflowX: document.documentElement.scrollWidth > innerWidth + 1, btnVisible: b.top >= 0 && b.bottom <= innerHeight, btnW: Math.round(b.width), names, sway: root.querySelectorAll('.cdo-whip').length, floats: root.querySelectorAll('.cdo-float').length, whipFilters: root.querySelectorAll('svg filter').length };
  });

async function runOne(browser, key, vn, vp) {
  const dir = path.join(OUT, key);
  fs.mkdirSync(dir, { recursive: true });
  const r = { checks: {} };
  const { ctx, page, errs } = await newCtx(browser, vp);
  try {
    await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
    const fr = await waitCover(page);
    r.checks.coverShown = !!fr;
    if (!fr) {
      r.errors = summarizeErrs(errs);
      return r;
    }
    await sleep(500);
    r.idle = await probe(fr);
    r.deep = await deep(fr);
    r.checks.fonts = Object.values(r.deep.fontStatus).every((s) => s !== 'MISSING');
    r.checks.images = r.deep.badImgs.length === 0;
    r.checks.noOverflowX = !r.deep.overflowX;
    r.checks.buttonVisible = r.deep.btnVisible;
    r.checks.names = r.deep.names.length === 2 && r.deep.names.every((n) => n.t);
    r.checks.namesFit = r.deep.names.every((n) => n.sw <= n.cw + 1);
    await page.screenshot({ path: path.join(dir, `idle-${vn}.png`) });
    await installRecorder(fr);
    const btn = fr.locator('.cdo-btn');
    await btn.click();
    await sleep(120);
    for (let i = 0; i < 3; i++) await btn.click({ force: true, noWaitAfter: true, timeout: 300 }).catch(() => undefined);
    await fr.evaluate(() => (window.__sampleFly = [...document.querySelectorAll('.cdo-root img')].filter((i) => i.style.animation.includes('cdo-fly')).length)).catch(() => 0);
    await sleep(2000);
    r.shotAt = await fr.evaluate(() => Math.round(performance.now() - window.__r.t0)).catch(() => null);
    await fr.evaluate(FREEZE).catch(() => 0);
    await page.screenshot({ path: path.join(dir, `opened-${vn}.png`) });
    r.after = await probe(fr);
    r.rec = await readRecorder(fr);
    r.checks.openedOnce = r.rec.clicks >= 1;
    r.audioContexts = await fr.evaluate(() => window.__ac).catch(() => null);
    r.checks.chimeOnce = r.audioContexts === 1;
    const names = Object.keys(r.rec.anims);
    const need = ['cdo-seal-break', 'cdo-seal-ring', 'cdo-burst', 'cdo-away'];
    r.checks.sequence = need.every((n) => names.includes(n)) && r.rec.removedAt != null && r.rec.removedAt < 2200;
    const order = ['cdo-seal-break', 'cdo-away'].map((n) => r.rec.anims[n]?.firstAt ?? -1);
    r.checks.order = order[0] >= 0 && order[1] > order[0];
    r.checks.cleanAfter = !r.after.cover && !r.after.link && !r.after.lock && !r.after.veil;
    r.checks.noStuck = r.checks.cleanAfter;
    // tự cuộn: bắt đầu sau ≈2 s kể từ lúc bìa gỡ
    await sleep(Math.max(0, 5200 - (r.shotAt || 2000)));
    r.scrollY = await fr.evaluate(() => Math.round(scrollY)).catch(() => null);
    r.checks.autoScroll = r.scrollY !== null && r.scrollY > 20;
    r.errors = summarizeErrs(errs);
    r.checks.noErrors = r.errors.console_errors.filter((x) => !/empty string|src="" /.test(x)).length === 0 && r.errors.page_errors.length === 0 && r.errors.failed_requests.length === 0 && r.errors.http_4xx_5xx_cover_related.length === 0 && r.errors.external_requests.length === 0;
  } catch (e) {
    r.exception = String(e && e.message || e).slice(0, 300);
    r.errors = summarizeErrs(errs);
  } finally {
    await ctx.close();
  }
  return r;
}
// Đường cơ sở KHÔNG bìa (prefers-reduced-motion) so với thiệp sau khi mở (ảnh chụp ở ~2 s sau lúc bấm, trước mốc tự cuộn)
async function baseline(browser, key, vn, vp) {
  const dir = path.join(OUT, key);
  const { ctx, page } = await newCtx(browser, vp, { reduced: true });
  try {
    await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
    await sleep(3500);
    const fr = frameOf(page);
    await fr.evaluate(FREEZE).catch(() => 0);
    await page.screenshot({ path: path.join(dir, `baseline-${vn}.png`) });
    const cover = await fr.evaluate(() => !!document.querySelector('.cdo-root, #cdo-css, .cdo-lock')).catch(() => null);
    const cmp = await compare(browser, path.join(dir, `baseline-${vn}.png`), path.join(dir, `opened-${vn}.png`), path.join(dir, `cmp-${vn}.png`));
    return { coverInReduced: cover, ...cmp };
  } finally {
    await ctx.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  const results = {};
  const jobs = keys.flatMap((k) => Object.entries(VPS).map(([vn, vp]) => ({ k, vn, vp })));
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < jobs.length) {
      const j = jobs[next++];
      const t0 = Date.now();
      const r = await runOne(browser, j.k, j.vn, j.vp);
      if (!process.env.SKIP_BASE && r.checks.coverShown) {
        try {
          r.baseline = await baseline(browser, j.k, j.vn, j.vp);
          r.checks.contentUnchanged = r.baseline.coverInReduced === false && r.baseline.diffRatio < 0.03;
        } catch (e) {
          r.baselineError = String(e.message || e).slice(0, 200);
        }
      }
      (results[j.k] = results[j.k] || {})[j.vn] = r;
      done++;
      const failed = Object.entries(r.checks).filter(([, v]) => v === false).map(([n]) => n);
      console.log(`[${done}/${jobs.length}] ${j.k} ${j.vn} ${((Date.now() - t0) / 1000).toFixed(0)}s ${failed.length ? 'FAIL: ' + failed.join(',') : 'ok'}${r.baseline ? ' diff=' + r.baseline.diffRatio : ''}${r.exception ? ' EXC ' + r.exception : ''}`);
      fs.writeFileSync(path.join(OUT, `results-${TAG}.json`), JSON.stringify(results, null, 1));
    }
  };
  await Promise.all(Array.from({ length: CONC }, worker));
  await browser.close();
  let pass = 0;
  const fails = [];
  for (const [k, v] of Object.entries(results)) {
    const bad = Object.entries(v).flatMap(([vn, r]) => Object.entries(r.checks).filter(([, x]) => x === false).map(([n]) => `${vn}:${n}`));
    if (bad.length || Object.values(v).some((r) => r.exception || !r.checks.coverShown)) fails.push([k, bad]);
    else pass++;
  }
  console.log(`TỔNG: ${keys.length} mẫu, PASS ${pass}, FAIL ${fails.length}`);
  for (const [k, b] of fails) console.log('  FAIL', k, b.join(' '));
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

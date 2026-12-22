// Mẫu KHÔNG thuộc 103 mẫu ChungDoi (172 mẫu ZenLove, và 1 mẫu thẻ/khác) không được chạm tới Opening Engine: không tải opening.css/ảnh/phông, không có .cdo*, không lỗi mới.
const fs = require('fs');
const path = require('path');
const { chromium, BASE, sleep, frameOf, newCtx, summarizeErrs } = require('./test-pilots.cjs');
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const root = path.join(__dirname, '../..');
const reg = fs.readFileSync(path.join(root, 'frontend/app/templates/designs/Registry.ts'), 'utf8');
const keys = [...reg.matchAll(/^\s+['"]?(\w+)['"]?\s*:\s*\(\)\s*=>/gm)].map((m) => m[1]);
const T = JSON.parse(fs.readFileSync('D:/chungdoi-recovery/manifest/templates.json', 'utf8')).map((t) => t.key);
const others = keys.filter((k) => !T.includes(k));
const N = +(process.env.N || 24);
const pick = others.filter((_, i) => i % Math.max(1, Math.floor(others.length / N)) === 0).slice(0, N);
(async () => {
  const b = await chromium.launch();
  const R = {};
  for (const key of pick) {
    for (const [vn, vp] of Object.entries({ m430: { width: 430, height: 900 } })) {
      const { ctx, page, errs } = await newCtx(b, vp);
      const hits = [];
      page.on('request', (r) => { if (/templates\/opening\/|styles\/opening\.css/.test(r.url())) hits.push(r.url()); });
      await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 120000 });
      await sleep(3500);
      const fr = frameOf(page);
      const dom = fr ? await fr.evaluate(() => ({ cdo: document.querySelectorAll('[class*="cdo"],[data-cdo],[data-cdo-veil],#cdo-css').length, lock: document.documentElement.classList.contains('cdo-lock'), inert: document.querySelectorAll('[inert]').length, h: document.body.scrollHeight })).catch(() => null) : null;
      R[key] = { dom, openingRequests: hits.length, errors: summarizeErrs(errs) };
      await ctx.close();
    }
  }
  fs.writeFileSync(path.join(OUT, 'results-others.json'), JSON.stringify(R, null, 1));
  const bad = Object.entries(R).filter(([, x]) => !x.dom || x.dom.cdo || x.dom.lock || x.dom.inert || x.openingRequests);
  console.log('mẫu ngoài ChungDoi kiểm:', pick.length, 'chạm engine/không dựng được:', bad.length, bad.map(([k, x]) => k + JSON.stringify(x.dom) + x.openingRequests).join(' ; '));
  await b.close();
})();

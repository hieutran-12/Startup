// Tự cuộn: các đường KHÔNG được cuộn (edit mode, reduced-motion, bìa bị bỏ vì CSS lỗi, bìa còn idle) + rời mẫu giữa lúc đang tự cuộn.
const fs = require('fs'); const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, OUT, PILOTS, sleep, frameOf, waitIdle } = L;
const BASE = process.env.BASE || 'http://localhost:3200'; const R = {};
const rec = (k, v) => { R[k] = v; console.log('•', k, JSON.stringify(v)); };
(async () => {
  const b = await chromium.launch();
  for (const key of PILOTS) {
    const mk = async (o = {}) => { const ctx = await b.newContext({ viewport: { width: 430, height: 900 }, reducedMotion: o.reduced ? 'reduce' : 'no-preference' }); const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => m.type() === 'error' && !/empty string|Failed to load/.test(m.text()) && errs.push(m.text())); return { ctx, page, errs }; };
    const y = (page) => frameOf(page).evaluate(() => scrollY).catch(() => null);
    { // idle 8 s không tự cuộn
      const { ctx, page } = await mk(); await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load' }); const fr = await waitIdle(page); await sleep(8000);
      rec(key + ':idle-8s', { y: await y(page), cover: await fr.evaluate(() => !!document.querySelector('.cdo-root')) }); await ctx.close(); }
    { // reduced-motion: không bìa, không tự cuộn
      const { ctx, page } = await mk({ reduced: true }); await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load' }); await sleep(9000);
      rec(key + ':reduced-motion', { y: await y(page), cover: await frameOf(page).evaluate(() => !!document.querySelector('.cdo-root')) }); await ctx.close(); }
    { // CSS bìa lỗi: bìa bị bỏ, thiệp hiện ngay, KHÔNG tự cuộn
      const { ctx, page } = await mk(); await page.route('**/templates/styles/opening.css', (r) => r.abort()); await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load' }); await sleep(9000);
      rec(key + ':css-failed', { y: await y(page), cover: await frameOf(page).evaluate(() => !!document.querySelector('.cdo-root')), inert: await frameOf(page).evaluate(() => document.querySelectorAll('[inert]').length) }); await ctx.close(); }
    { // edit mode (harness): không bìa, không tự cuộn trong 9 s
      for (const mode of ['edit', 'editflag', 'contained']) { const { ctx, page, errs } = await mk(); await page.goto(`${BASE}/zz-cdo-harness?mode=${mode}&key=${key}`, { waitUntil: 'load', timeout: 120000 }); await sleep(9000);
        rec(key + ':' + mode, { y: await y(page), cover: await frameOf(page).evaluate(() => !!document.querySelector('.cdo-root')), errors: errs.length }); await ctx.close(); } }
    { // rời mẫu giữa lúc đang tự cuộn: không lỗi, mẫu mới không bị cuộn
      const { ctx, page, errs } = await mk(); await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load' }); let fr = await waitIdle(page); await fr.evaluate(() => document.querySelector('.cdo-btn').click()); await sleep(6500);
      const ymid = await y(page); await page.evaluate(() => window.next.router.push('/templateDemo/ChateauGreen')); await sleep(7000);
      rec(key + ':leave-while-scrolling', { yBeforeLeave: ymid, yNewTemplate: await y(page), errors: errs }); await ctx.close(); }
  }
  fs.writeFileSync(path.join(OUT, 'results-phase4-autoscroll-negative.json'), JSON.stringify(R, null, 1)); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });

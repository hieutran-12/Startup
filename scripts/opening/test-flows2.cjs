// Vòng 2: bàn phím (đã sửa inert + focus), so sánh "mở xong" với "không bìa cùng chế độ motion" (CSS bìa bị chặn => bìa tự bỏ), hỏng tài nguyên.
const fs = require('fs');
const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, BASE, OUT, PILOTS, VPS, sleep, frameOf, newCtx, summarizeErrs, waitIdle, probe, installRecorder, readRecorder, compare } = L;
const results = {};
const phaseOf = (fr) => fr.evaluate(() => ({ cover: !!document.querySelector('.cdo-root'), lock: document.documentElement.classList.contains('cdo-lock'), inertLeft: document.querySelectorAll('[inert]').length, link: document.querySelectorAll('#cdo-css').length })).catch(() => ({ detached: true }));
// Đóng băng mọi hoạt ảnh về trạng thái xác định để so điểm ảnh (hoạt ảnh nội dung như dbFloat/reveal chạy lệch pha giữa hai lần tải).
const freeze = (fr) => fr.evaluate(async () => { window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 600)); }); // ảnh chụp dùng animations:'disabled' của Playwright (xác định, không lệch pha)

(async () => {
  const browser = await chromium.launch();
  const vp = { width: 430, height: 900 };
  // ---- 1. Bàn phím
  for (const keyName of ['Space', 'Enter']) {
    const { ctx, page } = await newCtx(browser, vp);
    await page.goto(`${BASE}/templateDemo/BohoFloralGreen`, { waitUntil: 'load' });
    let fr = await waitIdle(page);
    await sleep(400);
    const focus0 = await fr.evaluate(() => ({ active: document.activeElement && document.activeElement.className, inert: document.querySelectorAll('[inert]').length }));
    await page.keyboard.press(keyName);
    await sleep(2300);
    const after = await phaseOf(fr);
    const ac = await fr.evaluate(() => window.__ac);
    results['kb-' + keyName] = { focusOnLoad: focus0, after, audioContexts: ac };
    // Tab khi bìa còn: focus không được chui ra nội dung phía sau
    await page.reload({ waitUntil: 'load' }); fr = await waitIdle(page); await sleep(300);
    const tabs = [];
    for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); tabs.push(await fr.evaluate(() => { const e = document.activeElement; return e ? (e.closest('.cdo-root') ? 'cover:' + e.className : 'BEHIND:' + e.tagName) : null; })); }
    if (keyName === 'Space') results['tab-cycle'] = tabs;
    await ctx.close();
  }
  // ---- 2. Cùng chế độ motion: bìa mở xong vs bìa bị bỏ (chặn opening.css) — sau khi đóng băng hoạt ảnh
  for (const key of PILOTS) {
    const dir = path.join(OUT, key);
    for (const [vn, v] of Object.entries(VPS)) {
      const A = await newCtx(browser, v);
      await A.page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load' });
      let fa = await waitIdle(A.page);
      await fa.locator('.cdo-btn').click();
      await sleep(2600);
      await freeze(fa);
      await A.page.screenshot({ path: path.join(dir, `07-opened-frozen-${vn}.png`), animations: 'disabled' });
      const afterA = await phaseOf(fa);
      await A.ctx.close();
      const B = await newCtx(browser, v);
      await B.page.route('**/templates/styles/opening.css', (r) => r.abort());
      await B.page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load' });
      await sleep(4000);
      const fb = frameOf(B.page);
      const st = await phaseOf(fb);
      await sleep(1500);
      await freeze(fb);
      await B.page.screenshot({ path: path.join(dir, `07-nocover-frozen-${vn}.png`), animations: 'disabled' });
      await B.ctx.close();
      results[`${key}:${vn}:samemotion`] = { afterCover: afterA, cssBlockedState: st, cmp: await compare(browser, path.join(dir, `07-nocover-frozen-${vn}.png`), path.join(dir, `07-opened-frozen-${vn}.png`), path.join(dir, `cmp-frozen-nocover-vs-opened-${vn}.png`)) };
    }
    console.log('samemotion', key);
  }
  fs.writeFileSync(path.join(OUT, 'results-flows2.json'), JSON.stringify(results, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });

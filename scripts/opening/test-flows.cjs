// Kiểm thử luồng: guest route thật (API giả :8000), refresh, bấm nhiều lần, bàn phím, reduced-motion, edit mode (harness tạm),
// chuyển mẫu, mẫu không pilot, thư viện, CPU 4x, mạng chậm. Cần: dev server :3000, mock-api :8000, zz-cdo-harness (tạm).
const fs = require('fs');
const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, BASE, OUT, PILOTS, sleep, frameOf, newCtx, summarizeErrs, waitIdle, probe, installRecorder, readRecorder, compare } = L;
const results = {};
const rec = (k, v) => { results[k] = v; console.log('•', k); };
const cdoReq = (reqs) => reqs.filter((u) => /\/templates\/(opening\/|styles\/opening\.css)/.test(u));
function trackReqs(page) { const l = []; page.on('request', (r) => l.push(r.url())); return l; }
const phaseOf = (fr) => fr.evaluate(() => { const r = document.querySelector('.cdo-root'); return { cover: !!r, phase: r && r.getAttribute('data-cdo'), veil: !!document.querySelector('[data-cdo-veil]'), link: document.querySelectorAll('#cdo-css').length, lock: document.documentElement.classList.contains('cdo-lock'), cdo: document.querySelectorAll('[class*="cdo"]').length, scrollable: document.documentElement.scrollHeight > innerHeight }; }).catch(() => ({ detached: true }));

(async () => {
  const browser = await chromium.launch();
  const vp = { width: 430, height: 900 };

  // ---- A. guest route thật với dữ liệu thật (tên/ngày từ API giả), refresh, bấm nhiều lần
  for (const key of PILOTS) {
    const dir = path.join(OUT, key);
    const out = (results[key + ':guest'] = {});
    const { ctx, page, errs } = await newCtx(browser, vp);
    const reqs = trackReqs(page);
    await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load', timeout: 120000 });
    let fr = await waitIdle(page);
    await sleep(500);
    out.idle = await probe(fr);
    await page.screenshot({ path: path.join(dir, 'g1-guest-idle-m430.png') });
    // refresh lúc idle
    await page.reload({ waitUntil: 'load' }); fr = await waitIdle(page); out.afterReloadIdle = (await phaseOf(fr)).phase;
    // bấm mở, reload giữa chừng
    await installRecorder(fr);
    await fr.locator('.cdo-btn').click();
    await sleep(400);
    await page.reload({ waitUntil: 'load' }); fr = await waitIdle(page); out.afterReloadMidOpen = await phaseOf(fr);
    // bấm 6 lần liên tiếp bằng JS (không qua Playwright actionability) + phím
    await installRecorder(fr);
    await fr.evaluate(() => { const b = document.querySelector('.cdo-btn'); for (let i = 0; i < 6; i++) b.click(); });
    await sleep(2400);
    out.rapid = await readRecorder(fr);
    out.afterRapid = await phaseOf(fr);
    // nội dung thiệp sau khi mở có dữ liệu thật
    out.contentHasData = await fr.evaluate(() => ({ nam: document.body.innerText.includes('Hoàng Nam'), vy: document.body.innerText.includes('Thảo Vy'), date14: /14\s*(tháng|\/|-)?\s*0?3|14\.03|14\/03/i.test(document.body.innerText) }));
    await page.screenshot({ path: path.join(dir, 'g2-guest-opened-m430.png') });
    // cuộn được sau khi mở (khoá cuộn đã gỡ)
    out.scrollAfter = await fr.evaluate(async () => { window.scrollTo(0, 400); await new Promise((r) => setTimeout(r, 300)); return { y: window.scrollY, locked: document.documentElement.classList.contains('cdo-lock') }; });
    // reload sau khi đã mở: bìa phải hiện lại (state chỉ trong React)
    await page.reload({ waitUntil: 'load' }); fr = await waitIdle(page); out.afterReloadAfterOpen = (await phaseOf(fr)).phase;
    out.cdoRequests = [...new Set(cdoReq(reqs).map((u) => u.replace(BASE, '')))].length;
    out.errors = summarizeErrs(errs);
    await ctx.close();
  }
  rec('A guest', Object.fromEntries(Object.entries(results).filter(([k]) => k.endsWith(':guest'))));

  // ---- B. bàn phím + reduced-motion
  {
    const { ctx, page } = await newCtx(browser, vp);
    await page.goto(`${BASE}/templateDemo/BohoFloralGreen`, { waitUntil: 'load' });
    let fr = await waitIdle(page);
    await installRecorder(fr);
    await fr.evaluate(() => document.querySelector('.cdo-btn').focus());
    await page.keyboard.press('Space');
    await sleep(2200);
    const space = await readRecorder(fr);
    await page.reload({ waitUntil: 'load' }); fr = await waitIdle(page);
    await installRecorder(fr);
    await fr.evaluate(() => document.querySelector('.cdo-btn').focus());
    await page.keyboard.press('Enter');
    await sleep(2200);
    const enter = await readRecorder(fr);
    const focusable = await (async () => { await page.reload({ waitUntil: 'load' }); fr = await waitIdle(page); await page.keyboard.press('Tab'); return fr.evaluate(() => document.activeElement && document.activeElement.className); })();
    rec('B keyboard', { space: { removedAt: space.removedAt, clicks: space.clicks, ac: space.audioContexts }, enter: { removedAt: enter.removedAt, clicks: enter.clicks, ac: enter.audioContexts }, tabFocus: focusable });
    await ctx.close();
    const r = await newCtx(browser, vp, { reduced: true });
    await r.page.goto(`${BASE}/templateDemo/BohoFloralGreen`, { waitUntil: 'load' });
    await sleep(3500);
    rec('B reduced-motion', await phaseOf(frameOf(r.page)));
    await r.ctx.close();
  }

  // ---- C. EDIT MODE (harness tạm) — bìa tuyệt đối không được xuất hiện/ nạp
  for (const key of PILOTS) {
    const out = (results[key + ':edit'] = {});
    for (const mode of ['edit', 'editflag', 'contained']) {
      const { ctx, page, errs } = await newCtx(browser, vp);
      const reqs = trackReqs(page);
      await page.goto(`${BASE}/zz-cdo-harness?mode=${mode}&key=${key}`, { waitUntil: 'load', timeout: 120000 });
      await sleep(5000);
      const fr = frameOf(page);
      const st = await phaseOf(fr);
      const marks = await fr.evaluate(() => ({ dataEdit: document.querySelectorAll('[data-edit]').length, vowsMarks: !!document.getElementById('vowsMarks'), bodyText: document.body.innerText.slice(0, 60) })).catch(() => null);
      let picked = null;
      if (mode === 'edit') {
        await fr.evaluate(() => { const e = document.querySelector('[data-edit]'); e && e.click(); }).catch(() => undefined);
        await sleep(300);
        picked = await page.evaluate(() => window.__picked || null);
      }
      await page.screenshot({ path: path.join(OUT, key, `e-${mode}-m430.png`) });
      out[mode] = { ...st, ...marks, picked, cdoRequests: cdoReq(reqs).length, errors: summarizeErrs(errs).console_errors.length + summarizeErrs(errs).page_errors.length };
      await ctx.close();
    }
  }
  rec('C edit', Object.fromEntries(Object.entries(results).filter(([k]) => k.endsWith(':edit'))));

  // ---- D. chuyển mẫu (điều hướng phía client), mẫu không pilot, thư viện
  {
    const { ctx, page, errs } = await newCtx(browser, vp);
    const reqs = trackReqs(page);
    const d = {};
    await page.goto(`${BASE}/templateDemo/BohoFloralGreen`, { waitUntil: 'load' });
    let fr = await waitIdle(page);
    await fr.locator('.cdo-btn').click(); // mở dở...
    await sleep(350);
    await page.evaluate(() => window.next.router.push('/templateDemo/DragonPhoenixV4Red')); // ...rồi chuyển mẫu giữa chừng
    await sleep(2500);
    fr = await waitIdle(page);
    d.toDragon = { ...(await phaseOf(fr)), names: await fr.evaluate(() => [...document.querySelectorAll('.cdo-name')].map((e) => e.textContent)) };
    await page.evaluate(() => window.next.router.push('/templateDemo/DesertBloomBrown'));
    await sleep(2500);
    fr = await waitIdle(page);
    d.toDesert = { ...(await phaseOf(fr)), names: await fr.evaluate(() => [...document.querySelectorAll('.cdo-name')].map((e) => e.textContent)), whipSegments: await fr.evaluate(() => document.querySelectorAll('.cdo-whip, .cdo-whip-seg').length) };
    await page.screenshot({ path: path.join(OUT, 'DesertBloomBrown', 'sw-switch-to-desert-m430.png') });
    // sang mẫu KHÔNG pilot: không cover, không nạp opening.css
    const before = cdoReq(reqs).length;
    await page.evaluate(() => window.next.router.push('/templateDemo/ChateauGreen'));
    await sleep(3500);
    fr = frameOf(page);
    d.toNonPilot = { ...(await phaseOf(fr)), newOpeningRequests: cdoReq(reqs).length - before };
    // quay lại (back) về Desert
    await page.goBack(); await sleep(2500); fr = await waitIdle(page);
    d.backToDesert = await phaseOf(fr);
    d.errors = summarizeErrs(errs);
    rec('D switch', d);
    await ctx.close();
  }
  {
    // mẫu không pilot: DoubleDragonRed vẫn dùng SealIntro cũ (.slr-root), MinimalismBrown/ChateauGreen không bìa
    const out = {};
    for (const key of ['DoubleDragonRed', 'MinimalismBrown', 'ChateauGreen']) {
      const { ctx, page, errs } = await newCtx(browser, vp);
      const reqs = trackReqs(page);
      await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load' });
      await sleep(4500);
      const fr = frameOf(page);
      out[key] = { ...(await phaseOf(fr)), slrRoot: await fr.evaluate(() => !!document.querySelector('.slr-root')), openingRequests: cdoReq(reqs).length, errs: summarizeErrs(errs).page_errors.length };
      await ctx.close();
    }
    rec('D non-pilot', out);
  }
  {
    const { ctx, page } = await newCtx(browser, { width: 1280, height: 900 });
    const reqs = trackReqs(page);
    await page.goto(`${BASE}/templates`, { waitUntil: 'load', timeout: 120000 });
    await sleep(6000);
    const frames = page.frames().filter((f) => f !== page.mainFrame());
    let cdo = 0;
    for (const f of frames) cdo += await f.evaluate(() => document.querySelectorAll('[class*="cdo"], #cdo-css').length).catch(() => 0);
    await page.screenshot({ path: path.join(OUT, 'gallery-templates.png') });
    rec('D gallery', { frames: frames.length, cdoNodes: cdo, openingRequests: cdoReq(reqs).length });
    await ctx.close();
  }

  // ---- E. hiệu năng: CPU 4x, mạng chậm, lặp 3 lần
  for (const key of process.env.SKIP_PERF ? [] : PILOTS) {
    const perf = (results[key + ':perf'] = {});
    for (const [name, cpu, slow] of [['normal', 1, false], ['cpu4x', 4, false], ['slow4g', 1, true]]) {
      const runs = [];
      for (let i = 0; i < (name === 'slow4g' ? 1 : 3); i++) {
        const { ctx, page } = await newCtx(browser, vp);
        const cdp = await ctx.newCDPSession(page);
        if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
        if (slow) await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
        const t0 = Date.now();
        await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 180000 });
        const fr = await waitIdle(page);
        const tIdle = Date.now() - t0;
        await sleep(slow ? 500 : 800);
        await installRecorder(fr);
        await fr.locator('.cdo-btn').click();
        await sleep(3300);
        const r = await readRecorder(fr);
        runs.push({ idleAfterMs: tIdle, fps: r.fpsMedian, dropped: r.droppedOver25ms, worstMs: r.worstFrameMs, removedAt: r.removedAt, frames: r.frames });
        await ctx.close();
      }
      perf[name] = runs;
    }
    console.log('perf', key);
  }
  rec('E perf', Object.fromEntries(Object.entries(results).filter(([k]) => k.endsWith(':perf'))));

  // ---- F. nhiễu nền của so sánh "mở xong vs không bìa" (DesertBloomBrown có dbFloat): hai ảnh không bìa chụp cách nhau
  {
    const dir = path.join(OUT, 'DesertBloomBrown');
    const shots = [];
    for (let i = 0; i < 2; i++) {
      const { ctx, page } = await newCtx(browser, vp, { reduced: true });
      await page.goto(`${BASE}/templateDemo/DesertBloomBrown`, { waitUntil: 'load' });
      await sleep(4000 + i * 1700);
      const f = path.join(dir, `noise-baseline-${i}.png`);
      await page.screenshot({ path: f }); shots.push(f);
      await ctx.close();
    }
    rec('F noise desert baseline vs baseline', await compare(browser, shots[0], shots[1], path.join(dir, 'cmp-baseline-vs-baseline-m430.png')));
  }

  fs.writeFileSync(path.join(OUT, 'results-flows.json'), JSON.stringify(results, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });

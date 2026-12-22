// Đo trên bản production (next start :3100): CSP, hiệu năng bình thường / CPU 4x, hoàn tất mở. BASE=http://localhost:3100
const fs = require('fs'); const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, OUT, PILOTS, sleep, newCtx, waitIdle, installRecorder, readRecorder } = L;
const BASE = process.env.BASE || 'http://localhost:3100';
(async () => {
  const b = await chromium.launch(); const R = {};
  for (const key of PILOTS) {
    R[key] = {};
    for (const [vn, vp] of Object.entries({ m430: { width: 430, height: 900 }, d1280: { width: 1280, height: 800 } })) {
      for (const [name, cpu] of [['normal', 1], ['cpu4x', 4]]) {
        const runs = []; const csp = [];
        for (let i = 0; i < 3; i++) {
          const { ctx, page, errs } = await newCtx(b, vp);
          const cdp = await ctx.newCDPSession(page);
          if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
          const t0 = Date.now();
          await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 180000 });
          const fr = await waitIdle(page); const idleMs = Date.now() - t0;
          await sleep(800); await installRecorder(fr);
          await fr.locator('.cdo-btn').click(); await sleep(cpu > 1 ? 5200 : 3300);
          const r = await readRecorder(fr);
          const gone = await fr.evaluate(() => !document.querySelector('.cdo-root') && !document.getElementById('cdo-css') && !document.documentElement.classList.contains('cdo-lock'));
          runs.push({ idleAfterMs: idleMs, fps: r.fpsMedian, dropped: r.droppedOver25ms, worstMs: r.worstFrameMs, removedAt: r.removedAt, cleanAfter: gone });
          csp.push(...errs.console.filter((x) => /Content Security Policy|Refused to/i.test(x)));
          if (i === 0 && name === 'normal' && vn === 'm430') R[key].errorsFirstRun = { console: errs.console.filter((x) => !/Failed to load resource/.test(x)), page: errs.page, http: errs.http.filter((x) => !/\/api\//.test(x)), external: errs.external };
          await ctx.close();
        }
        R[key][`${vn}-${name}`] = { runs, cspViolations: [...new Set(csp)] };
      }
    }
    console.log('prod', key);
  }
  fs.writeFileSync(path.join(OUT, 'results-prod.json'), JSON.stringify(R, null, 1)); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });

// Bổ sung chẩn đoán Boho: (1) trace Chromium — tổng thời gian theo loại sự kiện trong cửa sổ mở; (2) thử thay ảnh bay bằng bản thu nhỏ (chỉ trong phiên đo) để xem kích thước nguồn 1800² có phải nguyên nhân.
const fs = require('fs');
const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, OUT, sleep, newCtx, waitIdle } = L;
const BASE = process.env.BASE || 'http://localhost:3100';
const KEY = process.env.KEY || 'BohoFloralGreen';
const measure = (fr) =>
  fr.evaluate(() => new Promise((res) => {
    const btn = document.querySelector('.cdo-btn'); const ts = []; let t0 = null;
    const done = () => { const iv = ts.slice(1).map((t, i) => t - ts[i]); const dur = ts[ts.length - 1] - ts[0]; res({ fps: +((ts.length - 1) / (dur / 1000)).toFixed(1), over25: iv.filter((x) => x > 25).length, max: +Math.max(...iv).toFixed(1), dur: Math.round(dur) }); };
    const loop = () => { const t = performance.now(); ts.push(t); if (!document.querySelector('.cdo-root') || t - t0 > 2400) return done(); requestAnimationFrame(loop); };
    btn.addEventListener('click', () => { if (t0 === null) { t0 = performance.now(); loop(); } }, { once: true, capture: true }); btn.click();
  }));
const FLY_NOBS = '@keyframes cdo-fly{0%{transform:scale(1);filter:opacity(1)}40%{transform:scale(1);filter:opacity(.72)}100%{transform:scale(1);filter:opacity(0)}}';
(async () => {
  const b = await chromium.launch();
  const out = { trace: {}, resize: {} };
  for (const variant of ['base', 'no-scale']) {
    const { ctx, page } = await newCtx(b, { width: 430, height: 900 });
    await page.goto(`${BASE}/templateDemo/${KEY}`, { waitUntil: 'load' });
    const fr = await waitIdle(page); await sleep(1500);
    if (variant === 'no-scale') await fr.addStyleTag({ content: FLY_NOBS.replace(/filter:opacity/g, 'filter:blur(0px) opacity') });
    await sleep(300);
    await b.startTracing(page, { categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'cc', 'gpu', 'viz', 'blink'] });
    const m = await measure(fr);
    await sleep(300);
    const buf = await b.stopTracing();
    const ev = JSON.parse(buf.toString()).traceEvents;
    const agg = {};
    for (const e of ev) if (e.ph === 'X' && e.dur) { const k = e.name; (agg[k] ||= { n: 0, ms: 0 }); agg[k].n++; agg[k].ms += e.dur / 1000; }
    const top = Object.entries(agg).filter(([k]) => /Raster|Decode|Paint|Layerize|Composite|Draw|Rasterize|Commit|UpdateLayer|PrePaint|Layout|Animat|SwapBuffers|GPU|Tile|ImageDecode|Display/i.test(k)).sort((a, c) => c[1].ms - a[1].ms).slice(0, 14).map(([k, v]) => [k, v.n, Math.round(v.ms)]);
    out.trace[variant] = { m, top };
    console.log(variant, JSON.stringify(m)); for (const t of top) console.log('   ', t.join(' | '));
    await ctx.close();
  }
  // Thu nhỏ ảnh nguồn 1800² -> 600² trong trang (canvas) chỉ cho phiên đo
  for (const size of [0, 900, 600]) {
    const runs = [];
    for (let i = 0; i < 4; i++) {
      const { ctx, page } = await newCtx(b, { width: 430, height: 900 });
      await page.goto(`${BASE}/templateDemo/${KEY}`, { waitUntil: 'load' });
      const fr = await waitIdle(page); await sleep(1500);
      if (size) {
        await fr.evaluate(async (s) => {
          for (const im of document.querySelectorAll('.cdo-root img')) {
            const c = document.createElement('canvas'); c.width = c.height = s; c.getContext('2d').drawImage(im, 0, 0, s, s);
            const blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.9)); const u = URL.createObjectURL(blob);
            im.src = u; await im.decode();
          }
        }, size);
      }
      await sleep(400);
      runs.push(await measure(fr));
      await ctx.close();
    }
    const med = (k) => [...runs.map((r) => r[k])].sort((x, y) => x - y)[2];
    out.resize[size || 'orig1800'] = { fps: med('fps'), over25: med('over25'), max: med('max'), runs };
    console.log('src', size || 1800, 'fps', med('fps'), 'over25', med('over25'), 'max', med('max'));
  }
  fs.writeFileSync(path.join(OUT, `diag-${KEY}-trace.json`), JSON.stringify(out, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });

// Chẩn đoán FPS của BohoFloralGreen: A/B bằng CSS chèn vào iframe CHỈ trong phiên đo (không đụng mã sản phẩm).
// Mỗi biến thể tắt đúng MỘT thành phần để xem thành phần nào kéo khung hình. Chạy: BASE=http://localhost:3100 node scripts/opening/diag-boho-fps.cjs
const fs = require('fs');
const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, OUT, sleep, newCtx, waitIdle } = L;
const BASE = process.env.BASE || 'http://localhost:3100';
const KEY = process.env.KEY || 'BohoFloralGreen';
const REPS = Number(process.env.REPS || 4);
const FLY = (b, s) => `@keyframes cdo-fly{0%{transform:scale(1);filter:${b ? 'blur(0px) ' : ''}opacity(1)}40%{transform:scale(${s ? 1.6 : 1});filter:${b ? 'blur(2px) ' : ''}opacity(.72)}100%{transform:scale(${s ? 3 : 1});filter:${b ? 'blur(10px) ' : ''}opacity(0)}}`;
const VARIANTS = {
  base: '',
  'no-blur(only)': FLY(false, true),
  'no-scale(only)': FLY(true, false),
  'no-blur-no-scale': FLY(false, false),
  'no-fly-images': '.cdo-img{display:none!important}',
  'no-burst': '.cdo-burst{display:none!important}',
  'no-ambient': '.cdo-ambient{display:none!important}',
  'no-away-move': '@keyframes cdo-away{0%,100%{transform:none;opacity:1}}',
  'wc-fly(keep-effect)': '.cdo-img{will-change:transform,filter,opacity}',
  'wc-fly+away(keep-effect)': '.cdo-away,.cdo-img{will-change:transform,filter,opacity}',
  'contain-away(keep-effect)': '.cdo-away{contain:layout paint}',
  'contain-layout(keep-effect)': '.cdo-away{contain:layout}',
  'isolate-away(keep-effect)': '.cdo-away{isolation:isolate}',
  'no-glass-backdrop': '.cdo-glass{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
  'no-card-backdrop': '.cdo-cardbg{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
  'no-both-backdrop': '.cdo-glass,.cdo-cardbg{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
  'glass-wc(keep)': '.cdo-glass{will-change:backdrop-filter}',
  'glass-contain(keep)': '.cdo-glass{contain:strict}',
  'glass-z0(keep)': '.cdo-glass{transform:translateZ(0)}',
  'root-isolate-away-z0(keep)': '.cdo-glass,.cdo-away{transform:translateZ(0)}',
  'no-seal-fx': '.cdo-seal,.cdo-ring{animation:none!important}',
};
const measure = (fr) =>
  fr.evaluate(
    () =>
      new Promise((res) => {
        const btn = document.querySelector('.cdo-btn');
        const ts = [];
        let t0 = null;
        const done = () => {
          const iv = ts.slice(1).map((t, i) => t - ts[i]);
          const dur = ts[ts.length - 1] - ts[0];
          const s = [...iv].sort((a, b) => a - b);
          res({ frames: ts.length, dur: Math.round(dur), fps: +((ts.length - 1) / (dur / 1000)).toFixed(1), p95: +s[Math.floor(s.length * 0.95)].toFixed(1), max: +s[s.length - 1].toFixed(1), over25: iv.filter((x) => x > 25).length, over50: iv.filter((x) => x > 50).length });
        };
        const loop = () => {
          const t = performance.now();
          ts.push(t);
          if (!document.querySelector('.cdo-root') || t - t0 > 2400) return done();
          requestAnimationFrame(loop);
        };
        btn.addEventListener('click', () => { if (t0 === null) { t0 = performance.now(); loop(); } }, { once: true, capture: true });
        btn.click();
      }),
  );
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
(async () => {
  const b = await chromium.launch();
  const R = {};
  for (const [vn, vp] of Object.entries({ m430: { width: 430, height: 900 }, d1280: { width: 1280, height: 800 } })) {
    R[vn] = {};
    for (const [name, css] of Object.entries(VARIANTS)) {
      if (process.env.ONLY && !process.env.ONLY.split(',').includes(name)) continue;
      const runs = [];
      for (let i = 0; i < REPS; i++) {
        const { ctx, page } = await newCtx(b, vp);
        await page.goto(`${BASE}/templateDemo/${KEY}`, { waitUntil: 'load', timeout: 120000 });
        const fr = await waitIdle(page);
        await sleep(1500);
        if (css) await fr.addStyleTag({ content: css });
        if (i === 0 && name === 'base') {
          R[vn].__images = await fr.evaluate(() => [...document.querySelectorAll('.cdo-root img')].map((im) => ({ src: im.src.split('/').pop(), natural: [im.naturalWidth, im.naturalHeight], box: [Math.round(im.getBoundingClientRect().width), Math.round(im.getBoundingClientRect().height)] })));
        }
        await sleep(300);
        runs.push(await measure(fr));
        await ctx.close();
      }
      R[vn][name] = { fpsMed: med(runs.map((r) => r.fps)), over25Med: med(runs.map((r) => r.over25)), over50Med: med(runs.map((r) => r.over50)), maxMed: med(runs.map((r) => r.max)), durMed: med(runs.map((r) => r.dur)), runs };
      console.log(vn, name.padEnd(18), 'fps', R[vn][name].fpsMed, 'over25', R[vn][name].over25Med, 'over50', R[vn][name].over50Med, 'max', R[vn][name].maxMed, 'dur', R[vn][name].durMed);
    }
  }
  fs.writeFileSync(path.join(OUT, `diag-${KEY}-fps.json`), JSON.stringify(R, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });

// Hiệu năng chuỗi mở thiệp cho toàn bộ mẫu, chạy TUẦN TỰ (một trình duyệt, không song song) trên bản production. BASE=http://localhost:3100
// Mỗi mẫu × {430,1280} × REPS lượt: FPS trung vị khi mở, số khung >25 ms, khung tệ nhất, mốc gỡ bìa. Mẫu có fps < 30 chạy thêm CPU 4×. Kết quả: phase4-results/perf-<tag>.json
// Lưu ý: Chromium headless dùng bộ ghép lớp phần mềm (không GPU) nên số tuyệt đối thấp hơn trên máy thật; dùng để so sánh tương đối giữa các mẫu.
const fs = require('fs');
const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, sleep, newCtx, waitIdle, installRecorder, readRecorder } = L;
const BASE = process.env.BASE || 'http://localhost:3100';
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const REPS = +(process.env.REPS || 2);
const reg = fs.readFileSync(path.join(__dirname, '../../frontend/app/templates/opening/Registry.ts'), 'utf8');
const keys = process.env.KEYS ? process.env.KEYS.split(',') : [...reg.matchAll(/^\s+(\w+): \(\) =>/gm)].map((m) => m[1]);
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
async function one(b, key, vp, cpu) {
  const { ctx, page } = await newCtx(b, vp);
  if (cpu > 1) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: cpu });
  await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 180000 });
  const fr = await waitIdle(page);
  await sleep(700);
  await installRecorder(fr);
  await fr.locator('.cdo-btn').click();
  await sleep(cpu > 1 ? 5200 : 3000);
  const r = await readRecorder(fr);
  await ctx.close();
  return { fps: r.fpsMedian, dropped: r.droppedOver25ms, worst: r.worstFrameMs, removedAt: r.removedAt };
}
(async () => {
  const b = await chromium.launch();
  const R = {};
  for (const key of keys) {
    R[key] = {};
    for (const [vn, vp] of Object.entries({ m430: { width: 430, height: 900 }, d1280: { width: 1280, height: 800 } })) {
      const runs = [];
      for (let i = 0; i < REPS; i++) runs.push(await one(b, key, vp, 1));
      const o = { fps: med(runs.map((x) => x.fps)), dropped: med(runs.map((x) => x.dropped)), worst: med(runs.map((x) => x.worst)), removedAt: med(runs.map((x) => x.removedAt ?? 9999)), runs: runs.length };
      if (o.fps < 30) o.cpu4x = await one(b, key, vp, 4);
      R[key][vn] = o;
    }
    console.log(key, JSON.stringify(R[key]));
    fs.writeFileSync(path.join(OUT, `perf-${process.env.TAG || 'prod'}.json`), JSON.stringify(R, null, 1));
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });

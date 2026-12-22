// Benchmark lặp lại được cho các mẫu nặng: BohoFloralGreen, 4 GlassGarden, SilkRibbonPink. Chạy trên production build (BASE=http://localhost:3100), tuần tự.
//   node scripts/opening/perf-bench.cjs                  -> cả hai chế độ
//   MODES=sw,igpu,gpu  KEYS=a,b  REPS=5  HEADED=1             (HEADED=1: cửa sổ thật trên màn hình, chế độ gpu)
// sw  = chromium-headless-shell: kết xuất bằng phần mềm (không GPU).
// igpu = Chromium đầy đủ + ANGLE D3D11, GPU mặc định Windows chọn (trên máy này: Intel UHD tích hợp).
// gpu  = như trên + --force-high-performance-gpu (card rời); kèm mức dùng GPU toàn máy lấy bằng nvidia-smi trong lúc mở (gồm cả ứng dụng khác đang chạy).
// Script tự đọc renderer và trạng thái gpu_compositing rồi ghi vào kết quả:
//       chỉ được gọi là "GPU thật" khi gpu_compositing = enabled và renderer không phải SwiftShader/Basic Render.
// KHÔNG thay thế đo trên điện thoại. Kết quả: phase4-results/perf-bench.json
const fs = require('fs');
const { spawn, execFileSync } = require('child_process');
const os = require('os');
const L = require('./test-pilots.cjs');
const { chromium, sleep, newCtx, waitIdle, installRecorder, readRecorder } = L;
const BASE = process.env.BASE || 'http://localhost:3100';
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const REPS = +(process.env.REPS || 5);
const KEYS = (process.env.KEYS || 'BohoFloralGreen,GlassGardenBlue,GlassGardenGreen,GlassGardenLightGreen,GlassGardenPink,SilkRibbonPink').split(',');
const MODES = (process.env.MODES || 'sw,igpu,gpu').split(',');
const VPS = { m430: { width: 430, height: 900 }, d1280: { width: 1280, height: 800 } };
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

const launch = (mode) =>
  mode === 'sw'
    ? chromium.launch()
    : chromium.launch({ channel: 'chromium', headless: !process.env.HEADED, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', ...(mode === 'gpu' ? ['--force-high-performance-gpu'] : [])] });

// lấy mẫu mức dùng GPU rời mỗi 100 ms; trả hàm dừng -> {avg,max}
function sampleGpu() {
  const v = [];
  const p = spawn('nvidia-smi', ['--query-gpu=utilization.gpu', '--format=csv,noheader,nounits', '-lms', '100']);
  p.on('error', () => {});
  p.stdout.on('data', (d) => v.push(...String(d).split(/\s+/).filter(Boolean).map(Number).filter(Number.isFinite)));
  return () => { p.kill(); return v.length ? { avg: Math.round(v.reduce((a, b) => a + b, 0) / v.length), max: Math.max(...v) } : null; };
}
const gpuNow = () => { try { return Number(execFileSync('nvidia-smi', ['--query-gpu=utilization.gpu', '--format=csv,noheader,nounits']).toString().trim()); } catch { return null; } };

async function gpuInfo(b) {
  const page = await b.newPage();
  const renderer = await page.evaluate(() => {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return 'không có WebGL';
    const x = gl.getExtension('WEBGL_debug_renderer_info');
    return x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  });
  let compositing = null;
  try {
    const s = await b.newBrowserCDPSession();
    compositing = (await s.send('SystemInfo.getInfo')).gpu.featureStatus.gpu_compositing;
  } catch (e) { compositing = 'không đọc được: ' + e.message.slice(0, 80); }
  await page.close();
  return { renderer, gpu_compositing: compositing, realGpu: /^enabled/.test(compositing || '') && !/swiftshader|basic render|llvmpipe|không/i.test(renderer) };
}

// FPS khi bìa đang đứng yên (hạt rơi, kính mờ) đo 2 s trước khi bấm.
const idleFps = (fr) =>
  fr.evaluate(() => new Promise((ok) => {
    const t = [];
    const step = (n) => { t.push(n); if (n - t[0] < 2000) requestAnimationFrame(step); else { const d = t.slice(1).map((v, i) => v - t[i]).sort((a, b) => a - b); ok(Math.round(10000 / d[Math.floor(d.length / 2)]) / 10); } };
    requestAnimationFrame(step);
  }));

async function one(b, key, vp, cpu, mode) {
  const { ctx, page } = await newCtx(b, vp);
  if (cpu > 1) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: cpu });
  await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load', timeout: 180000 });
  const fr = await waitIdle(page);
  await sleep(700);
  const idle = await idleFps(fr);
  await installRecorder(fr);
  const stop = mode === 'gpu' ? sampleGpu() : null;
  await sleep(150);
  await fr.locator('.cdo-btn').click();
  await sleep(cpu > 1 ? 5200 : 3000);
  const gpu = stop ? stop() : null;
  const r = await readRecorder(fr);
  // thời gian khung (ms) trong 1,5 s đầu sau khi bấm — đoạn có hiệu ứng
  const frame = await fr.evaluate(() => { const t = window.__r.frames; const d = t.slice(1).map((v, i) => [v, v - t[i]]).filter(([v]) => v - t[0] <= 1500).map(([, x]) => x).sort((a, b) => a - b); return d.length ? { median: Math.round(d[Math.floor(d.length / 2)] * 10) / 10, p95: Math.round(d[Math.floor(d.length * 0.95)] * 10) / 10, frames: d.length } : null; });
  await ctx.close();
  return { idle, frame, gpu, fps: r.fpsMedian, dropped: r.droppedOver25ms, worst: r.worstFrameMs, removedAt: r.removedAt };
}

(async () => {
  const file = `${OUT}/perf-bench.json`;
  const R = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  R.machine = { os: os.version(), cpu: os.cpus()[0].model, ramGB: Math.round(os.totalmem() / 2 ** 30), base: BASE, reps: REPS };
  for (const mode of MODES) {
    const b = await launch(mode);
    const name = mode === 'gpu' && process.env.HEADED ? 'gpu-headed' : mode;
    R[name] = { info: { ...(await gpuInfo(b)), browser: b.version(), gpuUtilBackgroundPct: mode === 'gpu' ? gpuNow() : null }, results: {} };
    console.log(name, JSON.stringify(R[name].info));
    for (const key of KEYS) {
      R[name].results[key] = {};
      for (const [vn, vp] of Object.entries(VPS)) {
        const runs = [];
        for (let i = 0; i < REPS; i++) runs.push(await one(b, key, vp, 1, mode));
        const o = { idle: med(runs.map((x) => x.idle)), fps: med(runs.map((x) => x.fps)), fpsMin: Math.min(...runs.map((x) => x.fps)), fpsMax: Math.max(...runs.map((x) => x.fps)), dropped: med(runs.map((x) => x.dropped)), worst: med(runs.map((x) => x.worst)), removedAt: med(runs.map((x) => x.removedAt ?? 9999)), frameMedianMs: med(runs.map((x) => x.frame?.median ?? 0)), frameP95Ms: med(runs.map((x) => x.frame?.p95 ?? 0)), framesIn1500ms: med(runs.map((x) => x.frame?.frames ?? 0)), gpuUtilPct: runs[0].gpu ? { avg: med(runs.map((x) => x.gpu?.avg ?? 0)), max: Math.max(...runs.map((x) => x.gpu?.max ?? 0)) } : null, cpu4x: await one(b, key, vp, 4, mode) };
        R[name].results[key][vn] = o;
        console.log(name, key, vn, `idle ${o.idle} | mở ${o.fps} (${o.fpsMin}-${o.fpsMax}) | >25ms ${o.dropped} | khung p95 ${o.frameP95Ms}ms | gpu ${o.gpuUtilPct ? o.gpuUtilPct.avg + '%' : '-'} | gỡ ${o.removedAt} | cpu4x ${o.cpu4x.fps}`);
        fs.writeFileSync(file, JSON.stringify(R, null, 1));
      }
    }
    await b.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });

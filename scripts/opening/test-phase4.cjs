// Giai đoạn 3 (bổ sung): kiểm thử tự cuộn + inert/focus. Cần: dev server (BASE), mock-api :8000, harness tạm (cho edit mode).
// node scripts/opening/test-phase4.cjs  → D:/chungdoi-recovery/pilot-results/results-phase4.json
const fs = require('fs');
const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, OUT, PILOTS, sleep, frameOf, waitIdle, summarizeErrs } = L;
const BASE = process.env.BASE || 'http://localhost:3200';
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : PILOTS;
const R = {};
const rec = (k, v) => { R[k] = v; console.log('•', k, JSON.stringify(v).slice(0, 420)); };

async function ctxOf(browser, vp, o = {}) {
  const ctx = await browser.newContext({ viewport: vp, hasTouch: !!o.touch, isMobile: !!o.touch, deviceScaleFactor: 1, reducedMotion: o.reduced ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const errs = { console: [], page: [], failed: [], http: [], external: [] };
  page.on('console', (m) => { if (m.type() === 'error') errs.console.push(m.text()); });
  page.on('pageerror', (e) => errs.page.push(e.message));
  page.on('requestfailed', (r) => errs.failed.push(r.url()));
  page.on('response', (r) => { if (r.status() >= 400) errs.http.push(r.status() + ' ' + r.url()); });
  return { ctx, page, errs };
}
const goGuest = async (page, key) => { await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load', timeout: 120000 }); return waitIdle(page); };
const clickOpen = async (fr) => { await fr.evaluate(() => { window.__t0 = performance.now(); document.querySelector('.cdo-btn').click(); }); };
// Ghi (t, scrollY) mỗi khung kể từ lúc gọi, trả về mảng qua window.__s
const startSampler = (fr) => fr.evaluate(() => { window.__s = []; const t0 = window.__t0 ?? performance.now(); const f = () => { window.__s.push([Math.round(performance.now() - t0), window.scrollY]); requestAnimationFrame(f); }; f(); });
const samples = (fr) => fr.evaluate(() => window.__s);
const slope = (pts) => { // hồi quy tuyến tính y theo t(s)
  const n = pts.length; if (n < 3) return null; const xs = pts.map((p) => p[0] / 1000), ys = pts.map((p) => p[1]);
  const mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let nu = 0, de = 0; for (let i = 0; i < n; i++) { nu += (xs[i] - mx) * (ys[i] - my); de += (xs[i] - mx) ** 2; } return +(nu / de).toFixed(1);
};
const at = (s, t) => (s.find((p) => p[0] >= t) || s[s.length - 1])[1];
// Bộ lắng nghe trên window của iframe: bọc addEventListener để ghi (loại, signal); sau khi dừng, mọi bộ lắng nghe do tự cuộn đăng ký phải có signal đã abort.
const patchListeners = (fr) => fr.evaluate(() => { window.__ls = []; const o = window.addEventListener.bind(window); window.addEventListener = (t, f, opt) => { window.__ls.push({ t, sig: opt && opt.signal ? opt.signal : null }); return o(t, f, opt); }; });
const liveListeners = (fr) => fr.evaluate(() => { const live = {}; let total = 0; for (const l of window.__ls) { total++; if (!l.sig || !l.sig.aborted) live[l.t] = (live[l.t] || 0) + 1; } return { registered: total, live }; });

(async () => {
  const b = await chromium.launch();
  for (const key of ONLY) {
    for (const [vn, vp, touch] of [['m430', { width: 430, height: 900 }, true], ['d1280', { width: 1280, height: 800 }, false]]) {
      const tag = `${key}:${vn}`;
      if (process.env.VP && process.env.VP !== vn) continue;
      // ---------- A. Mốc thời gian + tốc độ tự cuộn (route khách thật, dữ liệu thật)
      {
        const { ctx, page, errs } = await ctxOf(b, vp, { touch });
        const fr = await goGuest(page, key);
        await sleep(800);
        await startSampler(fr); // đồng hồ bắt đầu từ lúc bấm
        await clickOpen(fr);
        await sleep(9500);
        const s = await samples(fr);
        const startedAt = (s.find((p) => p[1] > 0) || [null])[0];
        const w = s.filter((p) => p[0] >= (startedAt || 0) + 500 && p[0] <= (startedAt || 0) + 5500);
        const yDuringCover = Math.max(...s.filter((p) => p[0] < 3200).map((p) => p[1]));
        rec(tag + ':A-timeline', { startedAtMsAfterClick: startedAt, expected: '≈3340 (1300 gỡ bìa + 2000 trễ)', yBeforeStart: yDuringCover, pxPerSec: slope(w), expected2: 50, y_at_5s: at(s, 5000), y_at_9s: at(s, 9000), scrollHeightGE: await fr.evaluate(() => document.documentElement.scrollHeight), errors: summarizeErrs(errs).console_errors.concat(summarizeErrs(errs).page_errors) });
        // ---------- B. Tạm dừng / tiếp tục
        // wheel ≥ 50 → tạm dừng (và cuộn tay của người dùng được giữ nguyên)
        const y0 = await fr.evaluate(() => scrollY);
        if (!touch) { await page.mouse.move(640, 400); await page.mouse.wheel(0, 120); } else { await fr.evaluate(() => window.dispatchEvent(new WheelEvent('wheel', { deltaY: 120 }))); }
        await sleep(300);
        const yp1 = await fr.evaluate(() => scrollY); await sleep(1500); const yp2 = await fr.evaluate(() => scrollY);
        const out = { wheelPause: { yBefore: y0, yAfterWheel: yp1, yAfter1500ms: yp2, paused: Math.abs(yp2 - yp1) <= 1 } };
        // chạm/bấm nền → đảo trạng thái (bản gốc: touchstart tạm dừng rồi click nền tiếp tục; chuột: click nền đảo)
        const bg = async () => { // tìm điểm nền: không phải ảnh/nút/liên kết
          return fr.evaluate(() => { for (let y = 40; y < innerHeight; y += 20) for (let x = 6; x < innerWidth; x += 24) { const e = document.elementFromPoint(x, y); if (e && !e.closest('img,button,a,input,textarea,select,video,audio,dialog,[role=menu],[role=dialog],.modal')) return [x, y]; } return null; });
        };
        const pt = await bg();
        out.bgPoint = pt;
        // Nền: chuột dùng click thật; cảm ứng dùng chuỗi touchstart + click phát thẳng lên <body> (chạm thật bị Chromium 'điều chỉnh' sang ảnh lân cận, nên chạm thật chỉ dùng cho ảnh)
        const tapOrClick = async (p, real) => {
          if (!touch) return page.mouse.click(p[0], p[1]);
          if (real) return page.touchscreen.tap(p[0], p[1]);
          return fr.evaluate(() => { document.body.dispatchEvent(new Event('touchstart', { bubbles: true })); document.body.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
        };
        // Đang tạm dừng (do wheel): chạm/bấm nền phải TIẾP TỤC
        await tapOrClick(pt); await sleep(300); const r1 = await fr.evaluate(() => scrollY); await sleep(1500); const r2 = await fr.evaluate(() => scrollY);
        out.bgResume = { y1: r1, y2: r2, movedPx: r2 - r1, resumed: r2 - r1 >= 50 };
        // Đang chạy: bấm nền (chuột) → tạm dừng; cảm ứng: touchstart tạm dừng rồi click nền tiếp tục ⇒ vẫn chạy (đúng bản gốc)
        await tapOrClick(pt); await sleep(300); const q1 = await fr.evaluate(() => scrollY); await sleep(1500); const q2 = await fr.evaluate(() => scrollY);
        out.bgWhileRunning = touch ? { note: 'cảm ứng: touchstart tạm dừng + click nền tiếp tục', moved: q2 - q1, stillRunning: q2 - q1 >= 50 } : { note: 'chuột: click nền đảo thành tạm dừng', moved: q2 - q1, paused: Math.abs(q2 - q1) <= 1 };
        // chạm vào ảnh/nút → tạm dừng và giữ
        const img = await fr.evaluate(() => { const i = [...document.querySelectorAll('img')].find((e) => { const r = e.getBoundingClientRect(); return r.width > 30 && r.height > 30 && r.top > 20 && r.bottom < innerHeight - 20 && r.left > 0 && r.right < innerWidth; }); if (!i) return null; const r = i.getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; });
        out.imgPoint = img;
        if (img) {
          // đảm bảo đang chạy trước khi thử
          if (!touch && Math.abs(q2 - q1) <= 1) await tapOrClick(pt);
          await sleep(500);
          await tapOrClick(img, true); await sleep(300); const i1 = await fr.evaluate(() => scrollY); await sleep(1500); const i2 = await fr.evaluate(() => scrollY);
          out.imgTapPauses = { moved: i2 - i1, paused: Math.abs(i2 - i1) <= 1 };
        }
        rec(tag + ':B-pause-resume', out);
        // nhấn đáy: không đo ở đây
        await ctx.close();
      }
      // ---------- C. Dừng hẳn ở đáy + gỡ bộ lắng nghe (trang rút ngắn bằng CSS chỉ trong phiên đo)
      {
        const { ctx, page } = await ctxOf(b, { width: vp.width, height: 600 }, { touch });
        const fr = await goGuest(page, key);
        await fr.evaluate(() => { const st = document.createElement('style'); st.textContent = 'body > :not(.cdo-root):not([data-cdo-veil]):not(#cdo-spacer){display:none!important}'; document.head.append(st); const d = document.createElement('div'); d.id = 'cdo-spacer'; d.style.cssText = 'height:900px;background:#eee'; document.body.append(d); });
        const inertSpacer = await fr.evaluate(() => document.getElementById('cdo-spacer').hasAttribute('inert'));
        await patchListeners(fr);
        await startSampler(fr); await clickOpen(fr);
        await sleep(3000);
        const mid = await liveListeners(fr);
        await sleep(9200);
        const s = await samples(fr);
        const after = await liveListeners(fr);
        const maxY = await fr.evaluate(() => document.documentElement.scrollHeight - innerHeight);
        const reached = at(s, 12000);
        rec(tag + ':C-bottom-stop', { spacerInertWhileCover: inertSpacer, maxY, yAt12s: reached, reachedBottom: Math.abs(reached - maxY) <= 1, listenersDuringScroll: mid, listenersAfterStop: after, stoppedAtMs: (s.find((p, i) => i > 10 && p[1] >= maxY && s.slice(i).every((q) => q[1] === maxY)) || [null])[0] });
        await ctx.close();
      }
    }
    console.log('==', key, 'xong A–C');
  }
  fs.writeFileSync(path.join(OUT, 'results-phase4-autoscroll.json'), JSON.stringify(R, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });

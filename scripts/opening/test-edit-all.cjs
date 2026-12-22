// Edit mode cho TOÀN BỘ mẫu có bìa: màn chỉnh sửa thật (InvitationRender + onPick + contained) và ép motion=true với data.edit=true.
// Cần: dev server (BASE), trang harness tạm /zz-cdo-harness (scripts/opening/harness-edit-mode.page.tsx.txt, xoá sau khi test), CHỈ dev. Kết quả: phase4-results/results-edit.json
const fs = require('fs');
const path = require('path');
const { chromium, BASE, sleep, frameOf, newCtx } = require('./test-pilots.cjs');
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const reg = fs.readFileSync(path.join(__dirname, '../../frontend/app/templates/opening/Registry.ts'), 'utf8');
const keys = process.env.KEYS ? process.env.KEYS.split(',') : [...reg.matchAll(/^\s+(\w+): \(\) =>/gm)].map((m) => m[1]);
(async () => {
  const b = await chromium.launch();
  const R = {};
  const jobs = keys.flatMap((k) => ['edit', 'editflag'].map((m) => [k, m]));
  let i = 0;
  const work = async () => {
    while (i < jobs.length) {
      const [k, mode] = jobs[i++];
      const { ctx, page, errs } = await newCtx(b, { width: 430, height: 900 });
      try {
        await page.goto(`${BASE}/zz-cdo-harness?mode=${mode}&key=${k}`, { waitUntil: 'load', timeout: 120000 });
        let fr;
        for (let n = 0; n < 60; n++) { fr = frameOf(page); if (fr && (await fr.evaluate(() => document.querySelectorAll('[data-edit]').length).catch(() => 0)) > 0) break; await sleep(250); }
        await sleep(3500);
        const r = await fr.evaluate(() => ({ cover: !!document.querySelector('.cdo-root'), veil: !!document.querySelector('[data-cdo-veil]'), css: !!document.getElementById('cdo-css'), lock: document.documentElement.classList.contains('cdo-lock'), inert: document.querySelectorAll('[inert]').length, dataEdit: document.querySelectorAll('[data-edit]').length, y: Math.round(scrollY) }));
        await sleep(5200); // quá mốc tự cuộn
        r.yAfter9s = await fr.evaluate(() => Math.round(scrollY));
        r.pass = !r.cover && !r.veil && !r.css && !r.lock && r.inert === 0 && r.dataEdit > 0 && r.yAfter9s === 0;
        r.pageErrors = errs.page.length;
        (R[k] ||= {})[mode] = r;
      } catch (e) { (R[k] ||= {})[mode] = { error: String(e.message).slice(0, 150), pass: false }; }
      await ctx.close();
    }
  };
  await Promise.all([work(), work(), work()]);
  fs.writeFileSync(path.join(OUT, 'results-edit.json'), JSON.stringify(R, null, 1));
  const bad = Object.entries(R).filter(([, v]) => Object.values(v).some((x) => !x.pass));
  console.log('edit mode: mẫu', keys.length, 'PASS', keys.length - bad.length, 'FAIL', bad.length, bad.map(([k, v]) => k + JSON.stringify(v)).join('\n').slice(0, 800));
  await b.close();
})();

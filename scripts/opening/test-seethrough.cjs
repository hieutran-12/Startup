// Bìa idle có để lộ nội dung thiệp phía sau không? Chụp bìa (A); ẩn mọi phần tử body khác bìa/veil (B); so A và B. Chỉ 430 px.
// node scripts/opening/test-seethrough.cjs  -> phase4-results/seethrough.json
const fs = require('fs');
const path = require('path');
const { chromium, BASE, sleep, frameOf, newCtx, compare } = require('./test-pilots.cjs');
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const reg = fs.readFileSync(path.join(__dirname, '../../frontend/app/templates/opening/Registry.ts'), 'utf8');
const keys = process.env.KEYS ? process.env.KEYS.split(',') : [...reg.matchAll(/^\s+(\w+): \(\) =>/gm)].map((m) => m[1]);
(async () => {
  const b = await chromium.launch();
  const R = {};
  let i = 0;
  const work = async () => {
    while (i < keys.length) {
      const k = keys[i++];
      const { ctx, page } = await newCtx(b, { width: 430, height: 900 });
      try {
        await page.goto(`${BASE}/templateDemo/${k}`, { waitUntil: 'load', timeout: 120000 });
        let fr;
        for (let n = 0; n < 150; n++) { fr = frameOf(page); if (fr && (await fr.evaluate(() => !!document.querySelector('[data-cdo="idle"]')).catch(() => false))) break; await sleep(200); }
        await sleep(600);
        const dir = path.join(OUT, k); fs.mkdirSync(dir, { recursive: true });
        // dừng hoạt ảnh của hạt/nút để hai ảnh chụp so được
        await fr.evaluate(() => { const s = document.createElement('style'); s.textContent = '.cdo-root *{animation-play-state:paused!important}'; document.head.appendChild(s); });
        await page.screenshot({ path: path.join(dir, 'st-a.png') });
        await fr.evaluate(() => { [...document.body.children].forEach((e) => { if (!e.matches('.cdo-root,[data-cdo-veil]')) e.style.visibility = 'hidden'; }); });
        await page.screenshot({ path: path.join(dir, 'st-b.png') });
        R[k] = await compare(b, path.join(dir, 'st-a.png'), path.join(dir, 'st-b.png'), path.join(dir, 'st-cmp.png'));
      } catch (e) { R[k] = { error: String(e.message).slice(0, 120) }; }
      await ctx.close();
    }
  };
  await Promise.all([work(), work(), work()]);
  fs.writeFileSync(path.join(OUT, 'seethrough.json'), JSON.stringify(R, null, 1));
  const bad = Object.entries(R).filter(([, x]) => x.error || x.diffRatio > 0.0005);
  console.log('mẫu', keys.length, 'lộ nội dung/lỗi:', bad.length, bad.map(([k, x]) => k + ' ' + (x.error || x.diffRatio)).join(', '));
  await b.close();
})();

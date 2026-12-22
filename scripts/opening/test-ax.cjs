// Cây trợ năng thật của Chromium (CDP Accessibility.getFullAXTree) cho iframe thiệp: lúc bìa idle, nội dung inert phải bị loại; sau khi mở phải xuất hiện lại.
const L = require('./test-pilots.cjs'); const fs = require('fs'); const path = require('path');
const { chromium, OUT, PILOTS, sleep, waitIdle } = L; const BASE = process.env.BASE || 'http://localhost:3200'; const R = {};
(async () => {
  const b = await chromium.launch();
  for (const key of PILOTS) {
    const ctx = await b.newContext({ viewport: { width: 430, height: 900 } }); const page = await ctx.newPage();
    await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load' }); const fr = await waitIdle(page); await sleep(500);
    const cdp = await ctx.newCDPSession(page);
    const frameId = (await cdp.send('Page.getFrameTree')).frameTree.childFrames[0].frame.id;
    const snap = async () => { const { nodes } = await cdp.send('Accessibility.getFullAXTree', { frameId }); const vis = nodes.filter((n) => !n.ignored); const by = {}; for (const n of vis) { const r = n.role && n.role.value; by[r] = (by[r] || 0) + 1; } return { total: nodes.length, notIgnored: vis.length, roles: by, names: vis.filter((n) => ['dialog', 'button', 'heading', 'link'].includes(n.role && n.role.value)).slice(0, 8).map((n) => (n.role.value + ':' + ((n.name && n.name.value) || '')).slice(0, 40)) }; };
    const idle = await snap();
    await fr.evaluate(() => document.querySelector('.cdo-btn').click()); await sleep(2300);
    const opened = await snap();
    R[key] = { idle, opened }; console.log(key, 'idle', JSON.stringify(idle), '\n   opened', JSON.stringify({ total: opened.total, notIgnored: opened.notIgnored, headings: opened.roles.heading, links: opened.roles.link, buttons: opened.roles.button, dialog: opened.roles.dialog }));
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'results-phase4-ax.json'), JSON.stringify(R, null, 1)); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });

// Bảng so sánh: hàng trên = ảnh crawl ChungDoi (initial.png), hàng dưới = bìa KetDuyen (idle-m430.png). node sheet.cjs out.png KeyA,KeyB,...
const fs = require('fs');
const { chromium } = require('D:/chungdoi-recovery/node_modules/playwright');
const OUT = 'D:/chungdoi-recovery/phase4-results';
(async () => {
  const [out, list] = process.argv.slice(2);
  const keys = list.split(',');
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: keys.length * 260, height: 1100 } });
  const b64 = (p) => 'data:image/png;base64,' + fs.readFileSync(p).toString('base64');
  const cells = keys.map((k) => `<div style="width:258px;display:inline-block;font:12px sans-serif;text-align:center"><div>${k}</div><img style="display:block;width:256px" src="${b64('D:/chungdoi-recovery/templates/' + k + '/screenshots/initial.png')}"><img style="display:block;width:256px" src="${b64(OUT + '/' + k + '/idle-m430.png')}"></div>`).join('');
  await pg.setContent(`<body style="margin:0;background:#888;white-space:nowrap">${cells}</body>`);
  await pg.waitForTimeout(500);
  await pg.screenshot({ path: out, fullPage: true });
  await b.close();
})();

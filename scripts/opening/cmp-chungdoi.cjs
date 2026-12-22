// So bìa idle 430 px của KetDuyen (phase4-results/<Mẫu>/idle-m430.png) với ảnh crawl ChungDoi (templates/<Mẫu>/screenshots/initial.png), cùng 430x900.
// Chỉ đo độ lệch (tên/ngày khác dữ liệu demo, hạt rơi ngẫu nhiên nên không thể = 0); ngưỡng cao dùng để chọn mẫu cần xem tay. Kết quả: phase4-results/cmp-chungdoi.json
const fs = require('fs');
const path = require('path');
const { chromium, compare } = require('./test-pilots.cjs');
const OUT = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const CRAWL = 'D:/chungdoi-recovery/templates';
(async () => {
  const b = await chromium.launch();
  const R = {};
  for (const k of fs.readdirSync(OUT).filter((d) => fs.existsSync(path.join(OUT, d, 'idle-m430.png')))) {
    const ref = path.join(CRAWL, k, 'screenshots/initial.png');
    if (!fs.existsSync(ref)) { R[k] = { error: 'không có ảnh crawl' }; continue; }
    R[k] = await compare(b, ref, path.join(OUT, k, 'idle-m430.png'), path.join(OUT, k, 'cmp-idle-vs-chungdoi-m430.png'));
  }
  fs.writeFileSync(path.join(OUT, 'cmp-chungdoi.json'), JSON.stringify(R, null, 1));
  const v = Object.entries(R).filter(([, x]) => x.diffRatio !== undefined).sort((a, b2) => b2[1].diffRatio - a[1].diffRatio);
  console.log('mẫu', v.length, 'trung vị', v[Math.floor(v.length / 2)][1].diffRatio, 'cao nhất:', v.slice(0, 12).map(([k, x]) => k + ' ' + x.diffRatio).join(', '));
  await b.close();
})();

// So từng thuộc tính bìa trong cấu hình đã sinh với HTML bìa gốc đã crawl (templates/<Key>/html/cover-overlay.html). Chỉ đọc tĩnh.
// So: ảnh trang trí (số lượng, thứ tự, lớp CSS, nội dung file theo SHA-256), nền bìa, nền thẻ, màu chữ tên, màu nút, phông tên/ampersand/phụ,
// loại con dấu, màu hạt (mọi màu hạt trên trang phải nằm trong bảng màu cấu hình).
// Chạy: node scripts/opening/verify-cover.mjs [Key,...]   -> D:/chungdoi-recovery/phase4-results/verify-cover.json
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const mapping = JSON.parse(fs.readFileSync(path.join(here, 'source/mapping.json'), 'utf8'));
const idx = JSON.parse(fs.readFileSync(path.join(REC, 'shared/assets-index.json'), 'utf8')).files;
const byPath = {};
for (const [u, v] of Object.entries(idx)) {
  const p = new URL(u).pathname;
  byPath[p] = byPath[decodeURIComponent(p)] = v;
}
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const unent = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
const keys = process.argv[2] ? process.argv[2].split(',') : mapping.filter((r) => r.status === 'OK').map((r) => r.key);
const fam = (s) => [...(s ?? '').matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((n) => n !== 'ChungDoiIndic');
// Màu về dạng so được: #abc -> #aabbcc, bỏ khoảng trắng, chữ thường.
const col = (s) => (s ?? '').toLowerCase().replace(/\s+/g, '').replace(/#([0-9a-f])([0-9a-f])([0-9a-f])(?![0-9a-f])/g, '#$1$1$2$2$3$3');

const out = {};
for (const key of keys) {
  const file = path.join(REC, 'templates', key, 'html/cover-overlay.html');
  const cfgFile = path.join(root, 'frontend/app/templates/opening/configs', key + '.ts');
  if (!fs.existsSync(file) || !fs.existsSync(cfgFile)) { out[key] = { error: 'thiếu cover-overlay.html hoặc cấu hình' }; continue; }
  const html = fs.readFileSync(file, 'utf8');
  const cfg = JSON.parse(/const config: OpeningConfig = (\{[\s\S]*?\n\});\nexport default/.exec(fs.readFileSync(cfgFile, 'utf8'))[1]);
  const styles = [...html.matchAll(/style="([^"]*)"/g)].map((m) => unent(m[1]));
  const bad = [];
  const checked = {};
  const check = (name, ok, detail) => { checked[name] = ok; if (!ok) bad.push(name + ': ' + detail); };

  // con dấu: chỉ xét phần tử con dấu (từ seal-pulse tới trước khung thẻ), không lẫn mask của hiệu ứng rung roi
  const s0 = html.indexOf('seal-pulse');
  const s1 = html.indexOf('box-shadow:0 25px 60px', s0);
  const sealHtml = s0 >= 0 ? html.slice(s0, s1 > s0 ? s1 : s0 + 900) : '';
  const kind = /mask-image/.test(sealHtml) ? 'mask' : /<img\b/.test(sealHtml) ? 'image' : /<svg\b/.test(sealHtml) ? 'heart' : 'unknown';
  check('seal', kind === cfg.seal.kind, `gốc ${kind}, cấu hình ${cfg.seal.kind}`);
  const hashOf = (webPath) => { const f = path.join(root, 'frontend/public', webPath); return fs.existsSync(f) ? sha(f) : null; };
  const shaOf = (src) => byPath[src]?.sha256 ?? byPath[decodeURIComponent(src)]?.sha256 ?? null;
  // absolute + pointer-events-none là lớp nền do engine tự thêm (Cover.tsx), không nằm trong cấu hình
  const classes = (c) => (c ?? '').split(/\s+/).filter((x) => x && !/^jsx-/.test(x) && !['absolute', 'pointer-events-none', 'cdo:absolute', 'cdo:pointer-events-none'].includes(x));
  if (cfg.seal.kind === 'image') {
    const src = unent(/<img\b[^>]*\ssrc="([^"]*)"/.exec(sealHtml)?.[1] ?? '');
    check('seal.file', shaOf(src) === hashOf(cfg.seal.src), src);
  }

  // ảnh trang trí: bỏ ảnh của con dấu; ảnh rung roi (sway) được DOM nhân thành nhiều đoạn -> chỉ tính đoạn gốc (lớp nằm ở span bọc ngoài)
  const body = s0 >= 0 ? html.slice(0, s0) + html.slice(s1 > s0 ? s1 : s0 + 900) : html;
  const theirs = [];
  for (const m of body.matchAll(/<img\b[^>]*>/g)) {
    const src = unent(/\ssrc="([^"]*)"/.exec(m[0])?.[1] ?? '');
    if (!/\/images\//.test(src)) continue;
    const before = body.slice(Math.max(0, m.index - 700), m.index);
    const span = /<span data-whip-segment[^>]*>$/.exec(before)?.[0];
    if (span && !/\sclass=/.test(span)) continue; // đoạn lặp
    const imgCls = classes(unent(/\sclass="([^"]*)"/.exec(m[0])?.[1] ?? ''));
    // .cdo-whip đã đặt display:block, nên lớp block của gốc không cần nằm trong cấu hình
    const outer = span ? classes(unent(/\sclass="([^"]*)"/.exec(span)[1])).filter((x) => x !== 'block') : null;
    theirs.push({ sha: shaOf(src), cls: outer ?? imgCls, inner: outer ? imgCls : null, used: false });
  }
  check('imageCount', theirs.length === cfg.images.length, `gốc ${theirs.length}, cấu hình ${cfg.images.length}`);
  const strip_ = (c) => classes(c).map((x) => x.replace(/(^|:)cdo:|^cdo:/g, '$1'));
  const diff = (a, b) => [...a.filter((x) => !b.includes(x)).map((x) => '+' + x), ...b.filter((x) => !a.includes(x)).map((x) => '-' + x)];
  cfg.images.forEach((im, i) => {
    const h = hashOf(im.src);
    const same = theirs.filter((d) => !d.used && d.sha === h);
    check(`image${i + 1}.file`, same.length > 0, 'không ảnh gốc nào trùng nội dung ' + im.src);
    if (!same.length) return;
    const want = strip_(im.className);
    const m = same.sort((x, y) => diff(want, x.cls).length - diff(want, y.cls).length)[0];
    m.used = true;
    // thuộc tính lớp phải bằng nhau cả hai chiều (+ thừa trong cấu hình, - thiếu so với gốc)
    check(`image${i + 1}.classes`, diff(want, m.cls).length === 0, diff(want, m.cls).join(' '));
    if (m.inner) check(`image${i + 1}.inner`, diff(strip_(im.innerClassName ?? 'w-full h-auto'), m.inner).length === 0, diff(strip_(im.innerClassName ?? 'w-full h-auto'), m.inner).join(' '));
  });

  // theme: khai báo nền/màu phải xuất hiện trong style gốc
  const all = col(styles.join(';'));
  const has = (v) => !v || all.includes(col(v));
  const bgOrig = col(styles[0] ?? '');
  // nền có url() đã được đổi sang bản sao cục bộ -> chỉ so phần không phải url
  const strip = (v) => col(v).replace(/url\([^)]*\)/g, 'url()');
  const solid = (v) => (v ?? '').replace(/^linear-gradient\((.+), \1\)$/, '$1'); // bộ sinh bọc màu đặc trong suốt thành gradient(c, c)
  check('background', !cfg.theme.background || strip(styles[0] ?? '').includes(strip(solid(cfg.theme.background))), `gốc ${bgOrig.slice(0, 90)}`);
  check('cardBg', !cfg.theme.cardBg || strip(styles.join(';')).includes(strip(cfg.theme.cardBg)), cfg.theme.cardBg);
  for (const k of ['textPrimary', 'textSecondary', 'accent', 'buttonBg', 'buttonText']) check(k, has(cfg.theme[k]), String(cfg.theme[k]));

  // phông
  const h1 = /<h1\b[^>]*style="([^"]*)"/.exec(html);
  const h1Fam = fam(/font-family:([^;]+)/.exec(unent(h1?.[1] ?? ''))?.[1]);
  check('font.couple', !h1Fam.length || fam(cfg.fonts.couple)[0] === h1Fam[0], `gốc ${h1Fam[0]}, cấu hình ${fam(cfg.fonts.couple)[0]}`);
  const amp = /<span\b[^>]*style="([^"]*)"[^>]*>&amp;<\/span>/.exec(html);
  if (amp) {
    const a = fam(/font-family:([^;]+)/.exec(unent(amp[1]))?.[1]);
    check('font.ampersand', !a.length || fam(cfg.fonts.ampersand)[0] === a[0], `gốc ${a[0]}, cấu hình ${fam(cfg.fonts.ampersand)[0]}`);
  }
  const fams = new Set(styles.flatMap((s) => fam(/font-family:([^;]+)/.exec(s)?.[1])));
  check('font.accent', fams.has(fam(cfg.fonts.accent)[0]), `cấu hình ${fam(cfg.fonts.accent)[0]} không thấy trên bìa gốc`);

  // hạt: mọi màu hạt đang bay phải thuộc bảng màu cấu hình
  const pc = [...new Set(styles.filter((s) => /ambient-/.test(s)).map((s) => /(?:^|;)color:([^;]+)/.exec(s)?.[1]).filter(Boolean).map(col))];
  const conf = (cfg.particles.colors ?? []).map(col);
  check('particleColors', pc.every((c) => conf.includes(c)), 'gốc ' + pc.join(',') + ' · cấu hình ' + conf.join(','));

  out[key] = { checked: Object.keys(checked).length, failed: bad };
}
const results = path.join(REC, 'phase4-results/verify-cover.json');
fs.writeFileSync(results, JSON.stringify(out, null, 1));
const failed = Object.entries(out).filter(([, v]) => v.error || v.failed.length);
console.log('mẫu:', keys.length, '| khớp hết:', keys.length - failed.length, '| có khác biệt:', failed.length);
const byCheck = {};
for (const [k, v] of failed) for (const f of v.failed ?? [v.error]) (byCheck[f.split(':')[0]] ||= []).push(k);
for (const [c, ks] of Object.entries(byCheck)) console.log(' ', c, ks.length, ks.slice(0, 4).join(' '));
for (const k of ['DoubleDragonRed', 'DoubleDragonBlue', 'DoubleDragonGreen']) if (out[k]) console.log(k, JSON.stringify(out[k]));

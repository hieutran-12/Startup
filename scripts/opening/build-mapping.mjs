// Lập bảng ghép 103 mẫu KetDuyen -> cấu hình bìa ChungDoi, kèm bằng chứng đối chiếu. KHÔNG đoán: mẫu thiếu bằng chứng bị gắn NEEDS_MANUAL_REVIEW.
// Đầu vào : D:/chungdoi-recovery/reports/TEMPLATE_VARIANTS.md (bảng §6: khoá -> id ChungDoi, đã lập ở Giai đoạn 2),
//           D:/chungdoi-recovery/manifest/{templates,mapping-verification,effects}.json, scripts/opening/source/chungdoi-all.json (cấu hình `Cc`, trích tĩnh),
//           frontend/app/templates/designs/<Key>.tsx + frontend/public/templates/styles/<Key>.css (đối chiếu bảng màu), shared/assets-index.json (ảnh có trong kho crawl)
// Đầu ra  : scripts/opening/source/mapping.json   (một dòng cho mỗi mẫu)
// Chạy    : node scripts/opening/build-mapping.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const J = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const all = J(path.join(here, 'source/chungdoi-all.json')).result;
const templates = J(path.join(REC, 'manifest/templates.json'));
const verification = J(path.join(REC, 'manifest/mapping-verification.json'));
const effects = Object.fromEntries(J(path.join(REC, 'manifest/effects.json')).map((e) => [e.key, e]));
const idx = J(path.join(REC, 'shared/assets-index.json'));
const known = new Set(Object.keys(idx.files).flatMap((u) => { const p = new URL(u).pathname; return [p, decodeURIComponent(p)]; }));

// Bảng §6 của TEMPLATE_VARIANTS.md
const md = fs.readFileSync(path.join(REC, 'reports/TEMPLATE_VARIANTS.md'), 'utf8');
const table = {};
for (const line of md.split('\n')) {
  const m = /^\|\s*\d+\s*\|\s*(\w+)\s*\|\s*`(\w+)`\s*\|\s*(✔|~)\s*\|\s*(\w+)\s*\|\s*([^|]+?)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d*)\s*\|\s*([^|]*?)\s*\|\s*([^|]*?)\s*\|\s*([^|]*?)\s*\|\s*(\w+)\s*\|\s*$/.exec(line);
  if (m) table[m[1]] = { id: m[2], map: m[3] === '✔' ? 'confirmed' : 'probable', particle: m[4], seal: m[5], imgs: +m[6], fly: +m[7], sway: m[8] ? +m[8] : 0, modifier: m[9], parallax: m[10], group: m[12] };
}

const norm = (c) => {
  c = c.toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(c)) c = '#' + [...c.slice(1)].map((x) => x + x).join('');
  return c;
};
const colorsOf = (s) => {
  const out = new Set();
  for (const m of s.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)) out.add(norm(m[0]));
  for (const m of s.matchAll(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g)) out.add('#' + [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, '0')).join(''));
  return out;
};

const rows = [];
for (const t of templates) {
  const key = t.key;
  const row = { key, name: t.name, group: t.group, slug: t.slug, evidence: t.mappingEvidence, status: 'OK', notes: [] };
  const tb = table[key];
  if (!tb) {
    row.status = 'NEEDS_MANUAL_REVIEW';
    row.notes.push('không có dòng trong bảng TEMPLATE_VARIANTS §6');
    rows.push(row);
    continue;
  }
  row.id = tb.id;
  row.map = tb.map;
  row.variantGroup = tb.group;
  const v = verification[key];
  row.verdict = v?.verdict;
  row.themeFolders = v?.themeFolders ?? [];
  const cfg = all[tb.id]?.cfg;
  if (!cfg) {
    row.status = 'NEEDS_MANUAL_REVIEW';
    row.notes.push('id ChungDoi không có trong Registry trích xuất: ' + tb.id);
    rows.push(row);
    continue;
  }
  if (v?.verdict !== tb.map) row.notes.push(`verdict ${v?.verdict} ≠ bảng ${tb.map}`);
  // 1) đối chiếu số liệu cấu hình với bảng §6 (lập độc lập ở Giai đoạn 2)
  const d = cfg.decorations;
  const imgs = d.cardImages ?? [];
  const chk = {
    imgs: imgs.length === tb.imgs,
    fly: imgs.filter((i) => i.flyOnOpen).length === tb.fly,
    sway: imgs.filter((i) => i.sway).length === tb.sway,
  };
  if (!chk.imgs || !chk.fly || !chk.sway) {
    row.status = 'NEEDS_MANUAL_REVIEW';
    row.notes.push('số ảnh/bay/rung không khớp bảng §6: ' + JSON.stringify(chk));
  }
  // 1b) bằng chứng gốc: trang demo của đúng slug tự khai `templateId` trong dữ liệu trang (đọc tĩnh, không chạy JS)
  const demoFile = path.join(REC, 'templates', key, 'html/source.html');
  const declared = fs.existsSync(demoFile) ? [...new Set([...fs.readFileSync(demoFile, 'utf8').matchAll(/\\"templateId\\":\\"([a-z0-9_]+)/g)].map((x) => x[1]))] : [];
  row.demoTemplateId = declared.length === 1 ? declared[0] : null;
  if (declared.length && row.demoTemplateId !== tb.id) {
    row.status = 'NEEDS_MANUAL_REVIEW';
    row.notes.push('trang demo khai templateId khác bảng ghép: ' + declared.join(', '));
  }
  // 2) đủ ảnh trong kho crawl
  const srcs = [...imgs.map((i) => i.src), ...(d.sealImage ? [d.sealImage] : [])];
  const missing = srcs.filter((s) => !known.has(s));
  row.assets = [...new Set(srcs)];
  if (missing.length) {
    row.status = 'NEEDS_MANUAL_REVIEW';
    row.notes.push('thiếu ảnh trong kho crawl: ' + missing.join(', '));
  }
  // 3) đối chiếu bảng màu KetDuyen <-> bìa
  const tsx = path.join(root, 'frontend/app/templates/designs', key + '.tsx');
  const css = path.join(root, 'frontend/public/templates/styles', key + '.css');
  const ours = new Set([...(fs.existsSync(tsx) ? colorsOf(fs.readFileSync(tsx, 'utf8')) : []), ...(fs.existsSync(css) ? colorsOf(fs.readFileSync(css, 'utf8')) : [])]);
  const t0 = cfg.theme;
  const theirs = new Set([...colorsOf([t0.accent, t0.buttonBg, t0.textPrimary, t0.textSecondary, t0.background, t0.cardBg, ...(t0.particleColors ?? [])].join(' '))]);
  const hit = [...theirs].filter((c) => ours.has(c));
  row.paletteHits = hit.length;
  row.paletteOf = theirs.size;
  row.paletteHitColors = hit.slice(0, 6);
  row.ownColors = ours.size;
  // 4) tính năng
  const th = t0;
  row.features = {
    particle: th.particleType,
    seal: d.sealImage ? 'image' : d.sealType === 'heart' ? 'heart' : 'mask',
    images: imgs.length,
    fly: chk && imgs.filter((i) => i.flyOnOpen).length,
    sway: imgs.filter((i) => i.sway).length,
    float: imgs.filter((i) => i.float).length,
    above: imgs.filter((i) => i.above).length,
    autoFit: !!th.coupleNamesAutoFit,
    nameFill: !!th.coupleNamesFill,
    glass: !!th.backgroundGlassBlur,
    cardBackdrop: !!th.cardBackdropFilter,
    blend: !!th.cardBgBlendMode,
    parallaxHook: tb.parallax,
  };
  row.demo = effects[key]?.status;
  row.coreAnimations = effects[key]?.coreAnimations;
  rows.push(row);
}
// Nhận diện bìa: confirmed => bật; templateId do trang demo khai khớp => bật. probable mà không có templateId => chỉ bật khi bảng màu TSX/CSS KetDuyen trùng ít nhất 1 màu.
for (const r of rows) {
  if (r.status !== 'OK') continue;
  if (r.map === 'probable' && r.demoTemplateId === r.id) r.notes.push('mapping probable ở Giai đoạn 2, nay xác minh bằng templateId do trang demo khai');
  else if (r.map === 'probable') {
    if (!r.paletteHits) {
      r.status = 'NEEDS_MANUAL_REVIEW';
      r.notes.push('mapping probable và bảng màu mẫu KetDuyen không trùng màu nào với bìa ChungDoi');
    } else r.notes.push(`mapping probable; bằng chứng bổ sung: ${r.paletteHits}/${r.paletteOf} màu bìa có trong TSX/CSS KetDuyen`);
  } else if (!r.paletteHits) r.notes.push('confirmed (ảnh trùng băm) nhưng 0 màu trùng — dựa vào bằng chứng ảnh');
}
fs.writeFileSync(path.join(here, 'source/mapping.json'), JSON.stringify(rows, null, 1));
const by = {};
for (const r of rows) by[r.status] = (by[r.status] || 0) + 1;
console.log('mẫu:', rows.length, by);
for (const r of rows.filter((x) => x.status !== 'OK' || x.map === 'probable')) console.log(r.key, r.id, r.map, r.status, r.paletteHits + '/' + r.paletteOf, r.notes.join(' | '));

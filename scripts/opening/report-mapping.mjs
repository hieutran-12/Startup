// Sinh bảng mapping đầy đủ 103 mẫu (Markdown + JSON) từ mapping.json + cấu hình đã sinh + (tuỳ chọn) kết quả kiểm thử.
// RERUN=f1,f2  các lượt chạy lại: ô trượt ở lượt chính nhưng đạt ở mọi lượt chạy lại được ghi "PASS* (…)", không giấu lượt trượt.
// Chạy: node scripts/opening/report-mapping.mjs [results.json ...]  -> D:/chungdoi-recovery/reports/PHASE4_MAPPING.md, PHASE4_MAPPING.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const mapping = JSON.parse(fs.readFileSync(path.join(here, 'source/mapping.json'), 'utf8'));
const all = JSON.parse(fs.readFileSync(path.join(here, 'source/chungdoi-all.json'), 'utf8')).result;
const reg = fs.readFileSync(path.join(root, 'frontend/app/templates/opening/Registry.ts'), 'utf8');
const results = {};
for (const f of process.argv.slice(2)) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const tag = path.basename(f).replace(/^results-|\.json$/g, '');
  for (const [k, v] of Object.entries(j.templates ?? j)) (results[k] ||= {})[tag] = v; // results-firefox*.json bọc trong .templates
}
const reruns = (process.env.RERUN || '').split(',').filter(Boolean).map((f) => { const j = JSON.parse(fs.readFileSync(f, 'utf8')); return j.templates ?? j; });
const verdict = (v, key) => {
  if (!v) return 'chưa chạy';
  const bad = Object.entries(v).flatMap(([vn, r]) => (!r.checks.coverShown ? [vn + ':coverShown'] : Object.entries(r.checks).filter(([, x]) => x === false).map(([n]) => vn + ':' + n)).concat(r.exception ? [vn + ':exception'] : []));
  if (!bad.length) return 'PASS';
  // chỉ coi là chập chờn khi khung nhìn trượt có ít nhất 1 lượt chạy lại và mọi lượt chạy lại đều đạt
  const flaky = [...new Set(bad.map((b) => b.split(':')[0]))].every((vn) => { const again = reruns.map((r) => r[key]?.[vn]).filter(Boolean); return again.length && again.every((r) => !r.exception && Object.values(r.checks).every((x) => x !== false)); });
  return (flaky ? 'PASS* (lượt đầu trượt ' : 'FAIL (') + bad.join(' ') + (flaky ? '; chạy lại đạt)' : ')');
};
const rows = mapping.map((m) => {
  const enabled = new RegExp(`\\b${m.key}: \\(\\) =>`).test(reg);
  const cfg = all[m.id]?.cfg;
  const d = cfg?.decorations;
  const t = cfg?.theme;
  const imgs = d?.cardImages ?? [];
  const sw = imgs.filter((i) => i.sway).map((i) => `${i.sway.origin ?? ''}/a${i.sway.amplitude}/d${i.sway.duration}${i.sway.delay ? '/+' + i.sway.delay : ''}/tip:${i.sway.tipAt}`);
  const res = results[m.key] ?? {};
  return {
    key: m.key,
    chungdoiId: m.id,
    mapping: m.map,
    integrated: enabled,
    status: enabled ? 'integrated' : m.status,
    coverImages: [...new Set(imgs.map((i) => i.src.split('/').pop()))],
    sealImage: d?.sealImage?.split('/').pop(),
    theme: { background: (t?.background ?? '').slice(0, 60), buttonBg: t?.buttonBg, textPrimary: t?.textPrimary, accent: t?.accent },
    font: cfg?.fonts?.couple,
    particles: t?.particleType,
    decorations: imgs.length,
    flags: { fly: imgs.filter((i) => i.flyOnOpen).length, sway: imgs.filter((i) => i.sway).length, float: imgs.filter((i) => i.float).length, above: imgs.filter((i) => i.above).length, autoFit: !!t?.coupleNamesAutoFit, nameFill: !!t?.coupleNamesFill, glass: !!t?.backgroundGlassBlur, cardBackdrop: !!t?.cardBackdropFilter, sealType: d?.sealImage ? 'image' : d?.sealType === 'heart' ? 'heart' : 'mask' },
    sway: sw,
    parallax: { hookCallsInContent: m.features?.parallaxHook, status: 'NOT_IMPLEMENTED (nội dung, cần duyệt riêng — xem PHASE4_REPORT §Parallax)' },
    assets: m.assets,
    evidence: { map: m.map, paletteHits: `${m.paletteHits}/${m.paletteOf}`, notes: m.notes },
    verification: Object.fromEntries(Object.entries(res).map(([tag, v]) => [tag, verdict(v, m.key)])),
    manualReview: m.status === 'NEEDS_MANUAL_REVIEW' ? m.notes.join('; ') : undefined,
  };
});
fs.writeFileSync(path.join(REC, 'reports/PHASE4_MAPPING.json'), JSON.stringify(rows, null, 1));
const tags = [...new Set(rows.flatMap((r) => Object.keys(r.verification)))];
const L = [];
L.push('# PHASE4_MAPPING — bảng ghép 103 mẫu KetDuyen → bìa mở thiệp ChungDoi');
L.push('');
L.push(`Sinh tự động bởi \`scripts/opening/report-mapping.mjs\` (dữ liệu: \`mapping.json\`, cấu hình \`Cc\` trích tĩnh, kết quả Playwright). Tích hợp: **${rows.filter((r) => r.integrated).length}/${rows.length}**; NEEDS_MANUAL_REVIEW: **${rows.filter((r) => r.status === 'NEEDS_MANUAL_REVIEW').length}**.`);
L.push('');
L.push('Cột `Cờ`: B = ảnh bay (flyOnOpen), S = rung roi (sway), F = trôi (float), A = ảnh phủ trên thẻ (above), fit = tự co tên, fill = tên tô viền, glass = kính mờ, bd = backdrop-filter thẻ. `Con dấu`: heart / mask (hạnh phúc) / image. `Parallax` = số điểm gọi hook trong *nội dung* mẫu (không thuộc bìa; chưa triển khai).');
L.push('');
L.push(`| # | Khoá | ID ChungDoi | Map | Trạng thái | Hạt | Con dấu | Ảnh | Cờ | Sway | Phông tên | Parallax | ${tags.map((t) => 'Kiểm thử ' + t).join(' | ')} |`);
L.push(`|--:|---|---|:-:|---|---|---|--:|---|---|---|--:|${tags.map(() => '---').join('|')}|`);
rows.forEach((r, i) => {
  const f = r.flags;
  const flags = [f.fly && `B${f.fly}`, f.sway && `S${f.sway}`, f.float && `F${f.float}`, f.above && `A${f.above}`, f.autoFit && 'fit', f.nameFill && 'fill', f.glass && 'glass', f.cardBackdrop && 'bd'].filter(Boolean).join(' ') || '—';
  L.push(`| ${i + 1} | ${r.key} | \`${r.chungdoiId ?? '?'}\` | ${r.mapping === 'confirmed' ? '✔' : '~'} | ${r.status} | ${r.particles ?? ''} | ${f.sealType} | ${r.decorations} | ${flags} | ${r.sway.length ? r.sway.join('; ') : '—'} | ${(r.font ?? '').split(',')[0].replace(/"/g, '')} | ${r.parallax.hookCallsInContent ?? '—'} | ${tags.map((t) => r.verification[t] ?? '—').join(' | ')} |`);
});
L.push('');
L.push('## NEEDS_MANUAL_REVIEW');
const nm = rows.filter((r) => r.status === 'NEEDS_MANUAL_REVIEW');
if (!nm.length) L.push('(không)');
for (const r of nm) L.push(`- **${r.key}** (\`${r.chungdoiId}\`, ${r.mapping}): ${r.manualReview}`);
L.push('');
L.push('## Mapping `probable` đã tích hợp (kèm bằng chứng bổ sung: số màu bìa có trong TSX/CSS KetDuyen)');
for (const r of rows.filter((x) => x.mapping === 'probable')) L.push(`- ${r.key} → \`${r.chungdoiId}\`: ${r.status}; màu trùng ${r.evidence.paletteHits}`);
fs.writeFileSync(path.join(REC, 'reports/PHASE4_MAPPING.md'), L.join('\n') + '\n');
console.log('PHASE4_MAPPING.md / .json:', rows.length, 'mẫu');

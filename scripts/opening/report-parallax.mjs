// Phân loại từng phần tử parallax từ phase4-results/parallax-analysis.json -> reports/PARALLAX_ELEMENTS.{md,csv}
import fs from 'node:fs';
import path from 'node:path';

const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const A = JSON.parse(fs.readFileSync(path.join(REC, 'phase4-results/parallax-analysis.json'), 'utf8'));
const els = Object.entries(A).flatMap(([key, x]) => (x.elements || []).map((e, i) => ({ ...e, key, i, call: e.call != null ? x.calls[e.call] : null })));
// nhóm chính (loại trừ nhau, theo thứ tự ưu tiên)
const groupOf = (e) =>
  e.status === 'none' ? 'G1 không tìm thấy trong DOM KetDuyen'
  : e.status === 'ambiguous' ? 'G2 mơ hồ (nhiều phần tử giống nhau)'
  : e.status === 'classOnly' ? 'G3 chỉ khớp lớp, ảnh không khớp'
  : e.baseMismatch ? 'G4 khớp, nhưng phép biến đổi nền khác bản gốc (bật hook sẽ đổi hình ở scrollY=0)'
  : e.selfReveal || e.inReveal || e.dataFx ? 'G5 khớp, có nguy cơ xung đột reveal'
  : e.call == null ? 'G6 khớp, chưa ghép được điểm gọi hook (thiếu speed)'
  : e.inlineTransform ? 'G7 khớp, có transform inline trùng bản gốc'
  : 'G8 khớp sạch (không transform inline, không reveal, có điểm gọi)';
const count = (list, f) => list.filter(f).length;
const groups = {};
for (const e of els) (groups[groupOf(e)] ||= []).push(e);
const matched = els.filter((e) => e.status === 'unique');
const perKey = {};
for (const e of els) { const g = groupOf(e).slice(0, 2); (perKey[e.key] ||= {})[g] = (perKey[e.key]?.[g] || 0) + 1; }
const G = ['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8'];
let md = `# PARALLAX_ELEMENTS — phân loại ${els.length} phần tử\n\nSinh bởi \`scripts/opening/report-parallax.mjs\` từ \`phase4-results/parallax-analysis.json\`. Parallax **chưa triển khai** trong ứng dụng.\n\n`;
md += `## Nhóm chính (mỗi phần tử đúng một nhóm)\n\n| Nhóm | Phần tử | Mẫu |\n|---|--:|--:|\n`;
for (const k of Object.keys(groups).sort()) md += `| ${k} | ${groups[k].length} | ${new Set(groups[k].map((e) => e.key)).size} |\n`;
md += `| **Tổng** | **${els.length}** | **${new Set(els.map((e) => e.key)).size}** |\n\n`;
md += `## Cờ (có thể chồng nhau), tính trên ${matched.length} phần tử khớp duy nhất\n\n| Cờ | Phần tử |\n|---|--:|\n`;
md += `| Có \`transform\` inline sẵn | ${count(matched, (e) => e.inlineTransform)} |\n`;
md += `| Có \`transform\` từ class CSS | ${count(matched, (e) => e.cssTransform)} |\n`;
md += `| Có hoạt ảnh CSS riêng (sẽ đè transform) | ${count(matched, (e) => e.ownAnimation)} |\n`;
md += `| Là đích reveal (chính nó / \`data-fx\`) | ${count(matched, (e) => e.selfReveal || e.dataFx)} |\n`;
md += `| Nằm trong khối được reveal trượt | ${count(matched, (e) => e.inReveal)} |\n`;
md += `| Phần tử cha có hoạt ảnh | ${count(matched, (e) => e.ancestorAnim)} |\n`;
md += `| Phép biến đổi nền khác bản gốc | ${count(matched, (e) => e.baseMismatch)} |\n`;
md += `| Ghép được điểm gọi hook | ${count(matched, (e) => e.call)} |\n\n`;
md += `\`reveal\` chỉ có ở 6/103 mẫu (ChibiRed \`slide\`; DoubleDragon ×3, DoubleHappiness ×2 \`rise\`) và bỏ qua phần tử \`absolute\`, nên xung đột gần như không có.\n\n`;
const mism = [...new Set(matched.filter((e) => e.baseMismatch).map((e) => e.key))];
md += `## Lệch hiển thị có sẵn (không do engine mở thiệp)\n\n${count(matched, (e) => e.baseMismatch)} phần tử ở **${mism.length} mẫu**: bản ChungDoi gắn \`rotate\`/\`translateX\`/\`scale\` cho ảnh trang trí bằng JS (cùng hook parallax); HTML tĩnh không chứa nên bản chuyển đổi KetDuyen **đang hiển thị thiếu** các phép đó. Đây là khác biệt nội dung có từ trước; **không sửa** trong đợt này (yêu cầu không đổi nội dung). Ví dụ:\n\n| Mẫu | Bản gốc | KetDuyen |\n|---|---|---|\n`;
for (const k of mism.slice(0, 8)) { const e = matched.find((x) => x.key === k && x.baseMismatch); md += `| ${k} | \`${e.theirTransform}\` | \`${e.inlineTransform ?? '(không có)'}\` |\n`; }
md += `\nDanh sách mẫu: ${mism.join(', ')}.\n\n`;
md += `## Theo mẫu\n\n| Mẫu | Điểm gọi | Phần tử | ${G.join(' | ')} | origin |\n|---|--:|--:|${G.map(() => '--:').join('|')}|---|\n`;
for (const [key, x] of Object.entries(A)) if (x.elements?.length) md += `| ${key} | ${x.hookCalls ?? '—'} | ${x.elements.length} | ${G.map((g) => perKey[key]?.[g] || '·').join(' | ')} | ${x.origins.join(', ') || '—'} |\n`;
fs.writeFileSync(path.join(REC, 'reports/PARALLAX_ELEMENTS.md'), md);
const q = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
const head = ['mau', 'stt', 'nhom', 'trang_thai', 'the', 'lop', 'transform_goc', 'transform_inline', 'reveal', 'speed', 'template', 'origin'];
fs.writeFileSync(path.join(REC, 'reports/PARALLAX_ELEMENTS.csv'), '﻿' + [head.join(','), ...els.map((e) => [e.key, e.i + 1, q(groupOf(e)), e.status, e.tag, q(e.cls), q(e.theirTransform), q(e.inlineTransform), e.inReveal ? 'cha' : e.selfReveal || e.dataFx ? 'chinh' : '', e.call?.speed ?? '', q(e.call?.template), e.call?.origin ?? ''].join(','))].join('\n'));
console.log(els.length, Object.fromEntries(Object.entries(groups).sort().map(([k, v]) => [k.slice(0, 2), v.length])), 'mẫu lệch nền:', mism.length);

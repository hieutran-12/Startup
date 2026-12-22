// Ghép public/templates/styles/opening.css = @font-face + engine.css + tiện ích Tailwind v4 có tiền tố `cdo:` (chỉ các lớp trong generated/classes.json).
// Chạy từ gốc repo, sau gen-pilots.mjs:  node scripts/opening/build-css.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const fe = path.join(root, 'frontend');
const { compile } = createRequire(path.join(fe, 'package.json'))('@tailwindcss/node');

const classes = JSON.parse(fs.readFileSync(path.join(here, 'generated/classes.json'), 'utf8'));
const compiler = await compile(
  '@layer theme, base, components, utilities;\n@import "tailwindcss/theme.css" layer(theme) prefix(cdo);\n@import "tailwindcss/utilities.css" layer(utilities) prefix(cdo);',
  { base: fe, onDependency() {} },
);
let tw = compiler.build(classes);
// Mọi lớp phải sinh ra luật CSS (Tailwind bỏ qua lớp không hợp lệ mà không báo lỗi).
const esc = (c) => c.replace(/[^a-zA-Z0-9_-]/g, (ch) => '\\' + ch);
const missingCls = classes.filter((c) => !tw.includes('.' + esc(c)));
if (missingCls.length) { console.error('LỚP KHÔNG SINH ĐƯỢC LUẬT CSS:', missingCls); process.exit(1); }
// Bỏ lớp `properties` (chỉ là fallback `*{--tw-…}` cho trình duyệt cũ; tài liệu mẫu đã có sẵn cùng khối này) để file không có selector toàn cục.
tw = tw.replace(/@layer properties;\n?/g, '').replace(/@layer properties \{[\s\S]*\n\}\n?$/m, '');

// @font-face sinh bởi gen-openings.mjs từ CSS ChungDoi đã crawl (cùng weight/style/unicode-range), chỉ các họ phông có trong bìa.
const fonts = fs.readFileSync(path.join(here, 'generated/fonts.css'), 'utf8').trim();

const engine = fs.readFileSync(path.join(here, 'engine.css'), 'utf8');
const out = `/* Sinh bởi scripts/opening/build-css.mjs — không sửa tay. Mọi selector bắt đầu bằng .cdo (kiểm tra bên dưới). */\n${fonts}\n${engine}\n${tw}`;

// Kiểm tra phạm vi: không selector nào ngoài .cdo*, html.cdo-lock, và :root/:host của biến --cdo-spacing.
const bad = [];
const splitTop = (s) => {
  const out = [];
  let d = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === '(') d++;
    if (ch === ')') d--;
    if (ch === ',' && d === 0) {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  return [...out, cur];
};
const stripped = out.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@font-face\{[^}]*\}/g, '').replace(/@property[^{]*\{[^}]*\}/g, '').replace(/@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
for (const m of stripped.matchAll(/(^|[{}])\s*([^{}@;]+)\{/g)) {
  for (const sel of splitTop(m[2])) {
    const s = sel.trim();
    if (!s || /^\d+%$|^(from|to)$/.test(s) || /^\d+%(\s*,\s*\d+%)*$/.test(s)) continue;
    if (/^(\.cdo|:where\(\.cdo-root\)|html\.cdo-lock)/.test(s) || s === ':root' || s === ':host') continue;
    bad.push(s);
  }
}
const kf = [...out.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]).filter((n) => !n.startsWith('cdo-'));
if (bad.length || kf.length) {
  console.error('VI PHẠM PHẠM VI CSS:', { selectors: [...new Set(bad)], keyframes: kf });
  process.exit(1);
}
fs.writeFileSync(path.join(fe, 'public/templates/styles/opening.css'), out);
console.log('opening.css', out.length, 'bytes;', classes.length, 'lớp Tailwind; kiểm tra phạm vi .cdo: OK');

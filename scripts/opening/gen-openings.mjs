// Sinh cấu hình màn bìa + sao chép tài nguyên cho các mẫu đã ghép (Giai đoạn 4). Thay gen-pilots.mjs (giữ lại để đối chiếu; 3 pilot sinh ra giống hệt).
// Đầu vào : scripts/opening/source/mapping.json      (build-mapping.mjs; chỉ mẫu status=OK, hoặc khoá liệt kê trong ENABLE_REVIEW để thử nghiệm)
//           scripts/opening/source/chungdoi-all.json (cấu hình `Cc` trích TĨNH bằng extract-configs.cjs, không thực thi mã tải về)
//           $CHUNGDOI_RECOVERY (mặc định D:/chungdoi-recovery)/shared/{assets-index.json,css,images,fonts}  (kho đã crawl, không tải lại)
// Đầu ra  : frontend/app/templates/opening/{configs/<Key>.ts,Registry.ts}, public/templates/opening/{img,fonts}/*,
//           scripts/opening/generated/{classes.json,fonts.css,summary.json}
// Chạy    : node scripts/opening/gen-openings.mjs && node scripts/opening/build-css.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const SHARED = path.join(REC, 'shared');
const J = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const all = J(path.join(here, 'source/chungdoi-all.json')).result;
const pilots = J(path.join(here, 'source/pilots.json'));
const mapping = J(path.join(here, 'source/mapping.json'));
const idx = J(path.join(SHARED, 'assets-index.json'));
const extra = new Set((process.env.ENABLE_REVIEW || '').split(',').filter(Boolean));
const byPath = new Map();
for (const [url, f] of Object.entries(idx.files)) {
  const p = new URL(url).pathname;
  byPath.set(p, f);
  byPath.set(decodeURIComponent(p), f);
}

const outCfg = path.join(root, 'frontend/app/templates/opening/configs');
const outImg = path.join(root, 'frontend/public/templates/opening/img');
const outFont = path.join(root, 'frontend/public/templates/opening/fonts');
for (const d of [outCfg, outImg, outFont, path.join(here, 'generated')]) fs.mkdirSync(d, { recursive: true });

const classes = new Set();
const pre = (s) => {
  if (!s) return s;
  const out = s.split(/\s+/).filter(Boolean).map((t) => 'cdo:' + t);
  out.forEach((t) => classes.add(t));
  return out.join(' ');
};
const copied = new Map();
function asset(urlPath) {
  if (copied.has(urlPath)) return copied.get(urlPath);
  const f = byPath.get(urlPath);
  if (!f) throw new Error('Không có trong kho crawl: ' + urlPath);
  const buf = fs.readFileSync(path.join(SHARED, f.file));
  const name = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12) + path.extname(urlPath);
  fs.writeFileSync(path.join(outImg, name), buf);
  const url = '/templates/opening/img/' + name;
  copied.set(urlPath, url);
  return url;
}
// Ảnh nền nằm trong chuỗi CSS (theme.background / cardBg): chép sang thư mục cục bộ và đổi url().
const localizeUrls = (s) => (typeof s === 'string' ? s.replace(/url\((['"]?)(\/images\/[^)'"]+)\1\)/g, (_, q, p) => 'url("' + asset(p) + '")') : s);
// Nền bìa trong suốt một phần: trên ChungDoi nó nằm trên trang trắng, ở KetDuyen nó phủ lên chính thiệp (lộ nội dung phía sau) => thêm nền trắng bên dưới.
// Chỉ xét lớp cuối của danh sách nền: lớp cuối là màu đặc thì giữ nguyên; màu trong suốt một phần thì bọc thành gradient một màu; lớp cuối là ảnh/gradient thì thêm màu nền trắng.
const topSplit = (s) => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += ch; } out.push(cur.trim()); return out; };
const isColor = (l) => /^(#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)|[a-z]+)$/i.test(l) && !/gradient|url/.test(l);
const alphaOf = (l) => { const m = /^rgba?\(([^)]*)\)$/i.exec(l); if (m) { const p = m[1].split(/[,/]/).map((x) => x.trim()); return p.length > 3 ? parseFloat(p[3]) : 1; } if (/^#[0-9a-f]{8}$/i.test(l)) return parseInt(l.slice(7, 9), 16) / 255; return /^transparent$/i.test(l) ? 0 : 1; };
function withBase(bg) {
  const layers = topSplit(bg);
  const last = layers[layers.length - 1];
  if (isColor(last)) {
    if (alphaOf(last) >= 1) return { background: bg };
    layers[layers.length - 1] = 'linear-gradient(' + last + ', ' + last + ')';
    return { background: layers.join(', '), baseColor: '#ffffff' };
  }
  return { background: bg, baseColor: '#ffffff' };
}
const clean = (o) => JSON.parse(JSON.stringify(o, (_, v) => (v === undefined || v === false || v === null ? undefined : v)));
const stripIndic = (s) => s.replace(/,\s*ChungDoiIndic/g, '');
const particle = { hearts: 'heart', petals: 'petal', leaves: 'leaf', happiness: 'happiness', sparkles: 'sparkle', confetti: 'confetti', flowers: 'flower' };
const DEF_ACCENT = '"Lora", "Times New Roman", serif';
const DEF_AMP = '"Baskerville", "Times New Roman", serif';
// Tên mẫu cho trang demo khi không có dữ liệu thiệp (data = null). Không ảnh hưởng thiệp thật. 3 pilot giữ nguyên mẫu đã dùng ở Giai đoạn 3.
const NAMES = [['Minh Quân', 'Thu Hà'], ['Quốc Bảo', 'Khánh Vy'], ['Đăng Khoa', 'Mỹ Duyên'], ['Gia Huy', 'Bảo Ngọc'], ['Hoàng Nam', 'Thảo Vy'], ['Anh Tuấn', 'Ngọc Lan']];

const rows = mapping.filter((r) => r.status === 'OK' || extra.has(r.key));
const keys = [];
const fams = new Set();
const summary = [];
// Mẫu bật sau (xác minh muộn) lấy tên mẫu ở cuối dãy, để cấu hình đã sinh của các mẫu khác không đổi.
const LATE = ['DoubleDragonRed'];
const early = rows.filter((r) => !LATE.includes(r.key));
rows.forEach((row) => {
  const i = LATE.includes(row.key) ? early.length + LATE.indexOf(row.key) : early.indexOf(row);
  const key = row.key;
  const cfgSrc = all[row.id].cfg;
  const p = pilots[key];
  const t = cfgSrc.theme;
  const d = cfgSrc.decorations;
  const f = cfgSrc.fonts;
  const seal = d.sealImage ? { kind: 'image', src: asset(d.sealImage), className: pre(d.sealImageClassName ?? 'w-9 h-9 object-contain') } : d.sealType === 'heart' ? { kind: 'heart' } : { kind: 'mask' };
  const images = d.cardImages.map((c) =>
    clean({ src: asset(c.src), className: pre(c.className), innerClassName: pre(c.innerClassName), above: c.above, fly: c.flyOnOpen, sway: c.sway, float: c.float, floatDelay: c.floatDelay }),
  );
  const fonts = { couple: stripIndic(f.couple), accent: stripIndic(f.accent ?? DEF_ACCENT), ampersand: stripIndic(f.ampersand ?? DEF_AMP) };
  for (const s of Object.values(fonts)) for (const m of s.matchAll(/"([^"]+)"/g)) fams.add(m[1]);
  const [g, b] = NAMES[i % NAMES.length];
  const sample = p ? p.sample : { groom: g, bride: b, date: `2027-0${1 + (i % 9)}-${String(10 + (i % 18)).padStart(2, '0')}` };
  const cfg = clean({
    v: 1,
    id: row.id,
    theme: {
      ...withBase(localizeUrls(t.background)),
      glass: t.backgroundGlassBlur ? { blur: t.backgroundGlassBlur, tint: t.backgroundGlassTint } : undefined,
      cardBg: localizeUrls(t.cardBg),
      cardBlend: t.cardBgBlendMode,
      cardBackdrop: t.cardBackdropFilter,
      textPrimary: t.textPrimary,
      textSecondary: t.textSecondary,
      accent: t.accent,
      dividerColor: t.dividerColor,
      buttonBg: t.buttonBg,
      buttonText: t.buttonText,
      contentMaxWidth: pre(t.contentMaxWidthClassName),
      inviteMessageClass: pre(t.inviteMessageClassName),
      nameFill: t.coupleNamesFill ? { fill: t.coupleNamesFill, stroke: t.coupleNamesStroke, strokeWidth: t.coupleNamesStrokeWidth } : undefined,
      nameAutoFit: t.coupleNamesAutoFit,
    },
    fonts,
    particles: { type: particle[t.particleType], colors: t.particleColors },
    seal,
    images,
    sample,
  });
  fs.writeFileSync(
    path.join(outCfg, key + '.ts'),
    `// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "${row.id}" (mapping ${row.map}). Không sửa tay.\nimport type { OpeningConfig } from '../types';\nconst config: OpeningConfig = ${JSON.stringify(cfg, null, 2)};\nexport default config;\n`,
  );
  keys.push(key);
  summary.push({ key, id: row.id, map: row.map, images: images.length, fly: images.filter((x) => x.fly).length, sway: images.filter((x) => x.sway).length, float: images.filter((x) => x.float).length, autoFit: !!t.coupleNamesAutoFit, seal: seal.kind, particle: cfg.particles.type });
});

// Phông: sao chép đúng các @font-face của họ phông có trong bìa từ CSS ChungDoi đã crawl (giữ nguyên weight/style/unicode-range), sinh generated/fonts.css.
const cssDir = path.join(SHARED, 'css');
const faces = [];
for (const c of fs.readdirSync(cssDir)) faces.push(...[...fs.readFileSync(path.join(cssDir, c), 'utf8').matchAll(/@font-face\{[^}]*\}/g)].map((m) => m[0]));
const fontCss = [];
const noFont = new Set(fams);
const fontFiles = new Set();
const subsetsMissing = [];
for (const fam of [...fams].sort()) {
  const mine = faces.filter((x) => {
    const m = /font-family:\s*["']?([^;"'}]+?)["']?\s*[;}]/.exec(x);
    return m && m[1].trim() === fam;
  });
  for (const x of mine) {
    const u = /url\(["']?([^)"']+)["']?\)\s*format\(["']?(\w+)/.exec(x);
    if (!u) continue;
    const f = byPath.get(decodeURIComponent(u[1]));
    if (!f) {
      subsetsMissing.push(fam + ' <- ' + u[1] + ' (' + (/unicode-range:([^;}]+)/.exec(x)?.[1] ?? '').slice(0, 60) + ')');
      continue;
    }
    const name = path.basename(decodeURIComponent(u[1]));
    fs.copyFileSync(path.join(SHARED, f.file), path.join(outFont, name));
    fontFiles.add(name);
    const rest = x.replace(/^@font-face\{/, '').replace(/\}$/, '').split(';').filter((s) => s && !/^\s*(src|font-family)\s*:/i.test(s)).join(';');
    fontCss.push(`@font-face{font-family:"${fam}";src:url(/templates/opening/fonts/${name}) format("${u[2]}");${rest}}`);
    noFont.delete(fam);
  }
}
fs.writeFileSync(path.join(here, 'generated/fonts.css'), fontCss.join('\n') + '\n');

fs.writeFileSync(
  path.join(root, 'frontend/app/templates/opening/Registry.ts'),
  `// Sinh tự động bởi scripts/opening/gen-openings.mjs. Mẫu nào KHÔNG có ở đây thì không có màn bìa mở thiệp.\nimport type { OpeningModule } from './types';\nexport const openings: Record<string, () => Promise<OpeningModule>> = {\n${keys.map((k) => `  ${k}: () => import('./configs/${k}'),`).join('\n')}\n};\nexport const hasOpening = (key: string) => Object.prototype.hasOwnProperty.call(openings, key);\n`,
);
fs.writeFileSync(path.join(here, 'generated/classes.json'), JSON.stringify([...classes].sort(), null, 1));
fs.writeFileSync(path.join(here, 'generated/summary.json'), JSON.stringify({ enabled: keys.length, fontFamilies: [...fams].sort(), fontsWithoutFile: [...noFont].sort(), fontFiles: [...fontFiles].sort(), fontSubsetsMissing: subsetsMissing, images: [...copied.keys()].length, rows: summary }, null, 1));
console.log('cấu hình:', keys.length, '| ảnh:', copied.size, '| phông (file):', fontFiles.size, '| lớp Tailwind:', classes.size);
console.log('subset phông không có trong kho crawl (bỏ qua, ký tự đó dùng phông dự phòng):', subsetsMissing.join(' ; ') || '(không)');
console.log('họ phông không có file trong CSS crawl (dùng phông hệ thống như bản gốc):', [...noFont].sort().join(', ') || '(không)');

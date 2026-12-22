// Sinh cấu hình màn bìa + sao chép tài nguyên cho các mẫu thử nghiệm (Giai đoạn 3: chỉ 3 pilot).
// Đầu vào : scripts/opening/source/pilots.json (cấu hình `Cc` của ChungDoi đã trích xuất tĩnh bằng extract-configs.cjs, KHÔNG thực thi mã)
//           $CHUNGDOI_RECOVERY (mặc định D:/chungdoi-recovery)/shared/{assets-index.json,images,fonts}  (kho đã crawl, không tải lại gì)
// Đầu ra  : frontend/app/templates/opening/configs/<Key>.ts, Registry.ts, public/templates/opening/{img,fonts}/*, scripts/opening/generated/classes.json
// Chạy    : node scripts/opening/gen-pilots.mjs && node scripts/opening/build-css.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const REC = process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery';
const SHARED = path.join(REC, 'shared');
const src = JSON.parse(fs.readFileSync(path.join(here, 'source/pilots.json'), 'utf8'));
const idx = JSON.parse(fs.readFileSync(path.join(SHARED, 'assets-index.json'), 'utf8'));
const byPath = new Map();
for (const [url, f] of Object.entries(idx.files)) byPath.set(new URL(url).pathname, f);

const outCfg = path.join(root, 'frontend/app/templates/opening/configs');
const outImg = path.join(root, 'frontend/public/templates/opening/img');
const outFont = path.join(root, 'frontend/public/templates/opening/fonts');
for (const d of [outCfg, outImg, outFont, path.join(here, 'generated')]) fs.mkdirSync(d, { recursive: true });

const classes = new Set();
// Mỗi token Tailwind thành `cdo:<token>` (tiền tố v4 phải đứng đầu, trước các variant như md:).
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
const clean = (o) => JSON.parse(JSON.stringify(o, (_, v) => (v === undefined || v === false || v === null ? undefined : v)));
const stripIndic = (s) => s.replace(/,\s*ChungDoiIndic/g, '');
const particle = { hearts: 'heart', petals: 'petal', leaves: 'leaf', happiness: 'happiness', sparkles: 'sparkle', confetti: 'confetti', flowers: 'flower' };
const DEF_ACCENT = '"Lora", "Times New Roman", serif';
const DEF_AMP = '"Baskerville", "Times New Roman", serif';

const keys = [];
pre('w-full h-auto'); // lớp mặc định của Whip
for (const [key, p] of Object.entries(src)) {
  const t = p.cfg.theme;
  const d = p.cfg.decorations;
  const f = p.cfg.fonts;
  const seal = d.sealImage
    ? { kind: 'image', src: asset(d.sealImage), className: pre(d.sealImageClassName ?? 'w-9 h-9 object-contain') }
    : d.sealType === 'heart'
      ? { kind: 'heart' }
      : { kind: 'mask' };
  const images = d.cardImages.map((c) => {
    if (c.float) throw new Error(key + ': ảnh `float` (envelope-float) chưa được hỗ trợ ở pilot');
    return clean({
      src: asset(c.src),
      className: pre(c.className),
      innerClassName: pre(c.innerClassName),
      above: c.above,
      fly: c.flyOnOpen,
      sway: c.sway,
    });
  });
  if (t.coupleNamesAutoFit) throw new Error(key + ': coupleNamesAutoFit chưa được hỗ trợ ở pilot');
  const cfg = clean({
    v: 1,
    id: p.id,
    theme: {
      background: t.background,
      glass: t.backgroundGlassBlur ? { blur: t.backgroundGlassBlur, tint: t.backgroundGlassTint } : undefined,
      cardBg: t.cardBg,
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
    fonts: { couple: stripIndic(f.couple), accent: stripIndic(f.accent ?? DEF_ACCENT), ampersand: stripIndic(f.ampersand ?? DEF_AMP) },
    particles: { type: particle[t.particleType], colors: t.particleColors },
    seal,
    images,
    sample: p.sample,
  });
  const body = JSON.stringify(cfg, null, 2);
  fs.writeFileSync(
    path.join(outCfg, key + '.ts'),
    `// Sinh tự động bởi scripts/opening/gen-pilots.mjs từ cấu hình ChungDoi "${p.id}" (module ${p.mod}). Không sửa tay.\nimport type { OpeningConfig } from '../types';\nconst config: OpeningConfig = ${body};\nexport default config;\n`,
  );
  keys.push(key);
}

// Phông: sao chép nguyên file đã crawl (ttf/woff2) với tên dễ đọc; khai báo @font-face ở build-css.mjs.
const FONTS = ['8b1325e5_Lora-Regular.ttf', '93d49db4_Carattere-Regular.ttf', '9d237d7e_EBGaramond-Variable.ttf', 'a33c541b_MsMadiAmpersand-Regular.woff2', '6d6666f9_ViaodaLibre-Regular.ttf', '050f7826_playfair-display-latin.5d91eb5d.woff2', 'e1dac506_playfair-display-latin-ext.56285678.woff2', '5acccf50_playfair-display-vietnamese.8fa67d5f.woff2'];
for (const n of FONTS) fs.copyFileSync(path.join(SHARED, 'fonts', n), path.join(outFont, n.replace(/^[0-9a-f]{8}_/, '')));

fs.writeFileSync(path.join(root, 'frontend/app/templates/opening/Registry.ts'), `// Sinh tự động bởi scripts/opening/gen-pilots.mjs. Mẫu nào KHÔNG có ở đây thì không có màn bìa mở thiệp.\nimport type { OpeningModule } from './types';\nexport const openings: Record<string, () => Promise<OpeningModule>> = {\n${keys.map((k) => `  ${k}: () => import('./configs/${k}'),`).join('\n')}\n};\nexport const hasOpening = (key: string) => Object.prototype.hasOwnProperty.call(openings, key);\n`);
fs.writeFileSync(path.join(here, 'generated/classes.json'), JSON.stringify([...classes].sort(), null, 1));
console.log('configs:', keys.join(', '), '| ảnh:', copied.size, '| lớp Tailwind:', classes.size);

import { cardOccasions, galleryPhotos, joinWords, products, retentionMonths, retentionNote, templatesPath } from '@/app/_lib/products';
import { contactPhone, pageMeta, phoneText } from '@/app/_lib/seo';
import { type Prices, defaultPrices } from '@/app/_lib/prices';
import { buyPath, formatVND } from '@/app/account/packs';
import { ProductIcon } from '@/app/_components/shared';
import UI from '@/app/_components/shared.module.css';
import { loadPrices } from '@/app/_lib/loadPrices';
import styles from './page.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
export async function generateMetadata(): Promise<Metadata> {
  const { packs } = await loadPrices();
  return pageMeta('/pricing', 'Bảng Giá Thiệp Cưới Online', `Tạo & Xem Thử Thiệp Miễn Phí, Chỉ Trả Khi Đăng Thiệp. Gói Từ ${formatVND(Math.min(...packs.map((pack) => pack.amount)))}đ, Không Hết Hạn, Dùng Chung Cho Thiệp Cưới, Sinh Nhật & Thiệp Chúc Mừng`);
}
type Plan = { key: string; name: string; tagline: string; price: string; unit?: string; badge?: string; featured?: boolean; CTA: string; href: string; limits: [string, string][]; features: { label: string; added?: boolean }[] };
const taglines: Record<string, string> = {
  pack6: `Đủ Đăng 1 Thiệp ${joinWords(cardOccasions, 'Hoặc')}`,
  pack10: 'Đủ Đăng 1 Thiệp Cưới Hoặc 1 Thiệp Sinh Nhật',
  pack20: 'Đủ Đăng 2 Thiệp, Ví Dụ Thiệp Nhà Trai & Nhà Gái',
  pack50: 'Tiết Kiệm Hơn Cho Nhiều Thiệp & Nhiều Dịp',
};
function taglineOf(key: string, credits: number, guestsCost: number, singleCost: number) {
  const usual = defaultPrices.packs.find((pack) => pack.key === key)?.credits === credits && guestsCost === defaultPrices.costs.wedding && singleCost === defaultPrices.costs.christmas;
  if (usual) return taglines[key];
  const guests = Math.floor(credits / guestsCost);
  if (guests) return `Đủ Đăng ${guests} Thiệp Cưới Hoặc Thiệp Sinh Nhật`;
  const single = Math.floor(credits / singleCost);
  return single ? `Đủ Đăng ${single} Thiệp ${joinWords(cardOccasions, 'Hoặc')}` : 'Mua Thêm V Để Cộng Dồn';
}
const publishFeatures = [
  { label: 'Đăng Thiệp Công Khai, Không Watermark', added: true },
  { label: 'Đường Dẫn & Mã QR Để Chia Sẻ', added: true },
  { label: 'V Không Hết Hạn', added: true },
];
function plansOf({ costs, packs }: Prices): Plan[] {
  const guestsCost = Math.max(...products.filter((p) => p.audience === 'guests').map((p) => costs[p.key]));
  const singleCost = Math.max(...products.filter((p) => p.audience === 'single').map((p) => costs[p.key]));
  const highestRate = Math.max(...packs.map((pack) => pack.amount / pack.credits));
  return [
  {
    key: 'trial',
    name: 'Dùng Thử',
    tagline: 'Tạo & Chỉnh Thiệp Thoải Mái Trước Khi Quyết Định',
    price: '0',
    CTA: 'Tạo Thiệp Miễn Phí',
    href: '/createInvitation',
    limits: [
      ['V', '0'],
      ['Thiệp Đăng Công Khai', 'Chưa Có'],
      ['Xem Trước', 'Có Watermark'],
    ],
    features: [{ label: 'Tất Cả Mẫu Thiệp Mọi Dịp' }, { label: 'Chỉnh Toàn Bộ Nội Dung Trên Thiệp' }, { label: `Album ${galleryPhotos} Ảnh & Nhạc Nền Riêng` }, { label: 'Xem Trước Trên Điện Thoại & Máy Tính' }],
  },
  ...packs.map((pack): Plan => {
    const saving = Math.round((1 - pack.amount / pack.credits / highestRate) * 100);
    return {
      key: pack.key,
      name: `${pack.credits} V`,
      tagline: taglineOf(pack.key, pack.credits, guestsCost, singleCost),
      price: formatVND(pack.amount),
      badge: saving >= 10 ? `Tiết Kiệm ${saving}%` : undefined,
      featured: saving >= 10,
      CTA: `Mua ${pack.credits} V`,
      href: buyPath(pack.key),
      limits: [
        ['V', String(pack.credits)],
        ['Thiệp Cưới / Sinh Nhật', `${Math.floor(pack.credits / guestsCost)} Thiệp`],
        ['Thiệp Gửi Riêng 1 Người', `${Math.floor(pack.credits / singleCost)} Thiệp`],
        ['Hiệu Lực Mỗi Thiệp Đăng', `${retentionMonths} Tháng`],
      ],
      features: [{ label: 'Mọi Tính Năng Của Bản Dùng Thử' }, ...publishFeatures],
    };
  }),
  {
    key: 'custom',
    name: 'Thiết Kế Riêng',
    tagline: 'Mẫu Thiệp Độc Quyền Theo Màu Sắc, Phong Cách & Câu Chuyện Của Bạn',
    price: 'Báo Giá',
    unit: 'Theo Yêu Cầu',
    CTA: `Gọi ${phoneText}`,
    href: `tel:${contactPhone}`,
    limits: [
      ['Mẫu Thiệp', 'Thiết Kế Riêng'],
      ['Điện Thoại & Zalo', phoneText],
      ['Báo Giá', 'Miễn Phí'],
    ],
    features: [{ label: 'Mọi Tính Năng Của Gói Đăng Thiệp' }, { label: 'Mẫu Thiệp Chỉ Dành Riêng Cho Bạn', added: true }, { label: 'Chỉnh Sửa Theo Góp Ý Đến Khi Ưng Ý', added: true }],
  },
  ];
}
function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
function Plus() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
export default async function PricingPage() {
  const prices = await loadPrices();
  const plans = plansOf(prices);
  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Bảng Giá
        </p>
        <h1 className={styles.title}>
          Tạo Miễn Phí, Chỉ Trả Khi <em>Đăng Thiệp</em>
        </h1>
        <p className={styles.lead}>V Chỉ Trừ Một Lần Khi Đăng Thiệp Lần Đầu. Một Ví V Dùng Chung Cho Mọi Loại Thiệp, Mua Rồi Dùng Mãi, Không Hết Hạn. {retentionNote}</p>
      </div>
      <div className={styles.grid}>
        {plans.map((plan) => (
          <section key={plan.key} className={`${styles.card} ${plan.featured ? styles.featured : ''}`}>
            <div className={styles.cardTop}>
              <h2 className={styles.planName}>{plan.name}</h2>
              {plan.badge && <span className={styles.badgeStrong}>{plan.badge}</span>}
            </div>
            <p className={styles.tagline}>{plan.tagline}</p>
            <p className={styles.price}>
              <b>{plan.price}</b>
              <span>{plan.unit ?? 'VNĐ'}</span>
            </p>
            <a href={plan.href} className={`${UI.btn} ${styles.CTA} ${plan.key === 'trial' ? styles.CTAOutline : plan.featured ? styles.CTARose : UI.primary}`}>
              {plan.CTA}
            </a>
            <div className={styles.divider} />
            <dl className={styles.limits}>
              {plan.limits.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className={styles.sectionHead}>Bạn Nhận Được</h3>
            <ul className={styles.features}>
              {plan.features.map((f) => (
                <li key={f.label} className={f.added ? styles.added : ''}>
                  <span className={f.added ? styles.plus : styles.check}>{f.added ? <Plus /> : <Check />}</span>
                  {f.label}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className={styles.costs}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          V Cho Từng Loại Thiệp
        </p>
        <h2 className={styles.costTitle}>
          Mỗi Dịp, <em>Một Mức V</em>
        </h2>
        <ul className={styles.costList}>
          {products.map((product) => (
            <li key={product.key}>
              <span className={styles.costIcon}>
                <ProductIcon product={product.key} size={22} />
              </span>
              <span className={styles.costName}>
                <Link href={templatesPath(product.key)}>{product.name}</Link>
                <small>{product.forWhom}</small>
              </span>
              <b className={styles.costValue}>{prices.costs[product.key]} V</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
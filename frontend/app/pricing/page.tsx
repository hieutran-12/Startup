import { cardOccasions, galleryPhotos, joinWords, productByKey, products, retentionText, templatesPath } from '@/app/_lib/products';
import { contactPhone, pageMeta, phoneText } from '@/app/_lib/seo';
import { type Prices, packFor } from '@/app/_lib/prices';
import { bonusOf, buyPath, formatVND, creditText } from '@/app/account/packs';
import { MotionRoot, Reveal, RevealFallback } from '@/app/_components/Motion';
import { ProductIcon } from '@/app/_components/shared';
import UI from '@/app/_components/shared.module.css';
import { loadPrices } from '@/app/_lib/loadPrices';
import styles from './page.module.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
export async function generateMetadata(): Promise<Metadata> {
  const { packs } = await loadPrices();
  return pageMeta('/pricing', 'Bảng Giá Thiệp Cưới Online', `Tạo & Xem Thử Thiệp Miễn Phí, Chỉ Trả Khi Đăng Thiệp. Gói Từ ${formatVND(Math.min(...packs.map((pack) => pack.amount)))}đ, Không Hết Hạn, Dùng Chung Cho Thiệp Cưới, Sinh Nhật & Thiệp Chúc Mừng`);
}
type Plan = { key: string; name: string; tagline: string; price: string; unit?: string; badge?: string; featured?: boolean; CTA: string; href: string; limits: [string, string][]; features: { label: string; added?: boolean }[] };
function taglineOf(credits: number, costs: Prices['costs'], singleCost: number) {
  const weddings = Math.floor(credits / costs.wedding);
  const spare = Math.floor((credits - weddings * costs.wedding) / costs.birthday);
  if (weddings === 1 && spare) return `Đủ Đăng 1 Thiệp Cưới & Thêm ${spare} Thiệp Mời Sinh Nhật`;
  if (weddings) return `Đủ Đăng ${weddings} Thiệp Cưới, Gửi Bao Nhiêu Khách Cũng Được`;
  const birthdays = Math.floor(credits / costs.birthday);
  if (birthdays) return `Đủ Đăng ${birthdays} Thiệp Mời Sinh Nhật`;
  const single = Math.floor(credits / singleCost);
  return single ? `Đủ Đăng ${single} Thiệp ${joinWords(cardOccasions, 'Hoặc')}` : 'Nạp Thêm Để Cộng Dồn';
}
const eagerPlans = 3;
function PlanCard({ index, className, children }: { index: number; className: string; children: ReactNode }) {
  if (index >= eagerPlans) return <Reveal as="section" className={className}>{children}</Reveal>;
  return <section className={`${className} ${styles.enter}`} style={{ animationDelay: `${0.12 + index * 0.08}s` }}>{children}</section>;
}
const publishFeatures = [
  { label: 'Đăng Thiệp Công Khai, Không Watermark', added: true },
  { label: 'Đường Dẫn & Mã QR Để Chia Sẻ', added: true },
  { label: 'Số Dư Không Hết Hạn', added: true },
];
function plansOf({ costs, packs }: Prices): Plan[] {
  const singleCost = Math.max(...products.filter((p) => p.audience === 'single').map((p) => costs[p.key]));
  const featuredKey = packFor(packs, costs.wedding).key;
  return [
    {
      key: 'trial',
      name: 'Dùng Thử',
      tagline: 'Tạo & Chỉnh Thiệp Thoải Mái Trước Khi Quyết Định',
      price: '0',
      CTA: 'Tạo Thiệp Miễn Phí',
      href: '/createInvitation',
      limits: [
        ['Thiệp Đăng Công Khai', 'Chưa Có'],
        ['Xem Trước', 'Có Watermark'],
      ],
      features: [{ label: 'Tất Cả Mẫu Thiệp Mọi Dịp' }, { label: 'Chỉnh Toàn Bộ Nội Dung Trên Thiệp' }, { label: `Album ${galleryPhotos} Ảnh & Nhạc Nền Riêng` }, { label: 'Xem Trước Trên Điện Thoại & Máy Tính' }],
    },
    ...packs.map((pack): Plan => {
      const bonus = bonusOf(pack);
      return {
        key: pack.key,
        name: `Gói ${formatVND(pack.amount)}đ`,
        tagline: taglineOf(pack.credits, costs, singleCost),
        price: formatVND(pack.amount),
        badge: bonus > 0 ? `Tặng ${creditText(bonus)}` : undefined,
        featured: pack.key === featuredKey,
        CTA: `Nạp ${formatVND(pack.amount)}đ`,
        href: buyPath(pack.key),
        limits: [
          ['Số Dư Nhận Được', creditText(pack.credits)],
          ['Thiệp Cưới', `${Math.floor(pack.credits / costs.wedding)} Thiệp`],
          ['Thiệp Mời Sinh Nhật', `${Math.floor(pack.credits / costs.birthday)} Thiệp`],
          ['Thiệp Gửi Riêng 1 Người', `${Math.floor(pack.credits / singleCost)} Thiệp`],
          ['Hiệu Lực Thiệp Cưới', `${productByKey.wedding.retentionMonths} Tháng Sau Ngày Cưới`],
          ['Hiệu Lực Thiệp Khác', `${productByKey.birthday.retentionMonths} Tháng`],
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
    <MotionRoot>
      <RevealFallback />
      <div className={styles.page}>
        <div className={styles.head}>
          <p className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            Bảng Giá
          </p>
          <h1 className={styles.title}>
            Tạo Miễn Phí, Chỉ Trả Khi <em>Đăng Thiệp</em>
          </h1>
          <p className={styles.lead}>Mỗi Thiệp Chỉ Trả Một Lần. Số Dư Dùng Chung Cho Mọi Loại Thiệp & Không Hết Hạn. Thiệp Có Hiệu Lực {retentionText}</p>
        </div>
        <div className={styles.grid}>
          {plans.map((plan, i) => (
            <PlanCard key={plan.key} index={i} className={`${styles.card} ${plan.featured ? styles.featured : ''}`}>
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
            </PlanCard>
          ))}
        </div>
        <section className={styles.costs}>
          <Reveal as="p" className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            Giá Từng Loại Thiệp
          </Reveal>
          <Reveal as="h2" className={styles.costTitle}>
            Mỗi Dịp, <em>Một Mức Giá</em>
          </Reveal>
          <ul className={styles.costList}>
            {products.flatMap((product) => [
              <Reveal key={product.key} as="li">
                <span className={styles.costIcon}>
                  <ProductIcon product={product.key} size={22} />
                </span>
                <span className={styles.costName}>
                  <Link href={templatesPath(product.key)}>{product.name}</Link>
                  <small>{product.forWhom}</small>
                </span>
                <b className={styles.costValue}>{creditText(prices.costs[product.key])}</b>
              </Reveal>,
              ...(product.key === 'wedding' && prices.secondWedding < prices.costs.wedding
                ? [
                    <Reveal key="second" as="li">
                      <span className={styles.costIcon}>
                        <ProductIcon product={product.key} size={22} />
                      </span>
                      <span className={styles.costName}>
                        Thiệp Cưới Thứ Hai
                        <small>Cùng Cặp Đôi, Khi Hai Nhà Đãi Hai Nơi Hoặc Muốn Mời Riêng</small>
                      </span>
                      <b className={styles.costValue}>{creditText(prices.secondWedding)}</b>
                    </Reveal>,
                  ]
                : []),
            ])}
          </ul>
        </section>
      </div>
    </MotionRoot>
  );
}
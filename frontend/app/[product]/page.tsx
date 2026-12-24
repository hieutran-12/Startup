import { type ProductKey, createPath, productByKey, products, retentionMonths } from '@/app/_lib/products';
import { templatesOf, withFeatured } from '@/app/templates/catalog';
import { TemplateGallery, Thumb } from '@/app/templates/gallery';
import { loadFeatured } from '@/app/templates/featured';
import UI from '@/app/_components/shared.module.css';
import { loadPrices } from '@/app/_lib/loadPrices';
import { formatVND } from '@/app/account/packs';
import { packFor } from '@/app/_lib/prices';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
type Props = { params: Promise<{ product: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return products.filter((p) => p.key !== 'wedding').map((p) => ({ product: p.key }));
}
function productOf(key: string) {
  const product = productByKey[key as ProductKey];
  if (!product || product.key === 'wedding') notFound();
  return product;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = productOf((await params).product);
  const title = `${product.title} Online`;
  return { title, description: product.lead, alternates: { canonical: product.path }, openGraph: { type: 'website', siteName: 'Vows', locale: 'vi_VN', url: product.path, title, description: product.lead, images: [{ url: product.shareImage, width: 1200, height: 630, alt: title }] } };
}
function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
export default async function ProductPage({ params }: Props) {
  const product = productOf((await params).product);
  const [order, { costs, packs }] = await Promise.all([loadFeatured(), loadPrices()]);
  const entries = withFeatured(templatesOf(product.key), order);
  const cost = costs[product.key];
  const pack = packFor(packs, cost);
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            {product.occasion}
          </p>
          <h1 className={styles.title}>
            {product.title} <em>{product.emphasis}</em>
          </h1>
          <p className={styles.lead}>{product.lead}</p>
          <div className={styles.actions}>
            <Link href={createPath(product.key)} className={`${UI.btn} ${UI.primary}`}>
              Tạo {product.name}
              <Arrow />
            </Link>
            <a href="#templates" className={UI.linkU}>
              Xem {entries.length} Mẫu Thiệp
            </a>
          </div>
          <p className={styles.price}>
            {cost} V Khi Đăng · Gói {pack.credits} V Chỉ {formatVND(pack.amount)} VNĐ · Thiệp Có Hiệu Lực {retentionMonths} Tháng
          </p>
        </div>
        <div className={styles.arches} aria-hidden="true">
          {entries.slice(0, 3).map((entry) => (
            <div key={entry.key} className={styles.arch}>
              <Thumb entry={entry} />
            </div>
          ))}
        </div>
      </section>
      <section id="howItWorks" className={styles.section}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Cách Tạo
        </p>
        <h2 className={styles.heading}>
          Ba Bước <em>Thật Nhẹ Nhàng</em>
        </h2>
        <ol className={styles.steps}>
          {product.steps.map((step, i) => (
            <li key={step.title}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="templates" className={styles.section}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Mẫu Thiệp
        </p>
        <h2 className={styles.heading}>
          {entries.length} Mẫu <em>{product.short}</em>
        </h2>
        <TemplateGallery entries={entries} initial={null} />
      </section>
      <section id="features" className={styles.section}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Trên Tấm Thiệp
        </p>
        <h2 className={styles.heading}>
          Mọi Thứ <em>Bạn Cần</em>
        </h2>
        <ul className={styles.points}>
          {product.points.map((point, i) => (
            <li key={point}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              {point}
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.CTA}>
        <h2 className={styles.CTATitle}>
          Bắt Đầu <em>Ngay Hôm Nay</em>
        </h2>
        <p className={styles.lead}>Tạo & Xem Thử Miễn Phí. Chỉ Dùng {cost} V Khi Bạn Đăng Thiệp</p>
        <Link href={createPath(product.key)} className={`${UI.btn} ${UI.primary}`}>
          Tạo {product.name}
          <Arrow />
        </Link>
      </section>
    </div>
  );
}
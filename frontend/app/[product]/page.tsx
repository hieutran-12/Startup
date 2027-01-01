import { createPath, productFromPath, products } from '@/app/_lib/products';
import { templatesOf, withFeatured } from '@/app/templates/catalog';
import { MotionRoot, Reveal, RevealFallback } from '@/app/_components/Motion';
import { TemplateGallery, Thumb } from '@/app/templates/gallery';
import { loadFeatured } from '@/app/templates/featured';
import UI from '@/app/_components/shared.module.css';
import { loadPrices } from '@/app/_lib/loadPrices';
import { creditText } from '@/app/account/packs';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
type Props = { params: Promise<{ product: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return products.filter((p) => p.key !== 'wedding').map((p) => ({ product: p.path.slice(1) }));
}
function productOf(slug: string) {
  const product = productFromPath(`/${slug}`);
  if (!product) notFound();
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
  const [order, { costs }] = await Promise.all([loadFeatured(), loadPrices()]);
  const entries = withFeatured(templatesOf(product.key), order);
  const cost = costs[product.key];
  return (
    <MotionRoot>
      <RevealFallback />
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
              {creditText(cost)} Khi Đăng · Thiệp Có Hiệu Lực {product.retentionMonths} Tháng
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
          <Reveal as="p" className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            Cách Tạo
          </Reveal>
          <Reveal as="h2" className={styles.heading}>
            Ba Bước <em>Thật Nhẹ Nhàng</em>
          </Reveal>
          <Reveal as="ol" kind="group" className={styles.steps}>
            {product.steps.map((step, i) => (
              <Reveal key={step.title} as="li" kind="item">
                <Reveal as="span" kind="numeral" className={styles.num}>{String(i + 1).padStart(2, '0')}</Reveal>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </Reveal>
        </section>
        <section id="templates" className={styles.section}>
          <Reveal as="p" className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            Mẫu Thiệp
          </Reveal>
          <Reveal as="h2" className={styles.heading}>
            {entries.length} Mẫu <em>{product.short}</em>
          </Reveal>
          <TemplateGallery entries={entries} initial={null} />
        </section>
        <section id="features" className={styles.section}>
          <Reveal as="p" className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            Trên Tấm Thiệp
          </Reveal>
          <Reveal as="h2" className={styles.heading}>
            Mọi Thứ <em>Bạn Cần</em>
          </Reveal>
          <Reveal as="ul" kind="group" className={styles.points}>
            {product.points.map((point, i) => (
              <Reveal key={point} as="li" kind="item">
                <Reveal as="span" kind="numeral" className={styles.num}>{String(i + 1).padStart(2, '0')}</Reveal>
                {point}
              </Reveal>
            ))}
          </Reveal>
        </section>
        <section className={styles.CTA}>
          <Reveal as="h2" className={styles.CTATitle}>
            Bắt Đầu <em>Ngay Hôm Nay</em>
          </Reveal>
          <p className={styles.lead}>Tạo & Xem Thử Miễn Phí. Chỉ Trả {creditText(cost)} Khi Bạn Đăng Thiệp</p>
          <Link href={createPath(product.key)} className={`${UI.btn} ${UI.primary}`}>
            Tạo {product.name}
            <Arrow />
          </Link>
        </section>
      </div>
    </MotionRoot>
  );
}
import { categoryLabels, templateByKey, templatesOf, withFeatured } from './catalog';
import { isProductKey, productByKey, products } from '@/app/_lib/products';
import { pageMeta, templateCount } from '@/app/_lib/seo';
import { ActiveProduct } from '@/app/_components/shared';
import { loadPrices } from '@/app/_lib/loadPrices';
import { Heart, TemplateGallery } from './gallery';
import { loadFeatured } from './featured';
import styles from './page.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = pageMeta('/templates', 'Mẫu Thiệp Cưới Online Đẹp', `Hơn ${templateCount} Mẫu Thiệp Cưới, Thiệp Sinh Nhật, Noel, Tết, 8/3, 20/10, Valentine & 20/11 Online. Xem Trước Miễn Phí Trên Điện Thoại`);
const hrefOf = (product: string, category?: string) => {
  const query = new URLSearchParams();
  if (product !== 'wedding') query.set('product', product);
  if (category) query.set('category', category);
  const text = query.toString();
  return text ? `/templates?${text}` : '/templates';
};
export default async function TemplatesPage({ searchParams }: { searchParams: Promise<{ product?: string; category?: string; template?: string }> }) {
  const { product: productParam, category, template } = await searchParams;
  const [order, { costs }] = await Promise.all([loadFeatured(), loadPrices()]);
  const opened = template && !order.hidden.includes(template) ? templateByKey.get(template) : undefined;
  const product = productByKey[isProductKey(productParam) ? productParam : (opened?.product ?? 'wedding')];
  const entries = withFeatured(templatesOf(product.key), order);
  const looks = Object.entries(categoryLabels).filter(([key]) => entries.some((t) => t.category === key));
  const active = category && looks.some(([key]) => key === category) ? category : '';
  return (
    <div className={styles.page}>
      <ActiveProduct product={product.key} />
      <div className={styles.head}>
        <p className={`${styles.eyebrow} ${styles.headEyebrow}`}>
          <span className={styles.rule} aria-hidden="true" />
          Mẫu Thiệp
          <span className={styles.rule} aria-hidden="true" />
        </p>
        <h1 className={styles.title}>Kho Mẫu {product.name}</h1>
        <p className={styles.lead}>
          {entries.length} Mẫu {product.name} · {product.forWhom} · {costs[product.key]} V Khi Đăng.
        </p>
        <p className={styles.ornament} aria-hidden="true">
          <span />
          <Heart />
          <span />
        </p>
      </div>
      <nav className={styles.filters} aria-label="Chọn Loại Thiệp">
        {products.map((item) => (
          <Link key={item.key} href={hrefOf(item.key)} className={`${styles.chip} ${item.key === product.key ? styles.chipOn : ''}`} aria-current={item.key === product.key ? 'page' : undefined}>
            {item.short}
          </Link>
        ))}
      </nav>
      {looks.length > 1 && (
        <nav className={styles.filters} aria-label="Lọc Theo Phong Cách">
          <Link href={hrefOf(product.key)} className={`${styles.chip} ${active ? '' : styles.chipOutline}`}>
            Tất Cả
          </Link>
          {looks.map(([key, label]) => (
            <Link key={key} href={hrefOf(product.key, key)} className={`${styles.chip} ${active === key ? styles.chipOutline : ''}`}>
              {label}
            </Link>
          ))}
        </nav>
      )}
      <TemplateGallery key={product.key} entries={active ? entries.filter((t) => t.category === active) : entries} initial={opened?.product === product.key ? opened : null} />
    </div>
  );
}
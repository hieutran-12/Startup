import { creditText } from '@/app/account/packs';
import { parseTypes, templateByKey, templatesOf, withFeatured } from './catalog';
import { isProductKey, productByKey, products, templatesPath } from '@/app/_lib/products';
import { pageMeta, templateCount } from '@/app/_lib/seo';
import { ActiveProduct } from '@/app/_components/shared';
import { loadPrices } from '@/app/_lib/loadPrices';
import { TemplateBrowser } from './Browser';
import { ChipRow, Heart } from './gallery';
import { loadFeatured } from './featured';
import styles from './page.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = pageMeta('/templates', 'Mẫu Thiệp Cưới Online Đẹp', `Hơn ${templateCount} Mẫu Thiệp Cưới, Thiệp Sinh Nhật, Noel, Tết, 8/3, 20/10, Valentine & 20/11 Online. Xem Trước Miễn Phí Trên Điện Thoại`);
export default async function TemplatesPage({ searchParams }: { searchParams: Promise<Record<'product' | 'type' | 'category' | 'template' | 'q', string | undefined>> }) {
  const { product: productParam, type, category, template, q = '' } = await searchParams;
  const [order, { costs }] = await Promise.all([loadFeatured(), loadPrices()]);
  const named = template ? templateByKey.get(template) : undefined;
  const opened = named && !order.hidden.includes(named.key) ? named : undefined;
  const product = isProductKey(productParam) ? productByKey[productParam] : productByKey[opened?.product ?? 'wedding'];
  const entries = withFeatured(templatesOf(product.key), order);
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
          {entries.length} Mẫu {product.name} · {product.forWhom} · {creditText(costs[product.key])} Khi Đăng
        </p>
        <p className={styles.ornament} aria-hidden="true">
          <span />
          <Heart />
          <span />
        </p>
      </div>
      <ChipRow label="Chọn Loại Thiệp" active={product.key}>
        {products.map((item) => (
          <Link key={item.key} href={templatesPath(item.key)} className={`${styles.tab} ${item.key === product.key ? styles.tabOn : ''}`} aria-current={item.key === product.key ? 'page' : undefined}>
            {item.short}
          </Link>
        ))}
      </ChipRow>
      <TemplateBrowser key={product.key} entries={entries} initial={opened?.product === product.key ? opened : null} filter={{ query: q.slice(0, 60), types: parseTypes(type ?? category) }} />
    </div>
  );
}
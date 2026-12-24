'use client';
import { ActiveProduct, getErrorMessage, routes, usePrices, useTemplateOrder } from '@/app/_components/shared';
import { demoPath, templateByKey, templatesOf, withFeatured } from '@/app/templates/catalog';
import { type ProductKey, isProductKey, productByKey, products } from '@/app/_lib/products';
import { TemplatePicker } from '@/app/templates/gallery';
import { invitationService } from '@/app/invitation/API';
import styles from '@/app/templates/page.module.css';
import UI from '@/app/_components/shared.module.css';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
export default function CreateInvitationPage() {
  const router = useRouter();
  const order = useTemplateOrder();
  const { costs } = usePrices().value;
  const [productKey, setProductKey] = useState<ProductKey>('wedding');
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = templateByKey.get(params.get('template') ?? '');
    const requested = params.get('product');
    setProductKey(wanted?.product ?? (isProductKey(requested) ? requested : 'wedding'));
    if (!wanted) return;
    setSelected(wanted.key);
    window.requestAnimationFrame(() => document.getElementById(`pick${wanted.key}`)?.scrollIntoView({ block: 'center' }));
  }, []);
  const product = productByKey[productKey];
  const chosen = selected && !order.hidden.includes(selected) ? templateByKey.get(selected) : undefined;
  const chooseProduct = (key: ProductKey) => {
    setProductKey(key);
    setSelected(null);
    setError(null);
  };
  const start = async () => {
    if (!chosen || creating) return;
    setCreating(true);
    setError(null);
    try {
      const { data } = await invitationService.create({ product: productKey, templateKey: chosen.key });
      router.replace(`${routes.invitations}/${data.ID}`);
    } catch (err) {
      setError(getErrorMessage(err));
      setCreating(false);
    }
  };
  return (
    <div className={styles.page}>
      <ActiveProduct product={productKey} />
      <div className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Bước 1 · Chọn Mẫu
        </p>
        <h1 className={styles.title}>Tạo {product.name}</h1>
        <p className={styles.lead}>Chọn Một Mẫu Bạn Thích. Sau Đó Bạn Sửa Trực Tiếp Ngay Trên Thiệp: Chạm Vào Chữ Hoặc Ảnh Để Thay Bằng Thông Tin Của Bạn</p>
      </div>
      <nav className={styles.filters} aria-label="Chọn Loại Thiệp">
        {products.map((item) => (
          <button key={item.key} type="button" className={`${styles.chip} ${item.key === productKey ? styles.chipOn : ''}`} aria-pressed={item.key === productKey} onClick={() => chooseProduct(item.key)}>
            {item.short}
          </button>
        ))}
      </nav>
      <TemplatePicker
        entries={withFeatured(templatesOf(productKey), order)}
        selected={selected}
        onSelect={(key) => {
          setSelected(key);
          setError(null);
        }}
      />
      <div className={styles.pickBar}>
        <div className={styles.pickText}>
          <span className={styles.pickName}>{chosen ? chosen.name : 'Chọn Một Mẫu Để Bắt Đầu'}</span>
          {error ? <span className={styles.pickError}>{error}</span> : <span className={styles.pickNote}>Tạo & Sửa Miễn Phí · Chỉ Trừ {costs[productKey]} V Khi Đăng Thiệp</span>}
        </div>
        <div className={styles.pickActions}>
          {chosen && (
            <a href={demoPath(chosen.key)} target="_blank" rel="noopener noreferrer" className={`${UI.btn} ${UI.sm} ${styles.ghost}`}>
              Xem Thử
            </a>
          )}
          <button type="button" className={`${UI.btn} ${UI.primary} ${UI.sm} ${styles.pickGo}`} disabled={!chosen || creating} aria-busy={creating} onClick={() => void start()}>
            {creating ? 'Đang Tạo...' : 'Sửa Trực Tiếp Trên Mẫu Này'}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
'use client';
import { creditText } from '@/app/account/packs';
import { ActiveProduct, getErrorMessage, routes, usePrices, useTemplateOrder } from '@/app/_components/shared';
import { demoPath, templateByKey, templatesOf, withFeatured } from '@/app/templates/catalog';
import { type ProductKey, isProductKey, productByKey, products } from '@/app/_lib/products';
import { FilterBar, NoMatch, noFilter, useFilter } from '@/app/templates/Filter';
import { ChipRow, TemplatePicker } from '@/app/templates/gallery';
import { MotionRoot } from '@/app/_components/Motion';
import { invitationService } from '@/app/invitation/API';
import styles from '@/app/templates/page.module.css';
import UI from '@/app/_components/shared.module.css';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
function CreateInvitation() {
  const router = useRouter();
  const order = useTemplateOrder();
  const { costs } = usePrices().value;
  const [productKey, setProductKey] = useState<ProductKey>('wedding');
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wantedName = params.get('template');
    const wanted = wantedName ? templateByKey.get(wantedName) : undefined;
    const rawProduct = params.get('product');
    setProductKey(wanted?.product ?? (isProductKey(rawProduct) ? rawProduct : 'wedding'));
    if (!wanted) return;
    setSelected(wanted.key);
    window.requestAnimationFrame(() => document.getElementById(`pick${wanted.key}`)?.scrollIntoView({ block: 'center' }));
  }, []);
  const product = productByKey[productKey];
  const chosen = selected && !order.hidden.includes(selected) ? templateByKey.get(selected) : undefined;
  const entries = useMemo(() => withFeatured(templatesOf(productKey), order), [productKey, order]);
  const { value, setValue, shown, looks } = useFilter(entries);
  const choose = useCallback((key: string) => {
    setSelected(key);
    setError(null);
  }, []);
  const chooseProduct = (key: ProductKey) => {
    setProductKey(key);
    setValue(noFilter);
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
        <p className={styles.lead}>Chọn Mẫu Bạn Thích, Rồi Chạm Vào Chữ Hoặc Ảnh Trên Thiệp Để Sửa</p>
      </div>
      <ChipRow label="Chọn Loại Thiệp" active={productKey}>
        {products.map((item) => (
          <button key={item.key} type="button" className={`${styles.tab} ${item.key === productKey ? styles.tabOn : ''}`} aria-pressed={item.key === productKey} onClick={() => chooseProduct(item.key)}>
            {item.short}
          </button>
        ))}
      </ChipRow>
      <FilterBar value={value} onChange={setValue} looks={looks} count={shown.length} />
      <TemplatePicker entries={shown} selected={selected} types={value.types} onSelect={choose} />
      {shown.length === 0 && <NoMatch onReset={() => setValue(noFilter)} />}
      <div className={styles.pickBar}>
        <div className={styles.pickText}>
          <span key={chosen?.key ?? ''} className={`${styles.pickName} ${styles.pickSwap}`}>{chosen ? chosen.name : 'Chọn Một Mẫu Để Bắt Đầu'}</span>
          {error ? <span className={styles.pickError}>{error}</span> : <span className={styles.pickNote}>Tạo & Sửa Miễn Phí · Chỉ Trả {creditText(costs[productKey])} Khi Đăng Thiệp</span>}
        </div>
        <div className={styles.pickActions}>
          {chosen && (
            <a href={demoPath(chosen.key)} target="_blank" rel="noopener noreferrer" className={`${UI.btn} ${UI.sm} ${styles.ghost} ${styles.pickSwap}`}>
              Xem Thử
            </a>
          )}
          <button type="button" className={`${UI.btn} ${UI.primary} ${UI.sm} ${styles.pickGo}`} disabled={!chosen || creating} aria-busy={creating} onClick={() => void start()}>
            {creating ? (
              'Đang Tạo...'
            ) : (
              <span>
                Sửa <span className={styles.pickLong}>Trực Tiếp Trên </span>Mẫu Này
              </span>
            )}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
export default function CreateInvitationPage() {
  return (
    <MotionRoot>
      <CreateInvitation />
    </MotionRoot>
  );
}
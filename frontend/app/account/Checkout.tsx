import { type OrderDTO, PaymentPanel, billingService } from './Credits';
import { type PackKey, bonusOf, formatVND, creditText, goldValue, minExact } from './packs';
import { authService, getErrorMessage, usePrices } from '@/app/_components/shared';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@mantine/core';
import styles from './page.module.css';
const pollMs = 5000;
type Option = { key: PackKey | 'exact'; credits: number; amount: number };
export function Checkout({ cost, balance: opening, note, lockText, onFunded }: { cost: number; balance: number; note: string; lockText: string; onFunded: () => void }) {
  const { packs } = usePrices().value;
  const [balance, setBalance] = useState(opening);
  const missing = cost - balance;
  const exact: Option = { key: 'exact', credits: Math.max(missing, minExact), amount: Math.max(missing, minExact) * goldValue };
  const options: Option[] = [exact, ...packs.filter((pack) => pack.credits > exact.credits && bonusOf(pack) > 0)];
  const [picked, setPicked] = useState<Option['key']>('exact');
  const [order, setOrder] = useState<OrderDTO | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const funded = useRef(false);
  const option = options.find((item) => item.key === picked) ?? exact;
  const onPaid = useCallback(() => {
    if (funded.current) return;
    funded.current = true;
    onFunded();
  }, [onFunded]);
  const enough = useCallback(async () => {
    const { credits } = (await authService.me()).data;
    if (credits >= cost) onPaid();
    else setBalance(credits);
    return credits >= cost;
  }, [cost, onPaid]);
  useEffect(() => {
    if (!started) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void enough().catch(() => undefined);
    }, pollMs);
    return () => window.clearInterval(timer);
  }, [started, enough]);
  const pay = async () => {
    setBusy(true);
    setError(null);
    try {
      if (await enough()) return;
      setStarted(true);
      setOrder((await billingService.payFor(option.key, option.credits)).data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  if (order) {
    return (
      <div key="pay" className={`${styles.checkout} ${styles.step}`}>
        <p className={styles.note}>Giữ Trang Này Mở, Thiệp Tự Đăng Khi Tiền Về. Lỡ Đóng Thì Tiền Vẫn Vào Ví</p>
        <PaymentPanel initial={order} onPaid={onPaid} inCheckout onCancel={() => setOrder(null)} onRestart={() => setOrder(null)} />
      </div>
    );
  }
  return (
    <div key="choose" className={`${styles.checkout} ${styles.step}`}>
      <p className={styles.note}>
        {note}Thiệp Này Cần {creditText(cost)}. {balance > 0 ? `Bạn Đang Có ${creditText(balance)}, Chỉ Cần Nạp Thêm Phần Còn Thiếu` : 'Chuyển Khoản Xong Là Thiệp Tự Đăng'}
      </p>
      <div className={styles.payOptions} role="radiogroup" aria-label="Số Tiền Nạp">
        {options.map((item) => {
          const rest = item.credits - missing;
          return (
            <button key={item.key} type="button" role="radio" aria-checked={option.key === item.key} className={styles.pack} disabled={busy} onClick={() => setPicked(item.key)}>
              <span className={styles.packCredits}>{formatVND(item.amount)}đ</span>
              <span className={styles.packPrice}>
                {item.key === 'exact' && rest === 0 ? 'Vừa Đủ Đăng Thiệp Này' : `Đăng Thiệp Này & Còn Dư ${creditText(rest)}`}
              </span>
              {bonusOf(item) > 0 && <span className={styles.packBonus}>Tặng {creditText(bonusOf(item))}</span>}
            </button>
          );
        })}
      </div>
      <p className={styles.note}>Sau Khi Đăng, {lockText}</p>
      {error && <p className={styles.error}>{error}</p>}
      <Button fullWidth loading={busy} onClick={() => void pay()}>
        Chuyển {formatVND(option.amount)}đ & Đăng Thiệp
      </Button>
    </div>
  );
}
'use client';
import { type UserDTO, APIError, getErrorMessage, request, routes, useAuth, useCallAPI, useConfirm } from '@/app/shared';
import { type PackKey, formatVND, packByKey } from './packs';
import { formatDateTime as formatTime } from '@/app/invitation/API';
import { Button, CopyButton, Skeleton } from '@mantine/core';
import { useCallback, useEffect, useState } from 'react';
import { IconArrowRight } from '@tabler/icons-react';
import { products } from '@/app/products';
import { usePrices } from '@/app/live';
import styles from './page.module.css';
import Link from 'next/link';
type OrderStatus = 'pending' | 'paid' | 'expired' | 'cancelled';
type OrderDTO = { ID: string; code: string; packKey: PackKey; credits: number; amount: number; status: OrderStatus; createdAt: string; expiresAt: string; paidAt: string | null; bank: string; accountNumber: string; accountName: string; QRURL: string };
type CreditReason = 'purchase' | 'publish' | 'adjustment';
type CreditEntryDTO = { ID: string; delta: number; balance: number; reason: CreditReason; invitationID: string | null; note: string | null; createdAt: string };
const billingService = {
  createOrder: (packKey: PackKey) => request<OrderDTO>('/orders', { method: 'POST', body: { packKey } }),
  cancelOrder: (ID: string) => request<OrderDTO>(`/orders/${ID}/cancel`, { method: 'POST' }),
  orders: (signal?: AbortSignal) => request<OrderDTO[]>('/orders', { signal }),
  order: (ID: string, signal?: AbortSignal) => request<OrderDTO>(`/orders/${ID}`, { signal }),
  entries: (signal?: AbortSignal) => request<CreditEntryDTO[]>('/me/creditEntries', { signal }),
};
const reasonLabels: Record<CreditReason, string> = { purchase: 'Mua V', publish: 'Đăng Thiệp', adjustment: 'Điều Chỉnh' };
const statusLabels: Record<OrderStatus, string> = { pending: 'Chờ Thanh Toán', paid: 'Đã Thanh Toán', expired: 'Hết Hạn', cancelled: 'Đã Hủy' };
const pollMs = 4000;
const fetchOrders = (signal: AbortSignal) => billingService.orders(signal).then((r) => r.data);
const fetchHistory = async (signal: AbortSignal) => {
  const [orders, entries] = await Promise.all([billingService.orders(signal), billingService.entries(signal)]);
  return { orders: orders.data, entries: entries.data };
};
function CopyValue({ label, value, display }: { label: string; value: string; display?: string }) {
  return (
    <div className={styles.payRow}>
      <span className={styles.label}>{label}</span>
      <span className={styles.payValue}>
        <b>{display ?? value}</b>
        <CopyButton value={value}>
          {({ copied, copy }) => (
            <button type="button" className={styles.copy} onClick={copy}>
              {copied ? 'Đã Chép' : 'Chép'}
            </button>
          )}
        </CopyButton>
      </span>
    </div>
  );
}
function PaymentPanel({ initial, onPaid, onCancel, onRestart }: { initial: OrderDTO; onPaid: () => void; onCancel: (order: OrderDTO) => void; onRestart: () => void }) {
  const [order, setOrder] = useState(initial);
  useEffect(() => setOrder(initial), [initial]);
  useEffect(() => {
    if (order.status !== 'pending') return;
    const controller = new AbortController();
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      billingService
        .order(order.ID, controller.signal)
        .then((r) => {
          setOrder(r.data);
          if (r.data.status === 'paid') onPaid();
        })
        .catch(() => undefined);
    }, pollMs);
    return () => {
      window.clearInterval(timer);
      controller.abort();
    };
  }, [order.ID, order.status, onPaid]);
  if (order.status === 'paid') {
    return (
      <div className={styles.payDone} role="status">
        <p className={styles.ok}>Đã Nhận Thanh Toán. {order.credits} V Đã Được Cộng Vào Tài Khoản</p>
        <div className={styles.buttons}>
          <Button component={Link} href={routes.invitations} color="pink" rightSection={<IconArrowRight size={16} />}>
            Về Thiệp Của Tôi
          </Button>
          <Button component={Link} href={routes.account} variant="default">
            Xem Lịch Sử V
          </Button>
        </div>
      </div>
    );
  }
  if (order.status !== 'pending') {
    return (
      <div className={styles.payDone}>
        <p className={styles.error}>Đơn {order.code} {order.status === 'expired' ? 'Đã Hết Hạn' : 'Đã Bị Hủy'}. Đừng Chuyển Khoản Theo Mã Này, Hãy Tạo Đơn Mới</p>
        <Button color="pink" className={styles.action} onClick={onRestart}>
          Tạo Đơn Mới
        </Button>
      </div>
    );
  }
  return (
    <div className={styles.pay}>
      <img className={styles.QR} src={order.QRURL} alt={`Mã QR Chuyển Khoản ${formatVND(order.amount)} VNĐ`} width={240} height={240} />
      <div className={styles.payInfo}>
        <p className={styles.note}>Quét Mã QR Bằng Ứng Dụng Ngân Hàng, Hoặc Chuyển Khoản Đúng Số Tiền & Nội Dung Bên Dưới</p>
        <div className={styles.payRow}>
          <span className={styles.label}>Ngân Hàng</span>
          <span className={styles.payValue}>
            <b>{order.bank}</b>
          </span>
        </div>
        <CopyValue label="Số Tài Khoản" value={order.accountNumber} />
        <div className={styles.payRow}>
          <span className={styles.label}>Chủ Tài Khoản</span>
          <span className={styles.payValue}>
            <b>{order.accountName}</b>
          </span>
        </div>
        <CopyValue label="Số Tiền" value={String(order.amount)} display={`${formatVND(order.amount)} VNĐ`} />
        <CopyValue label="Nội Dung" value={order.code} />
        <p className={styles.waiting} role="status">
          <span className={styles.dot} aria-hidden="true" />
          Đang Chờ Thanh Toán · Hết Hạn {formatTime(order.expiresAt)}
        </p>
        <p className={styles.note}>V Được Cộng Tự Động Trong Vài Phút Sau Khi Chuyển Khoản. Bạn Có Thể Đóng Trang, Đơn Vẫn Được Ghi Nhận</p>
        <Button variant="default" className={styles.action} onClick={() => onCancel(order)}>
          Hủy Đơn Này
        </Button>
      </div>
    </div>
  );
}
export function BuyCredits() {
  const confirm = useConfirm();
  const { costs, packs } = usePrices().value;
  const { refreshUser } = useAuth();
  const onPaid = useCallback(() => void refreshUser(), [refreshUser]);
  const orders = useCallAPI(fetchOrders);
  const { run: loadOrders } = orders;
  const [active, setActive] = useState<OrderDTO | null>(null);
  const [pack, setPack] = useState<PackKey>('pack10');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    const list = await loadOrders();
    if (list) setActive(list.find((order) => order.status === 'pending') ?? null);
    return list;
  }, [loadOrders]);
  useEffect(() => {
    const wanted = packByKey(new URLSearchParams(window.location.search).get('pack'));
    if (wanted) setPack(wanted.key);
    void refresh();
  }, [refresh]);
  const create = async () => {
    setBusy(true);
    setError(null);
    try {
      const { data } = await billingService.createOrder(pack);
      setActive(data);
    } catch (err) {
      if (err instanceof APIError && err.code === 'orderPending') await refresh();
      else setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  const cancel = async (order: OrderDTO) => {
    if (!(await confirm({ title: 'Hủy Đơn Này?', message: `Đơn ${order.code} (${formatVND(order.amount)} VNĐ) Sẽ Bị Hủy\nNếu Bạn Đã Lỡ Chuyển Khoản Theo Mã Này, V Vẫn Được Cộng Tự Động`, confirmLabel: 'Hủy Đơn', cancelLabel: 'Giữ Đơn', color: 'red' }))) return;
    setBusy(true);
    setError(null);
    try {
      await billingService.cancelOrder(order.ID);
      await refresh();
    } catch (err) {
      setError(getErrorMessage(err));
      await refresh();
    } finally {
      setBusy(false);
    }
  };
  if (!orders.data && !orders.error) return <Skeleton height={260} radius="xl" />;
  return (
    <section className={`${styles.card} ${styles.credits}`}>
      <div className={styles.form}>
        {active ? (
          <>
            <h2 className={styles.heading}>Thanh Toán Đơn {active.credits} V</h2>
            <PaymentPanel initial={active} onPaid={onPaid} onCancel={(order) => void cancel(order)} onRestart={() => void refresh()} />
          </>
        ) : (
          <>
            <h2 className={styles.heading}>Chọn Gói V</h2>
            <p className={styles.note}>
              V Chỉ Trừ Khi Đăng Thiệp Lần Đầu: {products.map((product) => `${product.short} ${costs[product.key]}`).join(' · ')}. V Không Hết Hạn. Mỗi Lần Chỉ Có Một Đơn Chờ Thanh Toán
            </p>
            <div className={styles.packs} role="radiogroup" aria-label="Gói V">
              {packs.map((item) => (
                <button key={item.key} type="button" role="radio" aria-checked={pack === item.key} className={styles.pack} disabled={busy} onClick={() => setPack(item.key)}>
                  <span className={styles.packCredits}>{item.credits} V</span>
                  <span className={styles.packPrice}>{formatVND(item.amount)} VNĐ</span>
                </button>
              ))}
            </div>
            <Button color="pink" className={styles.action} loading={busy} rightSection={<IconArrowRight size={16} />} onClick={() => void create()}>
              Tạo Mã Thanh Toán
            </Button>
          </>
        )}
        {(error || getErrorMessage(orders.error)) && <p className={styles.error}>{error ?? getErrorMessage(orders.error)}</p>}
      </div>
    </section>
  );
}
export function CreditsSection({ profile }: { profile: UserDTO }) {
  const history = useCallAPI(fetchHistory);
  const { run: loadHistory } = history;
  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);
  const orders = history.data?.orders ?? [];
  const entries = history.data?.entries ?? [];
  const pending = orders.find((order) => order.status === 'pending');
  return (
    <section id="credits" className={`${styles.card} ${styles.credits}`}>
      <div className={styles.form}>
        <h2 className={styles.heading}>Ví V</h2>
        <p className={styles.balance}>
          <b>{profile.credits}</b>
          <span>V</span>
        </p>
        {pending && (
          <p className={styles.note}>
            Bạn Có Đơn {pending.code} ({formatVND(pending.amount)} VNĐ) Đang Chờ Thanh Toán
          </p>
        )}
        <Button component={Link} href={routes.buyCredits} color="pink" className={styles.action} rightSection={<IconArrowRight size={16} />}>
          {pending ? 'Tiếp Tục Thanh Toán' : 'Mua Thêm V'}
        </Button>
      </div>
      <div className={styles.form}>
        <h3 className={styles.subheading}>Đơn Mua V</h3>
        {history.loading && !history.data && <Skeleton height={60} radius="md" />}
        {getErrorMessage(history.error) && <p className={styles.error}>{getErrorMessage(history.error)}</p>}
        {history.data && orders.length === 0 && <p className={styles.note}>Chưa Có Đơn Nào</p>}
        {orders.length > 0 && (
          <ul className={styles.history}>
            {orders.map((order) => (
              <li key={order.ID}>
                <span>
                  <b>{order.credits} V</b> · {formatVND(order.amount)} VNĐ
                  <small>
                    {order.code} · {formatTime(order.createdAt)}
                  </small>
                </span>
                <span className={order.status === 'paid' ? styles.plus : styles.muted}>{statusLabels[order.status]}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className={styles.form}>
        <h3 className={styles.subheading}>Lịch Sử V</h3>
        {history.data && entries.length === 0 && <p className={styles.note}>Chưa Có Giao Dịch V</p>}
        {entries.length > 0 && (
          <ul className={styles.history}>
            {entries.map((entry) => (
              <li key={entry.ID}>
                <span>
                  <b>{reasonLabels[entry.reason]}</b>
                  {entry.note ? ` · ${entry.note}` : ''}
                  <small>
                    {formatTime(entry.createdAt)} · Số Dư {entry.balance}
                  </small>
                </span>
                <span className={entry.delta > 0 ? styles.plus : styles.minus}>{entry.delta > 0 ? `+${entry.delta}` : entry.delta}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
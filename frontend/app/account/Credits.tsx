'use client';
import { type UserDTO, APIError, getErrorMessage, request, routes, useAuth, useCallAPI, useConfirm, usePrices } from '@/app/_components/shared';
import { formatDateTime as formatTime } from '@/app/invitation/API';
import { type PackKey, bonusOf, creditText, formatVND, packByKey } from './packs';
import { Button, CopyButton, Skeleton } from '@mantine/core';
import { useCallback, useEffect, useRef, useState } from 'react';
import { IconArrowRight, IconDownload } from '@tabler/icons-react';
import styles from './page.module.css';
import Link from 'next/link';
type OrderStatus = 'pending' | 'paid' | 'expired' | 'cancelled';
type OrderKey = PackKey | 'exact';
export type OrderDTO = { ID: string; code: string; packKey: OrderKey; credits: number; amount: number; status: OrderStatus; createdAt: string; expiresAt: string; paidAt: string | null; bank: string; accountNumber: string; accountName: string; QRURL: string };
type CreditReason = 'purchase' | 'publish' | 'adjustment' | 'reward' | 'withdrawal';
type CreditEntryDTO = { ID: string; delta: number; balance: number; reason: CreditReason; invitationID: string | null; note: string | null; createdAt: string };
export const billingService = {
  createOrder: (packKey: PackKey) => request<OrderDTO>('/orders', { method: 'POST', body: { packKey } }),
  payFor: (packKey: OrderKey, credits: number) => request<OrderDTO>('/orders', { method: 'POST', body: { packKey, credits, replace: true } }),
  cancelOrder: (ID: string) => request<OrderDTO>(`/orders/${ID}/cancel`, { method: 'POST' }),
  orders: (signal?: AbortSignal) => request<OrderDTO[]>('/orders', { signal }),
  order: (ID: string, signal?: AbortSignal) => request<OrderDTO>(`/orders/${ID}`, { signal }),
  entries: (signal?: AbortSignal) => request<CreditEntryDTO[]>('/me/creditEntries', { signal }),
};
const reasonLabels: Record<CreditReason, string> = { purchase: 'Nạp Tiền', publish: 'Đăng Thiệp', adjustment: 'Điều Chỉnh', reward: 'Thưởng Giới Thiệu', withdrawal: 'Rút Tiền Thưởng' };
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
              <span key={copied ? 'copied' : 'copy'} className={styles.swap}>{copied ? 'Đã Chép' : 'Chép'}</span>
            </button>
          )}
        </CopyButton>
      </span>
    </div>
  );
}
function SaveQR({ order }: { order: OrderDTO }) {
  const file = useRef<File | null>(null);
  const [message, setMessage] = useState('');
  const load = useCallback(async () => {
    const response = await fetch(order.QRURL);
    const image = await response.blob();
    if (!response.ok || !image.type.startsWith('image/')) throw new Error('QR');
    file.current = new File([image], `QR${order.code}.png`, { type: 'image/png' });
    return file.current;
  }, [order.QRURL, order.code]);
  useEffect(() => {
    file.current = null;
    load().catch(() => undefined);
  }, [load]);
  const save = async () => {
    setMessage('');
    try {
      const image = file.current ?? (await load());
      if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [image] })) {
        await navigator.share({ files: [image] });
        return;
      }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(image);
      link.download = image.name;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      setMessage('Đã Lưu Ảnh QR');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setMessage('Chưa Lưu Được, Hãy Nhấn Giữ Vào Ảnh QR Để Lưu Hoặc Chép Thông Tin Bên Dưới');
    }
  };
  return (
    <div className={styles.saveQR}>
      <Button variant="light" leftSection={<IconDownload size={16} />} onClick={() => void save()}>
        Lưu Ảnh QR
      </Button>
      <p className={styles.note} role="status">
        {message || 'Lưu Ảnh Này Rồi Mở Ứng Dụng Ngân Hàng, Chọn Quét QR Từ Thư Viện Ảnh'}
      </p>
    </div>
  );
}
export function PaymentPanel({ initial, onPaid, onCancel, onRestart, inCheckout }: { initial: OrderDTO; inCheckout?: boolean; onPaid: () => void; onCancel: (order: OrderDTO) => void; onRestart: () => void }) {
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
        <svg className={styles.paidMark} width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="22" cy="22" r="19" pathLength="1" />
          <path d="M14 22.5l5.6 5.6L30.5 17" pathLength="1" />
        </svg>
        <p className={styles.ok}>Đã Nhận Thanh Toán. {creditText(order.credits)} Đã Vào Ví</p>
        <div className={styles.buttons}>
          <Button component={Link} href={routes.invitations} rightSection={<IconArrowRight size={16} />}>
            Về Thiệp Của Tôi
          </Button>
          <Button component={Link} href={routes.wallet} variant="default">
            Xem Ví
          </Button>
        </div>
      </div>
    );
  }
  if (order.status !== 'pending') {
    return (
      <div className={styles.payDone}>
        <p className={styles.error}>Đơn {order.code} {order.status === 'expired' ? 'Đã Hết Hạn' : 'Đã Bị Hủy'}. Đừng Chuyển Khoản Theo Mã Này, Hãy Tạo Đơn Mới</p>
        <Button className={styles.action} onClick={onRestart}>
          Tạo Đơn Mới
        </Button>
      </div>
    );
  }
  return (
    <div className={styles.pay}>
      <div className={styles.payQR}>
        <img className={styles.QR} src={order.QRURL} alt={`Mã QR Chuyển Khoản ${formatVND(order.amount)} VNĐ`} width={240} height={240} />
        <SaveQR order={order} />
      </div>
      <div className={styles.payInfo}>
        <p className={styles.note}>Quét Mã QR, Hoặc Chuyển Khoản Đúng Số Tiền & Nội Dung Bên Dưới</p>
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
        {!inCheckout && <p className={styles.note}>Tiền Tự Vào Ví Trong Vài Phút Sau Khi Chuyển Khoản, Bạn Có Thể Đóng Trang</p>}
        <Button variant="default" className={styles.action} onClick={() => onCancel(order)}>
          {inCheckout ? 'Đổi Số Tiền' : 'Hủy Đơn Này'}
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
  const [pack, setPack] = useState<PackKey>('gold1290');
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
    if (!(await confirm({ title: 'Hủy Đơn Này?', message: `Đơn ${order.code} (${formatVND(order.amount)} VNĐ) Sẽ Bị Hủy\nNếu Bạn Đã Lỡ Chuyển Khoản Theo Mã Này, Tiền Vẫn Tự Vào Ví`, confirmLabel: 'Hủy Đơn', cancelLabel: 'Giữ Đơn', color: 'red' }))) return;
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
    <section className={styles.card}>
      <div className={styles.form}>
        {active ? (
          <>
            <h2 className={styles.heading}>Thanh Toán {formatVND(active.amount)}đ</h2>
            <PaymentPanel initial={active} onPaid={onPaid} onCancel={(order) => void cancel(order)} onRestart={() => void refresh()} />
          </>
        ) : (
          <>
            <h2 className={styles.heading}>Chọn Số Tiền</h2>
            <p className={styles.note}>
              Chỉ Trừ Khi Đăng Thiệp Lần Đầu, Không Hết Hạn. Thiệp Cưới {creditText(costs.wedding)}, Mời Sinh Nhật {creditText(costs.birthday)}, Thiệp Tặng Từ {creditText(Math.min(...Object.values(costs)))}
            </p>
            <div className={styles.packs} role="radiogroup" aria-label="Số Tiền Nạp">
              {packs.map((item) => (
                <button key={item.key} type="button" role="radio" aria-checked={pack === item.key} className={styles.pack} disabled={busy} onClick={() => setPack(item.key)}>
                  <span className={styles.packCredits}>{formatVND(item.amount)}đ</span>
                  <span className={bonusOf(item) > 0 ? styles.packBonus : styles.packPrice}>{bonusOf(item) > 0 ? `Tặng Thêm ${creditText(bonusOf(item))}` : `Vào Ví ${creditText(item.credits)}`}</span>
                </button>
              ))}
            </div>
            <Button className={styles.action} loading={busy} rightSection={<IconArrowRight size={16} />} onClick={() => void create()}>
              Tạo Mã Thanh Toán
            </Button>
          </>
        )}
        {(error || getErrorMessage(orders.error)) && <p className={styles.error}>{error ?? getErrorMessage(orders.error)}</p>}
      </div>
    </section>
  );
}
export function BalanceCard({ profile }: { profile: UserDTO }) {
  const orders = useCallAPI(fetchOrders);
  const { run } = orders;
  useEffect(() => {
    void run();
  }, [run]);
  const pending = orders.data?.find((order) => order.status === 'pending');
  return (
    <section className={styles.card}>
      <div className={styles.form}>
        <h2 className={styles.heading}>Số Dư</h2>
        <p className={styles.balance}>{creditText(profile.credits)}</p>
        {pending && (
          <p className={styles.note}>
            Đơn {pending.code} ({formatVND(pending.amount)}đ) Đang Chờ Thanh Toán
          </p>
        )}
        <Button component={Link} href={routes.buyCredits} className={styles.action} rightSection={<IconArrowRight size={16} />}>
          {pending ? 'Tiếp Tục Thanh Toán' : 'Nạp Tiền'}
        </Button>
      </div>
    </section>
  );
}
export function HistoryCard() {
  const history = useCallAPI(fetchHistory);
  const { run: loadHistory } = history;
  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);
  const orders = history.data?.orders ?? [];
  const entries = history.data?.entries ?? [];
  return (
    <section className={`${styles.card} ${styles.split}`}>
      <div className={styles.form}>
        <h2 className={styles.heading}>Lịch Sử Số Dư</h2>
        {history.loading && !history.data && <Skeleton height={60} radius="md" />}
        {getErrorMessage(history.error) && <p className={styles.error}>{getErrorMessage(history.error)}</p>}
        {history.data && entries.length === 0 && <p className={styles.note}>Chưa Có Giao Dịch Nào</p>}
        {entries.length > 0 && (
          <ul className={styles.history}>
            {entries.map((entry) => (
              <li key={entry.ID}>
                <span>
                  <b>{reasonLabels[entry.reason]}</b>
                  {entry.note ? ` · ${entry.note}` : ''}
                  <small>
                    {formatTime(entry.createdAt)} · Còn {creditText(entry.balance)}
                  </small>
                </span>
                <span className={entry.delta > 0 ? styles.plus : styles.minus}>{entry.delta > 0 ? '+' : ''}{creditText(entry.delta)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {orders.length > 0 && (
        <div className={styles.form}>
          <h2 className={styles.heading}>Đơn Nạp Tiền</h2>
          <ul className={styles.history}>
            {orders.map((order) => (
              <li key={order.ID}>
                <span>
                  <b>{formatVND(order.amount)}đ</b>
                  {bonusOf(order) > 0 ? ` · Tặng ${creditText(bonusOf(order))}` : ''}
                  <small>
                    {order.code} · {formatTime(order.createdAt)}
                  </small>
                </span>
                <span className={order.status === 'paid' ? styles.plus : styles.muted}>{statusLabels[order.status]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
'use client';
import { IconAlertCircle, IconArrowRight, IconCash, IconChartBar, IconChevronLeft, IconChevronRight, IconCoin, IconEye, IconHeart, IconBuildingBank, IconGift, IconHome, IconLayoutDashboard, IconLogout, IconMusic, IconReceipt2, IconSearch, IconShoppingBag, IconStar, IconUsers } from '@tabler/icons-react';
import { CopyButton, ActionIcon, Alert, AppShell, Badge, Burger, Button, Card, Grid, Group, LoadingOverlay, Modal, NavLink, NumberInput, SegmentedControl, Select, SimpleGrid, Skeleton, Stack, Table, Text, TextInput, ThemeIcon, Title, Tooltip } from '@mantine/core';
import { BrandLogo, NotFoundPage, getErrorMessage, request, useAuth, useCallAPI, useConfirm, usePrices } from '@/app/_components/shared';
import { type CreditPack, type PackKey, bonusOf, creditPacks, creditText, formatVND } from '@/app/account/packs';
import { CreditInput } from '@/app/account/CreditInput';
import { templateByKey, templatesOf, withFeatured } from '@/app/templates/catalog';
import { type ProductKey, productByKey, products } from '@/app/_lib/products';
import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import { formatDateTime as formatTime } from '@/app/invitation/API';
import { AreaChart, BarChart } from '@mantine/charts';
import { type PricesDTO, defaultPrices } from '@/app/_lib/prices';
import { DatePickerInput } from '@mantine/dates';
import { Thumb } from '@/app/templates/gallery';
import { MusicTab } from './MusicTab';
import { useDisclosure } from '@mantine/hooks';
import styles from './page.module.css';
import Link from 'next/link';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
type OverviewDTO = { users: number; invitations: number; publishedInvitations: number; paidOrders: number; revenue: number; revenueThisMonth: number; pendingPayments: number; pendingWithdrawals?: number; publishedByProduct: Record<string, number> };
type CountField = 'users' | 'orders' | 'pageViews' | 'visitors' | 'cardViews';
type SeriesPoint = { day: string; revenue: number } & Record<CountField, number>;
type TemplateStatsDTO = { keys: string[]; hidden: string[]; uses: Record<string, number> };
type PaymentStatus = 'credited' | 'pending' | 'dismissed';
type PaymentDTO = { sepayID: number; amount: number; content: string; orderCode: string | null; gateway: string | null; referenceCode: string | null; transactionDate: string | null; status: PaymentStatus; note: string | null; resolvedBy: string | null; resolvedAt: string | null; createdAt: string };
type AdminUserDTO = { ID: string; email: string; username: string; credits: number; hasPassword: boolean; googleLinked: boolean; createdAt: string };
type CreditEntryDTO = { ID: string; delta: number; balance: number; reason: 'purchase' | 'publish' | 'adjustment' | 'reward' | 'withdrawal'; note: string | null; createdAt: string };
type OrderStatus = 'pending' | 'paid' | 'expired' | 'cancelled';
type UserOrderDTO = { code: string; credits: number; amount: number; status: OrderStatus; createdAt: string };
type AdminUserDetailDTO = AdminUserDTO & { invitations: number; entries: CreditEntryDTO[]; orders: UserOrderDTO[] };
type AdminOrderDTO = { code: string; username: string | null; packKey: string; credits: number; amount: number; status: OrderStatus; createdAt: string; paidAt: string | null };
type RewardStatus = 'pending' | 'approved' | 'cancelled';
type AdminRewardDTO = { inviterID: string; friendID: string; inviter: string | null; friend: string | null; kind: 'first' | 'second'; paid: number; gold: number; status: RewardStatus; note: string | null; resolvedBy: string | null; createdAt: string; releaseAt: string };
type WithdrawalStatus = 'pending' | 'paid' | 'rejected';
type AdminWithdrawalDTO = { ID: string; userID: string; username: string | null; gold: number; amount: number; bank: string; accountNumber: string; accountName: string; status: WithdrawalStatus; note: string | null; resolvedBy: string | null; resolvedAt: string | null; createdAt: string };
type PermanentDTO = { slug: string; title: string; isPermanent: boolean; expiresAt: string | null };
type WithdrawalFilters = { show: WithdrawalStatus };
type RewardFilters = { show: RewardStatus };
type PageDTO<T> = { items: T[]; nextCursor: string | null };
type Range = [string | null, string | null];
type PaymentFilters = { show: PaymentStatus; range: Range };
type UserFilters = { query: string; range: Range };
type OrderFilters = { show: OrderStatus; code: string; range: Range };
const pageSize = 25;
const queryOf = (params: Record<string, string | null>) => new URLSearchParams(Object.entries(params).filter((entry): entry is [string, string] => !!entry[1])).toString();
const rangeParams = ([start, end]: Range) => ({ start: start ? dayjs(start).format('YYYY-MM-DD') : null, end: end ? dayjs(end).format('YYYY-MM-DD') : null });
const adminService = {
  rewards: (signal: AbortSignal, { show }: RewardFilters, cursor: string | null) => request<PageDTO<AdminRewardDTO>>(`/admin/rewards?${queryOf({ show, cursor })}`, { signal }).then((r) => r.data),
  withdrawals: (signal: AbortSignal, { show }: WithdrawalFilters, cursor: string | null) => request<PageDTO<AdminWithdrawalDTO>>(`/admin/withdrawals?${queryOf({ show, cursor })}`, { signal }).then((r) => r.data),
  resolveWithdrawal: (item: AdminWithdrawalDTO, action: 'paid' | 'reject', note: string) => request<void>(`/admin/withdrawals/${item.userID}/${item.ID}/${action}`, { method: 'POST', body: { note: note || null } }).then(() => true),
  cancelReward: (reward: AdminRewardDTO, note: string) => request<void>(`/admin/rewards/${reward.inviterID}/${reward.friendID}/${reward.kind}/cancel`, { method: 'POST', body: { note } }).then(() => true),
  overview: (signal: AbortSignal) => request<OverviewDTO>('/admin/overview', { signal }).then((r) => r.data),
  templates: (signal: AbortSignal) => request<TemplateStatsDTO>('/admin/templates', { signal }).then((r) => r.data),
  setFeatured: (keys: string[]) => request<TemplateStatsDTO>('/admin/featuredTemplates', { method: 'PUT', body: { keys } }).then((r) => r.data),
  setHidden: (keys: string[]) => request<TemplateStatsDTO>('/admin/hiddenTemplates', { method: 'PUT', body: { keys } }).then((r) => r.data),
  prices: (signal: AbortSignal) => request<PricesDTO>(`/prices?fresh=${Date.now()}`, { signal, auth: false }).then((r) => r.data),
  setPrices: (body: PricesDTO) => request<PricesDTO>('/admin/prices', { method: 'PUT', body }).then((r) => r.data),
  series: (signal: AbortSignal, days: number) => request<{ points: SeriesPoint[] }>(`/admin/series?days=${days}`, { signal }).then((r) => r.data.points),
  payments: (signal: AbortSignal, filters: PaymentFilters, cursor: string | null) => request<PageDTO<PaymentDTO>>(`/admin/payments?${queryOf({ show: filters.show, ...rangeParams(filters.range), cursor })}`, { signal }).then((r) => r.data),
  creditPayment: (sepayID: number, body: { account: string; credits: number; note: string }) => request<PaymentDTO>(`/admin/payments/${sepayID}/credit`, { method: 'POST', body }).then((r) => r.data),
  dismissPayment: (sepayID: number, note: string) => request<PaymentDTO>(`/admin/payments/${sepayID}/dismiss`, { method: 'POST', body: { note } }).then((r) => r.data),
  users: (signal: AbortSignal, filters: UserFilters, cursor: string | null) => request<PageDTO<AdminUserDTO>>(`/admin/users?${queryOf({ query: filters.query, ...rangeParams(filters.range), cursor })}`, { signal }).then((r) => r.data),
  user: (signal: AbortSignal, ID: string) => request<AdminUserDetailDTO>(`/admin/users/${ID}`, { signal }).then((r) => r.data),
  adjustCredits: (ID: string, body: { delta: number; note: string }) => request<AdminUserDetailDTO>(`/admin/users/${ID}/credits`, { method: 'POST', body }).then((r) => r.data),
  setPermanent: (slug: string, isPermanent: boolean) => request<PermanentDTO>(`/admin/invitations/${encodeURIComponent(slug)}/permanent`, { method: 'PUT', body: { isPermanent } }).then((r) => r.data),
  orders: (signal: AbortSignal, filters: OrderFilters, cursor: string | null) => request<PageDTO<AdminOrderDTO>>(`/admin/orders?${queryOf({ show: filters.show, code: filters.code, ...rangeParams(filters.range), cursor })}`, { signal }).then((r) => r.data),
};
const paymentLabels: Record<PaymentStatus, [string, string]> = { pending: ['Chờ Xử Lý', 'orange'], credited: ['Đã Cộng', 'green'], dismissed: ['Bỏ Qua', 'gray'] };
const orderLabels: Record<OrderStatus, [string, string]> = { pending: ['Chờ Thanh Toán', 'orange'], paid: ['Đã Thanh Toán', 'green'], expired: ['Hết Hạn', 'gray'], cancelled: ['Đã Hủy', 'gray'] };
const withdrawalLabels: Record<WithdrawalStatus, [string, string]> = { pending: ['Chờ Chuyển Khoản', 'orange'], paid: ['Đã Chuyển', 'green'], rejected: ['Đã Từ Chối', 'gray'] };
const rewardLabels: Record<RewardStatus, [string, string]> = { pending: ['Đang Chờ', 'orange'], approved: ['Đã Vào Ví', 'green'], cancelled: ['Đã Hủy', 'gray'] };
const maxCredits = 1000000;
const reasonLabels: Record<CreditEntryDTO['reason'], string> = { purchase: 'Nạp Tiền', publish: 'Đăng Thiệp', adjustment: 'Điều Chỉnh', reward: 'Thưởng Giới Thiệu', withdrawal: 'Rút Tiền Thưởng' };
const guessCredits = (packs: CreditPack[], amount: number) => [...packs].sort((a, b) => b.amount - a.amount).find((pack) => amount >= pack.amount)?.credits ?? 0;
function useLoad<A extends unknown[], T>(fn: (signal: AbortSignal, ...args: A) => Promise<T>, ...args: A) {
  const call = useCallAPI(fn);
  const { run } = call;
  const key = JSON.stringify(args);
  useEffect(() => {
    void run(...(JSON.parse(key) as A));
  }, [run, key]);
  return { ...call, reload: () => run(...args) };
}
function usePaged<F, T>(fn: (signal: AbortSignal, filters: F, cursor: string | null) => Promise<PageDTO<T>>, filters: F) {
  const key = JSON.stringify(filters);
  const [stack, setStack] = useState<{ key: string; cursors: (string | null)[] }>({ key, cursors: [null] });
  const cursors = stack.key === key ? stack.cursors : [null];
  if (stack.key !== key) setStack({ key, cursors });
  const load = useLoad(fn, filters, cursors[cursors.length - 1] ?? null);
  const nextCursor = load.data?.nextCursor ?? null;
  return {
    ...load,
    page: cursors.length,
    offset: (cursors.length - 1) * pageSize,
    hasNext: !load.loading && nextCursor !== null,
    next: () => nextCursor && setStack({ key, cursors: [...cursors, nextCursor] }),
    prev: () => setStack({ key, cursors: cursors.slice(0, -1) }),
  };
}
function Pager({ page, hasNext, loading, onPrev, onNext }: { page: number; hasNext: boolean; loading: boolean; onPrev: () => void; onNext: () => void }) {
  if (page === 1 && !hasNext) return null;
  return (
    <Group justify="flex-end" gap="xs">
      <Button size="xs" variant="default" leftSection={<IconChevronLeft size={14} />} disabled={page === 1 || loading} onClick={onPrev}>
        Trước
      </Button>
      <Text fz="sm" c="dimmed" miw={64} ta="center">
        Trang {page}
      </Text>
      <Button size="xs" variant="default" rightSection={<IconChevronRight size={14} />} disabled={!hasNext} onClick={onNext}>
        Sau
      </Button>
    </Group>
  );
}
function DateRange({ onChange, disabled }: { onChange: (value: Range) => void; disabled?: boolean }) {
  const [value, setValue] = useState<Range>([null, null]);
  const change = (next: Range) => {
    setValue(next);
    if (!next[0] === !next[1]) onChange(next);
  };
  return <DatePickerInput type="range" locale="vi" valueFormat="DD/MM/YYYY" placeholder="Lọc Theo Ngày" clearable allowSingleDateInRange maxDate={new Date()} w={250} disabled={disabled} value={value} onChange={(v) => change([v[0] ?? null, v[1] ?? null])} />;
}
function Empty({ children }: { children: ReactNode }) {
  return (
    <Text c="dimmed" ta="center" py="xl">
      {children}
    </Text>
  );
}
function Loading({ error, children }: { error: unknown; children: ReactNode }) {
  if (error) return <Alert color="red">{getErrorMessage(error)}</Alert>;
  return <>{children}</>;
}
function StatusBadge({ label }: { label: [string, string] }) {
  return (
    <Badge color={label[1]} variant="light">
      {label[0]}
    </Badge>
  );
}
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card withBorder radius="md" padding="lg" className={styles.card}>
      <Text fz="sm" c="dimmed">
        {label}
      </Text>
      <Text className={styles.kpiValue}>{value}</Text>
    </Card>
  );
}
function Panel({ title, caption, action, children }: { title: string; caption?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <Card withBorder radius="md" padding="lg" className={styles.card} h="100%">
      <Group justify="space-between" align="flex-start" mb="md" wrap="nowrap">
        <div>
          <Text fw={600}>{title}</Text>
          {caption && (
            <Text fz="sm" c="dimmed">
              {caption}
            </Text>
          )}
        </div>
        {action}
      </Group>
      {children}
    </Card>
  );
}
function KPI({ icon, label, value, caption, tone = 'pink', onClick }: { icon: ReactNode; label: string; value: string; caption?: string; tone?: string; onClick?: () => void }) {
  return (
    <Card withBorder radius="md" padding="lg" className={styles.card} onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div>
          <Text fz="sm" c="dimmed">
            {label}
          </Text>
          <Text className={styles.kpiValue}>{value}</Text>
          {caption && (
            <Text fz="xs" c="dimmed" mt={4}>
              {caption}
            </Text>
          )}
        </div>
        <ThemeIcon color={tone} variant="light" radius="md" size={44}>
          {icon}
        </ThemeIcon>
      </Group>
    </Card>
  );
}
const compact = (value: number) => (value >= 1e6 ? `${+(value / 1e6).toFixed(1)}tr` : value >= 1e3 ? `${+(value / 1e3).toFixed(0)}k` : String(value));
const dayLabel = (day: string) => dayjs(day).format('DD/MM');
const chartColor = 'var(--cdRose)';
const axisProps = { tickLine: 'y' as const, gridAxis: 'y' as const, strokeDasharray: '4 4', gridColor: 'var(--cdLine)', textColor: 'var(--cdInkSoft)' };
function RevenueChart({ points }: { points: SeriesPoint[] }) {
  return <AreaChart h={240} data={points.map((p) => ({ day: dayLabel(p.day), revenue: p.revenue }))} dataKey="day" series={[{ name: 'revenue', label: 'Doanh Thu', color: chartColor }]} curveType="monotone" withDots={false} fillOpacity={0.25} valueFormatter={(v) => `${formatVND(v)}đ`} yAxisProps={{ tickFormatter: compact, width: 48 }} {...axisProps} />;
}
function CountChart({ points, field, label }: { points: SeriesPoint[]; field: CountField; label: string }) {
  return <BarChart h={220} data={points.map((p) => ({ day: dayLabel(p.day), [field]: p[field] }))} dataKey="day" series={[{ name: field, label, color: chartColor }]} valueFormatter={(v) => String(v)} yAxisProps={{ allowDecimals: false, width: 32 }} barProps={{ radius: [4, 4, 0, 0] }} maxBarWidth={28} {...axisProps} />;
}
function ProductShare({ counts }: { counts: Record<string, number> }) {
  const rows = products.map((product) => ({ name: product.name, published: counts[product.key] ?? 0 })).sort((a, b) => b.published - a.published);
  return <BarChart h={Math.max(200, rows.length * 34)} data={rows} dataKey="name" orientation="vertical" series={[{ name: 'published', label: 'Đang Đăng', color: chartColor }]} valueFormatter={(v) => String(v)} yAxisProps={{ width: 120 }} xAxisProps={{ allowDecimals: false }} barProps={{ radius: [0, 4, 4, 0] }} maxBarWidth={18} tickLine="x" gridAxis="x" strokeDasharray="4 4" gridColor="var(--cdLine)" textColor="var(--cdInkSoft)" />;
}
const ranges = [7, 30, 90];
function OverviewSection({ go, overview }: { go: (section: Section) => void; overview: { data: OverviewDTO | null; error: unknown } }) {
  const [days, setDays] = useState(30);
  const series = useLoad(adminService.series, days);
  const pending = useLoad(adminService.payments, { show: 'pending', range: [null, null] } as PaymentFilters, null);
  const paid = useLoad(adminService.orders, { show: 'paid', code: '', range: [null, null] } as OrderFilters, null);
  const data = overview.data;
  const points = series.data ?? [];
  const sum = (key: 'revenue' | 'users' | 'orders') => points.reduce((total, p) => total + p[key], 0);
  const rangeLabel = `${days} Ngày Qua`;
  return (
    <Loading error={overview.error ?? series.error}>
      <Stack gap="lg">
        {data ? (
          <SimpleGrid cols={{ base: 1, xs: 2, lg: 3 }} spacing="md">
            <KPI icon={<IconCash size={24} />} label="Doanh Thu Tháng Này" value={`${formatVND(data.revenueThisMonth)}đ`} caption={`Tổng Từ Trước Đến Nay ${formatVND(data.revenue)}đ`} />
            <KPI icon={<IconShoppingBag size={24} />} label="Đơn Đã Thanh Toán" value={String(data.paidOrders)} caption={series.data ? `${sum('orders')} Đơn Trong ${rangeLabel}` : undefined} onClick={() => go('orders')} />
            <KPI icon={<IconAlertCircle size={24} />} label="Giao Dịch Chờ Xử Lý" value={String(data.pendingPayments)} caption={data.pendingPayments ? 'Bấm Để Xử Lý' : 'Không Có Gì Cần Xử Lý'} tone={data.pendingPayments ? 'orange' : 'green'} onClick={() => go('payments')} />
            <KPI icon={<IconUsers size={24} />} label="Người Dùng" value={String(data.users)} caption={series.data ? `+${sum('users')} Trong ${rangeLabel}` : undefined} onClick={() => go('users')} />
            <KPI icon={<IconHeart size={24} />} label="Thiệp Đang Đăng" value={String(data.publishedInvitations)} caption={`Trên Tổng ${data.invitations} Thiệp Đã Tạo`} />
            <KPI icon={<IconReceipt2 size={24} />} label={`Doanh Thu ${rangeLabel}`} value={series.data ? `${formatVND(sum('revenue'))}đ` : '…'} caption="Gồm Cả Giao Dịch Chờ Xử Lý" />
          </SimpleGrid>
        ) : (
          <Skeleton h={220} radius="md" />
        )}
        <Group justify="space-between">
          <Text fw={600}>Biểu Đồ</Text>
          <SegmentedControl value={String(days)} onChange={(v) => setDays(Number(v))} data={ranges.map((value) => ({ value: String(value), label: `${value} Ngày` }))} />
        </Group>
        <Grid gap="md">
          <Grid.Col span={{ base: 12, lg: 8 }}>
            <Panel title="Doanh Thu Theo Ngày" caption={series.data ? `${formatVND(sum('revenue'))}đ Trong ${rangeLabel}` : undefined}>
              {series.data ? <RevenueChart points={points} /> : <Skeleton h={220} radius="md" />}
            </Panel>
          </Grid.Col>
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <Panel title="Thiệp Đang Đăng Theo Loại" caption={data ? `${data.publishedInvitations} Thiệp` : undefined}>
              {data ? <ProductShare counts={data.publishedByProduct} /> : <Skeleton h={220} radius="md" />}
            </Panel>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Panel title="Người Dùng Mới" caption={series.data ? `${sum('users')} Người Trong ${rangeLabel}` : undefined}>
              {series.data ? <CountChart points={points} field="users" label="Người Dùng Mới" /> : <Skeleton h={220} radius="md" />}
            </Panel>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Panel title="Đơn Đã Thanh Toán" caption={series.data ? `${sum('orders')} Đơn Trong ${rangeLabel}` : undefined}>
              {series.data ? <CountChart points={points} field="orders" label="Đơn Đã Thanh Toán" /> : <Skeleton h={220} radius="md" />}
            </Panel>
          </Grid.Col>
          <Grid.Col span={{ base: 12, lg: 6 }}>
            <Panel title="Giao Dịch Chờ Xử Lý" caption="5 Giao Dịch Mới Nhất" action={<ViewAll onClick={() => go('payments')} />}>
              {!pending.data ? (
                <Skeleton h={160} radius="md" />
              ) : pending.data.items.length === 0 ? (
                <Empty>Không Có Giao Dịch Nào Chờ Xử Lý</Empty>
              ) : (
                <Table verticalSpacing="xs" fz="sm" highlightOnHover>
                  <Table.Tbody>
                    {pending.data.items.slice(0, 5).map((payment) => (
                      <Table.Tr key={payment.sepayID}>
                        <Table.Td>{formatTime(payment.createdAt)}</Table.Td>
                        <Table.Td fw={600}>{formatVND(payment.amount)}đ</Table.Td>
                        <Table.Td maw={180}>
                          <Text fz="sm" truncate>
                            {payment.content || '—'}
                          </Text>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              )}
            </Panel>
          </Grid.Col>
          <Grid.Col span={{ base: 12, lg: 6 }}>
            <Panel title="Đơn Thanh Toán Gần Đây" caption="5 Đơn Mới Nhất" action={<ViewAll onClick={() => go('orders')} />}>
              {!paid.data ? (
                <Skeleton h={160} radius="md" />
              ) : paid.data.items.length === 0 ? (
                <Empty>Chưa Có Đơn Nào</Empty>
              ) : (
                <Table verticalSpacing="xs" fz="sm" highlightOnHover>
                  <Table.Tbody>
                    {paid.data.items.slice(0, 5).map((order) => (
                      <Table.Tr key={order.code}>
                        <Table.Td>{formatTime(order.createdAt)}</Table.Td>
                        <Table.Td>{order.username ?? '—'}</Table.Td>
                        <Table.Td fw={600}>
                          {creditText(order.credits)} · {formatVND(order.amount)}đ
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              )}
            </Panel>
          </Grid.Col>
        </Grid>
      </Stack>
    </Loading>
  );
}
function ViewAll({ onClick }: { onClick: () => void }) {
  return (
    <Button size="xs" variant="subtle" color="pink" rightSection={<IconArrowRight size={14} />} onClick={onClick}>
      Xem Tất Cả
    </Button>
  );
}
function CreditPaymentForm({ payment, onDone }: { payment: PaymentDTO; onDone: () => void }) {
  const [account, setAccount] = useState('');
  const { packs } = usePrices().value;
  const [typed, setCredits] = useState<number | string | null>(null);
  const credits = typed ?? (guessCredits(packs, payment.amount) || '');
  const [note, setNote] = useState(`Chuyển Khoản ${formatVND(payment.amount)}đ${payment.orderCode ? ` · ${payment.orderCode}` : ''}`);
  const save = useCallAPI((_signal: AbortSignal, body: { account: string; credits: number; note: string }) => adminService.creditPayment(payment.sepayID, body));
  const valid = account.trim().length > 0 && Number(credits) >= 1 && note.trim().length > 0;
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (await save.run({ account: account.trim(), credits: Number(credits), note: note.trim() })) onDone();
  };
  return (
    <form onSubmit={(e) => void onSubmit(e)}>
      <Stack gap="sm">
        <Text fz="sm">
          {formatVND(payment.amount)}đ · {payment.content || 'Không Có Nội Dung'}
        </Text>
        <TextInput label="Tên Đăng Nhập Hoặc Email Người Nhận" value={account} onChange={(e) => setAccount(e.currentTarget.value)} autoFocus />
        <CreditInput label="Số Tiền Cộng" min={1} max={maxCredits} value={credits} onChange={setCredits} />
        <TextInput label="Ghi Chú" maxLength={200} value={note} onChange={(e) => setNote(e.currentTarget.value)} />
        {getErrorMessage(save.error) && <Alert color="red">{getErrorMessage(save.error)}</Alert>}
        <Button type="submit" color="pink" loading={save.loading} disabled={!valid}>
          Cộng Tiền
        </Button>
      </Stack>
    </form>
  );
}
function DismissPaymentForm({ payment, onDone }: { payment: PaymentDTO; onDone: () => void }) {
  const [note, setNote] = useState('');
  const save = useCallAPI((_signal: AbortSignal, value: string) => adminService.dismissPayment(payment.sepayID, value));
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (await save.run(note.trim())) onDone();
  };
  return (
    <form onSubmit={(e) => void onSubmit(e)}>
      <Stack gap="sm">
        <Text fz="sm">
          {formatVND(payment.amount)}đ · {payment.content || 'Không Có Nội Dung'}
        </Text>
        <TextInput label="Lý Do (Ví Dụ: Đã Hoàn Tiền)" maxLength={200} value={note} onChange={(e) => setNote(e.currentTarget.value)} autoFocus />
        {getErrorMessage(save.error) && <Alert color="red">{getErrorMessage(save.error)}</Alert>}
        <Button type="submit" color="gray" loading={save.loading} disabled={!note.trim()}>
          Đánh Dấu Bỏ Qua
        </Button>
      </Stack>
    </form>
  );
}
function PaymentsTab() {
  const [filters, setFilters] = useState<PaymentFilters>({ show: 'pending', range: [null, null] });
  const [action, setAction] = useState<{ kind: 'credit' | 'dismiss'; payment: PaymentDTO } | null>(null);
  const paged = usePaged(adminService.payments, filters);
  const { data, error, reload } = paged;
  const done = () => {
    setAction(null);
    void reload();
  };
  return (
    <Stack gap="md">
      <Group justify="space-between" align="flex-end">
        <Group gap="sm" align="flex-end">
          <SegmentedControl value={filters.show} onChange={(v) => setFilters({ ...filters, show: v as PaymentStatus })} data={(Object.keys(paymentLabels) as PaymentStatus[]).map((value) => ({ value, label: paymentLabels[value][0] }))} />
          <DateRange onChange={(range) => setFilters({ ...filters, range })} />
        </Group>
        <Text fz="sm" c="dimmed">
          Chờ Xử Lý: Giao Dịch Thiếu Tiền, Sai Nội Dung Hoặc Chuyển Trùng
        </Text>
      </Group>
      <Loading error={error}>
        {!data ? (
          <Skeleton h={200} radius="md" />
        ) : data.items.length === 0 ? (
          <Empty>Không Có Giao Dịch Nào</Empty>
        ) : (
          <Table.ScrollContainer minWidth={860} pos="relative">
            <LoadingOverlay visible={paged.loading} />
            <Table striped highlightOnHover verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th w={48}>#</Table.Th>
                  <Table.Th>Thời Gian</Table.Th>
                  <Table.Th>Số Tiền</Table.Th>
                  <Table.Th>Nội Dung</Table.Th>
                  <Table.Th>Đơn</Table.Th>
                  <Table.Th>Trạng Thái</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {data.items.map((payment, index) => (
                  <Table.Tr key={payment.sepayID}>
                    <Table.Td c="dimmed">{paged.offset + index + 1}</Table.Td>
                    <Table.Td>{formatTime(payment.createdAt)}</Table.Td>
                    <Table.Td>{formatVND(payment.amount)}đ</Table.Td>
                    <Table.Td maw={260}>
                      <Text fz="sm" lineClamp={2}>
                        {payment.content || '—'}
                      </Text>
                      {payment.note && (
                        <Text fz="xs" c="dimmed">
                          {payment.note}
                          {payment.resolvedBy ? ` · ${payment.resolvedBy}` : ''}
                        </Text>
                      )}
                    </Table.Td>
                    <Table.Td>{payment.orderCode ?? '—'}</Table.Td>
                    <Table.Td>
                      <StatusBadge label={paymentLabels[payment.status]} />
                    </Table.Td>
                    <Table.Td>
                      {payment.status === 'pending' && (
                        <Group gap={6} wrap="nowrap">
                          <Button size="xs" color="pink" onClick={() => setAction({ kind: 'credit', payment })}>
                            Cộng Tiền
                          </Button>
                          <Button size="xs" variant="subtle" color="gray" onClick={() => setAction({ kind: 'dismiss', payment })}>
                            Bỏ Qua
                          </Button>
                        </Group>
                      )}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Loading>
      <Pager page={paged.page} hasNext={paged.hasNext} loading={paged.loading} onPrev={paged.prev} onNext={paged.next} />
      <Modal opened={!!action} onClose={() => setAction(null)} title={action?.kind === 'credit' ? 'Cộng Tiền Cho Giao Dịch' : 'Bỏ Qua Giao Dịch'} centered>
        {action?.kind === 'credit' && <CreditPaymentForm payment={action.payment} onDone={done} />}
        {action?.kind === 'dismiss' && <DismissPaymentForm payment={action.payment} onDone={done} />}
      </Modal>
    </Stack>
  );
}
function AdjustForm({ user, onSaved }: { user: AdminUserDetailDTO; onSaved: (DTO: AdminUserDetailDTO) => void }) {
  const [delta, setDelta] = useState<number | string>('');
  const [note, setNote] = useState('');
  const save = useCallAPI((_signal: AbortSignal, body: { delta: number; note: string }) => adminService.adjustCredits(user.ID, body));
  const confirm = useConfirm();
  const amount = Number(delta);
  const valid = Number.isInteger(amount) && amount !== 0 && user.credits + amount >= 0 && note.trim().length > 0;
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!(await confirm({ title: amount > 0 ? `Cộng ${creditText(amount)}?` : `Trừ ${creditText(-amount)}?`, message: `Tài Khoản ${user.username} Sẽ Từ ${creditText(user.credits)} Thành ${creditText(user.credits + amount)}\nLý Do: ${note.trim()}`, confirmLabel: 'Xác Nhận', color: amount > 0 ? 'pink' : 'red' }))) return;
    const DTO = await save.run({ delta: amount, note: note.trim() });
    if (DTO) {
      setDelta('');
      setNote('');
      onSaved(DTO);
    }
  };
  return (
    <form onSubmit={(e) => void onSubmit(e)}>
      <Group align="flex-end" gap="sm" wrap="wrap">
        <CreditInput label="Thêm / Bớt Số Dư" placeholder="Ví Dụ: 29.000 Hoặc -29.000" w={220} min={-maxCredits} max={maxCredits} value={delta} onChange={setDelta} />
        <TextInput label="Lý Do" maxLength={200} style={{ flex: 1, minWidth: 200 }} value={note} onChange={(e) => setNote(e.currentTarget.value)} />
        <Button type="submit" color="pink" loading={save.loading} disabled={!valid}>
          Lưu
        </Button>
      </Group>
      {getErrorMessage(save.error) && (
        <Alert color="red" mt="sm">
          {getErrorMessage(save.error)}
        </Alert>
      )}
    </form>
  );
}
function UserDetail({ userID, onChanged }: { userID: string; onChanged: () => void }) {
  const { data, error } = useLoad(adminService.user, userID);
  const [user, setUser] = useState<AdminUserDetailDTO | null>(null);
  useEffect(() => setUser(data), [data]);
  if (error) return <Alert color="red">{getErrorMessage(error)}</Alert>;
  if (!user) return <Skeleton h={240} radius="md" />;
  return (
    <Stack gap="lg">
      <SimpleGrid cols={{ base: 1, xs: 3 }}>
        <Stat label="Số Dư" value={creditText(user.credits)} />
        <Stat label="Thiệp" value={String(user.invitations)} />
        <Stat label="Đăng Nhập" value={[user.hasPassword && 'Mật Khẩu', user.googleLinked && 'Google'].filter(Boolean).join(' + ') || '—'} />
      </SimpleGrid>
      <Text fz="sm" c="dimmed">
        {user.email} · Tham Gia {formatTime(user.createdAt)}
      </Text>
      <AdjustForm
        user={user}
        onSaved={(DTO) => {
          setUser(DTO);
          onChanged();
        }}
      />
      <div>
        <Title order={5} mb="xs">
          Lịch Sử Số Dư
        </Title>
        {user.entries.length === 0 ? (
          <Text fz="sm" c="dimmed">
            Chưa Có
          </Text>
        ) : (
          <Table fz="sm" verticalSpacing={6}>
            <Table.Tbody>
              {user.entries.map((entry) => (
                <Table.Tr key={entry.ID}>
                  <Table.Td>{formatTime(entry.createdAt)}</Table.Td>
                  <Table.Td>
                    {reasonLabels[entry.reason]}
                    {entry.note ? ` · ${entry.note}` : ''}
                  </Table.Td>
                  <Table.Td c={entry.delta > 0 ? 'green' : 'pink'} fw={600}>
                    {entry.delta > 0 ? '+' : ''}{creditText(entry.delta)}
                  </Table.Td>
                  <Table.Td c="dimmed">Còn {creditText(entry.balance)}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        )}
      </div>
      <div>
        <Title order={5} mb="xs">
          Đơn Mua
        </Title>
        {user.orders.length === 0 ? (
          <Text fz="sm" c="dimmed">
            Chưa Có
          </Text>
        ) : (
          <Table fz="sm" verticalSpacing={6}>
            <Table.Tbody>
              {user.orders.map((order) => (
                <Table.Tr key={order.code}>
                  <Table.Td>{formatTime(order.createdAt)}</Table.Td>
                  <Table.Td>{order.code}</Table.Td>
                  <Table.Td>
                    {creditText(order.credits)} · {formatVND(order.amount)}đ
                  </Table.Td>
                  <Table.Td>
                    <StatusBadge label={orderLabels[order.status]} />
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        )}
      </div>
    </Stack>
  );
}
const slugOf = (link: string) => /invitation\/([^/?#\s]+)/.exec(link)?.[1] ?? link.trim();
function PermanentForm() {
  const [link, setLink] = useState('');
  const save = useCallAPI((_signal: AbortSignal, slug: string, isPermanent: boolean) => adminService.setPermanent(slug, isPermanent));
  const confirm = useConfirm();
  const slug = slugOf(link);
  const submit = async (isPermanent: boolean) => {
    const title = isPermanent ? 'Giữ Thiệp Này Vĩnh Viễn?' : 'Trả Thiệp Về Thời Hạn Thường?';
    const message = isPermanent ? `Thiệp ${slug} Sẽ Không Tự Động Bị Xóa` : `Thiệp ${slug} Sẽ Tự Động Bị Xóa Khi Hết Hạn`;
    if (await confirm({ title, message, confirmLabel: 'Xác Nhận', color: isPermanent ? 'pink' : 'red' })) await save.run(slug, isPermanent);
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submit(true);
      }}
    >
      <Group align="flex-end" gap="sm">
        <TextInput label="Giữ Thiệp Vĩnh Viễn" placeholder="Dán Link Thiệp Khách Gửi" style={{ flex: 1, minWidth: 240 }} maxLength={300} value={link} onChange={(e) => setLink(e.currentTarget.value)} />
        <Button type="submit" color="pink" loading={save.loading} disabled={!slug}>
          Giữ Vĩnh Viễn
        </Button>
        <Button variant="default" disabled={!slug || save.loading} onClick={() => void submit(false)}>
          Bỏ
        </Button>
      </Group>
      {save.error ? (
        <Alert color="red" mt="sm">
          {getErrorMessage(save.error)}
        </Alert>
      ) : (
        save.data && (
          <Alert color="green" mt="sm">
            {save.data.title}: {save.data.isPermanent ? 'Đã Giữ Vĩnh Viễn' : `Có Hiệu Lực Đến ${save.data.expiresAt ? formatTime(save.data.expiresAt) : '—'}`}
          </Alert>
        )
      )}
    </form>
  );
}
function UsersTab() {
  const [input, setInput] = useState('');
  const [filters, setFilters] = useState<UserFilters>({ query: '', range: [null, null] });
  const [selected, setSelected] = useState<AdminUserDTO | null>(null);
  const paged = usePaged(adminService.users, filters);
  const { data, error, reload } = paged;
  return (
    <Stack gap="md">
      <PermanentForm />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setFilters({ ...filters, query: input.trim().toLowerCase() });
        }}
      >
        <Group gap="sm" align="flex-end">
          <TextInput placeholder="Email, Tên Đăng Nhập Hoặc Mã Người Dùng" leftSection={<IconSearch size={16} />} style={{ flex: 1, minWidth: 240 }} maxLength={320} value={input} onChange={(e) => setInput(e.currentTarget.value)} />
          <Button type="submit" variant="light" color="pink">
            Tìm
          </Button>
          <DateRange disabled={!!filters.query} onChange={(range) => setFilters({ ...filters, range })} />
        </Group>
        <Text fz="xs" c="dimmed" mt={6}>
          Tìm Theo Đầu Email Hoặc Đúng Tên Đăng Nhập. Lọc Ngày Tham Gia Chỉ Dùng Khi Không Tìm Kiếm
        </Text>
      </form>
      <Loading error={error}>
        {!data ? (
          <Skeleton h={200} radius="md" />
        ) : data.items.length === 0 ? (
          <Empty>Không Tìm Thấy Người Dùng</Empty>
        ) : (
          <Table.ScrollContainer minWidth={720} pos="relative">
            <LoadingOverlay visible={paged.loading} />
            <Table striped highlightOnHover verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th w={48}>#</Table.Th>
                  <Table.Th>Tên Đăng Nhập</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>Số Dư</Table.Th>
                  <Table.Th>Đăng Nhập</Table.Th>
                  <Table.Th>Tham Gia</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {data.items.map((user, index) => (
                  <Table.Tr key={user.ID}>
                    <Table.Td c="dimmed">{paged.offset + index + 1}</Table.Td>
                    <Table.Td fw={500}>{user.username}</Table.Td>
                    <Table.Td>{user.email}</Table.Td>
                    <Table.Td>{creditText(user.credits)}</Table.Td>
                    <Table.Td>{[user.hasPassword && 'Mật Khẩu', user.googleLinked && 'Google'].filter(Boolean).join(' + ') || '—'}</Table.Td>
                    <Table.Td>{formatTime(user.createdAt)}</Table.Td>
                    <Table.Td>
                      <Button size="xs" variant="light" color="pink" onClick={() => setSelected(user)}>
                        Chi Tiết
                      </Button>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Loading>
      <Pager page={paged.page} hasNext={paged.hasNext} loading={paged.loading} onPrev={paged.prev} onNext={paged.next} />
      <Modal opened={!!selected} onClose={() => setSelected(null)} title={selected?.username} size="xl" centered>
        {selected && <UserDetail userID={selected.ID} onChanged={() => void reload()} />}
      </Modal>
    </Stack>
  );
}
function OrdersTab() {
  const [input, setInput] = useState('');
  const [filters, setFilters] = useState<OrderFilters>({ show: 'pending', code: '', range: [null, null] });
  const paged = usePaged(adminService.orders, filters);
  const { data, error } = paged;
  return (
    <Stack gap="md">
      <Group gap="sm" align="flex-end" justify="space-between">
        <Group gap="sm" align="flex-end">
          <SegmentedControl disabled={!!filters.code} value={filters.show} onChange={(v) => setFilters({ ...filters, show: v as OrderStatus })} data={(Object.keys(orderLabels) as OrderStatus[]).map((value) => ({ value, label: orderLabels[value][0] }))} />
          <DateRange disabled={!!filters.code} onChange={(range) => setFilters({ ...filters, range })} />
        </Group>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setFilters({ ...filters, code: input.trim().toUpperCase() });
          }}
        >
          <Group gap="sm">
            <TextInput placeholder="Mã Đơn, Ví Dụ VOWS..." leftSection={<IconSearch size={16} />} w={220} maxLength={16} value={input} onChange={(e) => setInput(e.currentTarget.value)} />
            <Button type="submit" variant="light" color="pink">
              Tìm
            </Button>
          </Group>
        </form>
      </Group>
      <Loading error={error}>
        {!data ? (
          <Skeleton h={200} radius="md" />
        ) : data.items.length === 0 ? (
          <Empty>{filters.code ? 'Không Tìm Thấy Đơn Này' : 'Không Có Đơn Nào'}</Empty>
        ) : (
          <Table.ScrollContainer minWidth={760} pos="relative">
            <LoadingOverlay visible={paged.loading} />
            <Table striped highlightOnHover verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th w={48}>#</Table.Th>
                  <Table.Th>Thời Gian</Table.Th>
                  <Table.Th>Mã Đơn</Table.Th>
                  <Table.Th>Người Mua</Table.Th>
                  <Table.Th>Gói</Table.Th>
                  <Table.Th>Trạng Thái</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {data.items.map((order, index) => (
                  <Table.Tr key={order.code}>
                    <Table.Td c="dimmed">{paged.offset + index + 1}</Table.Td>
                    <Table.Td>{formatTime(order.createdAt)}</Table.Td>
                    <Table.Td>{order.code}</Table.Td>
                    <Table.Td>{order.username ?? '—'}</Table.Td>
                    <Table.Td>
                      {creditText(order.credits)} · {formatVND(order.amount)}đ
                    </Table.Td>
                    <Table.Td>
                      <StatusBadge label={orderLabels[order.status]} />
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Loading>
      {filters.code && (
        <Group>
          <Button
            size="xs"
            variant="subtle"
            color="gray"
            onClick={() => {
              setInput('');
              setFilters({ ...filters, code: '' });
            }}
          >
            Xem Lại Danh Sách
          </Button>
        </Group>
      )}
      <Pager page={paged.page} hasNext={paged.hasNext} loading={paged.loading} onPrev={paged.prev} onNext={paged.next} />
    </Stack>
  );
}
function CancelRewardForm({ reward, onDone }: { reward: AdminRewardDTO; onDone: () => void }) {
  const [note, setNote] = useState('');
  const save = useCallAPI((_signal: AbortSignal, value: string) => adminService.cancelReward(reward, value));
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (await save.run(note.trim())) onDone();
  };
  return (
    <form onSubmit={(e) => void onSubmit(e)}>
      <Stack gap="sm">
        <Text fz="sm">
          {creditText(reward.gold)} Của {reward.inviter ?? '—'}, Do {reward.friend ?? '—'} Đăng Thiệp
        </Text>
        <TextInput label="Lý Do (Ví Dụ: Đã Hoàn Tiền, Tự Giới Thiệu)" maxLength={200} value={note} onChange={(e) => setNote(e.currentTarget.value)} autoFocus />
        {getErrorMessage(save.error) && <Alert color="red">{getErrorMessage(save.error)}</Alert>}
        <Button type="submit" color="red" loading={save.loading} disabled={!note.trim()}>
          Hủy Khoản Thưởng
        </Button>
      </Stack>
    </form>
  );
}
function RewardsTab() {
  const [filters, setFilters] = useState<RewardFilters>({ show: 'pending' });
  const [target, setTarget] = useState<AdminRewardDTO | null>(null);
  const paged = usePaged(adminService.rewards, filters);
  const { data, error, reload } = paged;
  return (
    <Stack gap="md">
      <Group justify="space-between" align="flex-end">
        <SegmentedControl value={filters.show} onChange={(v) => setFilters({ show: v as RewardStatus })} data={(Object.keys(rewardLabels) as RewardStatus[]).map((value) => ({ value, label: rewardLabels[value][0] }))} />
        <Text fz="sm" c="dimmed">
          Khoản Đang Chờ Tự Vào Ví Sau 7 Ngày. Chỉ Hủy Được Khi Còn Đang Chờ
        </Text>
      </Group>
      <Loading error={error}>
        {!data ? (
          <Skeleton h={200} radius="md" />
        ) : data.items.length === 0 ? (
          <Empty>Không Có Khoản Thưởng Nào</Empty>
        ) : (
          <Table.ScrollContainer minWidth={860} pos="relative">
            <LoadingOverlay visible={paged.loading} />
            <Table striped highlightOnHover verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Thời Gian</Table.Th>
                  <Table.Th>Người Giới Thiệu</Table.Th>
                  <Table.Th>Bạn Bè</Table.Th>
                  <Table.Th>Thiệp</Table.Th>
                  <Table.Th>Thực Trả</Table.Th>
                  <Table.Th>Thưởng</Table.Th>
                  <Table.Th>Trạng Thái</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {data.items.map((reward) => (
                  <Table.Tr key={`${reward.friendID}${reward.kind}`}>
                    <Table.Td>{formatTime(reward.createdAt)}</Table.Td>
                    <Table.Td>{reward.inviter ?? '—'}</Table.Td>
                    <Table.Td>{reward.friend ?? '—'}</Table.Td>
                    <Table.Td>{reward.kind === 'first' ? 'Đầu Tiên' : 'Thứ Hai'}</Table.Td>
                    <Table.Td>{formatVND(reward.paid * 100)}đ</Table.Td>
                    <Table.Td>{creditText(reward.gold)}</Table.Td>
                    <Table.Td>
                      <StatusBadge label={rewardLabels[reward.status]} />
                      <Text fz="xs" c="dimmed">
                        {reward.status === 'pending' ? `Vào Ví Từ ${formatTime(reward.releaseAt)}` : [reward.note, reward.resolvedBy].filter(Boolean).join(' · ')}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      {reward.status === 'pending' && (
                        <Button size="xs" variant="subtle" color="red" onClick={() => setTarget(reward)}>
                          Hủy
                        </Button>
                      )}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Loading>
      <Pager page={paged.page} hasNext={paged.hasNext} loading={paged.loading} onPrev={paged.prev} onNext={paged.next} />
      <Modal opened={!!target} onClose={() => setTarget(null)} title="Hủy Khoản Thưởng" centered>
        {target && (
          <CancelRewardForm
            reward={target}
            onDone={() => {
              setTarget(null);
              void reload();
            }}
          />
        )}
      </Modal>
    </Stack>
  );
}
type WithdrawalAction = { kind: 'paid' | 'reject'; item: AdminWithdrawalDTO };
function CopyValue({ label, value, shown }: { label: string; value: string; shown?: string }) {
  return (
    <Group justify="space-between" wrap="nowrap" gap="sm">
      <div>
        <Text fz="xs" c="dimmed">
          {label}
        </Text>
        <Text fw={600} style={{ wordBreak: 'break-all' }}>
          {shown ?? value}
        </Text>
      </div>
      <CopyButton value={value}>
        {({ copied, copy }) => (
          <Button size="xs" variant="light" color="pink" onClick={copy} aria-label={`Sao Chép ${label}`}>
            {copied ? 'Đã Chép' : 'Chép'}
          </Button>
        )}
      </CopyButton>
    </Group>
  );
}
function ResolveWithdrawalForm({ action: { kind, item }, onDone }: { action: WithdrawalAction; onDone: () => void }) {
  const [note, setNote] = useState('');
  const save = useCallAPI((_signal: AbortSignal, value: string) => adminService.resolveWithdrawal(item, kind, value));
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (await save.run(note.trim())) onDone();
  };
  return (
    <form onSubmit={(e) => void onSubmit(e)}>
      <Stack gap="sm">
        {kind === 'paid' ? (
          <>
            <Text fz="sm">Chuyển Khoản Trong Ứng Dụng Ngân Hàng Trước, Rồi Bấm Xác Nhận</Text>
            <CopyValue label="Số Tiền" value={String(item.amount)} shown={`${formatVND(item.amount)}đ`} />
            <CopyValue label="Ngân Hàng" value={item.bank} />
            <CopyValue label="Số Tài Khoản" value={item.accountNumber} />
            <CopyValue label="Chủ Tài Khoản" value={item.accountName} />
          </>
        ) : (
          <Text fz="sm">
            {creditText(item.gold)} Sẽ Được Trả Lại Ví Của {item.username ?? '—'}. Khách Nhìn Thấy Lý Do Này
          </Text>
        )}
        <TextInput label={kind === 'paid' ? 'Mã Giao Dịch Ngân Hàng (Không Bắt Buộc)' : 'Lý Do Từ Chối'} maxLength={200} value={note} onChange={(e) => setNote(e.currentTarget.value)} />
        {getErrorMessage(save.error) && <Alert color="red">{getErrorMessage(save.error)}</Alert>}
        <Button type="submit" color={kind === 'paid' ? 'pink' : 'red'} loading={save.loading} disabled={kind === 'reject' && !note.trim()}>
          {kind === 'paid' ? `Tôi Đã Chuyển ${formatVND(item.amount)}đ` : 'Từ Chối & Trả Lại Tiền'}
        </Button>
      </Stack>
    </form>
  );
}
function WithdrawalsTab({ onChanged }: { onChanged: () => void }) {
  const [filters, setFilters] = useState<WithdrawalFilters>({ show: 'pending' });
  const [action, setAction] = useState<WithdrawalAction | null>(null);
  const paged = usePaged(adminService.withdrawals, filters);
  const { data, error, reload } = paged;
  return (
    <Stack gap="md">
      <Group justify="space-between" align="flex-end">
        <SegmentedControl value={filters.show} onChange={(v) => setFilters({ show: v as WithdrawalStatus })} data={(Object.keys(withdrawalLabels) as WithdrawalStatus[]).map((value) => ({ value, label: withdrawalLabels[value][0] }))} />
        <Text fz="sm" c="dimmed">
          Tiền Đã Trừ Khi Khách Gửi Yêu Cầu. Từ Chối Thì Tự Về Ví
        </Text>
      </Group>
      <Loading error={error}>
        {!data ? (
          <Skeleton h={200} radius="md" />
        ) : data.items.length === 0 ? (
          <Empty>Không Có Yêu Cầu Nào</Empty>
        ) : (
          <Table.ScrollContainer minWidth={860} pos="relative">
            <LoadingOverlay visible={paged.loading} />
            <Table striped highlightOnHover verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Thời Gian</Table.Th>
                  <Table.Th>Người Rút</Table.Th>
                  <Table.Th>Số Tiền</Table.Th>
                  <Table.Th>Tài Khoản Nhận</Table.Th>
                  <Table.Th>Trạng Thái</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {data.items.map((item) => (
                  <Table.Tr key={item.ID}>
                    <Table.Td>{formatTime(item.createdAt)}</Table.Td>
                    <Table.Td>{item.username ?? '—'}</Table.Td>
                    <Table.Td>
                      <Text fw={600}>{formatVND(item.amount)}đ</Text>
                      <Text fz="xs" c="dimmed">
                        {creditText(item.gold)}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text fz="sm">
                        {item.bank} · {item.accountNumber}
                      </Text>
                      <Text fz="xs" c="dimmed">
                        {item.accountName}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <StatusBadge label={withdrawalLabels[item.status]} />
                      {item.status !== 'pending' && (
                        <Text fz="xs" c="dimmed">
                          {[item.note, item.resolvedBy, item.resolvedAt && formatTime(item.resolvedAt)].filter(Boolean).join(' · ')}
                        </Text>
                      )}
                    </Table.Td>
                    <Table.Td>
                      {item.status === 'pending' && (
                        <Group gap={6} wrap="nowrap">
                          <Button size="xs" color="pink" onClick={() => setAction({ kind: 'paid', item })}>
                            Chuyển Tiền
                          </Button>
                          <Button size="xs" variant="subtle" color="gray" onClick={() => setAction({ kind: 'reject', item })}>
                            Từ Chối
                          </Button>
                        </Group>
                      )}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Loading>
      <Pager page={paged.page} hasNext={paged.hasNext} loading={paged.loading} onPrev={paged.prev} onNext={paged.next} />
      <Modal opened={!!action} onClose={() => setAction(null)} title={action?.kind === 'paid' ? 'Chuyển Tiền Cho Khách' : 'Từ Chối Yêu Cầu Rút'} centered>
        {action && (
          <ResolveWithdrawalForm
            action={action}
            onDone={() => {
              setAction(null);
              void reload();
              onChanged();
            }}
          />
        )}
      </Modal>
    </Stack>
  );
}
type OrderBy = 'site' | 'uses' | 'hidden';
const sameList = (a: string[], b: string[]) => JSON.stringify(a) === JSON.stringify(b);
function TemplatesTab() {
  const loaded = useLoad(adminService.templates);
  const [keys, setKeys] = useState<string[] | null>(null);
  const [hidden, setHidden] = useState<string[]>([]);
  const [product, setProduct] = useState<ProductKey>('wedding');
  const [orderBy, setOrderBy] = useState<OrderBy>('site');
  const [query, setQuery] = useState('');
  const save = useCallAPI(async (_signal: AbortSignal, before: TemplateStatsDTO, featured: string[], hiding: string[]) => {
    if (!sameList(featured, before.keys)) await adminService.setFeatured(featured);
    if (!sameList(hiding, before.hidden)) await adminService.setHidden(hiding);
    return true;
  });
  const [saved, setSaved] = useState(false);
  const reset = (data: TemplateStatsDTO) => {
    setKeys(data.keys);
    setHidden(data.hidden);
  };
  useEffect(() => {
    if (loaded.data) reset(loaded.data);
  }, [loaded.data]);
  const current = keys ?? [];
  const uses = loaded.data?.uses ?? {};
  const dirty = !!loaded.data && !!keys && (!sameList(current, loaded.data.keys) || !sameList(hidden, loaded.data.hidden));
  const flip = (list: string[], key: string) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]);
  const toggle = (key: string) => {
    setSaved(false);
    setKeys(flip(current, key));
  };
  const toggleHidden = (key: string) => {
    setSaved(false);
    setHidden(flip(hidden, key));
  };
  const needle = query.trim().toLowerCase();
  const hot = Object.entries(uses).filter(([, count]) => count > 0).sort((a, b) => b[1] - a[1]).map(([key]) => key);
  const all = templatesOf(product);
  const ordered = orderBy === 'uses' ? [...all].sort((a, b) => (uses[b.key] ?? 0) - (uses[a.key] ?? 0)) : withFeatured(all, { keys: loaded.data?.keys ?? [], hot, hidden: [] });
  const entries = ordered.filter((entry) => (orderBy !== 'hidden' || hidden.includes(entry.key)) && (!needle || entry.name.toLowerCase().includes(needle) || entry.key.toLowerCase().includes(needle)));
  const picked = current.filter((key) => templateByKey.get(key)?.product === product);
  const hiddenHere = hidden.filter((key) => templateByKey.get(key)?.product === product).length;
  const onSave = async () => {
    if (!loaded.data) return;
    if (await save.run(loaded.data, current, hidden)) setSaved(true);
    void loaded.reload();
  };
  return (
    <Stack gap="md">
      <Group justify="space-between" align="flex-end">
        <Group gap="sm" align="flex-end">
          <Select label="Loại Thiệp" data={products.map((item) => ({ value: item.key, label: item.name }))} value={product} onChange={(v) => v && setProduct(v as ProductKey)} allowDeselect={false} w={200} />
          <TextInput label="Tìm Mẫu" placeholder="Tên Mẫu" leftSection={<IconSearch size={16} />} value={query} onChange={(e) => setQuery(e.currentTarget.value)} w={220} />
          <SegmentedControl value={orderBy} onChange={(v) => setOrderBy(v as OrderBy)} data={[{ value: 'site', label: 'Thứ Tự Trên Web' }, { value: 'uses', label: 'Dùng Nhiều Nhất' }, { value: 'hidden', label: 'Đang Ẩn' }]} />
        </Group>
        <Group gap="sm">
          <Button variant="subtle" color="pink" disabled={!dirty || save.loading} onClick={() => loaded.data && reset(loaded.data)}>
            Hoàn Tác
          </Button>
          <Button color="pink" loading={save.loading} disabled={!dirty} onClick={() => void onSave()}>
            Lưu Thay Đổi
          </Button>
        </Group>
      </Group>
      <Text fz="sm" c="dimmed">
        {all.length} Mẫu {productByKey[product].name} · {picked.length} Mẫu Ghim Đầu · {hiddenHere} Mẫu Đang Ẩn. Bấm Vào Mẫu Để Ghim Hoặc Bỏ Ghim, Số Trên Mẫu Là Thứ Tự Ghim. Sau Mẫu Ghim Là Mẫu Được Dùng Nhiều, Rồi Đến Các Mẫu Còn Lại
      </Text>
      {getErrorMessage(save.error) && <Alert color="red">{getErrorMessage(save.error)}</Alert>}
      {saved && !dirty && <Alert color="green">Đã Lưu, Trang Mẫu Thiệp Cập Nhật Trong Khoảng 1 Phút</Alert>}
      <Loading error={loaded.error}>
        {!keys ? (
          <Skeleton h={320} radius="md" />
        ) : entries.length === 0 ? (
          <Empty>{orderBy === 'hidden' && !needle ? 'Không Có Mẫu Nào Đang Ẩn' : 'Không Tìm Thấy Mẫu'}</Empty>
        ) : (
          <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 6 }} spacing="md">
            {entries.map((entry) => {
              const order = picked.indexOf(entry.key);
              const off = hidden.includes(entry.key);
              return (
                <Card key={entry.key} withBorder radius="md" padding="xs" className={`${styles.card} ${order >= 0 ? styles.picked : ''}`}>
                  <button type="button" className={`${styles.pickArea} ${off ? styles.off : ''}`} aria-pressed={order >= 0} aria-label={`Ghim ${entry.name}`} onClick={() => toggle(entry.key)}>
                    <Thumb entry={entry} />
                    <Group justify="space-between" wrap="nowrap" mt="xs" gap={6}>
                      <Text fz="sm" fw={500} truncate>
                        {entry.name}
                      </Text>
                      {order >= 0 ? (
                        <Badge color="pink" variant="filled" circle>
                          {order + 1}
                        </Badge>
                      ) : (
                        <IconStar size={18} color="var(--cdRose)" />
                      )}
                    </Group>
                  </button>
                  <Group justify="space-between" wrap="nowrap" mt={4} gap={6}>
                    <Text fz="xs" c="dimmed">
                      {uses[entry.key] ?? 0} Lượt Dùng
                    </Text>
                    <Button size="compact-xs" variant="subtle" color={off ? 'green' : 'gray'} aria-label={`${off ? 'Hiện' : 'Ẩn'} ${entry.name}`} onClick={() => toggleHidden(entry.key)}>
                      {off ? 'Hiện Lại' : 'Ẩn'}
                    </Button>
                  </Group>
                </Card>
              );
            })}
          </SimpleGrid>
        )}
      </Loading>
    </Stack>
  );
}
function PricesTab() {
  const loaded = useLoad(adminService.prices);
  const [draft, setDraft] = useState<PricesDTO | null>(null);
  const [saved, setSaved] = useState(false);
  const confirm = useConfirm();
  const save = useCallAPI((_signal: AbortSignal, next: PricesDTO) => adminService.setPrices(next));
  useEffect(() => {
    if (loaded.data) setDraft(loaded.data);
  }, [loaded.data]);
  if (loaded.error) return <Alert color="red">{getErrorMessage(loaded.error)}</Alert>;
  if (!draft || !loaded.data) return <Skeleton h={320} radius="md" />;
  const base = loaded.data;
  const creditsOK = (value: number) => Number.isInteger(value) && value >= 1 && value <= maxCredits;
  const amountOK = (value: number) => Number.isInteger(value) && value >= 1000 && value <= 100000000;
  const valid = creditsOK(draft.secondWedding ?? defaultPrices.secondWedding) && products.every((p) => creditsOK(draft.products[p.key])) && creditPacks.every((p) => creditsOK(draft.packs[p.key].credits) && amountOK(draft.packs[p.key].amount));
  const second = draft.secondWedding ?? defaultPrices.secondWedding;
  const dirty = JSON.stringify(draft) !== JSON.stringify(base);
  const change = (next: PricesDTO) => {
    setSaved(false);
    setDraft(next);
  };
  const setPack = (key: PackKey, part: Partial<{ credits: number; amount: number }>) => change({ ...draft, packs: { ...draft.packs, [key]: { ...draft.packs[key], ...part } } });
  const onSave = async () => {
    const lines = [
      ...(draft.secondWedding !== base.secondWedding ? [`Thiệp Cưới Thứ Hai: ${creditText(base.secondWedding ?? 0)} → ${creditText(second)}`] : []),
      ...products.filter((p) => draft.products[p.key] !== base.products[p.key]).map((p) => `${p.name}: ${creditText(base.products[p.key])} → ${creditText(draft.products[p.key])}`),
      ...creditPacks.filter((p) => JSON.stringify(draft.packs[p.key]) !== JSON.stringify(base.packs[p.key])).map((p) => `Gói ${creditText(base.packs[p.key].credits)} · ${formatVND(base.packs[p.key].amount)}đ → ${creditText(draft.packs[p.key].credits)} · ${formatVND(draft.packs[p.key].amount)}đ`),
    ];
    if (!(await confirm({ title: 'Đổi Giá?', message: `${lines.join('\n')}\n\nGiá Mới Áp Dụng Ngay Cho Lần Đăng & Đơn Nạp Tiền Tiếp Theo. Thiệp Đã Đăng & Đơn Đã Tạo Giữ Nguyên Giá Cũ`, confirmLabel: 'Đổi Giá' }))) return;
    const next = await save.run(draft);
    if (!next) return;
    setSaved(true);
    void loaded.reload();
  };
  return (
    <Stack gap="lg">
      <Group justify="flex-end" gap="sm">
        <Button variant="subtle" color="pink" disabled={!dirty || save.loading} onClick={() => setDraft(base)}>
          Hoàn Tác
        </Button>
        <Button color="pink" loading={save.loading} disabled={!dirty || !valid} onClick={() => void onSave()}>
          Lưu Giá
        </Button>
      </Group>
      {getErrorMessage(save.error) && <Alert color="red">{getErrorMessage(save.error)}</Alert>}
      {saved && !dirty && <Alert color="green">Đã Lưu, Các Trang Cập Nhật Giá Trong Khoảng 1 Phút</Alert>}
      <div>
        <Text fw={600} mb="sm">
          Giá Đăng Từng Loại Thiệp
        </Text>
        <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
          {products.map((product) => (
            <CreditInput key={product.key} label={product.name} min={1} max={maxCredits} value={draft.products[product.key]} error={creditsOK(draft.products[product.key]) ? undefined : 'Từ 100đ Đến 100.000.000đ, Chẵn 100đ'} onChange={(v) => change({ ...draft, products: { ...draft.products, [product.key]: Number(v) } })} />
          ))}
          <CreditInput label="Thiệp Cưới Thứ Hai" min={1} max={maxCredits} value={second} error={creditsOK(second) ? undefined : 'Từ 100đ Đến 100.000.000đ, Chẵn 100đ'} onChange={(v) => change({ ...draft, secondWedding: Number(v) })} />
        </SimpleGrid>
      </div>
      <div>
        <Text fw={600} mb="sm">
          Gói Nạp Tiền
        </Text>
        <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
          {creditPacks.map((pack, i) => {
            const value = draft.packs[pack.key];
            return (
              <Card key={pack.key} withBorder radius="md" padding="md" className={styles.card}>
                <Stack gap="sm">
                  <Text fz="sm" fw={600}>
                    Gói {i + 1}
                  </Text>
                  <CreditInput label="Số Dư Nhận Được" min={1} max={maxCredits} value={value.credits} error={creditsOK(value.credits) ? undefined : 'Từ 100đ Đến 100.000.000đ, Chẵn 100đ'} onChange={(v) => setPack(pack.key, { credits: Number(v) })} />
                  <NumberInput label="Giá Bán" suffix="đ" thousandSeparator="." decimalSeparator="," min={1000} max={100000000} step={1000} allowDecimal={false} allowNegative={false} value={value.amount} error={amountOK(value.amount) ? undefined : 'Từ 1.000đ Đến 100.000.000đ'} onChange={(v) => setPack(pack.key, { amount: Number(v) })} />
                  <Text fz="xs" c="dimmed">
                    {creditsOK(value.credits) && amountOK(value.amount) ? `Tặng ${creditText(bonusOf(value))}` : '—'}
                  </Text>
                </Stack>
              </Card>
            );
          })}
        </SimpleGrid>
      </div>
    </Stack>
  );
}
function TrafficSection() {
  const [days, setDays] = useState(30);
  const series = useLoad(adminService.series, days);
  const points = series.data ?? [];
  const today = points[points.length - 1];
  const sum = (key: CountField) => points.reduce((total, p) => total + p[key], 0);
  const charts: { field: CountField; label: string; icon: ReactNode; note: string }[] = [
    { field: 'pageViews', label: 'Lượt Xem Trang', icon: <IconEye size={24} />, note: 'Các Trang Của Vows, Không Tính Trang Quản Trị & Trang Thiệp' },
    { field: 'visitors', label: 'Khách Ghé Thăm', icon: <IconUsers size={24} />, note: 'Mỗi Mạng Chỉ Tính 1 Lần Mỗi Ngày' },
    { field: 'cardViews', label: 'Lượt Mở Thiệp', icon: <IconHeart size={24} />, note: 'Khách Mở Thiệp Đã Đăng' },
  ];
  return (
    <Loading error={series.error}>
      <Stack gap="lg">
        <Group justify="flex-end">
          <SegmentedControl value={String(days)} onChange={(v) => setDays(Number(v))} data={ranges.map((value) => ({ value: String(value), label: `${value} Ngày` }))} />
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
          {charts.map((item) => (
            <KPI key={item.field} icon={item.icon} label={`${item.label} Hôm Nay`} value={today ? formatVND(today[item.field]) : '…'} caption={series.data ? `${formatVND(sum(item.field))} Trong ${days} Ngày Qua` : undefined} />
          ))}
        </SimpleGrid>
        {charts.map((item) => (
          <Panel key={item.field} title={`${item.label} Theo Ngày`} caption={item.note}>
            {series.data ? <CountChart points={points} field={item.field} label={item.label} /> : <Skeleton h={220} radius="md" />}
          </Panel>
        ))}
      </Stack>
    </Loading>
  );
}
type Section = 'overview' | 'traffic' | 'payments' | 'orders' | 'users' | 'rewards' | 'withdrawals' | 'prices' | 'templates' | 'music';
const sections: { key: Section; label: string; description: string; icon: ReactNode }[] = [
  { key: 'overview', label: 'Tổng Quan', description: 'Doanh Thu, Người Dùng & Thiệp Theo Thời Gian', icon: <IconLayoutDashboard size={20} /> },
  { key: 'traffic', label: 'Lượt Truy Cập', description: 'Lượt Xem Trang, Khách Ghé Thăm & Lượt Mở Thiệp Theo Ngày', icon: <IconChartBar size={20} /> },
  { key: 'payments', label: 'Giao Dịch', description: 'Chuyển Khoản Nhận Qua SePay, Xử Lý Giao Dịch Thiếu Tiền Hoặc Sai Nội Dung', icon: <IconCash size={20} /> },
  { key: 'orders', label: 'Đơn Hàng', description: 'Đơn Nạp Tiền Theo Trạng Thái & Ngày Tạo', icon: <IconShoppingBag size={20} /> },
  { key: 'users', label: 'Người Dùng', description: 'Tìm Tài Khoản, Xem Lịch Sử & Điều Chỉnh Số Dư', icon: <IconUsers size={20} /> },
  { key: 'rewards', label: 'Giới Thiệu', description: 'Tiền Thưởng Cho Người Giới Thiệu Bạn Bè', icon: <IconGift size={20} /> },
  { key: 'withdrawals', label: 'Rút Tiền', description: 'Yêu Cầu Rút Tiền Thưởng Cần Bạn Chuyển Khoản', icon: <IconBuildingBank size={20} /> },
  { key: 'prices', label: 'Giá', description: 'Giá Đăng Từng Loại Thiệp & Các Gói Nạp Tiền', icon: <IconCoin size={20} /> },
  { key: 'templates', label: 'Mẫu Thiệp', description: 'Ghim Mẫu Lên Đầu, Xem Lượt Dùng & Ẩn Mẫu Khỏi Kho Mẫu. Thiệp Khách Đã Tạo Không Bị Ảnh Hưởng Khi Ẩn Mẫu', icon: <IconStar size={20} /> },
  { key: 'music', label: 'Nhạc', description: 'Dán Link YouTube Vào, Bài Tự Có Trong Danh Sách Khách Chọn', icon: <IconMusic size={20} /> },
];
const isSection = (value: string): value is Section => sections.some((item) => item.key === value);
function AdminShell() {
  const { user, logout } = useAuth();
  const [opened, { toggle, close }] = useDisclosure();
  const [section, setSection] = useState<Section>('overview');
  const overview = useLoad(adminService.overview);
  const waiting: Partial<Record<Section, number>> = { payments: overview.data?.pendingPayments ?? 0, withdrawals: overview.data?.pendingWithdrawals ?? 0 };
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (isSection(hash)) setSection(hash);
  }, []);
  const go = (next: Section) => {
    setSection(next);
    window.history.replaceState(null, '', `#${next}`);
    window.scrollTo({ top: 0 });
    close();
  };
  const current = sections.find((item) => item.key === section) ?? sections[0];
  return (
    <AppShell header={{ height: 64 }} navbar={{ width: 248, breakpoint: 'sm', collapsed: { mobile: !opened } }} padding="lg">
      <AppShell.Header className={styles.header}>
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label="Mở Menu" />
            <Link href="/" aria-label="Về Trang Chủ">
              <BrandLogo />
            </Link>
            <Badge variant="light" color="pink">
              Quản Trị
            </Badge>
          </Group>
          <Group gap="xs" wrap="nowrap">
            <Text fz="sm" c="dimmed" visibleFrom="xs">
              {user?.name}
            </Text>
            <Tooltip label="Về Trang Chủ">
              <ActionIcon component={Link} href="/" variant="subtle" color="pink" size="lg" aria-label="Về Trang Chủ">
                <IconHome size={20} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="Đăng Xuất">
              <ActionIcon variant="subtle" color="pink" size="lg" aria-label="Đăng Xuất" onClick={() => void logout()}>
                <IconLogout size={20} />
              </ActionIcon>
            </Tooltip>
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar p="md" className={styles.navbar}>
        <Text className={styles.navLabel}>Quản Lý</Text>
        <Stack gap={4}>
          {sections.map((item) => (
            <NavLink
              key={item.key}
              className={styles.navLink}
              active={section === item.key}
              label={item.label}
              leftSection={item.icon}
              rightSection={(waiting[item.key] ?? 0) > 0 ? <Badge size="sm" color="orange" variant="filled" circle>{waiting[item.key]}</Badge> : undefined}
              onClick={() => go(item.key)}
            />
          ))}
        </Stack>
      </AppShell.Navbar>
      <AppShell.Main className={styles.main}>
        <Stack gap="lg" maw={1400} mx="auto">
          <div>
            <Title order={2}>{current.label}</Title>
            <Text c="dimmed" fz="sm">
              {current.description}
            </Text>
          </div>
          {section === 'overview' && <OverviewSection go={go} overview={overview} />}
          {section === 'traffic' && <TrafficSection />}
          {section !== 'overview' && section !== 'traffic' && (
            <Card withBorder radius="md" padding="lg" className={styles.card}>
              {section === 'payments' && <PaymentsTab />}
              {section === 'orders' && <OrdersTab />}
              {section === 'users' && <UsersTab />}
              {section === 'rewards' && <RewardsTab />}
              {section === 'withdrawals' && <WithdrawalsTab onChanged={() => void overview.reload()} />}
              {section === 'prices' && <PricesTab />}
              {section === 'templates' && <TemplatesTab />}
              {section === 'music' && <MusicTab />}
            </Card>
          )}
        </Stack>
      </AppShell.Main>
    </AppShell>
  );
}
export default function AdminPage() {
  const { user } = useAuth();
  if (!user?.isAdmin) return <NotFoundPage />;
  return <AdminShell />;
}
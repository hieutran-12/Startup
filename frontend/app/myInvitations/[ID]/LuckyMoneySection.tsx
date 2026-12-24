'use client';
import { ActionIcon, Alert, Badge, Button, Card, CopyButton, Group, NumberInput, Skeleton, Stack, Text, TextInput, Title } from '@mantine/core';
import { APIError, getErrorMessage, request, useConfirm } from '@/app/_components/shared';
import { formatDateTime, guestPath, lineError, singleLine } from '@/app/invitation/API';
import { denominations, formatMoney } from '@/app/templates/cards/luckyGoat/reward';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { IconPlus, IconTrash } from '@tabler/icons-react';
type Prize = { value: number; count: number; left: number };
type Guest = { code: string; name: string; amount: number | null; drawnAt: string | null };
type LuckyMoney = { version: number; budget: number; prizes: Prize[]; guests: Guest[] };
type Row = { key: string; code: string | null; name: string };
const minEnvelopes = 5;
const maxEnvelopes = 10;
const maxGuests = 30;
const maxBudget = 2_000_000;
const starter: Record<number, number> = { 10_000: 3, 20_000: 3, 50_000: 2, 100_000: 1, 200_000: 1 };
const service = {
  get: (ID: string, signal?: AbortSignal) => request<LuckyMoney>(`/invitations/${ID}/luckyMoney`, { signal }),
  save: (ID: string, version: number, body: { budget: number; prizes: { value: number; count: number }[]; guests: { code: string | null; name: string }[] }) => request<LuckyMoney>(`/invitations/${ID}/luckyMoney`, { method: 'PUT', body, headers: { 'If-Match': `"${version}"` } }),
};
const messageOf = (err: unknown) => (err instanceof APIError && err.details.length ? [...new Set(err.details.map((detail) => detail.message))].join('. ') : (getErrorMessage(err) ?? 'Có Lỗi Xảy Ra, Thử Lại Sau'));
const countsOf = (saved: LuckyMoney): Record<number, number> => (saved.version ? Object.fromEntries(saved.prizes.map((prize) => [prize.value, prize.count])) : starter);
const rowsOf = (saved: LuckyMoney): Row[] => (saved.guests.length ? saved.guests.map((guest) => ({ key: guest.code, code: guest.code, name: guest.name })) : [{ key: 'new0', code: null, name: '' }]);
export const isLuckyReady = (saved: LuckyMoney) => saved.version > 0 && saved.guests.length > 0;
export function LuckyMoneySection({ invitationID, slug, published, onReady, markDirty }: { invitationID: string; slug: string; published: boolean; onReady: (ready: boolean) => void; markDirty: (ID: string, dirty: boolean) => void }) {
  const [saved, setSaved] = useState<LuckyMoney | null>(null);
  const [budget, setBudget] = useState(500_000);
  const [counts, setCounts] = useState<Record<number, number>>(starter);
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const nextKey = useRef(1);
  const confirm = useConfirm();
  const ID = useId();
  const fill = useCallback(
    (data: LuckyMoney) => {
      setSaved(data);
      setBudget(data.version ? data.budget : 500_000);
      setCounts(countsOf(data));
      setRows(rowsOf(data));
      onReady(isLuckyReady(data));
    },
    [onReady],
  );
  useEffect(() => {
    const controller = new AbortController();
    service
      .get(invitationID, controller.signal)
      .then(({ data }) => fill(data))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setError(messageOf(err));
      });
    return () => controller.abort();
  }, [invitationID, fill]);
  const names = rows.filter((row) => row.name.trim() || row.code);
  const draft = JSON.stringify([budget, denominations.map((value) => counts[value] ?? 0), names.map((row) => [row.code, singleLine(row.name)])]);
  const original = saved?.version ? JSON.stringify([saved.budget, denominations.map((value) => countsOf(saved)[value] ?? 0), saved.guests.map((guest) => [guest.code, guest.name])]) : null;
  const dirty = !!saved && draft !== original;
  const typed = dirty && (!!saved?.version || names.length > 0);
  useEffect(() => {
    markDirty(ID, typed);
    return () => markDirty(ID, false);
  }, [markDirty, ID, typed]);
  if (!saved) {
    return (
      <Stack gap="md" id="luckyMoney" style={{ scrollMarginTop: 90 }}>
        <Title order={3}>Phong Bao Lì Xì</Title>
        {error ? <Alert color="red">{error}</Alert> : <Skeleton h={220} radius="md" />}
      </Stack>
    );
  }
  const guestOf = (code: string | null) => saved.guests.find((guest) => guest.code === code);
  const drawnOf = (value: number) => {
    const prize = saved.prizes.find((item) => item.value === value);
    return prize ? prize.count - prize.left : 0;
  };
  const envelopes = denominations.reduce((sum, value) => sum + (counts[value] ?? 0), 0);
  const total = denominations.reduce((sum, value) => sum + value * (counts[value] ?? 0), 0);
  const winners = saved.guests.filter((guest) => guest.amount !== null);
  const given = winners.reduce((sum, guest) => sum + (guest.amount ?? 0), 0);
  const problems = [
    envelopes < minEnvelopes || envelopes > maxEnvelopes ? `Cần Từ ${minEnvelopes} Đến ${maxEnvelopes} Phong Bao, Hiện Có ${envelopes}` : '',
    total > budget ? `Các Phong Bao Cộng Lại ${formatMoney(total)}, Vượt Ngân Sách ${formatMoney(total - budget)}` : '',
    names.length ? '' : 'Cần Có Ít Nhất Một Người Nhận',
    names.some((row) => lineError(row.name, 60, true)) ? 'Tên Người Nhận Không Được Để Trống & Tối Đa 60 Ký Tự' : '',
  ].filter(Boolean);
  const run = async (fn: () => Promise<{ data: LuckyMoney }>, saving: boolean) => {
    setBusy(true);
    setError(null);
    setDone(false);
    try {
      fill((await fn()).data);
      setDone(saving);
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setBusy(false);
    }
  };
  const save = () => void run(() => service.save(invitationID, saved.version, { budget, prizes: denominations.map((value) => ({ value, count: counts[value] ?? 0 })), guests: names.map((row) => ({ code: row.code, name: singleLine(row.name) })) }), true);
  const refresh = async () => {
    if (typed && !(await confirm({ title: 'Bỏ Thay Đổi Chưa Lưu?', message: 'Làm Mới Sẽ Lấy Lại Bản Đã Lưu Của Phong Bao & Danh Sách Người Nhận', confirmLabel: 'Bỏ Thay Đổi', color: 'red' }))) return;
    void run(() => service.get(invitationID), false);
  };
  const remove = async (row: Row) => {
    if (row.code && !(await confirm({ title: `Bỏ ${row.name || 'Người Này'} Khỏi Danh Sách?`, message: 'Link Lì Xì Riêng Của Người Này Sẽ Không Dùng Được Nữa Sau Khi Bạn Lưu', confirmLabel: 'Bỏ Khỏi Danh Sách', color: 'red' }))) return;
    setRows((list) => list.filter((item) => item.key !== row.key));
  };
  return (
    <Stack gap="md" id="luckyMoney" style={{ scrollMarginTop: 90 }}>
      <Group justify="space-between">
        <Title order={3}>Phong Bao Lì Xì</Title>
        {saved.version > 0 && (
          <Button variant="subtle" color="pink" size="xs" loading={busy} onClick={() => void refresh()}>
            Làm Mới
          </Button>
        )}
      </Group>
      <Text fz="sm" c="dimmed">
        Mỗi Người Chỉ Rút Được Một Phong Bao & Tổng Tiền Không Bao Giờ Vượt Ngân Sách. Vows Không Giữ & Không Chuyển Tiền: Bạn Xem Ai Rút Được Bao Nhiêu Ở Đây Rồi Tự Trao Cho Họ
      </Text>
      {winners.length > 0 && (
        <Alert color="green" title={`Đã Trao ${winners.length} Phong Bao · ${formatMoney(given)}`}>
          Còn Lại {saved.prizes.reduce((sum, prize) => sum + prize.left, 0)} Phong Bao
        </Alert>
      )}
      <Card withBorder radius="md" padding="lg">
        <Stack gap="sm">
          <NumberInput label="Tổng Ngân Sách" suffix="đ" thousandSeparator="." decimalSeparator="," allowNegative={false} allowDecimal={false} step={10_000} min={0} max={maxBudget} value={budget} onChange={(value) => setBudget(Number(value) || 0)} />
          {denominations.map((value) => {
            const drawn = drawnOf(value);
            return (
              <Group key={value} justify="space-between" wrap="nowrap">
                <div>
                  <Text fw={600}>{formatMoney(value)}</Text>
                  {drawn > 0 && (
                    <Text fz="xs" c="dimmed">
                      Đã Trao {drawn}
                    </Text>
                  )}
                </div>
                <NumberInput aria-label={`Số Phong Bao ${formatMoney(value)}`} w={110} min={drawn} max={maxEnvelopes} allowDecimal={false} allowNegative={false} clampBehavior="strict" value={counts[value] ?? 0} onChange={(count) => setCounts((all) => ({ ...all, [value]: Number(count) || 0 }))} />
              </Group>
            );
          })}
          <Text fw={600} c={envelopes < minEnvelopes || envelopes > maxEnvelopes || total > budget ? 'red' : undefined}>
            {envelopes} Phong Bao · {formatMoney(total)} / {formatMoney(budget)}
          </Text>
        </Stack>
      </Card>
      <Stack gap="xs">
        <Text fw={600}>Người Nhận ({names.length})</Text>
        <Text fz="sm" c="dimmed">
          Mỗi Người Có Một Link Riêng. {published ? 'Sao Chép & Gửi Đúng Link Cho Từng Người, Vì Ai Cầm Link Là Người Đó Được Rút' : 'Link Hiện Ra Sau Khi Bạn Lưu & Đăng Thiệp'}
        </Text>
        {rows.map((row, i) => {
          const guest = guestOf(row.code);
          return (
            <Card key={row.key} withBorder radius="md" padding="sm">
              <Group wrap="nowrap" gap="xs">
                <TextInput aria-label={`Tên Người Nhận ${i + 1}`} placeholder="Ví Dụ: Bé Na" maxLength={60} style={{ flex: 1 }} value={row.name} onChange={(e) => {
                    const name = e.currentTarget.value;
                    setRows((list) => list.map((item) => (item.key === row.key ? { ...item, name } : item)));
                  }} />
                {guest?.amount == null && (
                  <ActionIcon variant="subtle" color="red" size={44} aria-label={`Bỏ ${row.name || `Người Nhận ${i + 1}`}`} onClick={() => void remove(row)}>
                    <IconTrash size={18} />
                  </ActionIcon>
                )}
              </Group>
              {guest && (
                <Group justify="space-between" gap="xs" mt="xs">
                  <Group gap={6}>
                    {guest.amount !== null ? (
                      <Badge color="green" variant="light">
                        Nhận {formatMoney(guest.amount)}
                      </Badge>
                    ) : (
                      <Badge color="gray" variant="light">
                        Chưa Mở Phong Bao
                      </Badge>
                    )}
                    {guest.drawnAt && (
                      <Text fz="xs" c="dimmed">
                        {formatDateTime(guest.drawnAt)}
                      </Text>
                    )}
                  </Group>
                  {published && (
                    <CopyButton value={`${window.location.origin}${guestPath(slug)}?loc=${guest.code}`}>
                      {({ copied, copy }) => (
                        <Button size="xs" mih={36} variant="light" color="pink" radius="md" onClick={copy}>
                          {copied ? 'Đã Sao Chép' : 'Sao Chép Link Riêng'}
                        </Button>
                      )}
                    </CopyButton>
                  )}
                </Group>
              )}
            </Card>
          );
        })}
        <Group>
          <Button variant="light" color="pink" radius="md" leftSection={<IconPlus size={16} />} disabled={rows.length >= maxGuests} onClick={() => setRows((list) => [...list, { key: `new${nextKey.current++}`, code: null, name: '' }])}>
            Thêm Người Nhận
          </Button>
        </Group>
        {names.length > envelopes && (
          <Alert color="orange">
            Có {names.length} Người Nhưng Chỉ {envelopes} Phong Bao. {names.length - envelopes} Người Mở Sau Cùng Sẽ Thấy Thông Báo Đã Trao Hết
          </Alert>
        )}
      </Stack>
      {dirty && problems.length > 0 && <Alert color="orange">{problems.join('. ')}</Alert>}
      {error && <Alert color="red">{error}</Alert>}
      {done && !dirty && <Alert color="green">Đã Lưu</Alert>}
      <Group justify="flex-end">
        <Button color="pink" radius="md" loading={busy} disabled={!dirty || problems.length > 0} onClick={save}>
          Lưu Phong Bao & Người Nhận
        </Button>
      </Group>
    </Stack>
  );
}

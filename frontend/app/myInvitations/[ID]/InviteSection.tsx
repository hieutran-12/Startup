'use client';
import { ActionIcon, Alert, Button, CopyButton, Group, ScrollArea, Select, Skeleton, Stack, Text, TextInput, Textarea } from '@mantine/core';
import { getErrorMessage, request, useConfirm } from '@/app/_components/shared';
import { guestPath, lineError, singleLine } from '@/app/invitation/API';
import type { RecipientSide } from '@/app/invitation/InvitationView';
import { type FormEvent, useEffect, useState } from 'react';
import { readNames } from './guestNames';
import { shareImagePath } from '@/app/invitation/shareImage';
import { IconTrash } from '@tabler/icons-react';
type Guest = { code: string; name: string; side: RecipientSide | null };
const service = {
  list: (ID: string, signal?: AbortSignal) => request<Guest[]>(`/invitations/${ID}/guests`, { signal }),
  add: (ID: string, body: { name: string; side: RecipientSide | null }) => request<Guest[]>(`/invitations/${ID}/guests`, { method: 'POST', body }),
  addList: (ID: string, body: { names: string[]; side: RecipientSide | null }) => request<Guest[]>(`/invitations/${ID}/guests/list`, { method: 'POST', body }),
  remove: (ID: string, code: string) => request<Guest[]>(`/invitations/${ID}/guests/${code}`, { method: 'DELETE' }),
};
const sides = [
  { value: 'both', label: 'Link Chung' },
  { value: 'groom', label: 'Nhà Trai' },
  { value: 'bride', label: 'Nhà Gái' },
];
const sideLabel = (side: RecipientSide | null) => sides.find((item) => item.value === (side ?? 'both'))?.label;
const maxName = 60;
const maxGuests = 500;
const shownProblems = 5;
export function InviteSection({ invitationID, slug, revision, bySide, hasPhoto }: { invitationID: string; slug: string; revision: number; bySide: boolean; hasPhoto: boolean }) {
  const [guests, setGuests] = useState<Guest[] | null>(null);
  const [name, setName] = useState('');
  const [pasting, setPasting] = useState(false);
  const [text, setText] = useState('');
  const [added, setAdded] = useState<number | null>(null);
  const [side, setSide] = useState('both');
  const [shown, setShown] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const confirm = useConfirm();
  useEffect(() => setCanShare(typeof navigator.share === 'function'), []);
  useEffect(() => {
    const controller = new AbortController();
    service
      .list(invitationID, controller.signal)
      .then(({ data }) => setGuests(data))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setError(getErrorMessage(err));
      });
    return () => controller.abort();
  }, [invitationID]);
  const run = async (call: () => Promise<{ data: Guest[] }>) => {
    setBusy(true);
    setError(null);
    setAdded(null);
    try {
      const { data } = await call();
      setGuests(data);
      return data;
    } catch (err) {
      setError(getErrorMessage(err));
      return null;
    } finally {
      setBusy(false);
    }
  };
  const problem = name ? lineError(name, maxName) : undefined;
  const recipient = side === 'both' ? null : (side as RecipientSide);
  const list = readNames(text, maxName, guests?.filter((guest) => guest.side === recipient).map((guest) => guest.name) ?? []);
  const room = maxGuests - (guests?.length ?? 0);
  const addList = async (e: FormEvent) => {
    e.preventDefault();
    if (!guests || !list.names.length || list.names.length > room || busy) return;
    const before = guests.length;
    const data = await run(() => service.addList(invitationID, { names: list.names, side: recipient }));
    if (!data) return;
    setText(list.problems.map((item) => item.line).join('\n'));
    setAdded(data.length - before);
    setShown(data[0]?.code ?? null);
  };
  const add = async (e: FormEvent) => {
    e.preventDefault();
    const value = singleLine(name);
    if (!value || problem || busy) return;
    const data = await run(() => service.add(invitationID, { name: value, side: recipient }));
    if (!data) return;
    setName('');
    setShown(data[0]?.code ?? null);
  };
  const remove = async (guest: Guest) => {
    if (await confirm({ title: `Bỏ ${guest.name} Khỏi Danh Sách?`, message: 'Link Đã Gửi Vẫn Mở Được Thiệp, Nhưng Không Còn Hiện Tên Người Này', confirmLabel: 'Bỏ Khỏi Danh Sách', color: 'red' })) await run(() => service.remove(invitationID, guest.code));
  };
  const linkOf = (guest: Guest) => `${window.location.origin}${guestPath(slug)}${guest.side ? `/${guest.side}` : ''}?to=${guest.code}`;
  const send = (guest: Guest) => void navigator.share({ url: linkOf(guest) }).catch(() => undefined);
  const preview = guests?.find((guest) => guest.code === shown) ?? guests?.[0];
  return (
    <Stack gap="md">
      <Text fz="sm" c="dimmed">
        Mỗi Khách Một Link Riêng, Có Tên Trên Ảnh & Trên Thiệp
      </Text>
      <form onSubmit={(e) => void (pasting ? addList(e) : add(e))}>
        <Stack gap="sm">
          <Group gap="sm" align="flex-start">
            {!pasting && <TextInput aria-label="Tên Khách Mời" placeholder="Ví Dụ: Anh Tuấn & Gia Đình" autoComplete="off" style={{ flex: '2 1 160px' }} value={name} error={problem} onChange={(e) => setName(e.currentTarget.value)} />}
            {bySide && <Select aria-label="Khách Của Bên Nào" data={sides} allowDeselect={false} style={{ flex: '1 0 150px' }} value={side} onChange={(value) => setSide(value ?? 'both')} />}
          </Group>
          {pasting && (
            <>
              <Textarea aria-label="Danh Sách Khách Mời" placeholder={'Mỗi Dòng Một Khách\nAnh Tuấn & Gia Đình\nCô Hoa'} autosize minRows={5} maxRows={12} autoComplete="off" value={text} onChange={(e) => setText(e.currentTarget.value)} />
              {!!text.trim() && (
                <Text fz="sm" c="dimmed" aria-live="polite">
                  {list.names.length} Khách Mới{list.repeated > 0 && `, Bỏ ${list.repeated} Tên Trùng`}{list.problems.length > 0 && `, ${list.problems.length} Dòng Cần Sửa`}
                </Text>
              )}
              {list.problems.slice(0, shownProblems).map((item, index) => (
                <Text key={index} fz="sm" c="red" style={{ overflowWrap: 'anywhere' }}>
                  “{item.line.trim().slice(0, 40)}”: {item.reason}
                </Text>
              ))}
              {list.names.length > room && <Alert color="red">Mỗi Thiệp Tối Đa {maxGuests} Khách, Bạn Còn Thêm Được {Math.max(0, room)}</Alert>}
            </>
          )}
          <Button type="submit" loading={busy} disabled={pasting ? !guests || !list.names.length || list.names.length > room : !singleLine(name) || !!problem}>
            {pasting ? (list.names.length ? `Tạo ${list.names.length} Link Mời` : 'Tạo Link Mời') : 'Tạo Link Mời'}
          </Button>
          <Button type="button" variant="subtle" disabled={busy} onClick={() => setPasting((value) => !value)}>
            {pasting ? 'Thêm Từng Khách' : 'Dán Cả Danh Sách'}
          </Button>
        </Stack>
      </form>
      {error && <Alert color="red">{error}</Alert>}
      {added !== null && <Alert color="green">Đã Thêm {added} Khách</Alert>}
      {!guests && !error && <Skeleton h={120} radius="md" />}
      {preview && (
        <Stack gap={6}>
          <img src={shareImagePath(slug, preview.side, preview.code, String(revision))} alt={`Ảnh Mời ${preview.name}`} width={1200} height={630} style={{ width: '100%', height: 'auto', borderRadius: 12 }} />
          <Text fz="xs" c="dimmed">
            Ảnh {preview.name} Sẽ Thấy Khi Nhận Link{!hasPhoto && '. Thêm Ảnh Vào Thiệp Để Ảnh Của Bạn Hiện Bên Trái'}
          </Text>
        </Stack>
      )}
      {!!guests?.length && (
        <ScrollArea.Autosize mah={420} type="auto" offsetScrollbars="present">
          {guests.map((guest) => (
            <Group key={guest.code} gap="xs" py="xs" style={{ borderTop: '1px solid var(--cdLine)' }}>
              <button type="button" aria-label={`Xem Ảnh Mời ${guest.name}`} aria-pressed={preview?.code === guest.code} onClick={() => setShown(guest.code)} style={{ flex: '1 1 140px', minWidth: 0, minHeight: 44, padding: 0, border: 0, background: 'none', color: 'inherit', font: 'inherit', textAlign: 'left', cursor: 'pointer' }}>
                <Text fw={600} fz="sm" style={{ overflowWrap: 'anywhere' }}>
                  {guest.name}
                </Text>
                {guest.side && (
                  <Text fz="xs" c="dimmed">
                    {sideLabel(guest.side)}
                  </Text>
                )}
              </button>
              <Group gap={6} wrap="nowrap">
                <CopyButton value={linkOf(guest)}>
                  {({ copied, copy }) => (
                    <Button variant="outline" px="sm" onClick={copy}>
                      {copied ? 'Đã Chép' : 'Sao Chép'}
                    </Button>
                  )}
                </CopyButton>
                {canShare && (
                  <Button px="sm" onClick={() => send(guest)}>
                    Gửi
                  </Button>
                )}
                <ActionIcon variant="subtle" color="red" size={44} aria-label={`Bỏ ${guest.name}`} disabled={busy} onClick={() => void remove(guest)}>
                  <IconTrash size={18} />
                </ActionIcon>
              </Group>
            </Group>
          ))}
        </ScrollArea.Autosize>
      )}
    </Stack>
  );
}
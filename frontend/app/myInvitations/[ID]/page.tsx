'use client';
import { ActionIcon, Alert, Badge, Button, Card, Checkbox, ColorInput, ColorSwatch, Container, CopyButton, Divider, FileButton, Group, HueSlider, Modal, NumberInput, PasswordInput, Select, ScrollArea, SimpleGrid, Skeleton, Stack, Switch, Text, TextInput, Textarea, ThemeIcon, Title } from '@mantine/core';
import { type ContentPatch, type InvitationDTO, type InvitationUpdateBody, clean, cleanText, formatDateTime, formatDay, guestPath, invitationService, isPublished, lineError, noErrors, singleLine, textError, timeError, URLError } from '@/app/invitation/API';
import { type BirthOrder, type CardDTO, type CelebrantDTO, InvitationRender, type ParentDTO, type PersonDTO, type PublicInvitationDTO, type RecipientSide, type ScheduleItemDTO, publicService } from '@/app/invitation/InvitationView';
import { APIError, ActiveProduct, NotFoundPage, authService, routes, getErrorMessage, request, useAuth, useCallAPI, useConfirm, usePrices, useTemplateOrder } from '@/app/_components/shared';
import { type FormEvent, type ReactNode, createContext, use, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { type Product, type ProductKey, galleryPhotos, maxDressColors, productByKey, retentionNoteOf, templatesPath } from '@/app/_lib/products';
import { accentOf, canTheme, hueFromSlider, loadSheet, sheetOf, shiftColor, sliderFromHue, themeChoices } from '@/app/templates/cards/theme';
import { DndContext, type DragEndEvent, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable';
import { IconAlertTriangle, IconArrowLeft, IconArrowUpRight, IconCheck, IconPlus, IconTrash } from '@tabler/icons-react';
import { Appear, Chip, Chips, DrawnCheck, Notice, Phase, QRIn, Swap, useSheetTransition } from './Motion';
import { MotionRoot } from '@/app/_components/Motion';
import { useDesignMeta } from '@/app/templates/kit/TemplateView';
import type { CardModuleInfo } from '@/app/templates/cards/kit';
import { LuckyMoneySection } from './LuckyMoneySection';
import { SecondCard, SharePanel, hasSideLinks } from './SharePanel';
import { type Typed, spotOf, storedValue, typedError, typedPatch, typedValue, withTyped } from './typed';
import { GuestbookSections } from './GuestbookSections';
import { Heading, Panel } from '@/app/_components/Controls';
import type { CardTyping } from '@/app/invitation/typing';
import { InviteSection } from './InviteSection';
import { MusicSlot } from '@/app/music/MusicSlot';
import { DateInput, TimePicker } from '@mantine/dates';
import { templatesOf } from '@/app/templates/catalog';
import { useElementSize } from '@mantine/hooks';
import { creditText } from '@/app/account/packs';
import { Checkout } from '@/app/account/Checkout';
import { useRouter } from 'next/navigation';
import { CSS } from '@dnd-kit/utilities';
import styles from './page.module.css';
import Link from 'next/link';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
type EventType = 'engagement' | 'familyCeremony' | 'religiousCeremony' | 'reception' | 'party' | 'meetup' | 'other';
type HostSide = 'groom' | 'bride' | 'both';
type EventDTO = {
  ID: string;
  eventType: EventType;
  hostSide: HostSide;
  eventName: string | null;
  eventDate: string | null;
  startTime: string | null;
  venueName: string | null;
  address: string | null;
  mapsURL: string | null;
  displayName: string;
};
type EventBody = {
  eventType: EventType;
  hostSide: HostSide;
  eventName: string | null;
  eventDate: string | null;
  startTime: string | null;
  venueName: string | null;
  address: string | null;
  mapsURL: string | null;
};
const ifMatch = (ETag: string | null): Record<string, string> => (ETag ? { 'If-Match': ETag } : {});
const eventService = {
  list: (invitationID: string, signal?: AbortSignal) => request<EventDTO[]>(`/invitations/${invitationID}/events`, { signal }),
  create: (invitationID: string, body: EventBody, ETag: string | null) =>
    request<EventDTO>(`/invitations/${invitationID}/events`, { method: 'POST', body, headers: ifMatch(ETag) }),
  update: (invitationID: string, eventID: string, body: Partial<EventBody>, ETag: string | null) =>
    request<EventDTO>(`/invitations/${invitationID}/events/${eventID}`, { method: 'PATCH', body, headers: ifMatch(ETag) }),
  remove: (invitationID: string, eventID: string, ETag: string | null) =>
    request<void>(`/invitations/${invitationID}/events/${eventID}`, { method: 'DELETE', headers: ifMatch(ETag) }),
};
type MediaMIMEType = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/avif' | 'audio/mpeg' | 'audio/mp3';
const allowedMIME: MediaMIMEType[] = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'audio/mpeg', 'audio/mp3'];
const imageAccept = 'image/jpeg,image/png,image/webp,image/avif';
type MediaDTO = { ID: string; kind: string; URL: string; position: number };
type UploadURLDTO = { mediaID: string; uploadURL: string; headers: Record<string, string> };
const mediaService = {
  list: (invitationID: string, signal?: AbortSignal) => request<MediaDTO[]>(`/invitations/${invitationID}/media`, { signal }),
  createUploadURL: (invitationID: string, body: { contentType: MediaMIMEType; sizeBytes: number; replaces?: string }) => request<UploadURLDTO>(`/invitations/${invitationID}/media/uploadURL`, { method: 'POST', body }),
  complete: (invitationID: string, mediaID: string) => request<MediaDTO>(`/invitations/${invitationID}/media/${mediaID}/complete`, { method: 'POST' }),
  reorder: (invitationID: string, mediaIDs: string[]) => request<MediaDTO[]>(`/invitations/${invitationID}/media/order`, { method: 'PUT', body: { mediaIDs } }),
  remove: (invitationID: string, mediaID: string) => request<void>(`/invitations/${invitationID}/media/${mediaID}`, { method: 'DELETE' }),
};
function validateFile(file: File): string | null {
  if (!allowedMIME.includes(file.type as MediaMIMEType)) return file.type.startsWith('audio/') ? 'Nhạc Chỉ Nhận File MP3' : `Định Dạng ${file.type || 'Không Rõ'} Không Được Hỗ Trợ`;
  return null;
}
const photoMaxSide = 2000;
const photoQuality = 0.82;
const encode = (canvas: HTMLCanvasElement, type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, photoQuality));
async function compressPhoto(file: File): Promise<File> {
  if (!file.type.startsWith('image/')) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, photoMaxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const webp = await encode(canvas, 'image/webp');
    const output = webp?.type === 'image/webp' ? webp : await encode(canvas, 'image/jpeg');
    if (!output || output.size >= file.size) return file;
    return new File([output], file.name.replace(/\.[^.]+$/, output.type === 'image/webp' ? '.webp' : '.jpg'), { type: output.type });
  } catch {
    return file;
  }
}
async function uploadMedia(invitationID: string, original: File, replaces?: string): Promise<MediaDTO> {
  const problem = validateFile(original);
  if (problem) throw new Error(problem);
  const file = await compressPhoto(original);
  const { data: target } = await mediaService.createUploadURL(invitationID, { contentType: file.type as MediaMIMEType, sizeBytes: file.size, replaces });
  const put = await fetch(target.uploadURL, { method: 'PUT', headers: target.headers, body: file });
  if (!put.ok) throw new Error(`Tải File Lên Không Thành Công (${put.status})`);
  return (await mediaService.complete(invitationID, target.mediaID)).data;
}
const messageOf = (err: unknown) => (err instanceof TypeError ? 'Không Kết Nối Được, Hãy Kiểm Tra Mạng Rồi Thử Lại' : err instanceof Error && !(err instanceof APIError) ? err.message : (getErrorMessage(err) ?? 'Có Lỗi Xảy Ra, Thử Lại Sau'));
function saveErrorMessage(err: unknown): string {
  if (err instanceof APIError) {
    if (err.code === 'priceChanged') return err.message;
    if (err.code === 'notReadyToPublish' || err.code === 'breaksPublishedInvitation') {
      const missing = err.details.map((d) => {
        const event = /^events\[(\d+)\]/.exec(d.field);
        return event ? `Sự Kiện ${Number(event[1]) + 1}: ${d.message}` : d.message;
      });
      return [err.message, missing.join('; ')].filter(Boolean).join(': ');
    }
    if (err.status === 409) return 'Thiệp Vừa Được Sửa Ở Nơi Khác. Tải Lại Trang Rồi Sửa Lại';
    if (err.status === 428) return 'Thiếu Phiên Bản Để Lưu. Tải Lại Trang Rồi Thử Lại';
    return err.message;
  }
  return messageOf(err);
}
function useLoader<T, A extends unknown[]>(fetcher: (signal: AbortSignal, ...args: A) => Promise<T>, ...args: A) {
  const call = useCallAPI(fetcher);
  const { run } = call;
  const key = JSON.stringify(args);
  useEffect(() => {
    void run(...(JSON.parse(key) as A));
  }, [key, run]);
  return { data: call.data, error: call.error, loading: call.loading || (call.data === null && call.error === null), reload: () => run(...args) };
}
const fetchInvitation = (signal: AbortSignal, ID: string) => invitationService.get(ID, signal);
const fetchEvents = (signal: AbortSignal, ID: string) => eventService.list(ID, signal).then((r) => r.data);
const fetchCredits = (signal: AbortSignal) => authService.me(signal).then((r) => r.data.credits);
const fetchCost = (signal: AbortSignal, ID: string, _version: number) => invitationService.cost(ID, signal).then((r) => r.data);
const fetchMedia = (signal: AbortSignal, ID: string) => mediaService.list(ID, signal).then((r) => r.data);
const fetchViews = (signal: AbortSignal, ID: string) => invitationService.views(ID, signal).then((r) => r.data);
const fetchPreview = (signal: AbortSignal, ID: string, _version: number) => publicService.preview(ID, undefined, signal).then((r) => r.data);
const fetchEventsAt = (signal: AbortSignal, ID: string, _version: number) => eventService.list(ID, signal).then((r) => r.data);
type Draft = ContentPatch & { templateKey?: string };
type Report = (patch: Draft) => void;
function useReport<T>(value: T, report: Report, toPatch: (v: T) => Draft) {
  const key = JSON.stringify(value);
  useEffect(() => {
    report(toPatch(JSON.parse(key) as T));
  }, [key, report, toPatch]);
}
type SaveState = { saving: boolean; error: string | null; done: boolean };
type MarkDirty = (ID: string, dirty: boolean) => void;
const ignoreDirty: MarkDirty = () => undefined;
const DirtyContext = createContext<MarkDirty>(ignoreDirty);
function useDirty(dirty: boolean) {
  const mark = useContext(DirtyContext);
  const ID = useId();
  useEffect(() => {
    mark(ID, dirty);
    return () => mark(ID, false);
  }, [mark, ID, dirty]);
}
function useDirtySet(parent: MarkDirty) {
  const set = useRef(new Set<string>());
  const mark = useCallback<MarkDirty>(
    (ID, dirty) => {
      if (dirty) set.current.add(ID);
      else set.current.delete(ID);
      parent(ID, dirty);
    },
    [parent],
  );
  return [set, mark] as const;
}
const discardOptions = { title: 'Bỏ Thay Đổi Chưa Lưu?', message: 'Rời Đi Bây Giờ, Các Thay Đổi Chưa Lưu Sẽ Mất', confirmLabel: 'Bỏ Thay Đổi', cancelLabel: 'Ở Lại Sửa Tiếp', color: 'red' };
function useSaver(invitation: InvitationDTO, ETag: string | null, onChanged: () => Promise<unknown>) {
  const [state, setState] = useState<SaveState>({ saving: false, error: null, done: false });
  const save = async (body: InvitationUpdateBody) => {
    setState({ saving: true, error: null, done: false });
    try {
      await invitationService.update(invitation.ID, body, ETag);
      await onChanged();
      setState({ saving: false, error: null, done: true });
    } catch (err) {
      setState({ saving: false, error: saveErrorMessage(err), done: false });
    }
  };
  return { ...state, save };
}
function SaveBar({ state, dirty, valid, label, onSave }: { state: SaveState; dirty: boolean; valid: boolean; label: string; onSave: () => void }) {
  useDirty(dirty);
  return (
    <Stack gap="xs" data-keep>
      <Notice show={!!state.error} tone="red">{state.error}</Notice>
      <Notice show={state.done && !dirty} tone="green">Đã Lưu</Notice>
      <Group justify="flex-end">
        <Button loading={state.saving} disabled={!dirty || !valid || state.saving} onClick={onSave}>
          {label}
        </Button>
      </Group>
    </Stack>
  );
}
function Section({ title, action, field, children }: { title: string; action?: ReactNode; field?: string; children: ReactNode }) {
  return (
    <Stack gap="md" data-field={field}>
      <Heading title={title} action={action} />
      {children}
    </Stack>
  );
}
type SectionProps = { invitation: InvitationDTO; ETag: string | null; onChanged: () => Promise<unknown>; report: Report };
function ViewsPanel({ invitationID, single }: { invitationID: string; single: boolean }) {
  const { data, error, reload } = useLoader(fetchViews, invitationID);
  const [refreshing, setRefreshing] = useState(false);
  const refresh = async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  };
  let summary: ReactNode = <Skeleton h={24} radius="md" />;
  if (error) summary = <Alert color="red">{getErrorMessage(error)}</Alert>;
  else if (data && single) {
    summary = data.firstOpenedAt ? (
      <Text>
        Người Nhận Đã Mở Thiệp Lúc <b>{formatDateTime(data.firstOpenedAt)}</b>. Đã Xem {data.openCount} Lần{data.lastOpenedAt ? `, Gần Nhất ${formatDateTime(data.lastOpenedAt)}` : ''}
      </Text>
    ) : (
      <Text c="dimmed">Người Nhận Chưa Mở Thiệp</Text>
    );
  } else if (data) {
    summary = (
      <Text>
        <b>{data.openCount}</b> Lượt Xem{data.lastOpenedAt ? ` · Gần Nhất ${formatDateTime(data.lastOpenedAt)}` : ''}
      </Text>
    );
  }
  return (
    <Section
      title={single ? 'Người Nhận Đã Xem Chưa?' : 'Lượt Xem Thiệp'}
      action={
        <Button variant="subtle" size="sm" loading={refreshing} onClick={() => void refresh()}>
          Làm Mới
        </Button>
      }
    >
      {summary}
      <Text fz="xs" c="dimmed">
        Không Tính Lượt Bạn Tự Mở
      </Text>
    </Section>
  );
}
function GeneralSection({ invitation, ETag, onChanged, report, product }: SectionProps & { product: Product }) {
  const [title, setTitle] = useState(invitation.title);
  const [templateKey, setTemplateKey] = useState(invitation.templateKey);
  const { hidden } = useTemplateOrder();
  const saver = useSaver(invitation, ETag, onChanged);
  const confirm = useConfirm();
  const titleError = lineError(title, 120, true);
  const patch: InvitationUpdateBody = {};
  if (singleLine(title) !== invitation.title) patch.title = singleLine(title);
  if (templateKey !== invitation.templateKey) patch.templateKey = templateKey;
  const toPatch = useCallback((key: string) => ({ templateKey: key }), []);
  useReport(templateKey, report, toPatch);
  return (
    <Section title="Thông Tin Chung">
      <TextInput label="Tên Thiệp" description="Chỉ Để Bạn Nhận Biết, Khách Không Thấy" maxLength={120} value={title} error={titleError} onChange={(e) => setTitle(e.currentTarget.value)} />
      <Select
        label="Mẫu Thiệp"
        description={templateKey !== invitation.templateKey ? 'Đổi Mẫu Sẽ Đặt Lại Các Lời Riêng Của Mẫu Cũ' : <Link href={templatesPath(product.key)} target="_blank">Xem Tất Cả Mẫu {product.name}</Link>}
        searchable
        allowDeselect={false}
        nothingFoundMessage="Không Tìm Thấy Mẫu"
        data={templatesOf(product.key).filter((t) => t.key === invitation.templateKey || !hidden.includes(t.key)).map((t) => ({ value: t.key, label: t.name }))}
        value={templateKey}
        onChange={(v) => v && setTemplateKey(v)}
      />
      <SaveBar
        state={saver}
        dirty={Object.keys(patch).length > 0}
        valid={!titleError}
        label="Lưu Thông Tin Chung"
        onSave={async () => (!patch.templateKey || (await confirm({ title: 'Đổi Sang Mẫu Mới?', message: 'Lời Riêng Của Mẫu Cũ Sẽ Đặt Lại Theo Mẫu Mới. Thông Tin, Sự Kiện & Ảnh Vẫn Giữ Nguyên', confirmLabel: 'Đổi Mẫu' }))) && void saver.save(patch)}
      />
    </Section>
  );
}
const birthOrderOptions = [
  { value: 'eldest', label: 'Con Đầu' },
  { value: 'middle', label: 'Con Giữa' },
  { value: 'youngest', label: 'Con Út' },
];
function normalizePerson(p: PersonDTO): PersonDTO {
  const parent = (x?: ParentDTO | null): ParentDTO => ({ fullName: clean(x?.fullName), isDeceased: !!x?.isDeceased });
  return { fullName: clean(p.fullName), displayName: clean(p.displayName), birthOrder: p.birthOrder ?? null, familyAddress: clean(p.familyAddress), father: parent(p.father), mother: parent(p.mother) };
}
function personErrors(p: PersonDTO) {
  return {
    fullName: lineError(p.fullName, 100),
    displayName: lineError(p.displayName, 40),
    familyAddress: lineError(p.familyAddress, 300),
    father: lineError(p.father?.fullName, 100),
    mother: lineError(p.mother?.fullName, 100),
  };
}
function PersonFields({ title, side, value, locked, onChange }: { title: string; side: RecipientSide; value: PersonDTO; locked: boolean; onChange: (v: PersonDTO) => void }) {
  const field = (name: string) => ({ 'data-field': `person:${side}:${name}` });
  const errors = personErrors(value);
  const set = (patch: Partial<PersonDTO>) => onChange({ ...value, ...patch });
  const setParent = (key: 'father' | 'mother', patch: Partial<ParentDTO>) => set({ [key]: { ...(value[key] ?? { fullName: null, isDeceased: false }), ...patch } });
  return (
    <Card withBorder radius="md" padding="lg">
      <Stack gap="sm">
        <Title order={4}>{title}</Title>
        <TextInput {...field('fullName')} label="Họ & Tên" description={locked ? lockedNote : 'Bắt Buộc Khi Đăng Thiệp'} disabled={locked} maxLength={100} value={value.fullName ?? ''} error={errors.fullName} onChange={(e) => set({ fullName: e.currentTarget.value })} />
        <TextInput {...field('displayName')} label="Tên Gọi Trên Thiệp" description={locked ? lockedNote : 'Để Trống Sẽ Dùng Họ & Tên'} disabled={locked} maxLength={40} value={value.displayName ?? ''} error={errors.displayName} onChange={(e) => set({ displayName: e.currentTarget.value })} />
        <Select {...field('birthOrder')} label="Là Con Thứ Mấy" data={birthOrderOptions} value={value.birthOrder ?? null} onChange={(v) => set({ birthOrder: (v as BirthOrder | null) ?? null })} clearable />
        <TextInput {...field('familyAddress')} label="Địa Chỉ Gia Đình" maxLength={300} value={value.familyAddress ?? ''} error={errors.familyAddress} onChange={(e) => set({ familyAddress: e.currentTarget.value })} />
        <SimpleGrid cols={{ base: 1, sm: 2 }} {...field('parents')}>
          <Stack gap={8} {...field('father')}>
            <TextInput label="Họ Tên Cha" maxLength={100} value={value.father?.fullName ?? ''} error={errors.father} onChange={(e) => setParent('father', { fullName: e.currentTarget.value })} />
            <Checkbox label='Đánh Dấu "Cố"' checked={!!value.father?.isDeceased} onChange={(e) => setParent('father', { isDeceased: e.currentTarget.checked })} />
          </Stack>
          <Stack gap={8} {...field('mother')}>
            <TextInput label="Họ Tên Mẹ" maxLength={100} value={value.mother?.fullName ?? ''} error={errors.mother} onChange={(e) => setParent('mother', { fullName: e.currentTarget.value })} />
            <Checkbox label='Đánh Dấu "Cố"' checked={!!value.mother?.isDeceased} onChange={(e) => setParent('mother', { isDeceased: e.currentTarget.checked })} />
          </Stack>
        </SimpleGrid>
      </Stack>
    </Card>
  );
}
const lockedNote = 'Đã Khóa Từ Lần Đăng Thiệp Đầu Tiên';
const toStylePatch = (hue: number | null): Draft => ({ style: { hue } });
function ThemeSection({ invitation, ETag, onChanged, report }: SectionProps) {
  const saved = invitation.content.style.hue;
  const [hue, setHue] = useState<number | null>(saved);
  const [slider, setSlider] = useState(saved === null ? 0 : sliderFromHue(saved));
  const [sheet, setSheet] = useState<{ key: string; css: string } | null>(null);
  const saver = useSaver(invitation, ETag, onChanged);
  useReport(hue, report, toStylePatch);
  useEffect(() => {
    let alive = true;
    void loadSheet(sheetOf(invitation.templateKey)).then((css) => {
      if (alive) setSheet({ key: invitation.templateKey, css });
    });
    return () => {
      alive = false;
    };
  }, [invitation.templateKey]);
  const css = sheet?.key === invitation.templateKey ? sheet.css : null;
  const accent = css ? accentOf(css) : null;
  let body: ReactNode = <Skeleton h={72} radius="md" />;
  if (css !== null && (!accent || !canTheme(css))) {
    body = (
      <Text fz="sm" c="dimmed">
        Mẫu Này Dùng Tông Màu Trung Tính Nên Không Đổi Màu Được
      </Text>
    );
  } else if (accent) {
    body = (
      <>
        <Group gap="sm">
          <Button size="sm" variant={hue === null ? 'filled' : 'light'} leftSection={<ColorSwatch color={accent} size={16} />} onClick={() => setHue(null)}>
            Màu Gốc
          </Button>
          {themeChoices.map((choice) => (
            <ColorSwatch
              key={choice.hue}
              component="button"
              type="button"
              color={shiftColor(accent, choice.hue)}
              size={36}
              aria-label={choice.label}
              aria-pressed={hue === choice.hue}
              title={choice.label}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setHue(choice.hue);
                setSlider(sliderFromHue(choice.hue));
              }}
            >
              {hue === choice.hue && <IconCheck size={18} color="#fff" />}
            </ColorSwatch>
          ))}
        </Group>
        <div>
          <Text fz="sm" fw={500} mb={6}>
            Hoặc Chọn Tông Bất Kỳ
          </Text>
          <HueSlider
            value={slider}
            aria-label="Tông Màu"
            onChange={(value) => {
              setSlider(value);
              setHue(hueFromSlider(value));
            }}
          />
        </div>
      </>
    );
  }
  return (
    <Section title="Màu Sắc">
      <Text fz="sm" c="dimmed">
        Đổi Tông Màu Cho Cả Tấm Thiệp. Độ Sáng Tối Được Giữ Nguyên Nên Chữ Luôn Dễ Đọc; Ảnh Của Bạn Không Bị Đổi Màu
      </Text>
      {body}
      <SaveBar state={saver} dirty={hue !== saved} valid label="Lưu Màu Sắc" onSave={() => void saver.save({ content: { style: { hue } } })} />
    </Section>
  );
}
const normalizeCelebrant = (c: CelebrantDTO): CelebrantDTO => ({ fullName: clean(c.fullName), displayName: clean(c.displayName), age: c.age ?? null, hostName: clean(c.hostName) });
const toCelebrantPatch = (celebrant: CelebrantDTO): Draft => ({ celebrant });
function CelebrantSection({ invitation, ETag, onChanged, report }: SectionProps) {
  const saved = invitation.content.celebrant;
  const [value, setValue] = useState<CelebrantDTO>(saved);
  const locked = invitation.unlockedAt !== null;
  const saver = useSaver(invitation, ETag, onChanged);
  const current = normalizeCelebrant(value);
  useReport(current, report, toCelebrantPatch);
  const set = (patch: Partial<CelebrantDTO>) => setValue((v) => ({ ...v, ...patch }));
  const errors = {
    fullName: lineError(value.fullName, 100),
    displayName: lineError(value.displayName, 40),
    hostName: lineError(value.hostName, 200),
    age: value.age !== null && value.age !== undefined && (value.age < 1 || value.age > 150) ? 'Tuổi Từ 1 Đến 150' : undefined,
  };
  return (
    <Section title="Người Được Mừng Sinh Nhật">
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        <TextInput data-field="celebrant:fullName" label="Họ & Tên" description={locked ? lockedNote : 'Bắt Buộc Khi Đăng Thiệp'} disabled={locked} maxLength={100} value={value.fullName ?? ''} error={errors.fullName} onChange={(e) => set({ fullName: e.currentTarget.value })} />
        <TextInput data-field="celebrant:displayName" label="Tên Gọi Trên Thiệp" description={locked ? lockedNote : 'Để Trống Sẽ Dùng Họ & Tên'} disabled={locked} maxLength={40} value={value.displayName ?? ''} error={errors.displayName} onChange={(e) => set({ displayName: e.currentTarget.value })} />
        <NumberInput data-field="celebrant:age" label="Tròn Bao Nhiêu Tuổi" description="Để Trống Sẽ Ẩn Số Tuổi" min={1} max={150} allowDecimal={false} allowNegative={false} value={value.age ?? ''} error={errors.age} onChange={(v) => set({ age: typeof v === 'number' ? v : null })} />
        <TextInput data-field="celebrant:hostName" label="Người Mời" description="Ví Dụ: Gia Đình Bé Bảo An" maxLength={200} value={value.hostName ?? ''} error={errors.hostName} onChange={(e) => set({ hostName: e.currentTarget.value })} />
      </SimpleGrid>
      <SaveBar state={saver} dirty={JSON.stringify(current) !== JSON.stringify(normalizeCelebrant(saved))} valid={noErrors(...Object.values(errors))} label="Lưu Thông Tin" onSave={() => void saver.save({ content: { celebrant: current } })} />
    </Section>
  );
}
const normalizeCard = (c: CardDTO): CardDTO => ({ sender: clean(c.sender), recipient: clean(c.recipient), message: cleanText(c.message), togetherSince: c.togetherSince || null });
const toCardPatch = (card: CardDTO): Draft => ({ card });
function CardSection({ invitation, ETag, onChanged, report, product }: SectionProps & { product: Product }) {
  const saved = invitation.content.card;
  const [value, setValue] = useState<CardDTO>(saved);
  const locked = invitation.unlockedAt !== null;
  const saver = useSaver(invitation, ETag, onChanged);
  const current = normalizeCard(value);
  useReport(current, report, toCardPatch);
  const set = (patch: Partial<CardDTO>) => setValue((v) => ({ ...v, ...patch }));
  const errors = { sender: lineError(value.sender, 100), recipient: lineError(value.recipient, 100), message: textError(value.message, 3000) };
  return (
    <Section title="Người Gửi, Người Nhận & Lời Nhắn">
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        <TextInput data-field="card:sender" label={product.senderLabel} description={locked ? lockedNote : 'Bắt Buộc Khi Đăng Thiệp'} placeholder={product.senderPlaceholder} disabled={locked} maxLength={100} value={value.sender ?? ''} error={errors.sender} onChange={(e) => set({ sender: e.currentTarget.value })} />
        <TextInput data-field="card:recipient" label={product.recipientLabel} description={locked ? lockedNote : 'Bắt Buộc Khi Đăng Thiệp'} placeholder={product.recipientPlaceholder} disabled={locked} maxLength={100} value={value.recipient ?? ''} error={errors.recipient} onChange={(e) => set({ recipient: e.currentTarget.value })} />
      </SimpleGrid>
      {product.couple && (
        <DateInput data-field="card:togetherSince" label="Ngày Bắt Đầu Bên Nhau" description="Thiệp Sẽ Đếm Số Ngày Hai Bạn Đã Bên Nhau" locale="vi" valueFormat="DD/MM/YYYY" dateParser={parseDay} placeholder="Chọn Ngày" clearable maxDate={new Date()} value={ISOToDate(value.togetherSince ?? '')} onChange={(d) => set({ togetherSince: d ? dayjs(d).format('YYYY-MM-DD') : null })} />
      )}
      <Textarea data-field="card:message" label={product.messageLabel ?? 'Lời Nhắn'} description="Để Trống 1 Dòng Để Tách Đoạn" placeholder={product.messagePlaceholder} autosize minRows={6} maxLength={3000} value={value.message ?? ''} error={errors.message} onChange={(e) => set({ message: e.currentTarget.value })} />
      <SaveBar state={saver} dirty={JSON.stringify(current) !== JSON.stringify(normalizeCard(saved))} valid={noErrors(...Object.values(errors))} label="Lưu Lời Nhắn" onSave={() => void saver.save({ content: { card: current } })} />
    </Section>
  );
}
function ModulesSection({ invitation, ETag, onChanged, choices }: Omit<SectionProps, 'report'> & { choices: CardModuleInfo[] }) {
  const saved = invitation.content.modules ?? choices.map(({ key }) => key);
  const [picked, setPicked] = useState<string[]>(saved);
  const saver = useSaver(invitation, ETag, onChanged);
  const current = choices.map(({ key }) => key).filter((key) => picked.includes(key));
  return (
    <Section title="Trò Chơi Trong Thiệp">
      <Text fz="sm" c="dimmed">
        Trò Đang Bật Hiện Trước Lá Thư Bí Mật
      </Text>
      {choices.map(({ key, label, note }) => (
        <Switch key={key} label={label} description={note} checked={picked.includes(key)} onChange={(e) => {
            const on = e.currentTarget.checked;
            setPicked((all) => (on ? [...all, key] : all.filter((item) => item !== key)));
          }} />
      ))}
      <SaveBar state={saver} dirty={current.join() !== choices.map(({ key }) => key).filter((key) => saved.includes(key)).join()} valid label="Lưu Trò Chơi" onSave={() => void saver.save({ content: { modules: current } })} />
    </Section>
  );
}
const secretCopy = {
  card: {
    title: 'Câu Hỏi Bí Mật',
    on: 'Người Nhận Phải Trả Lời Đúng Câu Hỏi Này Mới Mở Được Thiệp',
    off: 'Không Bắt Buộc. Ví Dụ: Ngày Mình Quen Nhau?',
    question: 'Câu Hỏi',
    placeholder: 'Ví Dụ: Món Ăn Đầu Tiên Mình Ăn Cùng Nhau?',
    answer: 'Câu Trả Lời',
    remove: 'Bỏ Câu Hỏi',
    removeNote: 'Sau Khi Bỏ, Ai Có Đường Dẫn Cũng Mở Được Thiệp Mà Không Cần Trả Lời',
    set: 'Đặt Câu Hỏi',
    change: 'Đổi Câu Hỏi',
  },
  lock: {
    title: 'Khóa Trái Tim',
    on: 'Lá Thư & Ảnh Đang Khóa, Nhập Đúng Mật Khẩu Mới Đọc Được',
    off: 'Không Bắt Buộc. Khóa Lá Thư & Ảnh Ở Cuối Thiệp',
    question: 'Gợi Ý Mật Khẩu',
    placeholder: 'Ví Dụ: Ngày Mình Quen Nhau?',
    answer: 'Mật Khẩu',
    remove: 'Bỏ Mật Khẩu',
    removeNote: 'Sau Khi Bỏ, Ai Có Đường Dẫn Cũng Đọc Được Lá Thư Trong Thiệp',
    set: 'Đặt Mật Khẩu',
    change: 'Đổi Mật Khẩu',
  },
};
function SecretSection({ invitation, ETag, onChanged, lock }: Omit<SectionProps, 'report'> & { lock: boolean }) {
  const say = secretCopy[lock ? 'lock' : 'card'];
  const confirm = useConfirm();
  const [question, setQuestion] = useState(invitation.secretQuestion ?? '');
  const [answer, setAnswer] = useState('');
  const [state, setState] = useState<SaveState>({ saving: false, error: null, done: false });
  const enabled = invitation.secretQuestion !== null;
  const errors = { question: lineError(question, 200, true), answer: lineError(answer, 100, true) };
  const run = async (fn: () => Promise<unknown>) => {
    setState({ saving: true, error: null, done: false });
    try {
      await fn();
      await onChanged();
      setAnswer('');
      setState({ saving: false, error: null, done: true });
    } catch (err) {
      setState({ saving: false, error: saveErrorMessage(err), done: false });
    }
  };
  return (
    <Section title={say.title}>
      <Text fz="sm" c="dimmed">
        {enabled ? say.on : say.off}
      </Text>
      {state.error && <Alert color="red">{state.error}</Alert>}
      {state.done && <Alert color="green">Đã Lưu</Alert>}
      <TextInput label={say.question} placeholder={say.placeholder} maxLength={200} value={question} error={question ? errors.question : undefined} onChange={(e) => setQuestion(e.currentTarget.value)} />
      <PasswordInput label={enabled ? `${say.answer} Mới` : say.answer} description={`Không Phân Biệt Chữ Hoa, Dấu & Khoảng Trắng. Hãy Nhớ Kỹ, Bạn Không Xem Lại Được`} maxLength={100} autoComplete="off" value={answer} error={answer ? errors.answer : undefined} onChange={(e) => setAnswer(e.currentTarget.value)} />
      <Group justify="flex-end" gap="xs">
        {enabled && (
          <Button variant="subtle" color="red" disabled={state.saving} onClick={async () => (await confirm({ title: `${say.remove}?`, message: say.removeNote, confirmLabel: say.remove, color: 'red' })) && void run(() => invitationService.clearSecret(invitation.ID, ETag))}>
            {say.remove}
          </Button>
        )}
        <Button loading={state.saving} disabled={!noErrors(errors.question, errors.answer) || state.saving} onClick={() => void run(() => invitationService.setSecret(invitation.ID, { question: singleLine(question), answer: singleLine(answer) }, ETag))}>
          {enabled ? say.change : say.set}
        </Button>
      </Group>
    </Section>
  );
}
const toCouplePatch = (couple: { groom: PersonDTO; bride: PersonDTO }): Draft => ({ couple });
function CoupleSection({ invitation, ETag, onChanged, report }: SectionProps) {
  const saved = invitation.content.couple;
  const [groom, setGroom] = useState<PersonDTO>(saved.groom);
  const [bride, setBride] = useState<PersonDTO>(saved.bride);
  const locked = invitation.unlockedAt !== null;
  const saver = useSaver(invitation, ETag, onChanged);
  const current = { groom: normalizePerson(groom), bride: normalizePerson(bride) };
  useReport(current, report, toCouplePatch);
  const dirty = JSON.stringify(current) !== JSON.stringify({ groom: normalizePerson(saved.groom), bride: normalizePerson(saved.bride) });
  const valid = noErrors(...Object.values(personErrors(groom)), ...Object.values(personErrors(bride)));
  return (
    <Section title="Cô Dâu & Chú Rể">
      <SimpleGrid cols={{ base: 1, lg: 2 }}>
        <PersonFields title="Chú Rể" side="groom" value={groom} locked={locked} onChange={setGroom} />
        <PersonFields title="Cô Dâu" side="bride" value={bride} locked={locked} onChange={setBride} />
      </SimpleGrid>
      <SaveBar state={saver} dirty={dirty} valid={valid} label="Lưu Thông Tin Cô Dâu Chú Rể" onSave={() => void saver.save({ content: { couple: current } })} />
    </Section>
  );
}
const eventTypeOptions: { value: EventType; label: string }[] = [
  { value: 'engagement', label: 'Lễ Ăn Hỏi' },
  { value: 'familyCeremony', label: 'Lễ Gia Tiên' },
  { value: 'religiousCeremony', label: 'Lễ Cưới (Nhà Thờ, Chùa)' },
  { value: 'reception', label: 'Tiệc Cưới' },
  { value: 'party', label: 'Tiệc Sinh Nhật' },
  { value: 'meetup', label: 'Lời Hẹn' },
  { value: 'other', label: 'Khác' },
];
const eventTypesOf = (product: ProductKey): EventType[] => (product === 'wedding' ? ['engagement', 'familyCeremony', 'religiousCeremony', 'reception', 'other'] : product === 'birthday' ? ['party', 'other'] : ['meetup']);
const eventCopy = (product: Product) =>
  product.key === 'wedding'
    ? { title: 'Sự Kiện', add: 'Thêm Sự Kiện', hint: 'Tiệc Cưới Hiện Ở Phần Tiệc Của Mẫu; Các Lễ Còn Lại Hiện Ở Phần Lễ', empty: 'Chưa Có Sự Kiện Nào', max: Infinity }
    : product.key === 'birthday'
      ? { title: 'Bữa Tiệc', add: 'Thêm Bữa Tiệc', hint: 'Cần Ít Nhất 1 Bữa Tiệc Có Ngày, Giờ & Địa Chỉ Để Đăng Thiệp', empty: 'Chưa Có Bữa Tiệc Nào', max: Infinity }
      : { title: 'Lời Hẹn', add: 'Thêm Lời Hẹn', hint: 'Không Bắt Buộc. Thiệp Sẽ Hiện Ngày Giờ, Địa Điểm & Chỉ Đường', empty: 'Chưa Có Lời Hẹn', max: 1 };
const hostSideOptions: { value: HostSide; label: string }[] = [
  { value: 'groom', label: 'Nhà Trai' },
  { value: 'bride', label: 'Nhà Gái' },
  { value: 'both', label: 'Hai Họ' },
];
const eventTypeLabel = Object.fromEntries(eventTypeOptions.map((o) => [o.value, o.label])) as Record<EventType, string>;
const hostSideLabel = Object.fromEntries(hostSideOptions.map((o) => [o.value, o.label])) as Record<HostSide, string>;
const formatDate = (ISO: string | null) => (ISO ? ISO.split('-').reverse().join('/') : null);
const orNull = (value: string) => value.trim() || null;
const parseDay = (text: string): string | null => {
  const [, d, m, y] = /^(\d{1,2})[/.\-\s]+(\d{1,2})[/.\-\s]+(\d{4})$/.exec(text.trim()) ?? /^(\d{2})(\d{2})(\d{4})$/.exec(text.trim()) ?? [];
  if (!y) return null;
  const ISO = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  const date = dayjs(ISO);
  return date.isValid() && date.format('YYYY-MM-DD') === ISO ? ISO : null;
};
const ISOToDate = (ISO: string): Date | null => {
  if (!ISO) return null;
  const [y = 0, m = 1, d = 1] = ISO.split('-').map(Number);
  return new Date(y, m - 1, d);
};
function EventsSection({ invitationID, ETag, onChanged, product, focus, onExit }: { invitationID: string; ETag: string | null; onChanged: () => Promise<unknown>; product: Product; focus?: string; onExit?: () => void }) {
  const { data, error, loading, reload } = useLoader(fetchEvents, invitationID);
  const copy = eventCopy(product);
  const events = data ?? [];
  const [formMode, setFormMode] = useState<'new' | EventDTO | null>(null);
  const [applied, setApplied] = useState<string | undefined>(undefined);
  if (focus && data && applied !== focus) {
    const ID = focus.split('#')[0];
    setApplied(focus);
    setFormMode(ID === 'new' ? (events.length < copy.max ? 'new' : (events[0] ?? 'new')) : (events.find((ev) => ev.ID === ID) ?? null));
  }
  const receptions = product.key === 'wedding' ? events.filter((ev) => ev.eventType === 'reception') : [];
  const [actionError, setActionError] = useState<string | null>(null);
  const confirm = useConfirm();
  const refresh = async () => {
    await reload();
    await onChanged();
  };
  const remove = async (event: EventDTO) => {
    if (!(await confirm({ title: `Xóa ${event.displayName}?`, message: 'Sự Kiện Này Sẽ Bị Xóa Khỏi Thiệp & Không Khôi Phục Được', confirmLabel: 'Xóa', color: 'red' }))) return;
    setActionError(null);
    try {
      await eventService.remove(invitationID, event.ID, ETag);
      if (formMode !== 'new' && formMode?.ID === event.ID) setFormMode(null);
      await refresh();
    } catch (err) {
      setActionError(saveErrorMessage(err));
    }
  };
  return (
    <Section
      title={copy.title}
      action={
        formMode === null &&
        events.length < copy.max && (
          <Button variant="light" leftSection={<IconPlus size={16} />} onClick={() => setFormMode('new')}>
            {copy.add}
          </Button>
        )
      }
    >
      <Text fz="sm" c="dimmed">
        {copy.hint}
      </Text>
      {!!error && (
        <Alert color="red" data-keep>
          {getErrorMessage(error)}
        </Alert>
      )}
      {actionError && (
        <Alert color="red" data-keep>
          {actionError}
        </Alert>
      )}
      {receptions.length > 1 && formMode === null && <TwoPlaces />}
      {!loading && events.length === 0 && formMode === null && (
        <Text c="dimmed" fz="sm">
          {copy.empty}
        </Text>
      )}
      {events.map((ev) => {
        const meta = [formatDate(ev.eventDate), ev.startTime, ev.venueName].filter(Boolean).join(' · ');
        const editing = typeof formMode === 'object' && formMode?.ID === ev.ID;
        return (
          <Card key={ev.ID} withBorder radius="md" padding="md">
            <Group justify="space-between" wrap="nowrap" align="flex-start">
              <div>
                <Text fw={600}>{ev.displayName}</Text>
                <Group gap="xs" mt={4}>
                  <Badge variant="light" color="gray">
                    {eventTypeLabel[ev.eventType]}
                  </Badge>
                  {product.key === 'wedding' && (
                    <Badge variant="light" color="gray">
                      {hostSideLabel[ev.hostSide]}
                    </Badge>
                  )}
                </Group>
                {meta && (
                  <Text fz="sm" c="dimmed" mt={4}>
                    {meta}
                  </Text>
                )}
              </div>
              <Group gap={4} wrap="nowrap">
                <Button size="sm" variant="subtle" color="dark" disabled={editing} onClick={() => setFormMode(ev)}>
                  Sửa
                </Button>
                <Button size="sm" variant="subtle" color="red" onClick={() => void remove(ev)}>
                  Xóa
                </Button>
              </Group>
            </Group>
          </Card>
        );
      })}
      {formMode !== null && (
        <EventForm
          key={formMode === 'new' ? 'new' : formMode.ID}
          invitationID={invitationID}
          ETag={ETag}
          product={product}
          initial={formMode === 'new' ? undefined : formMode}
          otherReception={receptions.some((ev) => formMode === 'new' || ev.ID !== formMode.ID)}
          onCancel={() => (onExit ? onExit() : setFormMode(null))}
          onSaved={async () => {
            if (!onExit) setFormMode(null);
            await refresh();
            onExit?.();
          }}
        />
      )}
    </Section>
  );
}
function TwoPlaces() {
  const { value: prices } = usePrices();
  return (
    <Alert color="orange" variant="light" data-keep title="Hai Nhà Đãi Tiệc Hai Nơi?">
      Mỗi Thiệp Chỉ Có Một Bản Đồ, Theo Tiệc Sau Cùng. Đăng Xong, Bạn Làm Thêm Thiệp Cho Nhà Kia Chỉ {creditText(prices.secondWedding)}
    </Alert>
  );
}
function EventForm({ invitationID, ETag, product, initial, otherReception, onCancel, onSaved }: { invitationID: string; ETag: string | null; product: Product; initial?: EventDTO; otherReception: boolean; onCancel: () => void; onSaved: () => Promise<void> }) {
  const allowed = eventTypesOf(product.key);
  const wedding = product.key === 'wedding';
  const [eventType, setEventType] = useState<EventType>(initial?.eventType ?? (wedding ? 'reception' : allowed[0]));
  const [hostSide, setHostSide] = useState<HostSide>(initial?.hostSide ?? 'both');
  const [eventName, setEventName] = useState(initial?.eventName ?? '');
  const [eventDate, setEventDate] = useState(initial?.eventDate ?? '');
  const [startTime, setStartTime] = useState(initial?.startTime ?? '');
  const [venue, setVenue] = useState(initial?.venueName ?? '');
  const [address, setAddress] = useState(initial?.address ?? '');
  const [mapsURL, setMapsURL] = useState(initial?.mapsURL ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const confirm = useConfirm();
  const dirty = JSON.stringify([eventType, hostSide, eventName, eventDate, startTime, venue, address, mapsURL]) !== JSON.stringify([initial?.eventType ?? (wedding ? 'reception' : allowed[0]), initial?.hostSide ?? 'both', initial?.eventName ?? '', initial?.eventDate ?? '', initial?.startTime ?? '', initial?.venueName ?? '', initial?.address ?? '', initial?.mapsURL ?? '']);
  useDirty(dirty);
  const cancel = async () => {
    if (!dirty || (await confirm(discardOptions))) onCancel();
  };
  const today = dayjs().format('YYYY-MM-DD');
  const errors = {
    eventDate: eventDate && eventDate < today && eventDate !== (initial?.eventDate ?? '') ? 'Ngày Tổ Chức Không Được Ở Quá Khứ' : undefined,
    hostSide: eventType === 'familyCeremony' && hostSide === 'both' ? 'Lễ Gia Tiên Phải Thuộc Nhà Trai Hoặc Nhà Gái' : undefined,
    eventName: lineError(eventName, 120, eventType === 'other'),
    startTime: timeError(startTime),
    venue: lineError(venue, 200),
    address: lineError(address, 500),
    mapsURL: URLError(mapsURL),
  };
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const body: EventBody = {
      eventType,
      hostSide: wedding ? hostSide : 'both',
      eventName: clean(eventName),
      eventDate: orNull(eventDate),
      startTime: orNull(startTime),
      venueName: clean(venue),
      address: clean(address),
      mapsURL: orNull(mapsURL.normalize('NFC')),
    };
    setSaving(true);
    setError(null);
    try {
      if (initial) await eventService.update(invitationID, initial.ID, body, ETag);
      else await eventService.create(invitationID, body, ETag);
      await onSaved();
    } catch (err) {
      setError(saveErrorMessage(err));
      setSaving(false);
    }
  };
  return (
    <Card withBorder radius="md" padding="lg">
      <form onSubmit={onSubmit}>
        <Stack gap="md">
          <Title order={4}>{initial ? `Sửa ${eventCopy(product).title}` : eventCopy(product).add}</Title>
          {error && (
            <Alert color="red" data-keep>
              {error}
            </Alert>
          )}
          {otherReception && eventType === 'reception' && <TwoPlaces />}
          <Stack gap="md" data-field="event:name">
            {wedding ? (
              <SimpleGrid cols={{ base: 1, sm: 2 }}>
                <Select label="Loại" data={eventTypeOptions.filter((o) => allowed.includes(o.value))} value={eventType} onChange={(v) => v && setEventType(v as EventType)} allowDeselect={false} />
                <Select label="Bên Tổ Chức" data={hostSideOptions} value={hostSide} error={errors.hostSide} onChange={(v) => v && setHostSide(v as HostSide)} allowDeselect={false} />
              </SimpleGrid>
            ) : (
              allowed.length > 1 && <Select label="Loại" data={eventTypeOptions.filter((o) => allowed.includes(o.value))} value={eventType} onChange={(v) => v && setEventType(v as EventType)} allowDeselect={false} />
            )}
            <TextInput
              label={eventType === 'other' ? 'Tên Sự Kiện' : 'Tên Sự Kiện (Không Bắt Buộc)'}
              description={eventType === 'other' ? 'Bắt Buộc Với Loại Khác' : wedding ? 'Để Trống Sẽ Dùng Tên Mặc Định Theo Loại & Bên Tổ Chức' : `Để Trống Sẽ Dùng Tên "${eventTypeLabel[eventType]}"`}
              maxLength={120}
              value={eventName}
              error={errors.eventName}
              onChange={(e) => setEventName(e.currentTarget.value)}
            />
          </Stack>
          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <DateInput data-field="event:date" label="Ngày" description="Bắt Buộc Khi Đăng Thiệp" locale="vi" valueFormat="DD/MM/YYYY" dateParser={parseDay} placeholder="Chọn Ngày" clearable minDate={dayjs().startOf('day').toDate()} value={ISOToDate(eventDate)} error={errors.eventDate} onChange={(d) => setEventDate(d ? dayjs(d).format('YYYY-MM-DD') : '')} />
            <TimePicker data-field="event:time" label="Giờ Bắt Đầu" description="Bắt Buộc Khi Đăng Thiệp" format="24h" withDropdown clearable minutesStep={5} value={startTime} error={errors.startTime} onChange={setStartTime} />
          </SimpleGrid>
          <Stack gap="md" data-field="event:address">
            <TextInput label="Tên Địa Điểm" maxLength={200} value={venue} error={errors.venue} onChange={(e) => setVenue(e.currentTarget.value)} />
            <TextInput label="Địa Chỉ" description="Bắt Buộc Khi Đăng Thiệp" maxLength={500} value={address} error={errors.address} onChange={(e) => setAddress(e.currentTarget.value)} />
            <TextInput
              label="Link Nhúng Google Maps (Không Bắt Buộc)"
              description="Trong Google Maps, Chọn Chia Sẻ → Nhúng Bản Đồ → Sao Chép HTML Rồi Dán Vào Đây. Để Trống Để Dùng Địa Chỉ."
              placeholder="https://www.google.com/maps/embed?pb=..."
              maxLength={2048}
              value={mapsURL}
              error={errors.mapsURL}
              onChange={(e) => setMapsURL(e.currentTarget.value)}
              onPaste={(e) => {
                const code = e.clipboardData.getData('text').trim();
                const src = /^<iframe\s[^>]*?\ssrc=(["'])(https:\/\/www\.google\.com\/maps\/embed\?[^"']+)\1/i.exec(code)?.[2];
                if (!src) return;
                e.preventDefault();
                setMapsURL(src.replace(/&amp;/g, '&'));
              }}
            />
          </Stack>
          <Group justify="flex-end" data-keep>
            <Button variant="subtle" color="gray" onClick={() => void cancel()}>
              Hủy
            </Button>
            <Button type="submit" loading={saving} disabled={!noErrors(...Object.values(errors)) || saving}>
              {initial ? 'Lưu' : eventCopy(product).add}
            </Button>
          </Group>
        </Stack>
      </form>
    </Card>
  );
}
const maxSchedule = 12;
const normalizeSchedule = (items: ScheduleItemDTO[]) => items.map((it) => ({ time: it.time.trim(), title: singleLine(it.title) }));
const toSchedulePatch = (schedule: ScheduleItemDTO[]): Draft => ({ schedule: schedule.filter((it) => it.time || it.title) });
function ScheduleSection({ invitation, ETag, onChanged, report, product }: SectionProps & { product: Product }) {
  const saved = invitation.content.schedule;
  const [items, setItems] = useState<ScheduleItemDTO[]>(saved);
  const saver = useSaver(invitation, ETag, onChanged);
  const current = normalizeSchedule(items);
  useReport(current, report, toSchedulePatch);
  const errors = items.map((it) => ({ time: timeError(it.time.trim(), true), title: lineError(it.title, 100, true) }));
  const update = (index: number, patch: Partial<ScheduleItemDTO>) => setItems((xs) => xs.map((x, i) => (i === index ? { ...x, ...patch } : x)));
  const move = (index: number, dir: -1 | 1) =>
    setItems((xs) => {
      const target = index + dir;
      if (target < 0 || target >= xs.length) return xs;
      return arrayMove(xs, index, target);
    });
  return (
    <Section
      field="schedule"
      title={product.key === 'wedding' ? 'Lịch Trình Ngày Cưới' : 'Lịch Trình Bữa Tiệc'}
      action={
        <Button variant="light" leftSection={<IconPlus size={16} />} disabled={items.length >= maxSchedule} onClick={() => setItems((xs) => [...xs, { time: '', title: '' }])}>
          Thêm Mục
        </Button>
      }
    >
      <Text fz="sm" c="dimmed">
        {product.key === 'wedding' ? 'Ví Dụ: 17:00 Đón Khách, 18:00 Khai Tiệc.' : 'Ví Dụ: 17:30 Đón Khách, 18:00 Thổi Nến & Cắt Bánh.'} Không Có Mục Nào Thì Mẫu Ẩn Phần Này
      </Text>
      {items.map((it, i) => (
        <Group key={i} align="flex-start" wrap="nowrap" gap="xs">
          <TimePicker aria-label="Giờ" format="24h" withDropdown minutesStep={5} w={110} value={it.time} error={errors[i]?.time} onChange={(time) => update(i, { time })} />
          <TextInput aria-label="Hoạt Động" placeholder="Khai Tiệc" maxLength={100} style={{ flex: 1 }} value={it.title} error={errors[i]?.title} onChange={(e) => update(i, { title: e.currentTarget.value })} />
          <Button size="sm" variant="subtle" color="gray" mt={4} disabled={i === 0} onClick={() => move(i, -1)}>
            Lên
          </Button>
          <Button size="sm" variant="subtle" color="gray" mt={4} disabled={i === items.length - 1} onClick={() => move(i, 1)}>
            Xuống
          </Button>
          <ActionIcon variant="subtle" color="red" mt={6} aria-label="Xóa Mục" onClick={() => setItems((xs) => xs.filter((_, idx) => idx !== i))}>
            <IconTrash size={16} />
          </ActionIcon>
        </Group>
      ))}
      <SaveBar
        state={saver}
        dirty={JSON.stringify(current) !== JSON.stringify(saved)}
        valid={errors.every((e) => !e.time && !e.title)}
        label="Lưu Lịch Trình"
        onSave={() => void saver.save({ content: { schedule: current } })}
      />
    </Section>
  );
}
const hexPattern = /^#[0-9A-F]{6}$/;
const toDressPatch = ({ colors, note }: { colors: string[]; note: string | null }): Draft => ({ dressColors: colors.filter((c) => hexPattern.test(c)), texts: { DressNote: note } });
function DressCodeSection({ invitation, ETag, onChanged, report, placeholder }: SectionProps & { placeholder: string }) {
  const savedColors = invitation.content.dressColors;
  const savedNote = invitation.content.texts.DressNote ?? null;
  const [colors, setColors] = useState<string[]>(savedColors);
  const [note, setNote] = useState(savedNote ?? '');
  const saver = useSaver(invitation, ETag, onChanged);
  const current = { colors: colors.map((c) => c.trim().toUpperCase()), note: cleanText(note) };
  useReport(current, report, toDressPatch);
  const colorErrors = current.colors.map((c) => (hexPattern.test(c) ? undefined : 'Màu Dạng #RRGGBB'));
  const noteError = textError(note, 1000);
  return (
    <Section title="Trang Phục (Dress Code)">
      <Textarea data-field="text:DressNote" label="Ghi Chú Trang Phục" placeholder={placeholder} autosize minRows={1} maxLength={1000} value={note} error={noteError} onChange={(e) => setNote(e.currentTarget.value)} />
      <Stack gap="sm" data-field="dress:colors">
        <SimpleGrid cols={{ base: 1, sm: 2 }}>
          {colors.map((c, i) => (
            <Group key={i} gap="xs" wrap="nowrap" align="flex-start">
              <ColorInput aria-label={`Màu ${i + 1}`} format="hex" style={{ flex: 1 }} value={c} error={colorErrors[i]} onChange={(v) => setColors((xs) => xs.map((x, idx) => (idx === i ? v.toUpperCase() : x)))} />
              <ActionIcon variant="subtle" color="red" mt={6} aria-label="Xóa Màu" onClick={() => setColors((xs) => xs.filter((_, idx) => idx !== i))}>
                <IconTrash size={16} />
              </ActionIcon>
            </Group>
          ))}
        </SimpleGrid>
        <Group>
          <Button variant="light" leftSection={<IconPlus size={16} />} disabled={colors.length >= maxDressColors} onClick={() => setColors((xs) => [...xs, '#9C3459'])}>
            Thêm Màu
          </Button>
        </Group>
      </Stack>
      {colors.length === 0 && !note && (
        <Text fz="sm" c="dimmed">
          Không Có Màu & Ghi Chú Thì Mẫu Ẩn Phần Này
        </Text>
      )}
      <SaveBar
        state={saver}
        dirty={JSON.stringify(current.colors) !== JSON.stringify(savedColors) || current.note !== savedNote}
        valid={!noteError && colorErrors.every((e) => !e)}
        label="Lưu Trang Phục"
        onSave={() => void saver.save({ content: { dressColors: current.colors, texts: { DressNote: current.note } } })}
      />
    </Section>
  );
}
const toWordingPatch = ({ texts, countdown }: { texts: Record<string, string | null>; countdown: boolean }): Draft => ({ texts, showCountdown: countdown });
const countdownLabels: Record<string, string> = { wedding: 'Hiện Đếm Ngược & Lịch Ngày Cưới', birthday: 'Hiện Đếm Ngược Đến Bữa Tiệc' };
function WordingSection({ invitation, ETag, onChanged, report, defaults, labels, linked, onEditDate }: SectionProps & { defaults: Record<string, string>; labels: Record<string, string>; linked: string[]; onEditDate?: () => void }) {
  const saved = invitation.content.texts;
  const [keys] = useState(() => Object.keys(defaults).filter((k) => k !== 'DressNote' && (!linked.includes(k) || saved[k] !== undefined)));
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(keys.map((k) => [k, saved[k] ?? ''])));
  const [countdown, setCountdown] = useState(invitation.content.showCountdown);
  const saver = useSaver(invitation, ETag, onChanged);
  const texts = Object.fromEntries(keys.map((k) => [k, cleanText(values[k])]));
  useReport({ texts, countdown }, report, toWordingPatch);
  const errors = Object.fromEntries(keys.map((k) => [k, textError(values[k], 1000)]));
  const dirty = keys.some((k) => texts[k] !== (saved[k] ?? null)) || countdown !== invitation.content.showCountdown;
  return (
    <Section title="Lời Trên Thiệp">
      <Text fz="sm" c="dimmed">
        Ô Để Trống Sẽ Dùng Lời Mặc Định Của Mẫu (Chữ Mờ Trong Ô)
      </Text>
      <div data-field="countdown">
        <Switch label={countdownLabels[invitation.product] ?? 'Hiện Đếm Ngược Đến Lời Hẹn'} checked={countdown} onChange={(e) => setCountdown(e.currentTarget.checked)} />
        {onEditDate && (
          <Stack gap="xs" mt="sm" align="flex-start">
            <Text fz="sm" c="dimmed">
              Số Ngày, Giờ, Phút & Giây Tự Tính Theo Ngày & Giờ Của Sự Kiện
            </Text>
            <Button size="sm" variant="light" onClick={onEditDate}>
              Đổi Ngày & Giờ
            </Button>
          </Stack>
        )}
      </div>
      {keys.map((k) => (
        <Textarea
          key={k}
          data-field={`text:${k}`}
          label={labels[k] ?? (k === 'Greeting' ? 'Lời Chào' : undefined)}
          aria-label={defaults[k]}
          placeholder={defaults[k]}
          autosize
          minRows={1}
          maxLength={1000}
          value={values[k]}
          error={errors[k]}
          onChange={(e) => {
            const v = e.currentTarget.value;
            setValues((xs) => ({ ...xs, [k]: v }));
          }}
        />
      ))}
      <SaveBar state={saver} dirty={dirty} valid={noErrors(...Object.values(errors))} label="Lưu Lời Trên Thiệp" onSave={() => void saver.save({ content: { texts, showCountdown: countdown } })} />
    </Section>
  );
}
type SlotField = 'coverMediaID' | 'groomPhotoMediaID' | 'bridePhotoMediaID' | 'musicMediaID';
const slots: { field: SlotField; label: string; accept: string }[] = [
  { field: 'coverMediaID', label: 'Ảnh Bìa', accept: imageAccept },
  { field: 'groomPhotoMediaID', label: 'Ảnh Chú Rể', accept: imageAccept },
  { field: 'bridePhotoMediaID', label: 'Ảnh Cô Dâu', accept: imageAccept },
];
function MediaSection({ invitation, ETag, onChanged, media, reloadMedia }: Omit<SectionProps, 'report'> & { media: MediaDTO[]; reloadMedia: () => Promise<unknown> }) {
  const confirm = useConfirm();
  const shown = invitation.product === 'wedding' ? slots : slots.filter((slot) => slot.field === 'coverMediaID');
  const [busy, setBusy] = useState<SlotField | null>(null);
  const [error, setError] = useState<string | null>(null);
  const byID = new Map(media.map((m) => [m.ID, m]));
  const run = async (field: SlotField, fn: () => Promise<unknown>) => {
    setBusy(field);
    setError(null);
    try {
      await fn();
      await Promise.all([onChanged(), reloadMedia()]);
    } catch (err) {
      setError(saveErrorMessage(err));
    } finally {
      setBusy(null);
    }
  };
  const replace = (slot: (typeof slots)[number], file: File) =>
    run(slot.field, async () => {
      const previous = invitation[slot.field];
      const uploaded = await uploadMedia(invitation.ID, file, previous ?? undefined);
      await invitationService.update(invitation.ID, { [slot.field]: uploaded.ID }, ETag);
      if (previous) await mediaService.remove(invitation.ID, previous);
    });
  const replaceMusic = (file: File) =>
    run('musicMediaID', async () => {
      const previous = invitation.musicMediaID;
      const tag = previous ? ((await mediaService.remove(invitation.ID, previous)).ETag ?? ETag) : ETag;
      const uploaded = await uploadMedia(invitation.ID, file);
      await invitationService.update(invitation.ID, { musicMediaID: uploaded.ID, musicSongID: null }, tag);
    });
  const chooseSong = (musicSongID: string | null) => run('musicMediaID', () => invitationService.update(invitation.ID, { musicSongID }, ETag));
  const clear = (field: SlotField) => run(field, () => mediaService.remove(invitation.ID, invitation[field] ?? ''));
  const removeMusic = async (kind: 'song' | 'file') => {
    if (kind === 'song') await chooseSong(null);
    else if (await confirm({ title: 'Xóa Nhạc Nền?', message: 'File Nhạc Sẽ Bị Gỡ Khỏi Thiệp Và Không Khôi Phục Được', confirmLabel: 'Xóa', color: 'red' })) await clear('musicMediaID');
  };
  return (
    <Section title="Ảnh Chính & Nhạc">
      {error && (
        <Alert color="red" data-keep>
          {error}
        </Alert>
      )}
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        {shown.map((slot) => {
          const current = byID.get(invitation[slot.field] ?? '');
          return (
            <Card key={slot.field} withBorder radius="md" padding="md" data-field={`media:${slot.field}`}>
              <Stack gap="sm">
                <Text fw={600}>{slot.label}</Text>
                {current ? (
                  <img src={current.URL} alt={slot.label} style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 8 }} />
                ) : (
                  <Text fz="sm" c="dimmed">
                    Chưa Có: Mẫu Sẽ Dùng Ảnh Trong Album
                  </Text>
                )}
                <Group gap="xs">
                  <FileButton accept={slot.accept} onChange={(file) => file && void replace(slot, file)}>
                    {(props) => (
                      <Button {...props} size="sm" variant="light" loading={busy === slot.field} disabled={busy !== null && busy !== slot.field}>
                        {current ? 'Đổi' : 'Tải Lên'}
                      </Button>
                    )}
                  </FileButton>
                  {current && (
                    <Button size="sm" variant="subtle" color="red" disabled={busy !== null} onClick={async () => (await confirm({ title: `Xóa ${slot.label}?`, message: 'File Này Sẽ Bị Gỡ Khỏi Thiệp & Không Khôi Phục Được', confirmLabel: 'Xóa', color: 'red' })) && void clear(slot.field)}>
                      Xóa
                    </Button>
                  )}
                </Group>
              </Stack>
            </Card>
          );
        })}
        <MusicSlot field="media:musicMediaID" songID={invitation.musicSongID ?? null} fileURL={byID.get(invitation.musicMediaID ?? '')?.URL ?? null} busy={busy === 'musicMediaID'} disabled={busy !== null && busy !== 'musicMediaID'} onSong={(ID) => void chooseSong(ID)} onFile={(file) => void replaceMusic(file)} onRemove={(kind) => void removeMusic(kind)} />
      </SimpleGrid>
    </Section>
  );
}
function SortableImage({ media, disabled, onRemove }: { media: MediaDTO; disabled: boolean; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: media.ID });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1, zIndex: isDragging ? 1 : undefined, position: 'relative' }}>
      <div ref={setActivatorNodeRef} {...attributes} {...listeners} style={{ cursor: disabled ? 'default' : 'grab', touchAction: 'none' }}>
        <img src={media.URL} alt="Ảnh Trong Album" draggable={false} style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: 8, display: 'block' }} />
      </div>
      <ActionIcon size="sm" variant="filled" color="red" radius="xl" aria-label="Xóa Ảnh" disabled={disabled} onClick={onRemove} style={{ position: 'absolute', top: 4, right: 4 }}>
        <IconTrash size={14} />
      </ActionIcon>
    </div>
  );
}
function GallerySection({ invitation, onChanged, media, reloadMedia, children }: { invitation: InvitationDTO; onChanged: () => Promise<unknown>; media: MediaDTO[]; reloadMedia: () => Promise<unknown>; children?: ReactNode }) {
  const confirm = useConfirm();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<string[] | null>(null);
  const slotIDs = new Set([invitation.coverMediaID, invitation.groomPhotoMediaID, invitation.bridePhotoMediaID]);
  const gallery = media.filter((m) => m.kind === 'image' && !slotIDs.has(m.ID));
  const shown = order ? order.map((ID) => gallery.find((m) => m.ID === ID)).filter((m): m is MediaDTO => !!m) : gallery;
  const room = Math.max(0, galleryPhotos - gallery.length);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
      await Promise.all([reloadMedia(), onChanged()]);
    } catch (err) {
      setError(saveErrorMessage(err));
    } finally {
      setBusy(false);
      setOrder(null);
    }
  };
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id || busy) return;
    const IDs = shown.map((m) => m.ID);
    const next = arrayMove(IDs, IDs.indexOf(String(active.id)), IDs.indexOf(String(over.id)));
    setOrder(next);
    void run(() => mediaService.reorder(invitation.ID, next));
  };
  return (
    <Section
      field="media:gallery"
      title="Album Ảnh"
      action={
        <FileButton multiple accept={imageAccept} disabled={busy || room === 0} onChange={(files) => files.length && void run(async () => {
          for (const file of files.slice(0, room)) await uploadMedia(invitation.ID, file);
        })}>
          {(props) => (
            <Button {...props} variant="light" leftSection={<IconPlus size={16} />} loading={busy} disabled={busy || room === 0}>
              Thêm Ảnh
            </Button>
          )}
        </FileButton>
      }
    >
      <Text fz="sm" c="dimmed">
        {gallery.length} / {galleryPhotos} Ảnh. Kéo Ảnh Để Đổi Thứ Tự
      </Text>
      {error && <Alert color="red">{error}</Alert>}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={shown.map((m) => m.ID)} strategy={rectSortingStrategy}>
          <SimpleGrid cols={{ base: 3, sm: 4, lg: 5 }} spacing="xs">
            {shown.map((m) => (
              <SortableImage key={m.ID} media={m} disabled={busy} onRemove={async () => (await confirm({ title: 'Xóa Ảnh Này?', message: 'Ảnh Sẽ Bị Gỡ Khỏi Album & Không Khôi Phục Được', confirmLabel: 'Xóa Ảnh', color: 'red' })) && void run(() => mediaService.remove(invitation.ID, m.ID))} />
            ))}
          </SimpleGrid>
        </SortableContext>
      </DndContext>
      {children}
    </Section>
  );
}
const toCaptionPatch = (photoCaptions: Record<string, string | null>): Draft => ({ photoCaptions });
function CaptionSection({ invitation, ETag, onChanged, report, media }: SectionProps & { media: MediaDTO[] }) {
  const saved = invitation.content.photoCaptions ?? {};
  const [values, setValues] = useState<Record<string, string>>({});
  const saver = useSaver(invitation, ETag, onChanged);
  const cover = media.filter((m) => m.ID === invitation.coverMediaID);
  const photos = [...cover, ...media.filter((m) => m.kind === 'image' && m.ID !== invitation.coverMediaID)];
  const shown = new Set(photos.map((m) => m.ID));
  const valueOf = (ID: string) => values[ID] ?? saved[ID] ?? '';
  const current = Object.fromEntries([...photos.map((m) => [m.ID, clean(valueOf(m.ID))] as const), ...Object.keys(saved).filter((ID) => !shown.has(ID)).map((ID) => [ID, null] as const)]);
  useReport(current, report, toCaptionPatch);
  const errors = Object.fromEntries(photos.map((m) => [m.ID, lineError(valueOf(m.ID), 120)]));
  const dirty = photos.some((m) => current[m.ID] !== (saved[m.ID] ?? null));
  return (
    <Section title="Chú Thích Ảnh">
      {photos.length === 0 && (
        <Text fz="sm" c="dimmed">
          Tải Ảnh Lên Trước, Rồi Viết Chú Thích Cho Từng Ảnh Ở Đây
        </Text>
      )}
      {photos.map((m, i) => (
        <Group key={m.ID} data-field={`caption:${m.ID}`} wrap="nowrap" align="flex-end" gap="sm">
          <img src={m.URL} alt="" style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8, flex: 'none' }} />
          <TextInput
            style={{ flex: 1 }}
            label={m.ID === invitation.coverMediaID ? 'Chú Thích Ảnh Bìa' : `Chú Thích Ảnh ${i + 1}`}
            placeholder="Ví Dụ: Chuyến Đi Xa Đầu Tiên"
            maxLength={120}
            value={valueOf(m.ID)}
            error={errors[m.ID]}
            onChange={(e) => {
              const v = e.currentTarget.value;
              setValues((xs) => ({ ...xs, [m.ID]: v }));
            }}
          />
        </Group>
      ))}
      {photos.length > 0 && <SaveBar state={saver} dirty={dirty} valid={noErrors(...Object.values(errors))} label="Lưu Chú Thích" onSave={() => void saver.save({ content: { photoCaptions: current } })} />}
    </Section>
  );
}
const phoneWidth = 390;
function applyDraft(inv: PublicInvitationDTO, draft: Draft): PublicInvitationDTO {
  const { templateKey, texts, ...rest } = draft;
  const switched = !!templateKey && templateKey !== inv.templateKey;
  const merged = { ...inv.content.texts, ...texts };
  const cleaned = Object.fromEntries(Object.entries(merged).filter((e): e is [string, string] => typeof e[1] === 'string' && !(switched && e[0].startsWith('T'))));
  return { ...inv, templateKey: templateKey ?? inv.templateKey, content: { ...inv.content, ...rest, texts: cleaned } };
}
type Failed = { key: string; value: string | null; message: string };
type TypingState = { card: CardTyping; typed: Typed; target: string | null; last: string | null; lines: boolean; saving: boolean; failed: Failed | null; retry: () => void; drop: () => void; onFresh: () => void };
function LivePreview({ invitationID, version, draft, onPick, active, missing, typing }: { invitationID: string; version: number; draft: Draft; onPick: (target: string) => void; active: string | null; missing: number; typing: TypingState }) {
  const { data, error } = useLoader(fetchPreview, invitationID, version);
  const [editing, setEditing] = useState(true);
  const { ref, width, height } = useElementSize();
  const { typed, onFresh, last, failed } = typing;
  useEffect(() => {
    if (data) onFresh();
  }, [data, onFresh]);
  const inv = useMemo(() => (data ? applyDraft(withTyped(data, typed), draft) : null), [data, draft, typed]);
  const scale = width ? Math.min(1, width / phoneWidth) : 1;
  const status = typing.target ? (typing.lines ? 'Đang Gõ · Chạm Ra Ngoài Để Xong' : 'Đang Gõ · Enter Để Xong') : typing.saving ? 'Đang Lưu…' : last && !failed ? 'Đã Lưu' : 'Chạm Vào Chữ Để Gõ Thẳng';
  return (
    <div className={styles.preview}>
      <Group justify="space-between" gap="xs" wrap="nowrap">
        <Heading title="Thiệp Của Bạn" />
        <Button component="a" href={`${routes.invitationPreview}/${invitationID}`} target="_blank" rel="noopener noreferrer" variant="subtle" size="sm" rightSection={<IconArrowUpRight size={16} />}>
          Xem Trước
        </Button>
      </Group>
      <Group justify="space-between" gap="xs">
        <Switch label="Sửa Trên Thiệp" checked={editing} onChange={(e) => setEditing(e.currentTarget.checked)} />
        {missing > 0 && (
          <Badge color="pink" variant="light">
            <Swap text={`Còn Thiếu ${missing} Mục`} />
          </Badge>
        )}
      </Group>
      {editing && (
        <div className={styles.status} role="status">
          <span>{status}</span>
          {last && (
            <Button variant="subtle" size="sm" onClick={() => onPick(last)}>
              Thêm Tùy Chọn
            </Button>
          )}
        </div>
      )}
      {failed && (
        <Alert color="red">
          <Stack gap={8}>
            {failed.message}
            <Group gap={8}>
              <Button size="sm" onClick={typing.retry}>
                Lưu Lại
              </Button>
              <Button size="sm" variant="subtle" onClick={typing.drop}>
                Bỏ Chữ Này
              </Button>
            </Group>
          </Stack>
        </Alert>
      )}
      <div ref={ref} className={styles.phone}>
        {error ? (
          <Alert color="red">{getErrorMessage(error)}</Alert>
        ) : inv ? (
          <div className={styles.soft} style={{ width: phoneWidth, height: height / scale, transform: `scale(${scale})`, transformOrigin: 'top center', flex: 'none', border: '1px solid var(--cdLine)', borderRadius: 16, overflow: 'hidden' }}>
            <InvitationRender inv={inv} watermark={inv.watermark} contained onPick={editing ? onPick : undefined} active={editing ? active : null} typing={typing.card} />
          </div>
        ) : (
          <Skeleton h="100%" radius="md" />
        )}
      </div>
    </div>
  );
}
type Kind = 'couple' | 'celebrant' | 'card' | 'events' | 'media' | 'captions' | 'schedule' | 'dress' | 'texts';
type Spot = { kind: Kind; target: string; nonce: number };
type Required = { target: string; label: string; filled: boolean };
function kindOf(target: string): Kind {
  const [head, part] = target.split(':');
  if (head === 'all') return part as Kind;
  if (head === 'person') return 'couple';
  if (head === 'celebrant' || head === 'card' || head === 'media' || head === 'schedule' || head === 'dress') return head;
  if (head === 'event') return 'events';
  if (head === 'caption') return 'captions';
  if (target === 'text:DressNote') return 'dress';
  return 'texts';
}
const draftKeys: Record<Kind, (keyof Draft)[]> = { couple: ['couple'], celebrant: ['celebrant'], card: ['card'], events: [], media: ['photoCaptions'], captions: ['photoCaptions'], schedule: ['schedule'], dress: ['dressColors', 'texts'], texts: ['texts', 'showCountdown'] };
const mediaSlots: Record<string, SlotField> = { Cover: 'coverMediaID', GroomPhoto: 'groomPhotoMediaID', BridePhoto: 'bridePhotoMediaID', Music: 'musicMediaID' };
const mediaTitles: Record<string, string> = { Cover: 'Ảnh Bìa', GroomPhoto: 'Ảnh Chú Rể', BridePhoto: 'Ảnh Cô Dâu', Music: 'Nhạc Nền' };
const allTitles: Record<Kind, string> = { couple: 'Cô Dâu & Chú Rể', celebrant: 'Người Được Mừng', card: 'Người Gửi & Lời Nhắn', events: 'Ngày, Giờ & Địa Điểm', media: 'Ảnh & Nhạc', captions: 'Chú Thích Ảnh', schedule: 'Lịch Trình', dress: 'Trang Phục', texts: 'Lời Trên Thiệp' };
function partsOf(product: Product): Kind[] {
  const main: Kind = product.key === 'wedding' ? 'couple' : product.key === 'birthday' ? 'celebrant' : 'card';
  return [main, ...(product.audience === 'guests' ? (['events'] as const) : []), 'media', 'texts', ...(product.audience === 'guests' ? (['schedule', 'dress'] as const) : []), ...(product.photoCaptions && !product.luckyMoney ? (['captions'] as const) : [])];
}
function titleOf(target: string, product: Product, events: EventDTO[]) {
  const [head, part] = target.split(':');
  if (head === 'all') return allTitles[part as Kind];
  if (head === 'person') return part === 'groom' ? 'Chú Rể' : 'Cô Dâu';
  if (head === 'celebrant') return 'Người Được Mừng';
  if (head === 'card') return 'Người Gửi & Lời Nhắn';
  if (head === 'event') return events.find((ev) => ev.ID === part)?.displayName ?? eventCopy(product).add;
  if (head === 'media') return mediaTitles[part] ?? 'Album Ảnh';
  if (head === 'caption') return 'Chú Thích Ảnh';
  if (head === 'schedule') return 'Lịch Trình';
  if (head === 'dress' || target === 'text:DressNote') return 'Trang Phục';
  if (head === 'countdown') return 'Đếm Ngược';
  return 'Lời Trên Thiệp';
}
function requiredOf(product: Product, invitation: InvitationDTO, events: EventDTO[]): Required[] {
  const { couple, celebrant, card } = invitation.content;
  const list: Required[] = [];
  const need = (value: string | null | undefined, target: string, label: string) => {
    list.push({ target, label, filled: !!value?.trim() });
  };
  if (product.key === 'wedding') {
    need(couple.groom.fullName, 'person:groom:fullName', 'Họ Tên Chú Rể');
    need(couple.bride.fullName, 'person:bride:fullName', 'Họ Tên Cô Dâu');
  } else if (product.key === 'birthday') {
    need(celebrant.fullName, 'celebrant:fullName', 'Họ Tên Người Được Mừng Sinh Nhật');
  } else {
    need(card.sender, 'card:sender', product.senderLabel);
    need(card.recipient, 'card:recipient', product.recipientLabel);
    need(card.message, 'card:message', product.messageLabel ?? 'Lời Nhắn');
  }
  if (product.audience === 'guests' && !events.length) list.push({ target: 'event:new:date', label: product.key === 'wedding' ? 'Ít Nhất Một Sự Kiện' : 'Ít Nhất Một Bữa Tiệc', filled: false });
  for (const ev of events) {
    need(ev.eventDate, `event:${ev.ID}:date`, `${ev.displayName}: Ngày`);
    need(ev.startTime, `event:${ev.ID}:time`, `${ev.displayName}: Giờ Bắt Đầu`);
    need(ev.address, `event:${ev.ID}:address`, `${ev.displayName}: Địa Chỉ`);
  }
  return list;
}
function soloKey(target: string) {
  const [head, part, name] = target.split(':');
  if (head === 'all') return null;
  const key = head === 'event' ? `event:${name ?? 'date'}` : head === 'media' ? `media:${mediaSlots[part] ?? 'gallery'}` : target === 'dress' ? 'text:DressNote' : target;
  return /^[\w:-]+$/.test(key) ? key : null;
}
function soloCSS(key: string) {
  const field = `[data-field="${key}"]`;
  return `[data-solo] *:not(:has(${field}, [data-keep])):not(${field}, ${field} *, [data-keep], [data-keep] *, .mantine-InputWrapper-root:has(${field}) *) { display: none !important; } [data-solo] .mantine-SimpleGrid-root:has(${field}) { grid-template-columns: 1fr !important; } [data-solo] .mantine-Card-root:has(${field}) { padding: 0 !important; border: 0 !important; background: none !important; box-shadow: none !important; } [data-solo] [data-title] { display: none !important; }`;
}
function focusField(target: string) {
  const key = soloKey(target);
  let tries = 0;
  let timer = 0;
  const attempt = () => {
    const el = key ? document.querySelector(`[data-field="${key}"]`) : null;
    if (!el) {
      if (++tries < 12) timer = window.setTimeout(attempt, 150);
      return;
    }
    const input = el.matches('input,textarea') ? el : el.querySelector('input:not([type="file"]):not([type="checkbox"]),textarea');
    if (input instanceof HTMLElement) input.focus({ preventScroll: true });
  };
  timer = window.setTimeout(attempt, 260);
  return () => window.clearTimeout(timer);
}
function InfoCard({ icon, color, title, children }: { icon: ReactNode; color: string; title: string; children: ReactNode }) {
  return (
    <Panel>
      <Group gap="sm" wrap="nowrap" align="flex-start">
        <ThemeIcon color={color} variant="light" radius="xl" size="lg">
          {icon}
        </ThemeIcon>
        <Stack gap={6} style={{ minWidth: 0 }}>
          <Heading title={title} />
          {children}
        </Stack>
      </Group>
    </Panel>
  );
}
function Checklist({ required, onPick, children }: { required: Required[]; onPick: (target: string) => void; children?: ReactNode }) {
  const missing = required.filter((item) => !item.filled);
  const filled = required.filter((item) => item.filled);
  const buttons = (items: Required[], variant: 'light' | 'outline') => (
    <Group gap={6} mt={4}>
      <Chips>
        {items.map((item) => (
          <Chip key={item.target}>
            <Button size="sm" variant={variant} color="orange" onClick={() => onPick(item.target)}>
              {item.label}
            </Button>
          </Chip>
        ))}
      </Chips>
    </Group>
  );
  if (!missing.length) {
    return (
      <InfoCard icon={<DrawnCheck />} color="green" title="Đã Đủ Thông Tin Để Đăng">
        {children ?? buttons(filled, 'outline')}
      </InfoCard>
    );
  }
  return (
    <InfoCard icon={<IconAlertTriangle size={20} />} color="orange" title={`Còn Thiếu ${missing.length} Mục Trước Khi Đăng`}>
      {buttons(missing, 'light')}
      {filled.length > 0 && (
        <>
          <Text fz="sm" c="dimmed" mt="xs">
            Đã Điền
          </Text>
          {buttons(filled, 'outline')}
        </>
      )}
    </InfoCard>
  );
}
function InvitationEdit({ params }: { params: Promise<{ ID: string }> }) {
  const { ID } = use(params);
  const router = useRouter();
  const invitationCall = useLoader(fetchInvitation, ID);
  const mediaCall = useLoader(fetchMedia, ID);
  const [version, setVersion] = useState(0);
  const [draft, setDraft] = useState<Draft>({});
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [checkout, setCheckout] = useState<{ balance: number; cost: number; note: string } | null>(null);
  const creditsCall = useLoader(fetchCredits);
  const costCall = useLoader(fetchCost, ID, version);
  const { value: prices, refresh: refreshPrices } = usePrices();
  const eventsCall = useLoader(fetchEventsAt, ID, version);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [luckyReady, setLuckyReady] = useState<boolean | null>(null);
  const confirm = useConfirm();
  const sheetTransition = useSheetTransition();
  const { refreshUser } = useAuth();
  const [pageDirty, markPage] = useDirtySet(ignoreDirty);
  const [drawerDirty, markDrawer] = useDirtySet(markPage);
  const [typed, setTyped] = useState<Typed>({});
  const [typing, setTyping] = useState<{ target: string | null; last: string | null; lines: boolean }>({ target: null, last: null, lines: false });
  const [saving, setSaving] = useState(0);
  const [failed, setFailed] = useState<Failed | null>(null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const tag = useRef<string | null>(null);
  const savedKeys = useRef(new Set<string>());
  const cardType = useRef<Pick<CardTyping, 'start' | 'commit'> | null>(null);
  const asked = useRef(false);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (pageDirty.current.size) e.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [pageDirty]);
  useEffect(() => (spot ? focusField(spot.target) : undefined), [spot]);
  const report = useCallback<Report>((patch) => setDraft((d) => ({ ...d, ...patch, texts: { ...d.texts, ...patch.texts } })), []);
  const invitation = invitationCall.data?.data ?? null;
  const ETag = invitationCall.data?.ETag ?? null;
  const meta = useDesignMeta(invitation?.templateKey ?? '');
  const reloadInvitation = invitationCall.reload;
  const onChanged = useCallback(async () => {
    const fresh = await reloadInvitation();
    if (fresh) tag.current = fresh.ETag;
    setVersion((v) => v + 1);
  }, [reloadInvitation]);
  useEffect(() => {
    tag.current = ETag;
  }, [ETag]);
  useEffect(() => markPage('typing', saving > 0 || !!failed), [markPage, saving, failed]);
  const onFresh = useCallback(() => {
    const keys = savedKeys.current;
    if (!keys.size) return;
    savedKeys.current = new Set();
    setTyped((all) => Object.fromEntries(Object.entries(all).filter(([key]) => !keys.has(key))));
  }, []);
  const [card] = useState<CardTyping>(() => ({
    start: (target, shown) => cardType.current?.start(target, shown) ?? null,
    commit: (spot, value) => cardType.current?.commit(spot, value),
    onTarget: (target, lines) => setTyping((now) => ({ target, last: target ?? now.last, lines })),
  }));
  const toggleRef = useRef<() => void>(() => undefined);
  const readyToAsk = !!invitation && !!eventsCall.data && !!costCall.data && (invitation.product !== 'tetLucky' || luckyReady !== null);
  useEffect(() => {
    if (!readyToAsk || asked.current || !new URLSearchParams(window.location.search).has('publish')) return;
    asked.current = true;
    window.history.replaceState(window.history.state, '', window.location.pathname);
    toggleRef.current();
  }, [readyToAsk]);
  if (!invitation && invitationCall.error instanceof APIError && invitationCall.error.status === 404) return <NotFoundPage />;
  if (!invitation) {
    return (
      <Container size="sm" py="xl">
        {invitationCall.error ? (
          <Alert color="red" title="Không Mở Được Thiệp">
            {getErrorMessage(invitationCall.error)}
          </Alert>
        ) : (
          <Skeleton h={320} radius="md" />
        )}
      </Container>
    );
  }
  const published = isPublished(invitation);
  const unlocked = invitation.unlockedAt !== null;
  const credits = creditsCall.data;
  const product = productByKey[invitation.product];
  const cost = costCall.data?.cost ?? prices.costs[product.key];
  const secondOffer = costCall.data?.secondOffer ?? null;
  const lockText = product.key === 'wedding' ? 'Họ Tên & Tên Gọi Của Cô Dâu, Chú Rể' : product.key === 'birthday' ? 'Họ Tên & Tên Gọi Của Người Được Mừng Sinh Nhật' : 'Tên Người Gửi & Người Nhận';
  const act = async (fn: () => Promise<unknown>, after: () => unknown) => {
    setBusy(true);
    setActionError(null);
    try {
      await fn();
      await after();
    } catch (err) {
      if (err instanceof APIError && err.code === 'priceChanged') void Promise.all([refreshPrices(), costCall.reload()]);
      setActionError(saveErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  const required = eventsCall.data && (!product.luckyMoney || luckyReady !== null) ? requiredOf(product, invitation, eventsCall.data) : null;
  if (product.luckyMoney) required?.push({ target: 'luckyMoney', label: 'Phong Bao & Người Nhận Lì Xì', filled: !!luckyReady });
  const missing = required?.filter((item) => !item.filled) ?? null;
  const events = eventsCall.data ?? [];
  const mainEvent = [...events].reverse().find((ev) => ev.eventType === 'reception') ?? events[events.length - 1];
  const dateSpot = eventsCall.data ? `event:${mainEvent?.ID ?? 'new'}:date` : null;
  const inTurn = (work: () => Promise<unknown>): Promise<string | null> => {
    const turn = queue.current.then(async () => {
      try {
        await work();
        await onChanged();
        return null;
      } catch (err) {
        return saveErrorMessage(err);
      }
    });
    queue.current = turn;
    return turn;
  };
  const saveContent = (content: ContentPatch) => inTurn(() => invitationService.update(invitation.ID, { content }, tag.current));
  const saveTyped = async (key: string, value: string | null) => {
    const [head, eventID, part] = key.split(':');
    savedKeys.current.delete(key);
    setTyped((all) => ({ ...all, [key]: value }));
    setFailed(null);
    setSaving((count) => count + 1);
    const message = await inTurn(async () => {
      if (head === 'event') await eventService.update(invitation.ID, eventID, { [part]: value }, tag.current);
      else await invitationService.update(invitation.ID, { content: typedPatch(key, value) }, tag.current);
      savedKeys.current.add(key);
    });
    setSaving((count) => count - 1);
    if (message) setFailed({ key, value, message });
  };
  const dropTyped = () => {
    if (!failed) return;
    setTyped((all) => Object.fromEntries(Object.entries(all).filter(([key]) => key !== failed.key)));
    setFailed(null);
  };
  cardType.current = {
    start: (target, shown) => (spot || !eventsCall.data ? null : spotOf(target, shown, invitation, events, typed)),
    commit: ({ key }, text) => {
      const value = typedValue(key, text);
      const message = typedError(key, text);
      if (message) {
        setTyped((all) => ({ ...all, [key]: text }));
        setFailed({ key, value: text, message });
      } else if (value !== (key in typed ? typed[key] : storedValue(key, invitation, events))) void saveTyped(key, value);
    },
  };
  const dropDraft = (kind: Kind) =>
    setDraft((d) => {
      const next = { ...d };
      for (const key of draftKeys[kind]) delete next[key];
      return next;
    });
  const leaveOK = async () => !drawerDirty.current.size || (await confirm(discardOptions));
  const openSpot = async (target: string) => {
    if (target === 'luckyMoney' || target.startsWith('guestbook:')) return (document.getElementById(target) ?? document.getElementById('guestbook:wishes'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const kind = kindOf(target);
    await queue.current;
    setTyping({ target: null, last: null, lines: false });
    if (spot && (spot.kind !== kind || kind === 'events') && !(await leaveOK())) return;
    if (spot && spot.kind !== kind) dropDraft(spot.kind);
    setSpot((current) => ({ kind, target, nonce: (current?.nonce ?? 0) + 1 }));
  };
  const closeSpot = async () => {
    if (!(await leaveOK())) return;
    if (spot) dropDraft(spot.kind);
    setSpot(null);
  };
  const publishNow = (price: number) => void act(() => invitationService.publish(invitation.ID, unlocked ? null : price), () => Promise.all([onChanged(), creditsCall.reload(), refreshUser()]));
  const onFunded = () => {
    setCheckout(null);
    publishNow(checkout?.cost ?? cost);
  };
  const createSecond = async () => {
    setBusy(true);
    setActionError(null);
    try {
      const { data } = await invitationService.create({ product: 'wedding', templateKey: invitation.templateKey, content: { couple: invitation.content.couple } });
      router.push(`${routes.invitations}/${data.ID}`);
    } catch (err) {
      setActionError(saveErrorMessage(err));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setBusy(false);
    }
  };
  const togglePublish = async () => {
    if (published) {
      if (await confirm({ title: 'Gỡ Đăng Thiệp?', message: 'Khách Sẽ Không Mở Được Thiệp. Đăng Lại Không Tốn Thêm Tiền', confirmLabel: 'Gỡ Đăng', color: 'red' })) void act(() => invitationService.unpublish(invitation.ID), onChanged);
      return;
    }
    if (missing?.length) {
      if (await confirm({ title: `Còn Thiếu ${missing.length} Mục`, message: `Điền Nốt Là Đăng Được: ${missing.map((item) => item.label).join(', ')}`, confirmLabel: 'Điền Ngay' })) void openSpot(missing[0].target);
      return;
    }
    let price = cost;
    let note = '';
    if (!unlocked) {
      setBusy(true);
      const [freshBalance, freshCost] = await Promise.all([creditsCall.reload(), costCall.reload()]);
      const balance = freshBalance ?? credits;
      price = freshCost?.cost ?? cost;
      if (freshCost?.isSecond) note = `Thiệp Cưới Thứ Hai Giảm Từ ${creditText(freshCost.fullCost)}. `;
      if (freshCost?.isReferral) note = `Mã Giới Thiệu Giảm Từ ${creditText(freshCost.fullCost)}. `;
      setBusy(false);
      if (balance !== null && balance < price) {
        setActionError(null);
        setCheckout({ balance, cost: price, note });
        return;
      }
    }
    if (!unlocked && !(await confirm({ title: `Đăng Thiệp Với ${creditText(price)}?`, message: `${note}Trừ Vào Số Dư, Chỉ Trả Một Lần\n\nSau Khi Đăng, ${lockText} Sẽ Được Khóa, Hãy Kiểm Tra Kỹ\n\n${retentionNoteOf(product)}`, confirmLabel: `Đăng Thiệp · ${creditText(price)}` }))) return;
    publishNow(price);
  };
  toggleRef.current = () => {
    if (!published) void togglePublish();
  };
  const publishLabel = published ? 'Gỡ Đăng' : unlocked ? 'Đăng Lại' : `Đăng Thiệp · ${creditText(cost)}`;
  const media = mediaCall.data ?? [];
  const shared = { invitation, ETag, onChanged, report };
  const solo = spot ? soloKey(spot.target) : null;
  return (
    <DirtyContext value={markPage}>
    <div className={styles.page}>
      <ActiveProduct product={product.key} />
      <Button component={Link} href={routes.invitations} variant="subtle" leftSection={<IconArrowLeft size={16} />} mb="md">
        Thiệp Của Tôi
      </Button>
      <Group justify="space-between" align="flex-start" mb="lg" className={styles.enter}>
        <div>
          <Title order={2}>{invitation.title || 'Thiệp Chưa Đặt Tên'}</Title>
          <Group gap="xs" mt={4}>
            <Badge key={published ? 'on' : 'off'} className={styles.pop} color={published ? 'green' : 'gray'} variant="light">
              {published ? 'Đã Đăng' : 'Chưa Đăng'}
            </Badge>
            <Text fz="sm" c="dimmed">
              Cập Nhật {formatDateTime(invitation.updatedAt)}
            </Text>
          </Group>
        </div>
        <Button variant={published ? 'outline' : 'filled'} color={published ? 'gray' : 'pink'} loading={busy} onClick={() => void togglePublish()}>
          {publishLabel}
        </Button>
      </Group>
      {invitation.expiresAt && (
        <Alert color="orange" variant="light" mb="md">
          Thiệp Có Hiệu Lực Đến Hết Ngày {formatDay(invitation.expiresAt)}. Sau Ngày Này, Thiệp, Ảnh & Nhạc Sẽ Tự Động Bị Xóa. Muốn Giữ Vĩnh Viễn, Hãy <Link href={routes.contact}>Liên Hệ Chúng Tôi</Link>
        </Alert>
      )}
      {invitation.isPermanent && (
        <Alert color="green" variant="light" mb="md">
          Thiệp Này Được Giữ Vĩnh Viễn, Không Tự Động Bị Xóa
        </Alert>
      )}
      <Notice show={!!actionError} tone="red" mb="md">{actionError}</Notice>
      <div className={styles.board}>
        <div className={styles.enter} data-order="1">
          <LivePreview
            invitationID={invitation.ID}
            version={version}
            draft={draft}
            onPick={(target) => void openSpot(target)}
            active={spot?.target ?? null}
            missing={missing?.length ?? 0}
            typing={{ card, typed, ...typing, saving: saving > 0, failed, retry: () => failed && !typedError(failed.key, failed.value ?? '') && void saveTyped(failed.key, typedValue(failed.key, failed.value ?? '')), drop: dropTyped, onFresh }}
          />
        </div>
        <div className={`${styles.side} ${styles.enter}`} data-order="2">
          <div className={styles.stack}>
            {required && !(published && !missing?.length) && (
              <Phase name={missing?.length ? 'missing' : 'ready'}>
                <Checklist required={required} onPick={(target) => void openSpot(target)}>
                  {!published && (
                    <Button loading={busy} onClick={() => void togglePublish()}>
                      {publishLabel}
                    </Button>
                  )}
                </Checklist>
              </Phase>
            )}
            <Panel title="Sửa Theo Từng Phần">
              <Group gap={8}>
                {partsOf(product).map((kind) => (
                  <Button key={kind} variant="light" onClick={() => void openSpot(`all:${kind}`)}>
                    {allTitles[kind]}
                  </Button>
                ))}
              </Group>
            </Panel>
            {published && eventsCall.data && (
              <Appear>
                <Panel>
                <SharePanel
                  slug={invitation.slug}
                  revision={invitation.revision}
                  product={product}
                  events={events}
                  unlockedAt={invitation.unlockedAt}
                  guests={product.audience === 'guests' && <InviteSection invitationID={invitation.ID} slug={invitation.slug} revision={invitation.revision} bySide={hasSideLinks(product, invitation.unlockedAt, events)} hasPhoto={media.some((m) => m.kind === 'image')} />}
                />
                </Panel>
              </Appear>
            )}
            {published && secondOffer !== null && <SecondCard price={secondOffer} fullPrice={costCall.data?.fullCost ?? prices.costs.wedding} busy={busy} onCreate={() => void createSecond()} />}
            {unlocked && (
              <Panel>
                <ViewsPanel invitationID={invitation.ID} single={product.audience === 'single' && !product.luckyMoney} />
              </Panel>
            )}
            <Panel>
              <GeneralSection {...shared} product={product} />
            </Panel>
          </div>
          <div className={styles.stack}>
            {product.luckyMoney && (
              <Panel>
                <LuckyMoneySection invitationID={invitation.ID} slug={invitation.slug} published={published} onReady={setLuckyReady} markDirty={markPage} />
              </Panel>
            )}
            {product.key === 'wedding' && <GuestbookSections invitation={invitation} save={saveContent} markDirty={markPage} />}
            {product.key !== 'wedding' && !product.luckyMoney && (
              <Panel>
                <ThemeSection {...shared} />
              </Panel>
            )}
            {!!meta?.modules.length && (
              <Panel>
                <ModulesSection key={invitation.templateKey} invitation={invitation} ETag={ETag} onChanged={onChanged} choices={meta.modules} />
              </Panel>
            )}
            {product.audience === 'single' && (
              <Panel>
                <SecretSection invitation={invitation} ETag={ETag} onChanged={onChanged} lock={!!meta?.lock} />
              </Panel>
            )}
            <Panel quiet>
            <Group justify="space-between">
              <Text fz="sm" c="dimmed">
                Xóa Thiệp Sẽ Không Khôi Phục Được
              </Text>
              <Button color="red" variant="light" loading={busy} onClick={async () => (await confirm({ title: 'Xóa Thiệp Này?', message: 'Thiệp, Ảnh & Nhạc Sẽ Bị Xóa Vĩnh Viễn. Tiền Đã Dùng Không Được Hoàn Lại', confirmLabel: 'Xóa Vĩnh Viễn', color: 'red' })) && void act(() => invitationService.remove(invitation.ID), () => router.replace(routes.invitations))}>
                Xóa Thiệp
              </Button>
            </Group>
            </Panel>
          </div>
        </div>
      </div>
      <Modal opened={checkout !== null} onClose={() => setCheckout(null)} title="Đăng Thiệp" size="lg" closeOnClickOutside={false} transitionProps={sheetTransition}>
        {checkout && <Checkout cost={checkout.cost} balance={checkout.balance} note={checkout.note} lockText={`${lockText} Sẽ Được Khóa, Hãy Kiểm Tra Kỹ. ${retentionNoteOf(product)}`} onFunded={onFunded} />}
      </Modal>
      <Modal
        opened={!!spot}
        onClose={() => void closeSpot()}
        title={spot ? titleOf(spot.target, product, eventsCall.data ?? []) : ''}
        size="lg"
        returnFocus={false}
        transitionProps={sheetTransition}
        scrollAreaComponent={ScrollArea.Autosize}
      >
        {spot && (
          <div className={styles.sheet} data-solo={solo ? '' : undefined}>
            {solo && <style>{soloCSS(solo)}</style>}
            <DirtyContext value={markDrawer}>
              {spot.kind === 'couple' && <CoupleSection {...shared} />}
              {spot.kind === 'celebrant' && <CelebrantSection {...shared} />}
              {spot.kind === 'card' && <CardSection {...shared} product={product} />}
              {spot.kind === 'events' && <EventsSection invitationID={invitation.ID} ETag={ETag} onChanged={onChanged} product={product} focus={spot.target.startsWith('event:') ? `${spot.target.split(':')[1]}#${spot.nonce}` : undefined} onExit={spot.target.startsWith('event:') ? () => setSpot(null) : undefined} />}
              {spot.kind === 'media' && (
                <Stack gap="xl">
                  <MediaSection invitation={invitation} ETag={ETag} onChanged={onChanged} media={media} reloadMedia={mediaCall.reload} />
                  <Divider />
                  <GallerySection invitation={invitation} onChanged={onChanged} media={media} reloadMedia={mediaCall.reload}>
                    {product.photoCaptions && <CaptionSection {...shared} media={media} />}
                  </GallerySection>
                </Stack>
              )}
              {spot.kind === 'captions' && <CaptionSection {...shared} media={media} />}
              {spot.kind === 'schedule' && <ScheduleSection {...shared} product={product} />}
              {spot.kind === 'dress' && <DressCodeSection {...shared} placeholder={meta?.texts.DressNote ?? 'Ví Dụ: Tông Pastel'} />}
              {spot.kind === 'texts' && (meta ? <WordingSection key={invitation.templateKey} {...shared} defaults={meta.texts} labels={meta.labels} linked={meta.linked} onEditDate={dateSpot ? () => void openSpot(dateSpot) : undefined} /> : <Skeleton h={56} radius="md" data-keep />)}
            </DirtyContext>
          </div>
        )}
      </Modal>
    </div>
    </DirtyContext>
  );
}
export default function InvitationEditPage(props: { params: Promise<{ ID: string }> }) {
  return (
    <MotionRoot>
      <InvitationEdit {...props} />
    </MotionRoot>
  );
}
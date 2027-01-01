'use client';
import type { CardDTO, CelebrantDTO, InvitationContentDTO, PersonDTO, ScheduleItemDTO, StyleDTO } from './InvitationView';
import type { Gifts } from '@/app/templates/guest/book';
import type { ProductKey } from '@/app/_lib/products';
import { request } from '@/app/_components/shared';
export type InvitationDTO = {
  ID: string;
  product: ProductKey;
  slug: string;
  title: string;
  templateKey: string;
  revision: number;
  content: InvitationContentDTO;
  coverMediaID: string | null;
  groomPhotoMediaID: string | null;
  bridePhotoMediaID: string | null;
  musicMediaID: string | null;
  musicSongID?: string | null;
  eventDate: string | null;
  secretQuestion: string | null;
  publishedAt: string | null;
  unlockedAt: string | null;
  expiresAt: string | null;
  isPermanent?: boolean;
  createdAt: string;
  updatedAt: string;
};
export type ContentPatch = {
  couple?: { groom: PersonDTO; bride: PersonDTO };
  celebrant?: CelebrantDTO;
  card?: CardDTO;
  style?: StyleDTO;
  schedule?: ScheduleItemDTO[];
  dressColors?: string[];
  texts?: Record<string, string | null>;
  showCountdown?: boolean;
  photoCaptions?: Record<string, string | null>;
  modules?: string[];
  showReplies?: boolean;
  showWishes?: boolean;
  gifts?: Gifts;
  giftAmount?: boolean;
};
export type InvitationCreateBody = { product: ProductKey; templateKey: string; title?: string; content?: ContentPatch };
export type InvitationUpdateBody = {
  title?: string;
  templateKey?: string;
  content?: ContentPatch;
  coverMediaID?: string | null;
  groomPhotoMediaID?: string | null;
  bridePhotoMediaID?: string | null;
  musicMediaID?: string | null;
  musicSongID?: string | null;
};
type ViewsDTO = { openCount: number; firstOpenedAt: string | null; lastOpenedAt: string | null };
export type CostDTO = { cost: number; fullCost: number; isSecond: boolean; isReferral: boolean; secondOffer: number | null };
export const invitationService = {
  cost: (ID: string, signal?: AbortSignal) => request<CostDTO>(`/invitations/${ID}/cost`, { signal }),
  list: (signal?: AbortSignal) => request<InvitationDTO[]>('/invitations', { signal }),
  create: (body: InvitationCreateBody, signal?: AbortSignal) => request<InvitationDTO>('/invitations', { method: 'POST', body, signal }),
  get: (ID: string, signal?: AbortSignal) => request<InvitationDTO>(`/invitations/${ID}`, { signal }),
  update: (ID: string, body: InvitationUpdateBody, ETag: string | null, signal?: AbortSignal) =>
    request<InvitationDTO>(`/invitations/${ID}`, { method: 'PATCH', body, headers: ETag ? { 'If-Match': ETag } : {}, signal }),
  remove: (ID: string, signal?: AbortSignal) => request<void>(`/invitations/${ID}`, { method: 'DELETE', signal }),
  publish: (ID: string, cost: number | null, signal?: AbortSignal) => request<InvitationDTO>(`/invitations/${ID}/publish${cost === null ? '' : `?cost=${cost}`}`, { method: 'POST', signal }),
  unpublish: (ID: string, signal?: AbortSignal) => request<InvitationDTO>(`/invitations/${ID}/unpublish`, { method: 'POST', signal }),
  setSecret: (ID: string, body: { question: string; answer: string }, ETag: string | null) => request<InvitationDTO>(`/invitations/${ID}/secret`, { method: 'PUT', body, headers: ETag ? { 'If-Match': ETag } : {} }),
  clearSecret: (ID: string, ETag: string | null) => request<InvitationDTO>(`/invitations/${ID}/secret`, { method: 'DELETE', headers: ETag ? { 'If-Match': ETag } : {} }),
  views: (ID: string, signal?: AbortSignal) => request<ViewsDTO>(`/invitations/${ID}/views`, { signal }),
};
export const isPublished = (invitation: Pick<InvitationDTO, 'publishedAt'>) => invitation.publishedAt !== null;
export const guestPath = (slug: string) => `/invitation/${slug}`;
const pad = (value: number) => String(value).padStart(2, '0');
export const formatDay = (ISO: string) => {
  const date = new Date(ISO);
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
};
export const formatDateTime = (ISO: string) => {
  const date = new Date(ISO);
  return `${pad(date.getHours())}:${pad(date.getMinutes())} · ${formatDay(ISO)}`;
};
const invalidLine = /[\u0000-\u001f\u007f\u2028\u2029]/;
const invalidText = /[\u0000-\u0008\u000b-\u001f\u007f\u2028\u2029]/;
const chars = (v: string) => [...v].length;
export const singleLine = (v: string | null | undefined) => (v ?? '').normalize('NFC').replace(/\s+/gu, ' ').trim();
const multiLine = (v: string | null | undefined) => (v ?? '').normalize('NFC').replace(/\r\n?/g, '\n').trim().replace(/\n(?:[^\S\n]*\n){3,}/g, '\n\n\n');
export function lineError(v: string | null | undefined, max: number, required = false): string | undefined {
  const raw = (v ?? '').normalize('NFC');
  if (invalidLine.test(raw)) return 'Chứa Ký Tự Không Hợp Lệ';
  const t = singleLine(raw);
  if (!t) return required ? 'Không Được Để Trống' : undefined;
  return chars(t) > max ? `Tối Đa ${max} Ký Tự` : undefined;
}
export function textError(v: string | null | undefined, max: number, required = false): string | undefined {
  const raw = (v ?? '').normalize('NFC');
  if (invalidText.test(raw)) return 'Chứa Ký Tự Không Hợp Lệ';
  const t = multiLine(raw);
  if (!t) return required ? 'Không Được Để Trống' : undefined;
  return chars(t) > max ? `Tối Đa ${max} Ký Tự` : undefined;
}
export function URLError(v: string): string | undefined {
  const t = v.normalize('NFC').trim();
  if (!t) return undefined;
  if (/\s/u.test(t) || invalidLine.test(t) || !/^https?:\/\/[^/?#]+/i.test(t)) return 'Link Phải Bắt Đầu Bằng http:// Hoặc https:// & Không Có Khoảng Trắng';
  return t.length > 2048 ? 'Link Quá Dài' : undefined;
}
const timePattern = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
export const timeError = (value: string, required = false): string | undefined => {
  if (!value) return required ? 'Không Được Để Trống' : undefined;
  return timePattern.test(value) ? undefined : 'Chọn Giờ Hợp Lệ';
};
export const noErrors = (...errors: (string | undefined | null)[]) => errors.every((e) => !e);
export const clean = (s: string | null | undefined): string | null => singleLine(s) || null;
export const cleanText = (s: string | null | undefined): string | null => multiLine(s) || null;
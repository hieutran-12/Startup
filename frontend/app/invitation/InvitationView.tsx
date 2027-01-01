'use client';
import { APIError, getErrorMessage, request } from '@/app/_components/shared';
import type { Event, Person, TemplateData } from '@/app/templates/kit/Fill';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Gifts, GuestCard } from '@/app/templates/guest/book';
import type { CardData, CardLock } from '@/app/templates/cards/kit';
import { type ProductKey, productByKey } from '@/app/_lib/products';
import { TemplateView } from '@/app/templates/kit/TemplateView';
import { MusicPlayer } from '@/app/music/MusicPlayer';
import type { SongDTO } from '@/app/music/API';
import { type CardTyping, canType, typeOnCard } from './typing';
import styles from './InvitationView.module.css';
import { GuestPlate } from './GuestPlate';
export type RecipientSide = 'groom' | 'bride';
export type BirthOrder = 'eldest' | 'middle' | 'youngest';
export type ParentDTO = { fullName?: string | null; isDeceased?: boolean };
export type PersonDTO = {
  fullName?: string | null;
  displayName?: string | null;
  birthOrder?: BirthOrder | null;
  father?: ParentDTO | null;
  mother?: ParentDTO | null;
  familyAddress?: string | null;
};
export type ScheduleItemDTO = { time: string; title: string };
export type CelebrantDTO = { fullName?: string | null; displayName?: string | null; age?: number | null; hostName?: string | null };
export type CardDTO = { sender?: string | null; recipient?: string | null; message?: string | null; togetherSince?: string | null };
export type StyleDTO = { hue: number | null };
export type InvitationContentDTO = {
  couple: { groom: PersonDTO; bride: PersonDTO };
  celebrant: CelebrantDTO;
  card: CardDTO;
  style: StyleDTO;
  schedule: ScheduleItemDTO[];
  dressColors: string[];
  texts: Record<string, string>;
  showCountdown: boolean;
  photoCaptions?: Record<string, string | null>;
  modules?: string[] | null;
  showReplies?: boolean | null;
  showWishes?: boolean;
  gifts?: Gifts;
  giftAmount?: boolean;
};
type LunarDTO = { day: number; month: number; year: number; isLeapMonth: boolean; yearName: string };
type PublicEventDTO = {
  ID: string;
  eventType: string;
  hostSide: string;
  eventName: string | null;
  eventDate: string | null;
  startTime: string | null;
  venueName: string | null;
  address: string | null;
  mapsURL: string | null;
  displayName: string;
  lunarDate: LunarDTO | null;
};
type PublicMediaDTO = { kind: string; URL: string };
export type PublicInvitationDTO = {
  product: ProductKey;
  slug: string;
  templateKey: string;
  side: RecipientSide | null;
  content: InvitationContentDTO;
  events: PublicEventDTO[];
  coverMediaID: string | null;
  groomPhotoMediaID: string | null;
  bridePhotoMediaID: string | null;
  musicMediaID: string | null;
  song?: SongDTO | null;
  gallery: string[];
  mediaByID: Record<string, PublicMediaDTO>;
  publishedAt: string | null;
  watermark: boolean;
  secretQuestion?: string | null;
  isLocked?: boolean;
  guestName?: string | null;
};
export const publicPath = (slug: string, side?: RecipientSide, guest?: string) => {
  const query = new URLSearchParams({ ...(side ? { side } : {}), ...(guest ? { to: guest } : {}) }).toString();
  return `/public/invitations/${encodeURIComponent(slug)}${query && `?${query}`}`;
};
export const publicService = {
  seen: (slug: string) => request<void>(`/public/invitations/${encodeURIComponent(slug)}/seen`, { method: 'POST' }),
  open: (slug: string, answer: string, signal?: AbortSignal) => request<PublicInvitationDTO>(`/public/invitations/${encodeURIComponent(slug)}/open`, { method: 'POST', body: { answer }, auth: false, signal }),
  get: (slug: string, side?: RecipientSide, guest?: string, signal?: AbortSignal) =>
    request<PublicInvitationDTO>(publicPath(slug, side, guest), { auth: false, signal }),
  preview: (ID: string, side?: RecipientSide, signal?: AbortSignal) =>
    request<PublicInvitationDTO>(`/invitations/${ID}/preview${side ? `?side=${side}` : ''}`, { signal }),
};
const trim = (v: string | null | undefined) => v?.trim() ?? '';
function toPerson(p: PersonDTO | undefined): Person {
  const full = trim(p?.fullName) || trim(p?.displayName);
  return {
    full,
    short: trim(p?.displayName) || full,
    father: trim(p?.father?.fullName),
    mother: trim(p?.mother?.fullName),
    fatherDeceased: !!p?.father?.isDeceased,
    motherDeceased: !!p?.mother?.isDeceased,
    home: trim(p?.familyAddress),
    order: p?.birthOrder ?? null,
  };
}
const emptyEvent: Event = { name: '', date: null, time: '', venue: '', address: '', mapsURL: '', lunar: null };
function toEvent(e: PublicEventDTO): Event {
  const l = e.lunarDate;
  return {
    ID: e.ID,
    name: e.displayName,
    date: e.eventDate,
    time: e.startTime?.slice(0, 5) ?? '',
    venue: trim(e.venueName),
    address: trim(e.address),
    mapsURL: e.mapsURL ?? '',
    host: e.hostSide,
    lunar: l ? { day: l.day, month: l.month, leap: l.isLeapMonth, yearName: l.yearName } : null,
  };
}
function toTemplateData(inv: PublicInvitationDTO): TemplateData {
  const mediaURL = (ID: string | null) => (ID ? (inv.mediaByID[ID]?.URL ?? '') : '');
  const banquet = [...inv.events].reverse().find((e) => e.eventType === 'reception') ?? inv.events[inv.events.length - 1];
  return {
    groom: toPerson(inv.content.couple.groom),
    bride: toPerson(inv.content.couple.bride),
    ceremonies: inv.events.filter((e) => e !== banquet).map(toEvent),
    banquet: banquet ? toEvent(banquet) : emptyEvent,
    cover: mediaURL(inv.coverMediaID),
    groomPhoto: mediaURL(inv.groomPhotoMediaID),
    bridePhoto: mediaURL(inv.bridePhotoMediaID),
    photos: inv.gallery.map(mediaURL).filter(Boolean),
    schedule: inv.content.schedule,
    dressColors: inv.content.dressColors,
    texts: inv.content.texts,
    countdown: inv.content.showCountdown,
  };
}
const toGuestCard = ({ slug, side, guestName, content, events }: PublicInvitationDTO, code: string | null, live: boolean, edit: boolean): GuestCard => ({
  slug,
  live,
  edit,
  code,
  side,
  guestName: guestName ?? '',
  showReplies: content.showReplies ?? null,
  showWishes: !!content.showWishes,
  gifts: content.gifts ?? {},
  giftAmount: !!content.giftAmount,
  lastDay: events.reduce<string | null>((last, event) => (event.eventDate && (!last || event.eventDate > last) ? event.eventDate : last), null),
});
function toCardData(inv: PublicInvitationDTO): CardData {
  const mediaURL = (ID: string | null) => (ID ? (inv.mediaByID[ID]?.URL ?? '') : '');
  const { celebrant, card } = inv.content;
  const full = trim(celebrant.fullName) || trim(celebrant.displayName);
  const shotIDs = inv.coverMediaID ? [inv.coverMediaID, ...inv.gallery] : inv.gallery;
  return {
    product: inv.product,
    celebrant: { full, short: trim(celebrant.displayName) || full, age: celebrant.age ?? null, host: trim(celebrant.hostName) },
    sender: trim(card.sender),
    recipient: trim(card.recipient),
    message: trim(card.message),
    togetherSince: card.togetherSince ?? null,
    events: inv.events.map(toEvent),
    cover: mediaURL(inv.coverMediaID),
    photos: inv.gallery.map(mediaURL).filter(Boolean),
    shots: shotIDs.map((ID) => ({ ID, src: mediaURL(ID), caption: trim(inv.content.photoCaptions?.[ID]) })).filter((shot) => shot.src),
    schedule: inv.content.schedule,
    dressColors: inv.content.dressColors,
    texts: inv.content.texts,
    countdown: inv.content.showCountdown,
    hue: inv.content.style.hue,
    modules: inv.content.modules ?? null,
  };
}
function renderTitle(inv: PublicInvitationDTO) {
  const { couple, celebrant, card } = inv.content;
  if (inv.product === 'wedding') return [trim(couple.groom.displayName) || trim(couple.groom.fullName), trim(couple.bride.displayName) || trim(couple.bride.fullName)].filter(Boolean).join(' & ');
  if (inv.product === 'birthday') return `Sinh Nhật ${trim(celebrant.displayName) || trim(celebrant.fullName)}`.trim();
  return trim(card.recipient) ? `Gửi ${trim(card.recipient)}` : 'Tấm Thiệp Dành Cho Bạn';
}
const markStyle = (mark: string) => `:root{--vowsMark:${mark}}[data-edit]{pointer-events:auto!important;cursor:pointer;outline:1.5px dashed rgba(var(--vowsMark),.8);outline-offset:2px;border-radius:3px;box-shadow:0 0 0 2px rgba(255,255,255,.4);transition:outline-color .15s,box-shadow .15s}[data-edit]:hover{outline:2px solid rgb(var(--vowsMark));box-shadow:0 0 0 5px rgba(var(--vowsMark),.22)}[data-edit][data-empty]{outline-style:dotted;opacity:.85}[data-edit][data-missing]{outline:2.5px dashed rgb(var(--vowsMark));animation:vowsMissing 1.6s ease-in-out infinite}[data-typing]{outline:2.5px solid rgb(var(--vowsMark));outline-offset:4px;border-radius:3px;cursor:text;pointer-events:auto!important;-webkit-user-select:text!important;user-select:text!important;caret-color:rgb(var(--vowsMark));overflow-wrap:anywhere}[data-typing][data-lines=true]{white-space:pre-wrap}[data-typing]:empty::before{content:'\\200b'}img{cursor:pointer}img[src^="/templates/photos/"]{outline:2px dotted rgba(var(--vowsMark),.9);outline-offset:-4px}@keyframes vowsMissing{50%{box-shadow:0 0 0 6px rgba(var(--vowsMark),.35)}}@media (prefers-reduced-motion:reduce){[data-edit]{animation:none!important;transition:none!important}}`;
const activeStyle = (target: string) => `[data-edit="${target.replace(/["\\]/g, '')}"]{outline:2.5px solid rgb(var(--vowsMark))!important;box-shadow:0 0 0 6px rgba(var(--vowsMark),.25)!important;animation:none!important;opacity:1!important}`;
function useTapToEdit(win: Window | null, onPick: ((target: string) => void) | undefined, active: string | null | undefined, typing: CardTyping | undefined) {
  const pick = useRef(onPick);
  const type = useRef(typing);
  useEffect(() => {
    pick.current = onPick;
    type.current = typing;
  }, [onPick, typing]);
  const enabled = !!onPick;
  useEffect(() => {
    if (!win || !enabled) return;
    const doc = win.document;
    const style = doc.createElement('style');
    style.id = 'vowsMarks';
    style.textContent = markStyle(getComputedStyle(document.documentElement).getPropertyValue('--cdRoseRGB').trim());
    doc.head.append(style);
    const onClick = (e: MouseEvent) => {
      const node = (e.target as Node | null)?.nodeType === 1 ? (e.target as Element) : null;
      if (node?.closest('[data-typing]')) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const image = node?.closest('img');
      const source = image?.getAttribute('src') ?? '';
      const decor = !image || (source.startsWith('/templates/') && !source.startsWith('/templates/photos/') && !source.includes('#vows'));
      const below = () => doc.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest('[data-edit]')).find(Boolean);
      const marked = node?.closest('[data-edit]') ?? (decor && (e.clientX || e.clientY) ? below() : null);
      const slot = /#vows(Cover|GroomPhoto|BridePhoto)$/.exec(image?.getAttribute('src') ?? '');
      const target = marked?.getAttribute('data-edit') ?? (image ? (slot ? `media:${slot[1]}` : 'media') : null);
      if (target || node?.closest('a')) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (!target) return;
      const spot = marked && canType(marked) ? type.current?.start(target, marked.textContent ?? '') : null;
      if (spot && type.current) typeOnCard(marked as HTMLElement, target, spot, { x: e.clientX, y: e.clientY }, type.current);
      else pick.current?.(target);
    };
    doc.addEventListener('click', onClick, true);
    return () => {
      doc.removeEventListener('click', onClick, true);
      style.remove();
    };
  }, [win, enabled]);
  useEffect(() => {
    if (!win || !enabled) return;
    const doc = win.document;
    let style = doc.getElementById('vowsActive');
    if (!active) {
      style?.remove();
      return;
    }
    if (!style) {
      style = doc.createElement('style');
      style.id = 'vowsActive';
      doc.head.append(style);
    }
    style.textContent = activeStyle(active);
    const spot = Array.from(doc.querySelectorAll('[data-edit]')).find((el) => el.getAttribute('data-edit') === active);
    spot?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [win, enabled, active]);
}
function useLock(shared: PublicInvitationDTO) {
  const [opened, setOpened] = useState<PublicInvitationDTO | null>(null);
  const known = useRef<string | null>(null);
  const inv = opened?.slug === shared.slug ? opened : shared;
  const { slug, isLocked } = shared;
  const open = useCallback<CardLock['open']>(
    async (answer) => {
      if (!isLocked || known.current === answer) return true;
      try {
        const result = await publicService.open(slug, answer);
        known.current = answer;
        setOpened(result.data);
        return true;
      } catch (err) {
        return err instanceof APIError && err.code === 'wrongAnswer' ? false : (getErrorMessage(err) ?? 'Chưa Mở Được, Thử Lại Nhé');
      }
    },
    [slug, isLocked],
  );
  const hint = shared.secretQuestion;
  const lock = useMemo<CardLock | undefined>(() => (hint ? { hint, trial: !isLocked, open } : undefined), [hint, open, isLocked]);
  return { inv, lock };
}
export function InvitationRender({ inv: shared, watermark, contained = false, onPick, active, typing, onReady, motion = false, code }: { inv: PublicInvitationDTO; watermark: boolean; contained?: boolean; onPick?: (target: string) => void; active?: string | null; typing?: CardTyping; onReady?: () => void; motion?: boolean; code?: string }) {
  const editing = !!onPick;
  const guest = motion && !editing && !contained;
  const { inv, lock } = useLock(shared);
  const data = useMemo(() => ({ ...(inv.product === 'wedding' ? { ...toTemplateData(inv), guestCard: toGuestCard(inv, code ?? null, guest, editing) } : { ...toCardData(inv), lock, ...(guest && productByKey[inv.product].luckyMoney ? { guestSlug: inv.slug } : {}) }), edit: editing }), [inv, editing, guest, lock, code]);
  const music = inv.musicMediaID ? inv.mediaByID[inv.musicMediaID]?.URL : undefined;
  const [win, setWin] = useState<Window | null>(null);
  useTapToEdit(win, onPick, active, typing);
  useEffect(() => {
    if (!win || !contained) return;
    const style = win.document.createElement('style');
    style.textContent = 'html,body{scrollbar-width:none}::-webkit-scrollbar{display:none}';
    win.document.head.append(style);
    return () => style.remove();
  }, [win, contained]);
  return (
    <div className={contained ? styles.panel : styles.page}>
      <TemplateView templateKey={inv.templateKey} data={data} title={renderTitle(inv) || 'Thiệp'} motion={guest} onReady={(next) => {
          setWin(next);
          onReady?.();
        }} />
      <MusicPlayer song={inv.song} src={music} win={win} contained={contained} onEdit={onPick ? () => onPick('media:Music') : undefined} />
      {guest && inv.guestName && <GuestPlate name={inv.guestName} win={win} />}
      {watermark && (
        <div className={styles.watermark} aria-hidden="true">
          <span className={styles.watermarkTag}>Vows · Bản Xem Thử</span>
        </div>
      )}
    </div>
  );
}
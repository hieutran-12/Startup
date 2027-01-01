'use client';
import type { GiftAccount, GiftSide } from './VietQR';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { newUUID } from './text';
import { APIError, request } from '@/app/_components/shared';
export type Gifts = Partial<Record<GiftSide, GiftAccount | null>>;
export type GuestCard = { slug: string; live: boolean; edit: boolean; code: string | null; guestName: string; side: GiftSide | null; showReplies: boolean | null; showWishes: boolean; gifts: Gifts; giftAmount: boolean; lastDay: string | null };
export type Reply = { ID: string; name: string; coming: boolean; people: number; isPublic?: boolean };
export type Wish = { ID: string; name: string; text: string; createdAt: string };
type Wishes = { wishes: Wish[]; hasMore: boolean; coming: string[] };
type Sent = Promise<string | null>;
export type Book = Wishes & { mine: Reply | null; sendReply: (reply: Omit<Reply, 'ID'>) => Sent; sendWish: (wish: Pick<Wish, 'name' | 'text'>) => Sent; loadAll: () => Sent };
const at = (day: number, hour: number) => new Date(2026, 4, day, hour).toISOString();
const sampleWishes: Wish[] = [
  { ID: 'w1', name: 'Gia đình cô Lan', text: 'Chúc hai cháu trăm năm hạnh phúc, sớm có tin vui cho ông bà mừng.', createdAt: at(30, 8) },
  { ID: 'w2', name: 'Bác Hòa', text: 'Bác ở xa không về được, gửi lời chúc hai con luôn thương và nhường nhịn nhau.', createdAt: at(29, 19) },
  { ID: 'w3', name: 'Minh Thư', text: 'Quen hai đứa từ hồi còn chung bàn, giờ được đi ăn cưới. Hạnh phúc thật nhiều nhé!', createdAt: at(28, 12) },
  { ID: 'w4', name: 'Nhóm bạn lớp 12A', text: 'Cả lớp giữ bàn rồi, hôm đó nhớ ra chụp ảnh với tụi mình!', createdAt: at(28, 9) },
];
const sampleComing = ['Minh Thư', 'Bác Hòa', 'Gia Đình Cô Lan', 'Anh Tuấn & Chị Mai', 'Nhóm Bạn Lớp 12A'];
const messages: Record<string, string> = {
  rateLimited: 'Bạn Gửi Hơi Nhanh, Đợi Vài Phút Rồi Thử Lại Nhé',
  repliesClosed: 'Đám Cưới Đã Diễn Ra Rồi',
  guestbookClosed: 'Hai Bạn Đã Tắt Mục Này Trên Thiệp',
  guestbookFull: 'Thiệp Đã Nhận Tối Đa Số Lượt Gửi',
  invitationNotFound: 'Thiệp Này Hiện Không Mở Nữa',
};
const problemOf = (err: unknown) => (err instanceof APIError && messages[err.code]) || 'Chưa Gửi Được, Kiểm Tra Mạng Rồi Thử Lại Nhé';
const previewOnly = 'Đây Là Bản Xem Trước, Khách Gửi Được Khi Thiệp Đã Đăng';
const path = (slug: string, rest: string) => `/public/invitations/${encodeURIComponent(slug)}/${rest}`;
const service = {
  reply: (slug: string, code: string | null, { ID, ...body }: Reply) => request<Reply>(path(slug, `replies/${ID}${code ? `?to=${encodeURIComponent(code)}` : ''}`), { method: 'PUT', body, auth: false }),
  wish: (slug: string, ID: string, body: Pick<Wish, 'name' | 'text'>) => request<Wish>(path(slug, `wishes/${ID}`), { method: 'PUT', body, auth: false }),
  wishes: (slug: string, all: boolean, signal?: AbortSignal) => request<Wishes>(path(slug, `wishes${all ? '?all=true' : ''}`), { auth: false, signal }),
};
type Note = { ID: string; reply: Omit<Reply, 'ID'> | null };
const noteKey = (card: GuestCard) => `guestReply:${card.slug}:${card.code ?? ''}`;
function readNote(card: GuestCard): Note | null {
  try {
    return JSON.parse(window.localStorage.getItem(noteKey(card)) ?? 'null') as Note | null;
  } catch {
    return null;
  }
}
function writeNote(card: GuestCard, note: Note) {
  try {
    window.localStorage.setItem(noteKey(card), JSON.stringify(note));
  } catch {
    return;
  }
}
export function useBook(card: GuestCard | null): Book {
  const [mine, setMine] = useState<Reply | null>(null);
  const [page, setPage] = useState<Wishes>(card ? { wishes: [], hasMore: false, coming: [] } : { wishes: sampleWishes, hasMore: false, coming: sampleComing });
  const [ownID] = useState(newUUID);
  const slug = card?.live ? card.slug : null;
  const key = card?.live ? noteKey(card) : null;
  const wantsWishes = !!card && (card.showWishes || card.showReplies === true);
  const cardRef = useRef(card);
  cardRef.current = card;
  useEffect(() => {
    const note = cardRef.current && key ? readNote(cardRef.current) : null;
    if (note?.reply) setMine({ ID: note.ID, ...note.reply });
  }, [key]);
  useEffect(() => {
    if (!slug || !wantsWishes) return;
    const controller = new AbortController();
    service
      .wishes(slug, false, controller.signal)
      .then(({ data }) => setPage((old) => ({ hasMore: data.hasMore, coming: data.coming ?? [], wishes: [...old.wishes.filter((wish) => !data.wishes.some((item) => item.ID === wish.ID)), ...data.wishes] })))
      .catch(() => undefined);
    return () => controller.abort();
  }, [slug, wantsWishes]);
  const sendReply = useCallback(async (reply: Omit<Reply, 'ID'>) => {
    const showName = () => reply.isPublic && setPage((old) => ({ ...old, coming: [...(reply.coming ? [reply.name] : []), ...old.coming.filter((name) => name !== reply.name && name !== mine?.name)] }));
    if (!card) {
      setMine({ ID: ownID, ...reply });
      showName();
      return null;
    }
    if (!card.live) return previewOnly;
    const ID = readNote(card)?.ID ?? ownID;
    writeNote(card, { ID, reply: mine });
    try {
      const { data } = await service.reply(card.slug, card.code, { ID, ...reply });
      const saved = { name: data.name, coming: data.coming, people: data.people };
      writeNote(card, { ID, reply: saved });
      setMine({ ID, ...saved });
      showName();
      return null;
    } catch (err) {
      return problemOf(err);
    }
  }, [card, mine, ownID]);
  const [wishID, setWishID] = useState(newUUID);
  const sendWish = useCallback(async (wish: Pick<Wish, 'name' | 'text'>) => {
    if (card && !card.live) return previewOnly;
    try {
      const sent = card ? (await service.wish(card.slug, wishID, wish)).data : { ID: wishID, createdAt: new Date().toISOString(), ...wish };
      setPage((old) => ({ ...old, wishes: [sent, ...old.wishes.filter((item) => item.ID !== sent.ID)] }));
      setWishID(newUUID());
      return null;
    } catch (err) {
      return problemOf(err);
    }
  }, [card, wishID]);
  const loadAll = useCallback(async () => {
    if (!slug) return null;
    try {
      setPage((await service.wishes(slug, true)).data);
      return null;
    } catch (err) {
      return problemOf(err);
    }
  }, [slug]);
  return useMemo(() => ({ ...page, mine, sendReply, sendWish, loadAll }), [page, mine, sendReply, sendWish, loadAll]);
}
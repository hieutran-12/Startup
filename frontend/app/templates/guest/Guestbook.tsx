'use client';
import { type ReactNode, createContext, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { type Book, type GuestCard, useBook } from './book';
import { type Couple, GuestBlocks } from './GuestBlocks';
import { type GiftSide, transferCode } from './VietQR';
import type { TemplateData } from '../kit/Fill';
import { createPortal } from 'react-dom';
import { useTone } from './tone';
import { tidy } from './text';
type Guestbook = { templateKey: string; data: TemplateData | null; card: GuestCard | null; book: Book; say: (message: string) => void };
const GuestbookContext = createContext<Guestbook | null>(null);
const toastMs = 5000;
const giftWords = /^(gửi|hộp)( quà)? mừng( cưới)?( (tới )?(cô dâu|dâu rể)( - chú rể)?)?$|^(mừng cưới|hộp quà yêu thương|mã qr)$/iu;
const demoKey = 'DoubleHappinessRed';
const demoCouple: Couple = { groom: 'Gia Khánh', bride: 'Quỳnh Anh', date: '2026-06-14', time: '10:30' };
export function useGuestbook() {
  const value = use(GuestbookContext);
  if (!value) throw new Error('useGuestbook');
  return value;
}
export function GuestbookProvider({ templateKey, data, children }: { templateKey: string; data: TemplateData | null; children: ReactNode }) {
  const card = data?.guestCard ?? null;
  const book = useBook(card);
  const [toast, setToast] = useState<{ text: string } | null>(null);
  const anchor = useRef<HTMLSpanElement>(null);
  const say = useCallback((text: string) => setToast({ text }), []);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), toastMs);
    return () => window.clearTimeout(timer);
  }, [toast]);
  const value = useMemo(() => ({ templateKey, data, card, book, say }), [templateKey, data, card, book, say]);
  const body = anchor.current?.ownerDocument.body;
  return (
    <GuestbookContext value={value}>
      {children}
      <span ref={anchor} hidden />
      {body &&
        createPortal(
          <p className="vowsToast" role="status" data-show={!!toast}>
            {toast?.text}
          </p>,
          body,
        )}
    </GuestbookContext>
  );
}
export function GuestSpot({ narrow = false }: { narrow?: boolean }) {
  const { templateKey, data, card, book } = useGuestbook();
  const tone = useTone(card || templateKey === demoKey ? templateKey : null);
  const ready = !!tone;
  const editing = !!card?.edit;
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const doc = root.current?.ownerDocument;
    if (!doc || editing || !narrow) return;
    const pocket = () => root.current?.querySelector<HTMLButtonElement>('.gbPocket');
    const open = (e: MouseEvent) => {
      const touched = doc.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest('.text-box-component'));
      const button = touched.some((el) => el && giftWords.test(tidy(el.textContent ?? ''))) ? pocket() : null;
      if (!button) return;
      if (button.getAttribute('aria-expanded') === 'false') button.click();
      else button.scrollIntoView({ block: 'center' });
    };
    doc.addEventListener('click', open);
    return () => doc.removeEventListener('click', open);
  }, [ready, editing, narrow]);
  if (!tone) return null;
  const couple = data ? { groom: data.groom.short, bride: data.bride.short, date: data.banquet.date, time: data.banquet.time } : demoCouple;
  const blocks = <GuestBlocks tone={tone} couple={couple} card={card} book={book} />;
  return narrow ? (
    <div ref={root} className="gbNarrow">
      {blocks}
    </div>
  ) : (
    blocks
  );
}
export function GiftMark({ side, children }: { side: GiftSide; children?: ReactNode }) {
  const { card } = useGuestbook();
  const account = card?.gifts[side];
  const code = account ? transferCode(account, { note: 'Mung cuoi' }) : card ? '' : 'https://ketduyen.me';
  const [QR, setQR] = useState('');
  useEffect(() => {
    setQR('');
    if (!code) return;
    let alive = true;
    void import('qrcode').then(({ default: QRCode }) => QRCode.toDataURL(code, { margin: 1, width: 480 })).then((image) => alive && setQR(image));
    return () => {
      alive = false;
    };
  }, [code]);
  if (!code) return children;
  return QR && <img src={QR} alt={`Mã QR Mừng Cưới Nhà ${side === 'groom' ? 'Trai' : 'Gái'}`} data-edit={card?.edit ? 'guestbook:gifts' : undefined} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }} />;
}
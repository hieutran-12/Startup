'use client';
import { type ReactNode, useEffect, useId, useState } from 'react';
import { CopyButton } from '@mantine/core';
import { IconArrowUpRight, IconCheck, IconCopy, IconDownload, IconPlus, IconSend } from '@tabler/icons-react';
import { formatVND, creditText, goldValue } from '@/app/account/packs';
import { shareImagePath } from '@/app/invitation/shareImage';
import { guestPath } from '@/app/invitation/API';
import { Choice, Heading } from '@/app/_components/Controls';
import type { Product } from '@/app/_lib/products';
import styles from './SharePanel.module.css';
import QRCode from 'qrcode';
type Side = 'groom' | 'bride';
type ShareEvent = { eventType: string; hostSide: string; eventDate: string | null; venueName: string | null; address: string | null; displayName: string };
const sideLinksEnd = '2026-12-31';
const ways: ['shared' | 'byName', string][] = [['shared', 'Một Link Chung'], ['byName', 'Ghi Tên Từng Khách']];
const sideNames: [Side, string][] = [['groom', 'Khách Nhà Trai'], ['bride', 'Khách Nhà Gái']];
const seenBy = (events: ShareEvent[], side: Side) => events.filter((event) => event.hostSide === side || event.hostSide === 'both');
export const hasSideLinks = (product: Product, unlockedAt: string | null, events: ShareEvent[]) => product.key === 'wedding' && !!unlockedAt && unlockedAt < sideLinksEnd && events.some((event) => event.hostSide !== 'both') && sideNames.every(([side]) => seenBy(events, side).length > 0);
function sideSummary(events: ShareEvent[], side: Side) {
  const seen = seenBy(events, side);
  const main = seen.filter((event) => event.eventType === 'reception').pop() ?? seen[seen.length - 1];
  return [main?.displayName, main?.eventDate?.split('-').reverse().join('/'), main?.venueName || main?.address].filter(Boolean).join(' · ');
}
function useQR(link: string) {
  const [QR, setQR] = useState('');
  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(link, { margin: 2, width: 1024 })
      .then((image) => alive && setQR(image))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [link]);
  return QR;
}
function Copy({ link, className, short }: { link: string; className: string; short?: boolean }) {
  return (
    <CopyButton value={link} timeout={2000}>
      {({ copied, copy }) => (
        <button type="button" className={className} data-copied={copied || undefined} onClick={copy}>
          {copied ? <IconCheck size={18} aria-hidden="true" /> : <IconCopy size={18} aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Đã Chép' : short ? 'Chép' : 'Chép Link'}</span>
        </button>
      )}
    </CopyButton>
  );
}
export function SharePanel({ slug, revision, product, events, unlockedAt, guests }: { slug: string; revision: number; product: Product; events: ShareEvent[]; unlockedAt: string | null; guests?: ReactNode }) {
  const ID = useId();
  const [byName, setByName] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [pictured, setPictured] = useState(product.audience === 'guests');
  useEffect(() => setCanShare(typeof navigator.share === 'function'), []);
  const link = `${window.location.origin}${guestPath(slug)}`;
  const QR = useQR(link);
  const single = product.audience === 'single';
  const send = () => void navigator.share({ url: link }).catch(() => undefined);
  const lead = product.luckyMoney ? 'Link Này Cần Nhập Mã Lì Xì. Muốn Khỏi Nhập, Gửi Link Riêng Ở Mục Phong Bao Bên Dưới' : single ? 'Chỉ Người Có Link Mới Mở Được Thiệp' : 'Dán Link Vào Zalo, Messenger Hoặc Tin Nhắn';
  return (
    <section className={styles.share} aria-labelledby={ID}>
      <Heading ID={ID} title={single ? 'Gửi Thiệp' : 'Gửi Thiệp Cho Khách'} />
      {guests && (
        <Choice label="Cách Gửi" options={ways} value={byName ? 'byName' : 'shared'} onChange={(way) => setByName(way === 'byName')} />
      )}
      <div className={styles.pane} hidden={byName}>
        <p className={styles.lead}>{lead}</p>
        <div className={styles.card}>
          {pictured && (
            <figure className={styles.picture}>
              <img src={shareImagePath(slug, null, null, String(revision))} alt="Ảnh Khách Thấy Khi Nhận Link" width={1200} height={630} onError={() => setPictured(false)} />
              <figcaption>Khách Sẽ Thấy Ảnh Này Khi Nhận Link</figcaption>
            </figure>
          )}
          <div className={styles.address}>
            <a href={link} target="_blank" rel="noopener noreferrer">
              <span>{link.replace(/^https?:\/\//, '')}</span>
              <IconArrowUpRight size={18} aria-label="Mở Thiệp" />
            </a>
          </div>
          <div className={styles.actions}>
            <Copy link={link} className={styles.primary} />
            {canShare && (
              <button type="button" className={styles.secondary} onClick={send}>
                <IconSend size={18} aria-hidden="true" />
                Gửi Ngay
              </button>
            )}
          </div>
          <div className={styles.QR}>
            {QR ? <img src={QR} alt="Mã QR Mở Thiệp" width={112} height={112} /> : <span className={styles.QRBlank} />}
            <div>
              <strong>Mã QR</strong>
              <p>{single ? 'In Ra, Dán Lên Hộp Quà Hoặc Bó Hoa' : 'In Lên Thiệp Giấy Để Khách Quét Là Mở Được'}</p>
              {QR && (
                <a href={QR} download="QRThiep.png">
                  <IconDownload size={18} aria-hidden="true" />
                  Tải Mã QR
                </a>
              )}
            </div>
          </div>
        </div>
        {hasSideLinks(product, unlockedAt, events) && (
          <details className={styles.sides}>
            <summary>Link Riêng Từng Nhà</summary>
            <p>Mỗi Link Chỉ Hiện Lễ & Tiệc Của Nhà Đó</p>
            <ul>
              {sideNames.map(([side, label]) => (
                <li key={side}>
                  <div>
                    <strong>{label}</strong>
                    <span>{sideSummary(events, side)}</span>
                  </div>
                  <Copy link={`${link}/${side}`} className={styles.small} short />
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
      {guests && (
        <div className={styles.pane} hidden={!byName}>
          {guests}
        </div>
      )}
    </section>
  );
}
export function SecondCard({ price, fullPrice, busy, onCreate }: { price: number; fullPrice: number; busy: boolean; onCreate: () => void }) {
  const ID = useId();
  return (
    <section className={styles.second} aria-labelledby={ID}>
      <div>
        <h3 id={ID}>Cần Thêm Một Thiệp Riêng?</h3>
        <p>Khi Hai Nhà Đãi Tiệc Ở Hai Nơi. Thiệp Mới Có Mẫu, Ảnh & Bản Đồ Riêng</p>
      </div>
      <p className={styles.price}>
        <strong>{formatVND(price * goldValue)}đ</strong>
        <span>
          {creditText(price)}, Thay Vì <s>{creditText(fullPrice)}</s>
        </span>
      </p>
      <button type="button" className={styles.secondary} disabled={busy} onClick={onCreate}>
        <IconPlus size={18} aria-hidden="true" />
        Làm Thiệp Thứ Hai
      </button>
      <p className={styles.fine}>Tên Hai Bạn Được Điền Sẵn, Hãy Giữ Nguyên Để Được Giá Này. Mỗi Đám Cưới Một Lần</p>
    </section>
  );
}
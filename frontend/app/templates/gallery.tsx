'use client';
import { type MouseEvent, type ReactElement, useCallback, useEffect, useRef, useState } from 'react';
import { type TemplateInfo, categoryLabels, demoPath, previewPath } from './catalog';
import type { ProductKey } from '@/app/_lib/products';
import UI from '@/app/_components/shared.module.css';
import { TemplateView } from './kit/TemplateView';
import styles from './page.module.css';
import Link from 'next/link';
import QRCode from 'qrcode';
type FeatureIcon = 'pin' | 'QR' | 'photo' | 'music' | 'lock' | 'letter' | 'clock';
const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;
const icons: Record<FeatureIcon, ReactElement> = {
  pin: (<svg {...iconProps}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>),
  QR: (<svg {...iconProps}><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><path d="M14 14h2v2M20 14v6h-6v-2M17 17h1" /></svg>),
  photo: (<svg {...iconProps}><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="M21 16l-5-5-8 8" /></svg>),
  music: (<svg {...iconProps}><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>),
  lock: (<svg {...iconProps}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>),
  letter: (<svg {...iconProps}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>),
  clock: (<svg {...iconProps}><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>),
};
type Feature = { icon: FeatureIcon; title: string };
const weddingFeatures: Feature[] = [
  { icon: 'pin', title: 'Chỉ Đường' },
  { icon: 'photo', title: 'Album Ảnh Cưới' },
  { icon: 'music', title: 'Nhạc Nền' },
  { icon: 'QR', title: 'Chia Sẻ Bằng Mã QR' },
];
const birthdayFeatures: Feature[] = [
  { icon: 'pin', title: 'Chỉ Đường' },
  { icon: 'clock', title: 'Đếm Ngược Đến Bữa Tiệc' },
  { icon: 'photo', title: 'Album Ảnh' },
  { icon: 'music', title: 'Nhạc Nền' },
];
const cardFeatures: Feature[] = [
  { icon: 'letter', title: 'Lời Nhắn Riêng' },
  { icon: 'lock', title: 'Câu Hỏi Bí Mật' },
  { icon: 'photo', title: 'Album Ảnh Kỷ Niệm' },
  { icon: 'music', title: 'Nhạc Nền' },
];
const featuresOf = (product: ProductKey) => (product === 'wedding' ? weddingFeatures : product === 'birthday' ? birthdayFeatures : cardFeatures);
function LiveThumb({ entry }: { entry: TemplateInfo }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const sizer = new ResizeObserver(([item]) => setScale(item.contentRect.width / liveWidth));
    const seen = new IntersectionObserver(([item]) => setNear(item.isIntersecting), { rootMargin: '480px 0px' });
    sizer.observe(element);
    seen.observe(element);
    return () => {
      sizer.disconnect();
      seen.disconnect();
    };
  }, []);
  return (
    <div ref={ref} className={styles.live} inert>
      {near && scale > 0 && (
        <div className={styles.liveFrame} style={{ transform: `scale(${scale})` }}>
          <TemplateView templateKey={entry.key} data={null} title={entry.name} />
        </div>
      )}
    </div>
  );
}
export function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3.1 4 7 4c2.2 0 3.8 1.2 5 3 1.2-1.8 2.8-3 5-3 3.9 0 6.1 4 4.6 7.6C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}
export function Thumb({ entry }: { entry: TemplateInfo }) {
  return <div className={styles.thumb}>{entry.product === 'wedding' ? <img src={previewPath(entry.key)} alt={entry.name} loading="lazy" /> : <LiveThumb entry={entry} />}</div>;
}
const liveWidth = 390;
const scrollSpeed = 0.06;
function setTemplateParam(key: string | null) {
  const pageURL = new URL(window.location.href);
  if (key) pageURL.searchParams.set('template', key);
  else pageURL.searchParams.delete('template');
  window.history.replaceState(window.history.state, '', pageURL);
}
function Preview({ entry }: { entry: TemplateInfo }) {
  const [win, setWin] = useState<Window | null>(null);
  const loaded = !!win;
  useEffect(() => {
    const doc = win?.document;
    if (!win || !doc) return;
    const style = doc.createElement('style');
    style.textContent = 'html{scrollbar-width:none}html::-webkit-scrollbar{display:none}';
    doc.head.append(style);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    let raf = 0;
    let last = 0;
    let pos = win.scrollY;
    let atEnd = false;
    let waitUntil = performance.now() + 1200;
    const hold = () => {
      waitUntil = performance.now() + 3000;
      atEnd = false;
    };
    const step = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (now < waitUntil) {
        pos = win.scrollY;
      } else if (atEnd) {
        atEnd = false;
        win.scrollTo({ top: 0, behavior: 'smooth' });
        waitUntil = now + 2000;
      } else {
        const max = doc.documentElement.scrollHeight - win.innerHeight;
        pos = Math.min(max, pos + dt * scrollSpeed);
        win.scrollTo(0, pos);
        if (pos >= max - 1) {
          atEnd = true;
          waitUntil = now + 1500;
        }
      }
      raf = requestAnimationFrame(step);
    };
    events.forEach((type) => doc.addEventListener(type, hold, { passive: true }));
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      events.forEach((type) => doc.removeEventListener(type, hold));
    };
  }, [win]);
  return (
    <div className={styles.preview}>
      {entry.product === 'wedding' && <img className={styles.previewPoster} src={previewPath(entry.key)} alt="" aria-hidden="true" data-hidden={loaded} />}
      <TemplateView templateKey={entry.key} data={null} title={`Xem Trước ${entry.name}`} onReady={setWin} />
    </div>
  );
}
function QRBlock({ templateKey }: { templateKey: string }) {
  const [QR, setQR] = useState('');
  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(new URL(demoPath(templateKey), window.location.origin).href, { margin: 1, width: 232, color: { dark: '#3a1220', light: '#ffffff' } })
      .then((dataURL) => {
        if (alive) setQR(dataURL);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [templateKey]);
  return (
    <div className={styles.QRRow}>
      {QR ? <img src={QR} alt="Mã QR Xem Thiệp Trên Điện Thoại" width={104} height={104} /> : <span className={styles.QRSlot} aria-hidden="true" />}
      <p>Quét Mã Để Xem Thiệp Ngay Trên Điện Thoại Của Bạn.</p>
    </div>
  );
}
function DialogBody({ entry, onClose }: { entry: TemplateInfo; onClose: () => void }) {
  return (
    <div className={styles.sheet}>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Đóng">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <Preview key={entry.key} entry={entry} />
      <div className={styles.info}>
        {categoryLabels[entry.category] && (
          <p className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            {categoryLabels[entry.category]}
          </p>
        )}
        <h2 id="templateDialogTitle" className={styles.dialogTitle}>{entry.name}</h2>
        {entry.description && <p className={styles.desc}>{entry.description}</p>}
        {entry.tags.length > 0 && (
          <ul className={styles.tags}>
            {entry.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <h3 className={styles.featTitle}>Trên Tấm Thiệp Của Bạn</h3>
        <ul className={styles.features}>
          {featuresOf(entry.product).map((f) => (
            <li key={f.title}>
              {icons[f.icon]}
              <span>{f.title}</span>
            </li>
          ))}
        </ul>
        <QRBlock templateKey={entry.key} />
        <div className={styles.actions}>
          <Link href={`/createInvitation?template=${entry.key}`} className={`${UI.btn} ${UI.primary} ${styles.action}`}>
            Tạo Thiệp Với Mẫu Này
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a href={demoPath(entry.key)} target="_blank" rel="noopener noreferrer" className={`${UI.btn} ${styles.ghost} ${styles.action}`}>
            Xem Toàn Màn Hình
          </a>
        </div>
      </div>
    </div>
  );
}
export function TemplatePicker({ entries, selected, onSelect }: { entries: TemplateInfo[]; selected: string | null; onSelect: (key: string) => void }) {
  return (
    <ul className={styles.grid}>
      {entries.map((e) => {
        const [motif, ...rest] = e.name.split(' - ');
        const detail = [rest.join(' - '), categoryLabels[e.category]].filter(Boolean).join(' · ');
        const on = selected === e.key;
        return (
          <li key={e.key}>
            <button type="button" id={`pick${e.key}`} className={`${styles.card} ${styles.pick} ${on ? styles.cardOn : ''}`} aria-pressed={on} title={e.name} onClick={() => onSelect(e.key)}>
              <Thumb entry={e} />
              <span className={styles.meta}>
                <span className={styles.metaText}>
                  {(e.hot || e.featured) && <span className={styles.hot}>{e.hot ? 'Hot' : 'Nổi Bật'}</span>}
                  <span className={styles.name}>{motif}</span>
                  {detail && (
                    <span className={styles.cat}>
                      <Heart className={styles.catHeart} />
                      <span className={styles.catText}>{detail}</span>
                    </span>
                  )}
                </span>
                <span className={styles.go} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {on ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
                  </svg>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
export function TemplateGallery({ entries, initial }: { entries: TemplateInfo[]; initial: TemplateInfo | null }) {
  const [current, setCurrent] = useState<TemplateInfo | null>(initial);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current]);
  useEffect(() => {
    if (!current) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [current]);
  const onClosed = useCallback(() => {
    setCurrent(null);
    setTemplateParam(null);
  }, []);
  const openEntry = (event: MouseEvent<HTMLAnchorElement>, entry: TemplateInfo) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setCurrent(entry);
    setTemplateParam(entry.key);
  };
  return (
    <>
      <ul className={styles.grid}>
        {entries.map((e) => {
          const [motif, ...rest] = e.name.split(' - ');
          const detail = [rest.join(' - '), categoryLabels[e.category]].filter(Boolean).join(' · ');
          return (
            <li key={e.key}>
              <a className={styles.card} href={demoPath(e.key)} onClick={(event) => openEntry(event, e)} aria-haspopup="dialog" title={e.name}>
                <Thumb entry={e} />
                <span className={styles.meta}>
                  <span className={styles.metaText}>
                    {(e.hot || e.featured) && <span className={styles.hot}>{e.hot ? 'Hot' : 'Nổi Bật'}</span>}
                    <span className={styles.name}>{motif}</span>
                    {detail && (
                      <span className={styles.cat}>
                        <Heart className={styles.catHeart} />
                        <span className={styles.catText}>{detail}</span>
                      </span>
                    )}
                  </span>
                  <span className={styles.go} aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="templateDialogTitle"
        onClose={onClosed}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {current && <DialogBody entry={current} onClose={() => dialogRef.current?.close()} />}
      </dialog>
    </>
  );
}
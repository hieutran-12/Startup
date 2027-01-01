'use client';
import { type MouseEvent, type ReactElement, type ReactNode, type SyntheticEvent, memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { details, flight, lift, move, onceInView, rise, sheetIn, sketch } from '@/app/_lib/motion';
import { type TemplateInfo, categoryLabels, demoPath, labelsOf, looksIn, previewPath } from './catalog';
import { MotionRoot, RevealFallback } from '@/app/_components/Motion';
import { type ProductKey, productByKey } from '@/app/_lib/products';
import { writeParams } from './Filter';
import UI from '@/app/_components/shared.module.css';
import { TemplateView } from './kit/TemplateView';
import { m, useReducedMotion } from 'motion/react';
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
  pin: (<svg {...iconProps}><m.path variants={sketch} d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><m.circle variants={sketch} cx="12" cy="9.5" r="2.5" /></svg>),
  QR: (<svg {...iconProps}><m.rect variants={sketch} x="4" y="4" width="6" height="6" rx="1" /><m.rect variants={sketch} x="14" y="4" width="6" height="6" rx="1" /><m.rect variants={sketch} x="4" y="14" width="6" height="6" rx="1" /><m.path variants={sketch} d="M14 14h2v2M20 14v6h-6v-2M17 17h1" /></svg>),
  photo: (<svg {...iconProps}><m.rect variants={sketch} x="3" y="5" width="18" height="14" rx="2" /><m.circle variants={sketch} cx="9" cy="10" r="1.8" /><m.path variants={sketch} d="M21 16l-5-5-8 8" /></svg>),
  music: (<svg {...iconProps}><m.path variants={sketch} d="M9 18V5l11-2v13" /><m.circle variants={sketch} cx="6" cy="18" r="3" /><m.circle variants={sketch} cx="17" cy="16" r="3" /></svg>),
  lock: (<svg {...iconProps}><m.rect variants={sketch} x="5" y="11" width="14" height="9" rx="2" /><m.path variants={sketch} d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>),
  letter: (<svg {...iconProps}><m.rect variants={sketch} x="3" y="5" width="18" height="14" rx="2" /><m.path variants={sketch} d="M3 7l9 6 9-6" /></svg>),
  clock: (<svg {...iconProps}><m.circle variants={sketch} cx="12" cy="12" r="8" /><m.path variants={sketch} d="M12 8v4l3 2" /></svg>),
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
const waiting = new Set<() => void>();
let resting = true;
function mountNext() {
  const [next] = waiting;
  if (!next) {
    resting = true;
    return;
  }
  resting = false;
  waiting.delete(next);
  next();
  const later = () => window.setTimeout(mountNext, 40);
  if ('requestIdleCallback' in window) window.requestIdleCallback(later, { timeout: 500 });
  else later();
}
function queueMount(run: () => void) {
  waiting.add(run);
  if (resting) mountNext();
  return () => {
    waiting.delete(run);
  };
}
function hideScrollbar(win: Window) {
  const style = win.document.createElement('style');
  style.textContent = 'html{scrollbar-width:none}html::-webkit-scrollbar{display:none}';
  win.document.head.append(style);
}
function LiveThumb({ entry }: { entry: TemplateInfo }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const sizer = new ResizeObserver(([item]) => setScale(item.contentRect.width / liveWidth));
    let cancel = () => {};
    const seen = new IntersectionObserver(
      ([item]) => {
        cancel();
        if (item.isIntersecting) cancel = queueMount(() => setNear(true));
        else setNear(false);
      },
      { rootMargin: '480px 0px' },
    );
    sizer.observe(element);
    seen.observe(element);
    return () => {
      cancel();
      sizer.disconnect();
      seen.disconnect();
    };
  }, []);
  return (
    <div ref={ref} className={styles.live} inert>
      {near && scale > 0 && (
        <div className={styles.liveFrame} style={{ transform: `scale(${scale})` }}>
          <TemplateView templateKey={entry.key} data={null} title={entry.name} onReady={hideScrollbar} />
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
const hasPoster = (entry: TemplateInfo) => entry.product === 'wedding' || entry.key === 'TetSkyLantern' || entry.key === 'TetSpringFair';
export function Thumb({ entry }: { entry: TemplateInfo }) {
  return <div className={styles.thumb}>{hasPoster(entry) ? <img src={previewPath(entry.key)} alt={entry.name} loading="lazy" /> : <LiveThumb entry={entry} />}</div>;
}
const liveWidth = 390;
const scrollSpeed = 0.06;
type Origin = { left: number; top: number; width: number };
type Path = { x: number; y: number; scale: number };
type Exit = { path: Path | null };
const melt = { duration: 0.14, delay: 0.24 };
const atRest: Path = { x: 0, y: 0, scale: 1 };
function foldInto(origin: Origin, place: Origin): Path {
  return { x: origin.left - place.left, y: origin.top - place.top, scale: origin.width / place.width };
}
function spotOf(card: Element | null): Origin | null {
  const thumb = card?.querySelector(`.${styles.thumb}`);
  if (!thumb || thumb.querySelector('img')?.complete === false) return null;
  const { left, top, width, bottom } = thumb.getBoundingClientRect();
  return width > 0 && bottom > 0 && top < window.innerHeight ? { left, top, width } : null;
}
function Preview({ entry, origin, back, onLanded }: { entry: TemplateInfo; origin: Origin | null; back: Path | null; onLanded: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState<Path | null>(null);
  const [ready, setReady] = useState(!origin);
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!origin || !box) return;
    const place = box.getBoundingClientRect();
    if (!place.width) {
      setReady(true);
      onLanded();
      return;
    }
    setPath(foldInto(origin, place));
    const landed = window.setTimeout(() => {
      setReady(true);
      onLanded();
    }, 620);
    return () => window.clearTimeout(landed);
  }, [origin, onLanded]);
  const [win, setWin] = useState<Window | null>(null);
  const loaded = !!win;
  const returning = !!back;
  const view = useMemo(() => <TemplateView templateKey={entry.key} data={null} title={`Xem Trước ${entry.name}`} onReady={setWin} />, [entry]);
  useEffect(() => {
    if (win) hideScrollbar(win);
  }, [win]);
  useEffect(() => {
    const doc = win?.document;
    if (!win || !doc || returning) return;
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
  }, [win, returning]);
  return (
    <m.div key={path ? 'flying' : 'still'} ref={boxRef} className={styles.preview} initial={path ?? false} animate={back ? { ...back, opacity: 0 } : atRest} transition={back ? { ...move.land, opacity: melt } : flight}>
      {hasPoster(entry) ? (
        <img className={styles.previewPoster} src={previewPath(entry.key)} alt="" aria-hidden="true" data-hidden={loaded && !back} />
      ) : (
        <span className={styles.previewWait} aria-hidden="true" data-hidden={loaded}>
          <Heart />
        </span>
      )}
      {ready && view}
    </m.div>
  );
}
function QRBlock({ templateKey }: { templateKey: string }) {
  const [QR, setQR] = useState('');
  useEffect(() => {
    let alive = true;
    const afterFlight = window.setTimeout(() => {
      QRCode.toDataURL(new URL(demoPath(templateKey), window.location.origin).href, { margin: 1, width: 232, color: { dark: '#3a1220', light: '#ffffff' } })
        .then((dataURL) => {
          if (alive) setQR(dataURL);
        })
        .catch(() => {});
    }, 700);
    return () => {
      alive = false;
      window.clearTimeout(afterFlight);
    };
  }, [templateKey]);
  return (
    <div className={styles.QRRow}>
      {QR ? <img className={styles.QRIn} src={QR} alt="Mã QR Xem Thiệp Trên Điện Thoại" width={104} height={104} /> : <span className={styles.QRSlot} aria-hidden="true" />}
      <p>Quét Mã Để Xem Thiệp Ngay Trên Điện Thoại Của Bạn.</p>
    </div>
  );
}
function DialogBody({ entry, origin, exit, onClose }: { entry: TemplateInfo; origin: Origin | null; exit: Exit | null; onClose: () => void }) {
  const [flying, setFlying] = useState(!!origin);
  const onLanded = useCallback(() => setFlying(false), []);
  const back = exit?.path ?? null;
  return (
    <m.div className={`${styles.sheet} ${flying || back ? styles.sheetFlying : ''}`} data-back={back ? '' : undefined} initial={false} animate={exit && !back ? { opacity: 0, y: 14, scale: 0.98 } : { opacity: 1, y: 0, scale: 1 }} transition={move.leave}>
      <m.div className={styles.sheetBack} aria-hidden="true" variants={sheetIn} initial="hidden" animate={back ? 'hidden' : 'shown'} />
      <m.button type="button" className={styles.close} onClick={onClose} aria-label="Đóng" whileTap={{ scale: 0.9 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </m.button>
      <Preview key={entry.key} entry={entry} origin={origin} back={back} onLanded={onLanded} />
      <m.div className={styles.info} variants={details} initial="hidden" animate="shown">
        <m.p className={styles.eyebrow} variants={rise}>
          <span className={styles.rule} aria-hidden="true" />
          {productByKey[entry.product].name}
        </m.p>
        <m.h2 id="templateDialogTitle" className={styles.dialogTitle} variants={rise}>{entry.name}</m.h2>
        {entry.description && <m.p className={styles.desc} variants={rise}>{entry.description}</m.p>}
        <m.ul className={styles.tags} variants={rise}>
          {labelsOf(entry).map((label) => (
            <li key={label}>{label}</li>
          ))}
        </m.ul>
        <m.h3 className={styles.featTitle} variants={rise}>Trên Tấm Thiệp Của Bạn</m.h3>
        <m.ul className={styles.features} variants={details}>
          {featuresOf(entry.product).map((f) => (
            <m.li key={f.title} variants={rise}>
              {icons[f.icon]}
              <span>{f.title}</span>
            </m.li>
          ))}
        </m.ul>
        <m.div variants={rise}>
          <QRBlock templateKey={entry.key} />
        </m.div>
        <div className={styles.actions}>
          <Link href={`/createInvitation?template=${entry.key}`} className={`${UI.btn} ${UI.primary} ${styles.action}`}>
            Tạo Thiệp Với Mẫu Này
            <svg className={UI.arrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a href={demoPath(entry.key)} target="_blank" rel="noopener noreferrer" className={`${UI.btn} ${styles.ghost} ${styles.action}`}>
            Xem Toàn Màn Hình
          </a>
        </div>
      </m.div>
    </m.div>
  );
}
type Spot = { x: number; y: number; width: number; height: number };
export function ChipRow({ label, active, children }: { label: string; active: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const spotRef = useRef<Spot | null>(null);
  const [marker, setMarker] = useState<{ from: Spot; at: Spot } | null>(null);
  const findSpot = useCallback((): Spot | null => {
    const chip = ref.current?.querySelector<HTMLElement>('[aria-current="page"], [aria-pressed="true"]');
    if (!chip) return null;
    return { x: chip.offsetLeft, y: chip.offsetTop + chip.offsetHeight - 2, width: chip.offsetWidth, height: 2 };
  }, []);
  useLayoutEffect(() => {
    const row = ref.current;
    const last = spotRef.current;
    const at = findSpot();
    spotRef.current = at;
    if (!row || !at) return;
    row.scrollTo({ left: at.x - (row.clientWidth - at.width) / 2, behavior: last ? 'smooth' : 'auto' });
    if (last && (last.x !== at.x || last.y !== at.y)) setMarker((now) => ({ from: now?.from ?? last, at }));
  }, [active, findSpot]);
  useEffect(() => {
    const reset = () => {
      setMarker(null);
      spotRef.current = findSpot();
    };
    window.addEventListener('resize', reset);
    return () => window.removeEventListener('resize', reset);
  }, [findSpot]);
  return (
    <MotionRoot>
      <nav ref={ref} className={`${styles.tabs} ${marker ? styles.gliding : ''}`} aria-label={label}>
        {marker && <m.span className={styles.marker} aria-hidden="true" initial={marker.from} animate={marker.at} transition={move.glide} />}
        {children}
      </nav>
    </MotionRoot>
  );
}
const noTypes: string[] = [];
function looksShown(entry: TemplateInfo, types: string[]) {
  const rank = (look: string) => (types.includes(look) ? 0 : look === entry.category ? 1 : 2);
  return looksIn(entry).sort((a, b) => rank(a) - rank(b)).slice(0, 2).map((look) => categoryLabels[look]);
}
function CardBody({ entry, action, types, on = false }: { entry: TemplateInfo; action: string; types: string[]; on?: boolean }) {
  const [motif, ...rest] = entry.name.replace(/^Thiệp Cưới (?=\S)/, '').split(/ [-–] /);
  const extra = rest.join(' ');
  const detail = extra.length > 14 ? extra : [extra, ...looksShown(entry, types)].filter(Boolean).join(' · ');
  return (
    <>
      <Thumb entry={entry} />
      {(entry.hot || entry.featured) && <span className={styles.hot}>{entry.hot ? 'Hot' : 'Nổi Bật'}</span>}
      <span className={styles.meta}>
        <span className={styles.name}>{motif}</span>
        {detail && <span className={styles.cat}>{detail}</span>}
        <span className={styles.go} aria-hidden="true">
          {action}
          <svg className={on ? undefined : styles.goArrow} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {on ? <m.path d="M5 12.5l4.5 4.5L19 7.5" variants={sketch} initial="hidden" animate="shown" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
          </svg>
        </span>
      </span>
    </>
  );
}
const PickCard = memo(function PickCard({ entry, on, types, onSelect }: { entry: TemplateInfo; on: boolean; types: string[]; onSelect: (key: string) => void }) {
  return (
    <button type="button" id={`pick${entry.key}`} className={`${styles.card} ${styles.pick} ${on ? styles.cardOn : ''}`} aria-pressed={on} title={entry.name} onClick={() => onSelect(entry.key)}>
      <CardBody entry={entry} action={on ? 'Đã Chọn' : 'Chọn Mẫu'} types={types} on={on} />
    </button>
  );
});
export function TemplatePicker({ entries, selected, types = noTypes, onSelect }: { entries: TemplateInfo[]; selected: string | null; types?: string[]; onSelect: (key: string) => void }) {
  return (
    <ul className={styles.grid}>
      {entries.map((e, i) => (
        <GridItem key={e.key} index={i}>
          <PickCard entry={e} on={selected === e.key} types={types} onSelect={onSelect} />
        </GridItem>
      ))}
    </ul>
  );
}
const eagerCards = 8;
function GridItem({ index, children }: { index: number; children: ReactNode }) {
  const [eager] = useState(index < eagerCards);
  if (eager) return <li className={styles.enter} style={{ animationDelay: `${Math.min(index, eagerCards) * 45}ms` }}>{children}</li>;
  return (
    <m.li data-reveal variants={lift} initial="hidden" whileInView="shown" viewport={onceInView}>
      {children}
    </m.li>
  );
}
type OpenEntry = (event: MouseEvent<HTMLAnchorElement>, entry: TemplateInfo) => void;
const Grid = memo(function Grid({ entries, types, onOpen }: { entries: TemplateInfo[]; types: string[]; onOpen: OpenEntry }) {
  return (
    <ul className={styles.grid}>
      {entries.map((e, i) => (
        <GridItem key={e.key} index={i}>
          <a className={styles.card} href={demoPath(e.key)} onClick={(event) => onOpen(event, e)} aria-haspopup="dialog" title={e.name}>
            <CardBody entry={e} action="Xem Mẫu" types={types} />
          </a>
        </GridItem>
      ))}
    </ul>
  );
});
type GalleryProps = { entries: TemplateInfo[]; initial: TemplateInfo | null; types?: string[] };
function Stage({ entries, initial, types = noTypes }: GalleryProps) {
  const [current, setCurrent] = useState<TemplateInfo | null>(initial);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [exit, setExit] = useState<Exit | null>(null);
  const cardRef = useRef<Element | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const leaveRef = useRef(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    else if (current) dialog.querySelector('button')?.focus();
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
  useEffect(() => () => window.clearTimeout(leaveRef.current), []);
  const leave = useCallback(() => {
    if (leaveRef.current) return;
    const spot = reduced ? null : spotOf(cardRef.current);
    const box = dialogRef.current?.querySelector<HTMLElement>(`.${styles.preview}`);
    const sheet = box?.parentElement;
    let path: Path | null = null;
    if (spot && box && sheet && !sheet.scrollTop) {
      const frame = sheet.getBoundingClientRect();
      path = foldInto(spot, { left: frame.left + box.offsetLeft, top: frame.top + box.offsetTop, width: box.offsetWidth });
    }
    setExit({ path });
    leaveRef.current = window.setTimeout(() => dialogRef.current?.close(), path ? 400 : 170);
  }, [reduced]);
  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    leave();
  };
  const onClosed = useCallback(() => {
    window.clearTimeout(leaveRef.current);
    leaveRef.current = 0;
    setExit(null);
    cardRef.current = null;
    setOrigin(null);
    setCurrent(null);
    writeParams({ template: '' });
  }, []);
  const openEntry = useCallback<OpenEntry>((event, entry) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    cardRef.current = event.currentTarget;
    setOrigin(reduced ? null : spotOf(event.currentTarget));
    dialogRef.current?.showModal();
    setCurrent(entry);
    writeParams({ template: entry.key });
  }, [reduced]);
  return (
    <>
      <Grid entries={entries} types={types} onOpen={openEntry} />
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="templateDialogTitle"
        data-leaving={exit ? (exit.path ? 'flight' : 'fade') : undefined}
        onCancel={onCancel}
        onClose={onClosed}
        onClick={(event) => {
          if (event.target === event.currentTarget) leave();
        }}
      >
        {current && <DialogBody entry={current} origin={origin} exit={exit} onClose={leave} />}
      </dialog>
    </>
  );
}
export function TemplateGallery(props: GalleryProps) {
  return (
    <MotionRoot>
      <RevealFallback />
      <Stage {...props} />
    </MotionRoot>
  );
}
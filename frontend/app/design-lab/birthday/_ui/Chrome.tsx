'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { root } from '../data';
import styles from './base.module.css';
export const screens = [
  { href: root, label: 'Lối vào' },
  { href: `${root}/invitations`, label: 'Thư viện mời' },
  { href: `${root}/greetings`, label: 'Thư viện chúc' },
  { href: `${root}/template/noTung`, label: 'Xem trước mẫu' },
  { href: `${root}/effects`, label: 'Hiệu ứng' },
  { href: `${root}/editor`, label: 'Trình sửa' },
  { href: `${root}/invite`, label: 'Khách mời' },
  { href: `${root}/greet`, label: 'Người nhận quà' },
  { href: `${root}/play`, label: 'Mini game' },
  { href: `${root}/moodboard`, label: 'Moodboard' },
];
export function Bar() {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const current = nav.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (current && nav.current) nav.current.scrollLeft = current.offsetLeft - nav.current.offsetLeft - 40;
  }, [path]);
  return (
    <header className={styles.bar}>
      <Link href={root} className={styles.brand}>
        KetDuyen<small>Design Lab</small>
      </Link>
      <nav ref={nav} className={styles.links} aria-label="Các màn hình prototype">
        {screens.map((s) => (
          <Link key={s.href} href={s.href} aria-current={(s.href.includes('/template/') ? path.startsWith(`${root}/template`) : path === s.href) ? 'page' : undefined}>
            {s.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
// Khung thiết bị: nội dung chạy trong iframe nên bố cục điện thoại/máy tính là thật
export function Device({ src, mode, title, maxHeight = 760 }: { src: string; mode: 'phone' | 'desktop'; title: string; maxHeight?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [W, H] = mode === 'phone' ? [390, 780] : [1280, 800];
  useEffect(() => {
    if (!host.current) return;
    const sizer = new ResizeObserver(([item]) => setWidth(item.contentRect.width));
    sizer.observe(host.current);
    return () => sizer.disconnect();
  }, []);
  const scale = width ? Math.min(1, width / (W + (mode === 'phone' ? 16 : 0)), maxHeight / H) : 0;
  const border = mode === 'phone' ? 8 : 4;
  return (
    <div ref={host} className={styles.device}>
      {scale > 0 && (
        <div className={styles.deviceShell} style={{ width: W * scale + border * 2, height: H * scale + border * 2, padding: border, borderRadius: mode === 'phone' ? 44 * scale : 14 }}>
          <div style={{ width: W * scale, height: H * scale, overflow: 'hidden', borderRadius: mode === 'phone' ? 36 * scale : 10 }}>
            <iframe key={src} src={src} title={title} width={W} height={H} style={{ transform: `scale(${scale})` }} allow="microphone" />
          </div>
        </div>
      )}
    </div>
  );
}

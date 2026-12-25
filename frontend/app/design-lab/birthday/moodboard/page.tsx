'use client';
import { type CSSProperties, useState } from 'react';
import { type StyleKey, inviteConcepts, moods, root } from '../data';
import { useReveal } from '../_ui/hooks';
import { Bar } from '../_ui/Chrome';
import { themes } from '../_ui/themes';
import base from '../_ui/base.module.css';
import styles from './moodboard.module.css';
import Link from 'next/link';

// Họa tiết đặc trưng của từng phong cách, vẽ bằng nét riêng
const motifs: Record<StyleKey, string> = {
  pastel: 'M20 60a18 18 0 0 1 6-35 24 24 0 0 1 46 0 18 18 0 0 1 8 35zM120 30a9 9 0 1 0 0 .1M120 12v-9M120 57v-9M138 30h9M93 30h9M180 62c-14-20-14-38 0-48 14 10 14 28 0 48z',
  romantic: 'M10 64C60 62 70 20 46 16S20 52 60 56s50-44 90-40M150 16c8-10 24-4 18 8-4 8-18 16-18 16s-14-8-18-16c-6-12 10-18 18-8zM168 56c10-4 18 0 24 8-10 4-18 0-24-8z',
  luxury: 'M10 12h180M10 18h180M10 62h180M100 24l14 16-14 16-14-16zM40 40h32M128 40h32M22 40l6-6 6 6-6 6zM166 40l6-6 6 6-6 6z',
  kawaii: 'M46 14a26 26 0 1 0 .1 0M37 36a2 2 0 1 0 .1 0M55 36a2 2 0 1 0 .1 0M40 46q6 6 12 0M120 24c6-14 24-10 24 4 0 10-12 18-24 26-12-8-24-16-24-26 0-14 18-18 24-4zM172 20l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z',
  fantasy: 'M42 14a26 26 0 1 0 20 44 20 20 0 0 1-20-44zM110 20l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM150 46l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM172 14h16l4 22h-24zM180 36v10',
  minimal: 'M10 66h180M60 66V18M60 8a5 8 0 1 0 .1 0M130 66a22 22 0 1 0-.1 0z',
  playful: 'M8 50q12-30 24-6t24-6M80 12l16 8-10 14zM118 58a12 12 0 1 0 .1 0M140 18q18 4 8 18t8 18M172 30l18-12M176 46l18 4',
};
export default function MoodboardPage() {
  const ref = useReveal<HTMLDivElement>();
  const [run, setRun] = useState(0);
  return (
    <div ref={ref} className={`${base.lab} ${base.paper}`}>
      <Bar />
      <header className={`${base.wrap} ${styles.head}`}>
        <h1>Moodboard sinh nhật</h1>
        <p>Bảy thế giới. Mỗi thế giới có bảng màu, chữ, hình, họa tiết, nền, cách dàn và nhịp chuyển động riêng.</p>
        <nav aria-label="Chọn phong cách">
          {moods.map((m) => (
            <a key={m.key} href={`#${m.key}`}>{m.name}</a>
          ))}
        </nav>
      </header>
      {moods.map((m, index) => {
        const theme = themes[m.key];
        const concept = inviteConcepts.find((c) => c.mood === m.key)!;
        return (
          <section key={m.key} id={m.key} className={styles.board} data-flip={index % 2 ? '' : undefined} style={{ '--bg': theme.bg, '--fg': theme.fg, '--accent': theme.accent, '--display': m.display, '--ease': m.easing } as CSSProperties}>
            <figure className={styles.key} data-reveal>
              <img src={m.image} alt={m.imagery} loading="lazy" />
              <figcaption>{m.imagery}</figcaption>
            </figure>
            <div className={styles.title} data-reveal>
              <h2>{m.name}</h2>
              <p>{m.line}</p>
              <Link href={`${root}/template/${concept.id}`}>Xem mẫu “{concept.name}”</Link>
            </div>
            <ul className={styles.palette} data-reveal aria-label="Bảng màu">
              {m.palette.map((color, i) => (
                <li key={color} style={{ background: color }}>
                  <span>{m.paletteNames[i]}<br />{color}</span>
                </li>
              ))}
            </ul>
            <div className={styles.type} data-reveal>
              <p className={styles.specimen}>Tuổi mới<br />rực rỡ nhé</p>
              <p className={styles.glyphs}>Ăâ Đđ Êê Ôơ Ưư 0123456789</p>
              <small>{m.fontName}</small>
            </div>
            <div className={styles.motif} data-reveal>
              <svg viewBox="0 0 200 74" aria-hidden="true">
                <path d={motifs[m.key]} />
              </svg>
              <p><b>Minh họa.</b> {m.illustration}</p>
              <p><b>Nền.</b> {m.background}</p>
            </div>
            <div className={styles.layoutBox} data-reveal>
              <div className={styles.wire} data-kind={m.key} aria-hidden="true">
                <i /><i /><i /><i />
              </div>
              <p><b>Bố cục.</b> {m.layout}</p>
            </div>
            <div className={styles.motion} data-reveal>
              <button type="button" onClick={() => setRun((r) => r + 1)} aria-label={`Chạy lại chuyển động ${m.name}`}>
                <span key={run} className={styles.mover} />
              </button>
              <p><b>Chuyển động.</b> {m.motion}</p>
              <small>{m.easing}</small>
            </div>
          </section>
        );
      })}
    </div>
  );
}

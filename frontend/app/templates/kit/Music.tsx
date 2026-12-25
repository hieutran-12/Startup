'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { IconMusic, IconMusicOff } from '@tabler/icons-react';
import styles from './Music.module.css';
const defaultMusic = '/templates/assets/sound.mp3';
export function Music({ src, win, contained = false, onEdit }: { src?: string | null; win?: Window | null; contained?: boolean; onEdit?: () => void }) {
  const ref = useRef<HTMLAudioElement>(null);
  const touched = useRef(false);
  const [playing, setPlaying] = useState(false);
  const play = useCallback(() => {
    void ref.current?.play().catch(() => setPlaying(false));
  }, []);
  useEffect(() => {
    if (!win || contained) return;
    const doc = win.document;
    // Nút nhạc nằm trong thiệp (data-music) tự bật tắt, không để cú chạm đầu bật rồi bị tắt ngay
    const start = (e: Event) => {
      if (touched.current || (e.target as Element | null)?.closest?.('[data-music]')) return;
      touched.current = true;
      play();
    };
    doc.addEventListener('pointerdown', start);
    doc.addEventListener('keydown', start);
    return () => {
      doc.removeEventListener('pointerdown', start);
      doc.removeEventListener('keydown', start);
    };
  }, [win, contained, play]);
  const toggle = useCallback(() => {
    touched.current = true;
    if (ref.current?.paused) play();
    else ref.current?.pause();
  }, [play]);
  // Thiệp có đĩa than riêng thì ra lệnh qua sự kiện và nghe lại trạng thái
  useEffect(() => {
    if (!win || contained) return;
    win.addEventListener('vows:music', toggle);
    return () => win.removeEventListener('vows:music', toggle);
  }, [win, contained, toggle]);
  useEffect(() => {
    if (!win) return;
    win.document.documentElement.dataset.tune = playing ? 'on' : 'off';
    win.dispatchEvent(new CustomEvent('vows:musicState', { detail: playing }));
  }, [win, playing]);
  return (
    <>
      <audio ref={ref} src={src || defaultMusic} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className={`${styles.music} ${contained ? styles.contained : ''} ${onEdit ? styles.editing : ''}`} aria-pressed={onEdit ? undefined : playing} aria-label={onEdit ? 'Đổi Nhạc Nền' : playing ? 'Tắt Nhạc Nền' : 'Bật Nhạc Nền'} onClick={onEdit ?? toggle}>
        {playing ? <IconMusic size={22} /> : <IconMusicOff size={22} />}
      </button>
    </>
  );
}
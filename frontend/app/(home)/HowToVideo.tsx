import { useEffect, useRef, useState } from 'react';
import { onceInView, settle } from '@/app/_lib/motion';
import styles from './HowToVideo.module.css';
import { m, useInView } from 'motion/react';
const YouTubeURL: string = 'https://youtube.com/shorts/R3seCYz0Sj8';
type Mode = 'idle' | 'silent' | 'sound';
export function HowToVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const near = useInView(ref, { amount: 0.4 });
  const [mode, setMode] = useState<Mode>('idle');
  const quiet = useRef(false);
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    quiet.current = !!connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!near) video.pause();
    else if (mode === 'silent' || (mode === 'idle' && !quiet.current)) video.play().then(() => setMode((now) => (now === 'idle' ? 'silent' : now)), () => {});
  }, [near, mode]);
  const listen = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.loop = false;
    video.currentTime = 0;
    setMode('sound');
    void video.play().catch(() => {});
  };
  return (
    <m.div className={styles.clip} data-reveal variants={settle} initial="hidden" whileInView="shown" viewport={onceInView}>
      <div className={styles.frame}>
        <video ref={ref} className={styles.video} src="/media/howToCreate.mp4" poster="/media/howToCreatePoster.jpg" width={608} height={1080} muted loop playsInline preload="none" controls={mode === 'sound'} aria-label="Video Hướng Dẫn Tự Làm Thiệp Cưới Trên Điện Thoại" />
        {mode !== 'sound' && (
          <button type="button" className={styles.listen} onClick={listen}>
            <span className={styles.pill}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2z" /></svg>
              Xem Có Tiếng · 1 Phút
            </span>
          </button>
        )}
      </div>
      {YouTubeURL && (
        <a className={styles.link} href={YouTubeURL} target="_blank" rel="noopener noreferrer">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" /></svg>
          Xem Trên YouTube
        </a>
      )}
    </m.div>
  );
}
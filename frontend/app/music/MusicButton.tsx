import { IconMusic, IconMusicOff } from '@tabler/icons-react';
import type { MusicStatus } from './player';
import styles from './MusicButton.module.css';
export function MusicButton({ status, contained = false, onToggle, onEdit }: { status: MusicStatus; contained?: boolean; onToggle: () => void; onEdit?: () => void }) {
  const playing = status === 'playing';
  return (
    <button type="button" className={`${styles.music} ${contained ? styles.contained : ''} ${onEdit ? styles.editing : ''}`} data-status={status} aria-pressed={onEdit ? undefined : playing} aria-label={onEdit ? 'Đổi Nhạc Nền' : playing ? 'Tắt Nhạc Nền' : 'Bật Nhạc Nền'} onClick={onEdit ?? onToggle}>
      {playing ? <IconMusic size={22} /> : <IconMusicOff size={22} />}
    </button>
  );
}
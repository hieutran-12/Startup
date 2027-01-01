'use client';
import { type MusicPlayer, type MusicStatus, createMusicPlayer } from './player';
import { IconPlayerPlayFilled, IconPlayerStopFilled } from '@tabler/icons-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { type FoundSongDTO, thumbnailOf } from './API';
import styles from './Songs.module.css';
import { Loader } from '@mantine/core';
export type Preview = { sourceID: string | null; status: MusicStatus; toggle: (song: FoundSongDTO) => void; stop: () => void };
export function usePreview(): Preview {
  const player = useRef<MusicPlayer | null>(null);
  const [sourceID, setSourceID] = useState<string | null>(null);
  const [status, setStatus] = useState<MusicStatus>('idle');
  const stop = useCallback(() => {
    player.current?.destroy();
    player.current = null;
    setSourceID(null);
    setStatus('idle');
  }, []);
  useEffect(() => () => player.current?.destroy(), []);
  const toggle = (song: FoundSongDTO) => {
    if (player.current && sourceID === song.sourceID) {
      if (status === 'playing' || status === 'loading') player.current.pause();
      else player.current.play();
      return;
    }
    stop();
    player.current = createMusicPlayer([{ source: song.source, sourceID: song.sourceID }], setStatus);
    setSourceID(song.sourceID);
    player.current.play();
  };
  return { sourceID, status, toggle, stop };
}
export function SongCover({ song, preview }: { song: FoundSongDTO; preview?: Preview }) {
  const status = preview?.sourceID === song.sourceID ? preview.status : 'idle';
  const image = <img src={thumbnailOf(song)} alt="" loading="lazy" draggable={false} />;
  if (!preview) return <span className={styles.cover}>{image}</span>;
  const active = status === 'playing' || status === 'loading';
  return (
    <button type="button" className={styles.cover} data-status={status} aria-pressed={active} aria-label={`${active ? 'Dừng' : 'Nghe Thử'} ${song.title}`} onClick={() => preview.toggle(song)}>
      {image}
      <span className={styles.mark}>{status === 'loading' ? <Loader size={18} color="#fff" /> : status === 'playing' ? <IconPlayerStopFilled size={18} /> : <IconPlayerPlayFilled size={18} />}</span>
    </button>
  );
}
export function SongText({ song, note, preview }: { song: FoundSongDTO; note?: string; preview?: Preview }) {
  const failed = preview?.sourceID === song.sourceID && preview.status === 'failed';
  return (
    <span className={styles.text}>
      <b>{song.title}</b>
      {failed ? <small data-bad>Bài Này Không Phát Được</small> : <small>{[song.artist, note].filter(Boolean).join(' · ')}</small>}
    </span>
  );
}
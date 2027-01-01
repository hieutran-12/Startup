'use client';
import { type MusicPlayer as Player, type MusicStatus, createMusicPlayer } from './player';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FoundSongDTO } from './API';
import { MusicButton } from './MusicButton';
import type { Track } from './provider';
const defaultMusic = '/templates/assets/sound.mp3';
const cover = '.cdo-root, [data-cdo-veil]';
const gestures = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'] as const;
export function useMusicPlayer(tracks: Track[], prepare = false) {
  const key = JSON.stringify(tracks);
  const player = useRef<Player | null>(null);
  const [status, setStatus] = useState<MusicStatus>('idle');
  useEffect(() => {
    const created = createMusicPlayer(JSON.parse(key) as Track[], setStatus);
    player.current = created;
    return () => {
      created.destroy();
      player.current = null;
      setStatus('idle');
    };
  }, [key]);
  useEffect(() => {
    if (prepare) player.current?.prepare();
  }, [key, prepare]);
  return { player, status };
}
export function MusicPlayer({ song, src, win, contained = false, onEdit }: { song?: FoundSongDTO | null; src?: string | null; win?: Window | null; contained?: boolean; onEdit?: () => void }) {
  const source = song?.source;
  const sourceID = song?.sourceID;
  const tracks = useMemo<Track[]>(() => {
    const files = [...new Set([src || defaultMusic, defaultMusic])].map((URL) => ({ source: 'file' as const, URL }));
    return source && sourceID ? [{ source, sourceID }, ...files] : files;
  }, [source, sourceID, src]);
  const { player, status } = useMusicPlayer(tracks, !!win && !contained);
  const touched = useRef(false);
  const [started, setStarted] = useState(false);
  const playing = status === 'playing';
  useEffect(() => {
    if (playing) touched.current = true;
  }, [playing]);
  useEffect(() => {
    if (!win || contained) return;
    const doc = win.document;
    const covered = () => !!doc.querySelector(cover);
    const start = () => {
      setStarted(true);
      if (!touched.current) player.current?.play();
    };
    const tap = (e: Event) => {
      if (covered() || (e.target as Element | null)?.closest?.('[data-music]')) return;
      if (e.type === 'pointerdown' && (e as PointerEvent).pointerType !== 'mouse') return;
      start();
    };
    const show = () => {
      if (!covered()) setStarted(true);
    };
    win.addEventListener('vows:open', start);
    gestures.forEach((name) => doc.addEventListener(name, tap, { capture: true, passive: true }));
    doc.addEventListener('scroll', show, { capture: true, passive: true });
    return () => {
      win.removeEventListener('vows:open', start);
      gestures.forEach((name) => doc.removeEventListener(name, tap, { capture: true }));
      doc.removeEventListener('scroll', show, { capture: true });
    };
  }, [win, contained, player]);
  const toggle = useCallback(() => {
    touched.current = true;
    if (player.current?.isPlaying()) player.current.pause();
    else player.current?.play();
  }, [player]);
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
  if (!contained && !started) return null;
  return <MusicButton status={status} contained={contained} onToggle={toggle} onEdit={onEdit} />;
}
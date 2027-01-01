import type { MusicProvider, ProviderEvents, Track } from './provider';
import { audioFileProvider } from './audioFile';
import { youTubeProvider } from './youTube';
export type MusicStatus = 'idle' | 'loading' | 'playing' | 'failed';
export type MusicPlayer = {
  play: () => void;
  pause: () => void;
  prepare: () => void;
  isPlaying: () => boolean;
  destroy: () => void;
};
const maxBlocked = 3;
const blockedGap = 1500;
const openTrack = (track: Track, events: ProviderEvents): MusicProvider => (track.source === 'file' ? audioFileProvider(track.URL, events) : youTubeProvider(track.sourceID, events));
export function createMusicPlayer(tracks: Track[], onStatus: (status: MusicStatus) => void): MusicPlayer {
  let index = 0;
  let provider: MusicProvider | null = null;
  let status: MusicStatus = 'idle';
  let wanted = false;
  let interrupted = false;
  let blocked = 0;
  let lastBlocked = 0;
  let alive = true;
  const report = (next: MusicStatus) => {
    if (!alive || status === next) return;
    status = next;
    onStatus(next);
  };
  const close = () => {
    provider?.destroy();
    provider = null;
    blocked = 0;
  };
  const skip = () => {
    close();
    if (index < tracks.length - 1) {
      index += 1;
      if (wanted) play();
      return;
    }
    if (wanted) report('failed');
    wanted = false;
  };
  const open = () => {
    if (provider) return provider;
    const mine = (action: () => void) => () => {
      if (alive && provider === created) action();
    };
    const created: MusicProvider = openTrack(tracks[index], {
      onPlaying: mine(() => {
        blocked = 0;
        interrupted = false;
        report('playing');
      }),
      onPaused: mine(() => {
        if (status !== 'playing') return;
        interrupted = wanted && document.hidden;
        if (!interrupted) wanted = false;
        report('idle');
      }),
      onBlocked: mine(() => {
        report('idle');
        const now = Date.now();
        if (now - lastBlocked < blockedGap) return;
        lastBlocked = now;
        blocked += 1;
        if (blocked >= maxBlocked && index < tracks.length - 1) skip();
      }),
      onFailed: mine(skip),
    });
    provider = created;
    return created;
  };
  function play() {
    if (!alive || !tracks.length) return;
    wanted = true;
    if (status !== 'playing') report('loading');
    open().play();
  }
  const pause = () => {
    wanted = false;
    interrupted = false;
    provider?.pause();
    report('idle');
  };
  const onVisible = () => {
    if (interrupted && !document.hidden) play();
  };
  document.addEventListener('visibilitychange', onVisible);
  return {
    play,
    pause,
    prepare: () => {
      if (alive && tracks[index]?.source !== 'file') open();
    },
    isPlaying: () => status === 'playing',
    destroy: () => {
      close();
      alive = false;
      document.removeEventListener('visibilitychange', onVisible);
    },
  };
}
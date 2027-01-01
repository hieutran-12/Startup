import type { MusicProvider, ProviderEvents } from './provider';
export function audioFileProvider(URL: string, events: ProviderEvents): MusicProvider {
  const audio = new Audio();
  audio.preload = 'none';
  audio.loop = true;
  audio.src = URL;
  audio.onplaying = events.onPlaying;
  audio.onpause = events.onPaused;
  audio.onerror = events.onFailed;
  return {
    play: () => void audio.play().catch((error: unknown) => error instanceof DOMException && error.name === 'NotAllowedError' && events.onBlocked()),
    pause: () => audio.pause(),
    destroy: () => {
      audio.onplaying = audio.onpause = audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    },
  };
}
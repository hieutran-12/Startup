import type { MusicProvider, ProviderEvents } from './provider';
type YouTubePlayer = { playVideo: () => void; pauseVideo: () => void; seekTo: (seconds: number, allowSeekAhead: boolean) => void; unMute: () => void; destroy: () => void };
type PlayerOptions = {
  width: number;
  height: number;
  videoId: string;
  playerVars: Record<string, string | number>;
  events: { onReady: () => void; onStateChange: (event: { data: number }) => void; onError: () => void; onAutoplayBlocked: () => void };
};
type YouTubeAPI = { Player: new (node: HTMLElement, options: PlayerOptions) => YouTubePlayer };
declare global {
  interface Window {
    YT?: Partial<YouTubeAPI>;
    onYouTubeIframeAPIReady?: () => void;
  }
}
const scriptURL = 'https://www.youtube.com/iframe_api';
const loadTimeout = 20000;
const startTimeout = 12000;
const state = { ended: 0, playing: 1, paused: 2, buffering: 3 };
const loadedAPI = () => (window.YT?.Player ? (window.YT as YouTubeAPI) : null);
let loading: Promise<YouTubeAPI> | null = null;
function loadAPI(): Promise<YouTubeAPI> {
  const loaded = loadedAPI();
  if (loaded) return Promise.resolve(loaded);
  loading ??= new Promise<YouTubeAPI>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      loading = null;
      script.remove();
      reject(new Error('YouTube Unavailable'));
    };
    const timer = window.setTimeout(fail, loadTimeout);
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timer);
      const API = loadedAPI();
      if (API) resolve(API);
      else fail();
    };
    script.src = scriptURL;
    script.async = true;
    script.onerror = () => {
      window.clearTimeout(timer);
      fail();
    };
    document.head.append(script);
  });
  return loading;
}
function hiddenBox() {
  const box = document.createElement('div');
  box.inert = true;
  box.setAttribute('aria-hidden', 'true');
  box.dataset.musicPlayer = '';
  box.style.cssText = 'position:fixed;left:0;bottom:0;width:200px;height:200px;opacity:0;z-index:-1;pointer-events:none;overflow:hidden';
  const slot = document.createElement('div');
  box.append(slot);
  document.body.append(box);
  return { box, slot };
}
export function youTubeProvider(videoID: string, events: ProviderEvents): MusicProvider {
  const { box, slot } = hiddenBox();
  let player: YouTubePlayer | null = null;
  let ready = false;
  let wanted = false;
  let alive = true;
  let current = -1;
  let timer: number | undefined;
  const fail = () => {
    if (alive) events.onFailed();
  };
  const watch = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => wanted && current !== state.playing && (current === state.buffering ? watch() : events.onBlocked()), startTimeout);
  };
  const start = () => {
    if (!player || !ready) return;
    player.unMute();
    player.playVideo();
    watch();
  };
  const onStateChange = (data: number) => {
    if (!alive) return;
    current = data;
    if (data === state.playing) {
      window.clearTimeout(timer);
      if (wanted) events.onPlaying();
      else player?.pauseVideo();
    } else if (data === state.paused) {
      window.clearTimeout(timer);
      events.onPaused();
    } else if (data === state.ended && wanted) {
      player?.seekTo(0, true);
      player?.playVideo();
    }
  };
  loadAPI().then((API) => {
    if (!alive) return;
    player = new API.Player(slot, {
      width: 200,
      height: 200,
      videoId: videoID,
      playerVars: { controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, playsinline: 1, rel: 0, origin: window.location.origin },
      events: {
        onReady: () => {
          ready = true;
          if (alive && wanted) start();
        },
        onStateChange: (event) => onStateChange(event.data),
        onError: fail,
        onAutoplayBlocked: () => {
          window.clearTimeout(timer);
          if (alive) events.onBlocked();
        },
      },
    });
  }, fail);
  return {
    play: () => {
      wanted = true;
      start();
    },
    pause: () => {
      wanted = false;
      window.clearTimeout(timer);
      if (ready) player?.pauseVideo();
    },
    destroy: () => {
      alive = false;
      wanted = false;
      window.clearTimeout(timer);
      try {
        player?.destroy();
      } catch {}
      box.remove();
    },
  };
}
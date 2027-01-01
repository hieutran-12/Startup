import type { MusicSource } from './API';
export type Track = { source: MusicSource; sourceID: string } | { source: 'file'; URL: string };
export type ProviderEvents = {
  onPlaying: () => void;
  onPaused: () => void;
  onBlocked: () => void;
  onFailed: () => void;
};
export interface MusicProvider {
  play: () => void;
  pause: () => void;
  destroy: () => void;
}
'use client';
import { useEffect, useState } from 'react';
export type GuestTone = { ink: string; band: string; onBand: string; paper: string; text: string; light: string; seal: string; hasForm: boolean; hasBand: boolean; clear: boolean };
type Row = [ink: string, band: string, onBand: string, paper: string, text: string, light: string, seal: number, hasForm: number, hasBand: number, clear: number];
const seals = ['/templates/assets/guest/rings.svg', '/templates/assets/opening/song-hy-red/song-hy.webp'];
const fallback: Row = ['#7a2f42', '#7a2f42', '#ffffff', '#fffaf5', '#5a4a48', '', 0, 0, 0, 0];
export function useTone(templateKey: string | null) {
  const [found, setFound] = useState<{ key: string; tone: GuestTone } | null>(null);
  useEffect(() => {
    if (!templateKey) return;
    let alive = true;
    void import('./tones.json').then(({ default: tones }) => {
      const [ink, band, onBand, paper, text, light, seal, hasForm, hasBand, clear] = (tones as unknown as Record<string, Row>)[templateKey] ?? fallback;
      if (alive) setFound({ key: templateKey, tone: { ink, band, onBand, paper, text, light, seal: seals[seal], hasForm: !!hasForm, hasBand: !!hasBand, clear: !!clear } });
    });
    return () => {
      alive = false;
    };
  }, [templateKey]);
  return found && found.key === templateKey ? found.tone : null;
}
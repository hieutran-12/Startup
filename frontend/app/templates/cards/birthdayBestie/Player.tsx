'use client';
import { useState } from 'react';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { Bars, Cassette, PlayIcon } from './Art';
export function Player({ w, still, next }: ScreenProps) {
  const [playing, setPlaying] = useState(false);
  const later = useTimers();
  const start = () => {
    if (playing) return;
    setPlaying(true);
    later(next, still ? 700 : 2900);
  };
  return (
    <div className="jn-body mx-first" data-playing={playing || undefined}>
      <h1 className="jn-title jn-big">{w.t('Greeting')}</h1>
      <button type="button" className="mx-tapeButton" onClick={start} aria-label={w.t('T2')}>
        <Cassette playing={playing} side="A">
          {w.t('T3')} {w.d.recipient}
        </Cassette>
      </button>
      <Bars />
      <div className="jn-foot">
        <p className="jn-lead">{w.t('T1')}</p>
        <button type="button" className="jn-button" onClick={start} disabled={playing}>
          <PlayIcon />
          {w.t('T2')}
        </button>
      </div>
    </div>
  );
}

'use client';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { Drift, EnvelopeArt, Flowers } from './Art';
import { useState } from 'react';
export function Envelope({ w, still, next }: ScreenProps) {
  const [open, setOpen] = useState(false);
  const later = useTimers();
  const start = () => {
    if (open) return;
    setOpen(true);
    later(next, still ? 700 : 2500);
  };
  return (
    <div className="jn-body bl-first" data-open={open || undefined}>
      <Drift kind="heart" count={11} />
      <Flowers name="spray" className="bl-spray bl-sprayStart" />
      <Flowers name="leaves" className="bl-leaves bl-leavesEnd" />
      <h1 className="jn-title">{w.t('Greeting')}</h1>
      <button type="button" className="bl-envButton" onClick={start} aria-label={w.t('T2')}>
        <EnvelopeArt open={open}>
          <em>{w.d.recipient || w.t('T13')}</em>
        </EnvelopeArt>
      </button>
      <div className="jn-foot">
        <p className="jn-lead">{w.t('T1')}</p>
        <button type="button" className="jn-button" onClick={start} disabled={open}>
          {w.t('T2')}
        </button>
      </div>
    </div>
  );
}

'use client';
import { useState } from 'react';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { Bouquet } from './Art';
export function Bundle({ w, still, next }: ScreenProps) {
  const [open, setOpen] = useState(false);
  const later = useTimers();
  const start = () => {
    if (open) return;
    setOpen(true);
    later(next, still ? 900 : 3200);
  };
  return (
    <div className="jn-body gd-first" data-open={open || undefined}>
      <h1 className="jn-title">{w.t('Greeting')}</h1>
      <button type="button" className="gd-bundle" onClick={start} aria-label={w.t('T2')}>
        <Bouquet open={open} />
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

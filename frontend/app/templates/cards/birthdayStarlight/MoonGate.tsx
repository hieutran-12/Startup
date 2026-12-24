'use client';
import { useState } from 'react';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { Dial, Moon } from './Sky';
export function MoonGate({ w, still, next }: ScreenProps) {
  const [open, setOpen] = useState(false);
  const later = useTimers();
  const start = () => {
    if (open) return;
    setOpen(true);
    later(next, still ? 400 : 1900);
  };
  return (
    <div className="jn-body st-gate" data-open={open || undefined}>
      <h1 className="jn-title">{w.t('Greeting')}</h1>
      <button type="button" className="st-orb" onClick={start} aria-label={w.t('T2')}>
        <Dial />
        <Moon />
      </button>
      <div className="jn-foot">
        {w.d.recipient && <p className="st-name">{w.d.recipient}</p>}
        <p className="jn-lead">{w.t('T1')}</p>
        <button type="button" className="jn-button" onClick={start} disabled={open}>
          {w.t('T2')}
        </button>
      </div>
    </div>
  );
}

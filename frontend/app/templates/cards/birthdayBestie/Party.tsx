'use client';
import { useState } from 'react';
import { Burst } from '../journey/Burst';
import type { ScreenProps } from '../journey/hooks';
import { Popper, Rays } from './Art';
export function Party({ w, still, next }: ScreenProps) {
  const [shots, setShots] = useState(0);
  return (
    <div className="jn-body mx-party" data-fired={shots > 0 || undefined}>
      {shots > 0 && !still && <Burst key={shots} kind="paper" />}
      {shots > 0 && <Rays />}
      <div className="mx-cheer" aria-live="polite">
        {shots > 0 ? (
          <>
            <h2 className="mx-poster">{w.t('T28')}</h2>
            {w.d.recipient && <p className="jn-name">{w.d.recipient}</p>}
          </>
        ) : (
          <h2 className="jn-title jn-small">{w.t('T26')}</h2>
        )}
      </div>
      <button type="button" className="mx-pull" onClick={() => setShots((n) => n + 1)} aria-label={w.t('T27')}>
        <span key={shots} data-kick={shots > 0 || undefined}>
          <Popper />
        </span>
      </button>
      <div className="mx-below">
        {shots > 0 ? (
          <button type="button" className="jn-button" onClick={next}>
            {w.t('T29')}
          </button>
        ) : (
          <p className="jn-lead jn-hint">{w.t('T27')}</p>
        )}
      </div>
    </div>
  );
}

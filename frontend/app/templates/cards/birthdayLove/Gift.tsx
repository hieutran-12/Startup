'use client';
import type { ScreenProps } from '../journey/hooks';
import { Drift, Flowers, GiftArt } from './Art';
import { Burst } from '../journey/Burst';
import { useState } from 'react';
export function Gift({ w, still, next }: ScreenProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="jn-body bl-present" data-open={open || undefined}>
      {open && !still && <Burst kind="hearts" />}
      <Drift kind="heart" count={6} />
      <div className="bl-reveal" aria-live="polite">
        <div>
          {open && (
            <p className="bl-note">
              <Flowers name="bloom" className="bl-noteBloom" />
              {w.t('T15')}
            </p>
          )}
        </div>
      </div>
      <button type="button" className="bl-giftButton" onClick={() => setOpen(true)} disabled={open} aria-label={w.t('T14')}>
        <GiftArt open={open} />
      </button>
      <div className="jn-foot">
        {open ? (
          <button type="button" className="jn-button" onClick={next}>
            {w.t('T16')}
          </button>
        ) : (
          <p className="jn-lead jn-hint">{w.t('T14')}</p>
        )}
      </div>
    </div>
  );
}

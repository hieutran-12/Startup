'use client';
import type { ScreenProps, Words } from '../journey/hooks';
import { LetterPaper } from '../journey/LetterPaper';
import { Dial, Moon, nightPhoto } from './Sky';
import { Burst } from '../journey/Burst';
export const NightLetter = ({ w }: { w: Words }) => (
  <LetterPaper w={w} blessing="T19" regards="T20" fallback={nightPhoto}>
    <span className="st-letterSky" aria-hidden="true">
      <Moon />
    </span>
    <Dial className="st-letterDial" />
  </LetterPaper>
);
export function Letter({ w, still, next }: ScreenProps) {
  return (
    <div className="jn-body jn-final">
      {!still && <Burst kind="meteors" waves={2} />}
      <NightLetter w={w} />
      <button type="button" className="jn-button jn-ghost jn-replay" onClick={next}>
        {w.t('T21')}
      </button>
    </div>
  );
}
